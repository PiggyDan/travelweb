"""STEPPEUM stores: art.steppeum.com (paintings to order, prints) and shop.steppeum.com (crafts).

One catalogue and one order system behind both. Staff with `products.edit` (Owner, Administrator,
Manager) add products, photos, sizes and prices in the Business Hub; nothing is hard-coded.

Money rules:
- Prices and shipping always come from the database, never from the browser.
- Payment is by bank transfer (the same USD account as STEPPEUM Learn): an order is placed as
  `pending_payment`, and only staff mark it `paid` after checking the bank. Nothing here charges
  a card. Physical goods can't be sold through Polar.
- Stock (when a size has a stock count) is reserved when the order is placed and released if the
  order is cancelled.

All tables are NEW (`shop_*`), so `create_all()` adds them without touching existing data.
"""

import enum
import logging
import re
import secrets
from datetime import datetime
from decimal import Decimal
from typing import Annotated, Literal

from fastapi import APIRouter, BackgroundTasks, Depends, File, HTTPException, Query, Request, Response, UploadFile, status
from pydantic import EmailStr, Field, StringConstraints
from sqlalchemy import (
    Boolean,
    DateTime,
    Enum,
    ForeignKey,
    Integer,
    LargeBinary,
    Numeric,
    String,
    Text,
    func,
    select,
    update,
)
from sqlalchemy.orm import Mapped, Session, mapped_column, relationship

from app.audit import audit, notify
from app.db import Base, get_db
from app.learn_common import BankAccount, bank_account
from app.mailer import send_email
from app.models import AdminUser, utcnow
from app.rbac import Staff, require
from app.schemas import ApiModel, UtcDatetime

log = logging.getLogger(__name__)

STORES = ("art", "shop")
Store = Literal["art", "shop"]
ZONES = ("mongolia", "asia", "world")
# Country codes (ISO 3166-1 alpha-2) charged the "Asia" rate; Mongolia has its own; everyone else "world".
ASIA = frozenset(
    "AF AM AZ BD BH BN BT CN CY GE HK ID IL IN IQ IR JO JP KG KH KP KR KW KZ LA LB LK MM MO MV MY NP OM PH PK "
    "PS QA SA SG SY TH TJ TL TM TR TW UZ VN YE AE".split()
)
IMAGE_MAX_BYTES = 3 * 1024 * 1024
_IMAGE_SIGNATURES = {b"\xff\xd8\xff": "image/jpeg", b"\x89PNG\r\n\x1a\n": "image/png", b"RIFF": "image/webp"}
_REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"


def zone_for(country: str) -> str:
    code = country.upper()
    return "mongolia" if code == "MN" else "asia" if code in ASIA else "world"


def _enum(cls: type[enum.Enum], length: int = 24) -> Enum:
    return Enum(cls, native_enum=False, length=length, validate_strings=True)


class ProductStatus(str, enum.Enum):
    draft = "draft"  # only staff see it
    active = "active"  # on sale
    archived = "archived"  # hidden, kept for old orders


class OrderStatus(str, enum.Enum):
    pending_payment = "pending_payment"
    paid = "paid"
    in_production = "in_production"
    shipped = "shipped"
    delivered = "delivered"
    cancelled = "cancelled"


# Which status may follow which (staff actions).
TRANSITIONS: dict[OrderStatus, tuple[OrderStatus, ...]] = {
    OrderStatus.pending_payment: (OrderStatus.paid, OrderStatus.cancelled),
    OrderStatus.paid: (OrderStatus.in_production, OrderStatus.shipped, OrderStatus.cancelled),
    OrderStatus.in_production: (OrderStatus.shipped, OrderStatus.cancelled),
    OrderStatus.shipped: (OrderStatus.delivered,),
    OrderStatus.delivered: (),
    OrderStatus.cancelled: (),
}


class Product(Base):
    __tablename__ = "shop_products"

    id: Mapped[int] = mapped_column(primary_key=True)
    store: Mapped[str] = mapped_column(String(8), index=True)
    slug: Mapped[str] = mapped_column(String(80), unique=True, index=True)
    title: Mapped[str] = mapped_column(String(160))
    category: Mapped[str | None] = mapped_column(String(60))
    description: Mapped[str | None] = mapped_column(Text)
    made_to_order: Mapped[bool] = mapped_column(Boolean, default=False)
    lead_time: Mapped[str | None] = mapped_column(String(80))  # e.g. "Ships in 2–3 weeks"
    status: Mapped[ProductStatus] = mapped_column(_enum(ProductStatus), default=ProductStatus.draft, index=True)
    sort: Mapped[int] = mapped_column(Integer, default=0)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)

    variants: Mapped[list["Variant"]] = relationship(order_by="Variant.sort", cascade="all, delete-orphan")
    images: Mapped[list["ProductImage"]] = relationship(order_by="ProductImage.sort", cascade="all, delete-orphan")


class Variant(Base):
    """A size or option with its own price, e.g. "50 × 70 cm" at $180. Every product has at least one."""

    __tablename__ = "shop_variants"

    id: Mapped[int] = mapped_column(primary_key=True)
    product_id: Mapped[int] = mapped_column(ForeignKey("shop_products.id", ondelete="CASCADE"), index=True)
    label: Mapped[str] = mapped_column(String(80))
    price_usd: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    stock: Mapped[int | None] = mapped_column(Integer)  # None = made to order / not counted
    sort: Mapped[int] = mapped_column(Integer, default=0)


class ProductImage(Base):
    __tablename__ = "shop_images"

    id: Mapped[int] = mapped_column(primary_key=True)
    product_id: Mapped[int] = mapped_column(ForeignKey("shop_products.id", ondelete="CASCADE"), index=True)
    content_type: Mapped[str] = mapped_column(String(32))
    data: Mapped[bytes] = mapped_column(LargeBinary)
    alt: Mapped[str | None] = mapped_column(String(200))
    sort: Mapped[int] = mapped_column(Integer, default=0)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class ShippingRate(Base):
    __tablename__ = "shop_shipping_rates"

    zone: Mapped[str] = mapped_column(String(16), primary_key=True)
    price_usd: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class ShopOrder(Base):
    __tablename__ = "shop_orders"

    id: Mapped[int] = mapped_column(primary_key=True)
    reference: Mapped[str] = mapped_column(String(16), unique=True, index=True)
    # Secret part of the customer's order link (/order/{reference}?key=…), so nobody can look up others' orders.
    access_key: Mapped[str] = mapped_column(String(40))
    status: Mapped[OrderStatus] = mapped_column(_enum(OrderStatus), default=OrderStatus.pending_payment, index=True)
    full_name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(254), index=True)
    phone: Mapped[str | None] = mapped_column(String(40))
    address_line1: Mapped[str] = mapped_column(String(200))
    address_line2: Mapped[str | None] = mapped_column(String(200))
    city: Mapped[str] = mapped_column(String(100))
    region: Mapped[str | None] = mapped_column(String(100))
    postcode: Mapped[str | None] = mapped_column(String(20))
    country: Mapped[str] = mapped_column(String(2))
    zone: Mapped[str] = mapped_column(String(16))
    notes: Mapped[str | None] = mapped_column(Text)
    subtotal_usd: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    shipping_usd: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    total_usd: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    tracking: Mapped[str | None] = mapped_column(String(200))
    staff_note: Mapped[str | None] = mapped_column(Text)
    locale: Mapped[str | None] = mapped_column(String(8))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, index=True)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)
    paid_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    shipped_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))

    items: Mapped[list["ShopOrderItem"]] = relationship(order_by="ShopOrderItem.id", cascade="all, delete-orphan")


class ShopOrderItem(Base):
    """A snapshot: title, size and price as they were when ordered."""

    __tablename__ = "shop_order_items"

    id: Mapped[int] = mapped_column(primary_key=True)
    order_id: Mapped[int] = mapped_column(ForeignKey("shop_orders.id", ondelete="CASCADE"), index=True)
    product_id: Mapped[int | None] = mapped_column(ForeignKey("shop_products.id", ondelete="SET NULL"))
    variant_id: Mapped[int | None] = mapped_column(ForeignKey("shop_variants.id", ondelete="SET NULL"))
    store: Mapped[str] = mapped_column(String(8))
    title: Mapped[str] = mapped_column(String(160))
    variant_label: Mapped[str] = mapped_column(String(80))
    unit_price_usd: Mapped[Decimal] = mapped_column(Numeric(10, 2))
    quantity: Mapped[int] = mapped_column(Integer)
    stock_reserved: Mapped[bool] = mapped_column(Boolean, default=False)


# --- Wire formats --------------------------------------------------------------------------------

Short = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=160)]
OptShort = Annotated[str, StringConstraints(strip_whitespace=True, max_length=200)] | None
Price = Annotated[Decimal, Field(ge=1, le=100_000, max_digits=10, decimal_places=2)]


class VariantOut(ApiModel):
    id: int
    label: str
    price_usd: Decimal
    in_stock: bool
    stock: int | None = None  # staff only (left None in public responses)


class ProductOut(ApiModel):
    id: int
    store: str
    slug: str
    title: str
    category: str | None = None
    description: str | None = None
    made_to_order: bool
    lead_time: str | None = None
    status: ProductStatus
    image_ids: list[int]
    variants: list[VariantOut]
    price_from_usd: Decimal | None = None


def _product_out(p: Product, *, staff: bool = False) -> ProductOut:
    variants = [
        VariantOut(id=v.id, label=v.label, price_usd=v.price_usd, in_stock=v.stock is None or v.stock > 0,
                   stock=v.stock if staff else None)
        for v in p.variants
    ]
    return ProductOut(
        id=p.id, store=p.store, slug=p.slug, title=p.title, category=p.category, description=p.description,
        made_to_order=p.made_to_order, lead_time=p.lead_time, status=p.status, image_ids=[i.id for i in p.images],
        variants=variants, price_from_usd=min((v.price_usd for v in p.variants), default=None),
    )


class ShippingOut(ApiModel):
    rates: dict[str, Decimal | None]
    asia_countries: list[str]


def _rates(db: Session) -> dict[str, Decimal | None]:
    saved = {r.zone: r.price_usd for r in db.scalars(select(ShippingRate))}
    return {z: saved.get(z) for z in ZONES}


# --- Public: the storefronts -----------------------------------------------------------------------

public_router = APIRouter(prefix="/api/shop", tags=["shop"])


@public_router.get("/products", response_model=list[ProductOut])
def list_products(store: Store | None = None, db: Session = Depends(get_db)) -> list[ProductOut]:
    q = select(Product).where(Product.status == ProductStatus.active)
    if store:
        q = q.where(Product.store == store)
    return [_product_out(p) for p in db.scalars(q.order_by(Product.sort, Product.created_at.desc()))]


@public_router.get("/products/{store}/{slug}", response_model=ProductOut)
def get_product(store: Store, slug: str, db: Session = Depends(get_db)) -> ProductOut:
    p = db.scalar(select(Product).where(Product.store == store, Product.slug == slug, Product.status == ProductStatus.active))
    if p is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Product not found.")
    return _product_out(p)


@public_router.get("/images/{image_id}")
def product_image(image_id: int, db: Session = Depends(get_db)) -> Response:
    img = db.get(ProductImage, image_id)
    product = db.get(Product, img.product_id) if img else None
    # Photos of draft products stay private (staff preview them through the admin endpoint).
    if img is None or product is None or product.status == ProductStatus.draft:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Image not found.")
    return _image_response(img, public=True)


def _image_response(img: ProductImage, *, public: bool) -> Response:
    return Response(img.data, media_type=img.content_type, headers={
        "Cache-Control": "public, max-age=86400, immutable" if public else "private, no-store",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "sandbox; default-src 'none'",
    })


@public_router.get("/shipping", response_model=ShippingOut)
def shipping(db: Session = Depends(get_db)) -> ShippingOut:
    return ShippingOut(rates=_rates(db), asia_countries=sorted(ASIA))


class CartLine(ApiModel):
    variant_id: int
    quantity: int = Field(ge=1, le=20)


class OrderIn(ApiModel):
    items: list[CartLine] = Field(min_length=1, max_length=30)
    full_name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=120)]
    email: EmailStr
    phone: Annotated[str, StringConstraints(strip_whitespace=True, max_length=40)] | None = None
    address_line1: Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=200)]
    address_line2: OptShort = None
    city: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)]
    region: Annotated[str, StringConstraints(strip_whitespace=True, max_length=100)] | None = None
    postcode: Annotated[str, StringConstraints(strip_whitespace=True, max_length=20)] | None = None
    country: Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=2, pattern=r"^[A-Za-z]{2}$")]
    notes: Annotated[str, StringConstraints(strip_whitespace=True, max_length=2000)] | None = None
    locale: Annotated[str, StringConstraints(max_length=8)] | None = None
    consent: bool


class OrderItemOut(ApiModel):
    store: str
    title: str
    variant_label: str
    unit_price_usd: Decimal
    quantity: int


class PublicOrderOut(ApiModel):
    reference: str
    access_key: str
    status: OrderStatus
    full_name: str
    items: list[OrderItemOut]
    subtotal_usd: Decimal
    shipping_usd: Decimal
    total_usd: Decimal
    country: str
    tracking: str | None = None
    created_at: UtcDatetime
    bank: BankAccount | None = None


def _public_order(o: ShopOrder) -> PublicOrderOut:
    return PublicOrderOut(
        reference=o.reference, access_key=o.access_key, status=o.status, full_name=o.full_name,
        items=[OrderItemOut(store=i.store, title=i.title, variant_label=i.variant_label, unit_price_usd=i.unit_price_usd,
                            quantity=i.quantity) for i in o.items],
        subtotal_usd=o.subtotal_usd, shipping_usd=o.shipping_usd, total_usd=o.total_usd, country=o.country,
        tracking=o.tracking, created_at=o.created_at,
        bank=bank_account("USD") if o.status == OrderStatus.pending_payment else None,
    )


def _new_reference(db: Session) -> str:
    for _ in range(10):
        ref = "SP-" + "".join(secrets.choice(_REF_ALPHABET) for _ in range(6))
        if not db.scalar(select(ShopOrder.id).where(ShopOrder.reference == ref)):
            return ref
    raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Please try again.")


def _money(value: Decimal) -> str:
    return f"${value:,.2f}"


@public_router.post("/orders", response_model=PublicOrderOut, status_code=status.HTTP_201_CREATED)
def place_order(payload: OrderIn, background: BackgroundTasks, db: Session = Depends(get_db)) -> PublicOrderOut:
    if not payload.consent:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Please agree to be contacted about your order.")
    bank = bank_account("USD")
    if bank is None:
        raise HTTPException(status.HTTP_409_CONFLICT, "Ordering isn't available yet. Please try again later.")
    zone = zone_for(payload.country)
    rate = _rates(db)[zone]
    if rate is None:
        raise HTTPException(status.HTTP_409_CONFLICT, "We don't ship to this country yet. Please contact us.")

    # Merge duplicate lines, then price everything from the database.
    wanted: dict[int, int] = {}
    for line in payload.items:
        wanted[line.variant_id] = wanted.get(line.variant_id, 0) + line.quantity
    variants = {v.id: v for v in db.scalars(select(Variant).where(Variant.id.in_(wanted)))}
    products = {p.id: p for p in db.scalars(select(Product).where(Product.id.in_({v.product_id for v in variants.values()})))}
    if len(variants) != len(wanted) or any(products[v.product_id].status != ProductStatus.active for v in variants.values()):
        raise HTTPException(status.HTTP_409_CONFLICT, "Something in your cart is no longer available. Please check your cart.")

    order = ShopOrder(
        reference=_new_reference(db), access_key=secrets.token_urlsafe(18), status=OrderStatus.pending_payment,
        full_name=payload.full_name,
        email=str(payload.email).lower(), phone=payload.phone, address_line1=payload.address_line1,
        address_line2=payload.address_line2, city=payload.city, region=payload.region, postcode=payload.postcode,
        country=payload.country.upper(), zone=zone, notes=payload.notes, locale=payload.locale,
        subtotal_usd=Decimal("0"), shipping_usd=rate, total_usd=Decimal("0"),
    )
    db.add(order)
    db.flush()
    subtotal = Decimal("0")
    for variant_id, qty in wanted.items():
        v, p = variants[variant_id], products[variants[variant_id].product_id]
        reserved = False
        if v.stock is not None:
            # Atomic: only succeeds while enough stock is left, so two buyers can't take the last one.
            res = db.execute(update(Variant).where(Variant.id == v.id, Variant.stock >= qty)
                             .values(stock=Variant.stock - qty).execution_options(synchronize_session=False))
            if res.rowcount != 1:
                db.rollback()
                raise HTTPException(status.HTTP_409_CONFLICT, f"Only a few of “{p.title} ({v.label})” are left. Please lower the quantity.")
            reserved = True
        db.add(ShopOrderItem(order_id=order.id, product_id=p.id, variant_id=v.id, store=p.store, title=p.title,
                             variant_label=v.label, unit_price_usd=v.price_usd, quantity=qty, stock_reserved=reserved))
        subtotal += v.price_usd * qty
    order.subtotal_usd, order.total_usd = subtotal, subtotal + rate
    _notify_staff(db, order)
    db.commit()
    db.refresh(order)
    background.add_task(_email_customer_placed, order.email, order.full_name, order.reference, _money(order.total_usd),
                        _order_link(order))
    return _public_order(order)


@public_router.get("/orders/{reference}", response_model=PublicOrderOut)
def order_status(reference: str, key: Annotated[str, Query(max_length=60)], db: Session = Depends(get_db)) -> PublicOrderOut:
    """The customer's own order page: needs the reference AND the secret key from their order link."""
    o = db.scalar(select(ShopOrder).where(ShopOrder.reference == reference.upper()))
    if o is None or not secrets.compare_digest(o.access_key.encode(), key.encode()):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Order not found.")
    return _public_order(o)


def _order_link(o: ShopOrder) -> str:
    from app.config import get_settings

    lang = o.locale if o.locale in ("en", "mn", "ja", "ko", "zh", "ru") else "en"
    return f"{get_settings().site_url.rstrip('/')}/{lang}/order/{o.reference}?key={o.access_key}"


def _notify_staff(db: Session, order: ShopOrder) -> None:
    from app.rbac import load_staff  # late import: rbac pulls in the hub models

    for user in db.scalars(select(AdminUser)):
        staff = load_staff(db, user)
        if staff.can("orders.view") and (staff.profile is None or staff.profile.status.value == "active"):
            notify(db, user.id, "shop.order", f"New store order {order.reference}",
                   body=f"{order.full_name} · {order.country}", link=f"/admin/store/orders?order={order.reference}")


def _email_customer_placed(email: str, name: str, reference: str, total: str, link: str) -> None:
    send_email(email, name, f"Your STEPPEUM order {reference}", [
        f"Hello {name},",
        f"Thank you for your order {reference}. The total is {total}.",
        "To complete it, please pay by bank transfer using the details on your order page, and write the "
        "order reference in the transfer description. We'll confirm by email as soon as the payment arrives.",
    ], button=("View your order", link))


def _email_customer_status(email: str, name: str, reference: str, new_status: OrderStatus, tracking: str | None) -> None:
    lines = {
        OrderStatus.paid: "We've received your payment. Thank you!",
        OrderStatus.in_production: "Your piece is now being made.",
        OrderStatus.shipped: "Your order is on its way." + (f" Tracking: {tracking}" if tracking else ""),
        OrderStatus.delivered: "Your order has been delivered. We hope you love it.",
        OrderStatus.cancelled: "Your order has been cancelled. If you have any questions, just reply to this email.",
    }
    if new_status in lines:
        send_email(email, name, f"Your STEPPEUM order {reference}", [f"Hello {name},", lines[new_status]])


# --- Business Hub ----------------------------------------------------------------------------------

router = APIRouter(prefix="/api/admin/store", tags=["hub: store"])


class VariantIn(ApiModel):
    id: int | None = None
    label: Short
    price_usd: Price
    stock: int | None = Field(default=None, ge=0, le=100_000)


class ProductIn(ApiModel):
    store: Store
    title: Short
    slug: Annotated[str, StringConstraints(strip_whitespace=True, max_length=80, pattern=r"^[a-z0-9-]*$")] | None = None
    category: Annotated[str, StringConstraints(strip_whitespace=True, max_length=60)] | None = None
    description: Annotated[str, StringConstraints(strip_whitespace=True, max_length=5000)] | None = None
    made_to_order: bool = False
    lead_time: Annotated[str, StringConstraints(strip_whitespace=True, max_length=80)] | None = None
    status: ProductStatus = ProductStatus.draft
    sort: int = Field(default=0, ge=-1000, le=1000)
    variants: list[VariantIn] = Field(min_length=1, max_length=20)


def _slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")[:70] or "product"


def _unique_slug(db: Session, base: str, product_id: int | None = None) -> str:
    slug, n = base, 2
    while (other := db.scalar(select(Product.id).where(Product.slug == slug))) is not None and other != product_id:
        slug, n = f"{base}-{n}", n + 1
    return slug


def _product_or_404(db: Session, product_id: int) -> Product:
    p = db.get(Product, product_id)
    if p is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Product not found.")
    return p


def _apply(db: Session, p: Product, data: ProductIn) -> None:
    p.store, p.title, p.category, p.description = data.store, data.title, data.category, data.description
    p.made_to_order, p.lead_time, p.status, p.sort = data.made_to_order, data.lead_time, data.status, data.sort
    p.slug = _unique_slug(db, data.slug or _slugify(data.title), p.id)
    existing = {v.id: v for v in p.variants}
    keep: list[Variant] = []
    for i, vin in enumerate(data.variants):
        v = existing.get(vin.id) if vin.id else None
        if v is None:
            v = Variant(label=vin.label, price_usd=vin.price_usd, stock=vin.stock)
        v.label, v.price_usd, v.stock, v.sort = vin.label, vin.price_usd, vin.stock, i
        keep.append(v)
    p.variants = keep  # removed sizes are deleted; past orders keep their snapshot


@router.get("/products", response_model=list[ProductOut])
def admin_products(_: Staff = Depends(require("products.view")), db: Session = Depends(get_db)) -> list[ProductOut]:
    return [_product_out(p, staff=True) for p in db.scalars(select(Product).order_by(Product.store, Product.sort, Product.created_at.desc()))]


@router.get("/products/{product_id}", response_model=ProductOut)
def admin_product(product_id: int, _: Staff = Depends(require("products.view")), db: Session = Depends(get_db)) -> ProductOut:
    return _product_out(_product_or_404(db, product_id), staff=True)


@router.post("/products", response_model=ProductOut, status_code=status.HTTP_201_CREATED)
def create_product(payload: ProductIn, request: Request, staff: Staff = Depends(require("products.edit")),
                   db: Session = Depends(get_db)) -> ProductOut:
    p = Product(store=payload.store, slug="", title=payload.title)
    db.add(p)
    db.flush()
    _apply(db, p, payload)
    audit(db, staff.user, "store.product_create", f"{staff.user.name} added “{p.title}” to the {p.store} store",
          entity_type="shop_product", entity_id=p.id, request=request)
    db.commit()
    db.refresh(p)
    return _product_out(p, staff=True)


@router.put("/products/{product_id}", response_model=ProductOut)
def update_product(product_id: int, payload: ProductIn, request: Request, staff: Staff = Depends(require("products.edit")),
                   db: Session = Depends(get_db)) -> ProductOut:
    p = _product_or_404(db, product_id)
    before = {v.label: str(v.price_usd) for v in p.variants}
    _apply(db, p, payload)
    after = {v.label: str(v.price_usd) for v in p.variants}
    audit(db, staff.user, "store.product_update", f"{staff.user.name} updated “{p.title}” ({p.status.value})",
          entity_type="shop_product", entity_id=p.id, meta={"prices_before": before, "prices_after": after}, request=request)
    db.commit()
    db.refresh(p)
    return _product_out(p, staff=True)


@router.post("/products/{product_id}/images", response_model=ProductOut)
async def upload_image(product_id: int, request: Request, file: UploadFile = File(...),
                       staff: Staff = Depends(require("products.edit")), db: Session = Depends(get_db)) -> ProductOut:
    p = _product_or_404(db, product_id)
    if len(p.images) >= 12:
        raise HTTPException(status.HTTP_409_CONFLICT, "A product can have up to 12 photos.")
    data = await file.read(IMAGE_MAX_BYTES + 1)
    if len(data) > IMAGE_MAX_BYTES:
        raise HTTPException(status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, "Please upload a photo under 3 MB.")
    content_type = next((t for sig, t in _IMAGE_SIGNATURES.items() if data.startswith(sig)), None)
    if content_type == "image/webp" and data[8:12] != b"WEBP":
        content_type = None
    if content_type is None:
        raise HTTPException(status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, "Upload a JPEG, PNG or WebP photo.")
    sort = max((i.sort for i in p.images), default=-1) + 1
    db.add(ProductImage(product_id=p.id, content_type=content_type, data=data, alt=p.title, sort=sort))
    audit(db, staff.user, "store.image_add", f"{staff.user.name} added a photo to “{p.title}”",
          entity_type="shop_product", entity_id=p.id, request=request)
    db.commit()
    db.refresh(p)
    return _product_out(p, staff=True)


class ImageOrderIn(ApiModel):
    image_ids: list[int] = Field(max_length=12)


@router.put("/products/{product_id}/images", response_model=ProductOut)
def reorder_images(product_id: int, payload: ImageOrderIn, _: Staff = Depends(require("products.edit")),
                   db: Session = Depends(get_db)) -> ProductOut:
    p = _product_or_404(db, product_id)
    by_id = {i.id: i for i in p.images}
    if set(payload.image_ids) != set(by_id):
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_ENTITY, "Send every photo of this product, in the new order.")
    for n, image_id in enumerate(payload.image_ids):
        by_id[image_id].sort = n
    db.commit()
    db.refresh(p)
    return _product_out(p, staff=True)


@router.delete("/images/{image_id}", response_model=ProductOut)
def delete_image(image_id: int, request: Request, staff: Staff = Depends(require("products.edit")),
                 db: Session = Depends(get_db)) -> ProductOut:
    img = db.get(ProductImage, image_id)
    if img is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Image not found.")
    p = _product_or_404(db, img.product_id)
    db.delete(img)
    audit(db, staff.user, "store.image_delete", f"{staff.user.name} removed a photo from “{p.title}”",
          entity_type="shop_product", entity_id=p.id, request=request)
    db.commit()
    db.refresh(p)
    return _product_out(p, staff=True)


@router.get("/images/{image_id}")
def admin_image(image_id: int, _: Staff = Depends(require("products.view")), db: Session = Depends(get_db)) -> Response:
    img = db.get(ProductImage, image_id)
    if img is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Image not found.")
    return _image_response(img, public=False)


class ShippingIn(ApiModel):
    mongolia: Price | None = None
    asia: Price | None = None
    world: Price | None = None


@router.get("/shipping", response_model=ShippingOut)
def admin_shipping(_: Staff = Depends(require("products.view")), db: Session = Depends(get_db)) -> ShippingOut:
    return ShippingOut(rates=_rates(db), asia_countries=sorted(ASIA))


@router.put("/shipping", response_model=ShippingOut)
def set_shipping(payload: ShippingIn, request: Request, staff: Staff = Depends(require("products.edit")),
                 db: Session = Depends(get_db)) -> ShippingOut:
    for zone in ZONES:
        value = getattr(payload, zone)
        row = db.get(ShippingRate, zone)
        if value is None:
            if row is not None:
                db.delete(row)  # no rate = we don't ship there
        elif row is None:
            db.add(ShippingRate(zone=zone, price_usd=value))
        else:
            row.price_usd = value
    audit(db, staff.user, "store.shipping", f"{staff.user.name} set shipping rates: "
          + ", ".join(f"{z} {getattr(payload, z) or 'off'}" for z in ZONES), entity_type="shop_shipping", request=request)
    db.commit()
    return ShippingOut(rates=_rates(db), asia_countries=sorted(ASIA))


class AdminOrderOut(PublicOrderOut):
    id: int
    email: str
    phone: str | None = None
    address_line1: str
    address_line2: str | None = None
    city: str
    region: str | None = None
    postcode: str | None = None
    notes: str | None = None
    staff_note: str | None = None
    paid_at: UtcDatetime | None = None
    shipped_at: UtcDatetime | None = None
    next_statuses: list[OrderStatus]


def _admin_order(o: ShopOrder) -> AdminOrderOut:
    base = _public_order(o).model_dump()
    base["bank"] = None
    return AdminOrderOut(
        **base, id=o.id, email=o.email, phone=o.phone, address_line1=o.address_line1, address_line2=o.address_line2,
        city=o.city, region=o.region, postcode=o.postcode, notes=o.notes, staff_note=o.staff_note, paid_at=o.paid_at,
        shipped_at=o.shipped_at, next_statuses=list(TRANSITIONS[o.status]),
    )


@router.get("/orders", response_model=list[AdminOrderOut])
def admin_orders(status_filter: Annotated[OrderStatus | None, Query(alias="status")] = None, q: str | None = None,
                 _: Staff = Depends(require("orders.view")), db: Session = Depends(get_db)) -> list[AdminOrderOut]:
    query = select(ShopOrder).order_by(ShopOrder.created_at.desc()).limit(300)
    if status_filter:
        query = query.where(ShopOrder.status == status_filter)
    if q and q.strip():
        like = f"%{q.strip().lower()}%"
        query = query.where(func.lower(ShopOrder.reference).like(like) | func.lower(ShopOrder.email).like(like)
                            | func.lower(ShopOrder.full_name).like(like))
    return [_admin_order(o) for o in db.scalars(query)]


class StatusIn(ApiModel):
    status: OrderStatus
    tracking: Annotated[str, StringConstraints(strip_whitespace=True, max_length=200)] | None = None
    staff_note: Annotated[str, StringConstraints(strip_whitespace=True, max_length=2000)] | None = None


@router.post("/orders/{order_id}/status", response_model=AdminOrderOut)
def set_order_status(order_id: int, payload: StatusIn, request: Request, background: BackgroundTasks,
                     staff: Staff = Depends(require("orders.edit")), db: Session = Depends(get_db)) -> AdminOrderOut:
    o = db.get(ShopOrder, order_id)
    if o is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Order not found.")
    if payload.status not in TRANSITIONS[o.status]:
        raise HTTPException(status.HTTP_409_CONFLICT, f"An order that is {o.status.value.replace('_', ' ')} can't become "
                                                      f"{payload.status.value.replace('_', ' ')}.")
    previous = o.status
    moved = db.execute(update(ShopOrder).where(ShopOrder.id == o.id, ShopOrder.status == previous)
                       .values(status=payload.status, updated_at=utcnow()).execution_options(synchronize_session=False))
    if moved.rowcount != 1:
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, "This order was just changed by someone else. Refresh to see it.")
    db.refresh(o)
    now = utcnow()
    if payload.status == OrderStatus.paid:
        o.paid_at = now
    if payload.status == OrderStatus.shipped:
        o.shipped_at, o.tracking = now, payload.tracking or o.tracking
    if payload.staff_note:
        o.staff_note = payload.staff_note
    if payload.status == OrderStatus.cancelled:
        for item in o.items:  # give reserved stock back
            if item.stock_reserved and item.variant_id:
                db.execute(update(Variant).where(Variant.id == item.variant_id).values(stock=Variant.stock + item.quantity))
                item.stock_reserved = False
    audit(db, staff.user, "store.order_status",
          f"{staff.user.name} moved {o.reference} from {previous.value} to {payload.status.value}",
          entity_type="shop_order", entity_id=o.id, meta={"from": previous.value, "to": payload.status.value}, request=request)
    db.commit()
    db.refresh(o)
    background.add_task(_email_customer_status, o.email, o.full_name, o.reference, o.status, o.tracking)
    return _admin_order(o)

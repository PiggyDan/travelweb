/** STEPPEUM stores (art.steppeum.com, shop.steppeum.com): shared types and image URLs. */

export type StoreKey = "art" | "shop";

export interface ShopVariant {
  id: number;
  label: string;
  priceUsd: string;
  inStock: boolean;
  stock?: number | null;
}

export interface ShopProduct {
  id: number;
  store: StoreKey;
  slug: string;
  title: string;
  category: string | null;
  description: string | null;
  madeToOrder: boolean;
  leadTime: string | null;
  status: "draft" | "active" | "archived";
  imageIds: number[];
  variants: ShopVariant[];
  priceFromUsd: string | null;
}

export interface ShopOrderItem {
  store: StoreKey;
  title: string;
  variantLabel: string;
  unitPriceUsd: string;
  quantity: number;
}

export interface BankDetails {
  currency: string;
  bankName: string | null;
  iban: string | null;
  accountNumber: string | null;
  accountHolder: string | null;
  swift: string | null;
}

export type ShopOrderStatus = "pending_payment" | "paid" | "in_production" | "shipped" | "delivered" | "cancelled";

export interface ShopOrder {
  reference: string;
  accessKey: string;
  status: ShopOrderStatus;
  fullName: string;
  items: ShopOrderItem[];
  subtotalUsd: string;
  shippingUsd: string;
  totalUsd: string;
  country: string;
  tracking: string | null;
  createdAt: string;
  bank: BankDetails | null;
}

export interface ShippingInfo {
  rates: { mongolia: string | null; asia: string | null; world: string | null };
  asiaCountries: string[];
}

/** Product photos are served by the backend (through this site's /api proxy). */
export const imageUrl = (id: number) => `/api/shop/images/${id}`;

export function usd(value: string | number): string {
  const n = typeof value === "string" ? Number(value) : value;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
}

export function zoneFor(country: string, info: ShippingInfo): keyof ShippingInfo["rates"] {
  const code = country.toUpperCase();
  return code === "MN" ? "mongolia" : info.asiaCountries.includes(code) ? "asia" : "world";
}

export const storePath = (store: StoreKey) => (store === "art" ? "/art" : "/shop");

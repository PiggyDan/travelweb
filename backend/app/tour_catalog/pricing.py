"""Price positioning: aim 3-5% below a comparable competitor price, but never below a sustainable price.

    target_3 = reference x 0.97        target_5 = reference x 0.95
    net      = price x (1 - payment_fee% - tax%) - cost
    margin   = net / price
    minimum sustainable price = cost / (1 - payment_fee% - tax% - min_margin%)

Nothing is applied automatically: this only RECOMMENDS. Without a real cost, or without the owner's fee, tax
and margin settings, the status is `cost_unknown` and no profitability is claimed.
"""

import math
from dataclasses import asdict, dataclass
from decimal import ROUND_HALF_UP, Decimal

SETTING_KEYS = ("payment_fee_percent", "tax_percent", "min_margin_percent")


@dataclass
class Settings:
    payment_fee_percent: Decimal | None
    tax_percent: Decimal | None
    min_margin_percent: Decimal | None

    @property
    def complete(self) -> bool:
        return None not in (self.payment_fee_percent, self.tax_percent, self.min_margin_percent)


@dataclass
class TierAnalysis:
    pax_min: int
    pax_max: int
    reference_usd: float | None
    target_3_usd: int | None
    target_5_usd: int | None
    cost_usd: float | None
    min_sustainable_usd: int | None
    recommended_usd: int | None
    sell_usd: float | None
    sell_vs_reference_percent: float | None  # negative = below the reference
    margin_percent: float | None  # of the current selling price, after fees and tax
    status: str  # no_reference | cost_unknown | within_target | above_target_only | cannot_undercut
    note: str

    def as_dict(self) -> dict:
        return asdict(self)


def _whole(x: Decimal) -> int:
    return int(x.quantize(Decimal("1"), rounding=ROUND_HALF_UP))


def margin(price: Decimal, cost: Decimal, s: Settings) -> Decimal:
    keep = 1 - (s.payment_fee_percent + s.tax_percent) / 100
    return (price * keep - cost) / price * 100


def min_sustainable(cost: Decimal, s: Settings) -> int | None:
    share = 1 - (s.payment_fee_percent + s.tax_percent + s.min_margin_percent) / 100
    if share <= 0:
        return None
    return math.ceil(cost / share)


def analyse(pax_min: int, pax_max: int, reference: Decimal | None, cost: Decimal | None, sell: Decimal | None,
            s: Settings) -> TierAnalysis:
    t3 = _whole(reference * Decimal("0.97")) if reference is not None else None
    t5 = _whole(reference * Decimal("0.95")) if reference is not None else None
    known = cost is not None and s.complete
    floor = min_sustainable(cost, s) if known else None
    vs = round(float((sell - reference) / reference * 100), 1) if sell is not None and reference else None
    m = round(float(margin(sell, cost, s)), 1) if known and sell else None
    base = dict(pax_min=pax_min, pax_max=pax_max, reference_usd=float(reference) if reference is not None else None,
                target_3_usd=t3, target_5_usd=t5, cost_usd=float(cost) if cost is not None else None,
                min_sustainable_usd=floor, sell_usd=float(sell) if sell is not None else None,
                sell_vs_reference_percent=vs, margin_percent=m)
    if reference is None:
        return TierAnalysis(**base, recommended_usd=None, status="no_reference",
                            note="No comparable reference price for this group size.")
    if not known:
        missing = "the cost" if cost is None else "the fee, tax and margin settings"
        return TierAnalysis(**base, recommended_usd=None, status="cost_unknown",
                            note=f"Enter {missing} to check whether 3-5% below the reference is profitable.")
    if floor is None:
        return TierAnalysis(**base, recommended_usd=None, status="cannot_undercut",
                            note="Fees, tax and margin settings leave no room for cost.")
    if floor <= t3:
        return TierAnalysis(**base, recommended_usd=t3, status="within_target",
                            note="3% below the reference keeps at least the minimum margin.")
    if floor <= _whole(reference):
        return TierAnalysis(**base, recommended_usd=floor, status="above_target_only",
                            note=f"The minimum sustainable price is ${floor}: below the reference, but not 3-5% below.")
    return TierAnalysis(**base, recommended_usd=floor, status="cannot_undercut",
                        note=f"The minimum sustainable price (${floor}) is above the reference. Do not undercut.")

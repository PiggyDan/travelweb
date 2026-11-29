"""Server-side price list for STEPPEUM Learn courses that can be bought.

Order amounts come from here, never from the browser. Keep in step with learn/src/content (the
frontend shows the same prices). A currency is offered only if its price is listed AND its bank
account is configured (see app/config.py).
"""

from dataclasses import dataclass
from decimal import Decimal


@dataclass(frozen=True)
class CoursePrice:
    slug: str
    title: str
    prices: dict[str, Decimal]


# Proposed launch price: confirm with the owner before taking real payments.
COURSES: dict[str, CoursePrice] = {
    c.slug: c
    for c in [
        CoursePrice(
            "mongolian-for-beginners-a1",
            "Mongolian for Beginners — A1",
            {"USD": Decimal("39.00"), "MNT": Decimal("135000.00")},
        ),
    ]
}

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
    # A bundle: approving its order unlocks every course listed here (and not the bundle slug itself).
    includes: tuple[str, ...] = ()


# Launch prices confirmed by the owner (2026-11-30). Every history course is $15 since 2026-12-03 (it was free).
COURSES: dict[str, CoursePrice] = {
    c.slug: c
    for c in [
        # Every language level is $25; each "all levels" pack $130 (owner, 2026-12-08; Mongolian was $40/$200, English $30/$150, others $39).
        CoursePrice("mongolian-for-beginners-a1", "Mongolian for Beginners — A1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("mongolian-elementary-a2", "Mongolian — Elementary A2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("mongolian-intermediate-b1", "Mongolian — Intermediate B1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("mongolian-upper-intermediate-b2", "Mongolian — Upper intermediate B2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("mongolian-advanced-c1", "Mongolian — Advanced C1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("mongolian-mastery-c2", "Mongolian — Mastery C2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("mongolian-all-levels", "Mongolian, all levels (A1–C2)",
                    {"USD": Decimal("130.00"), "MNT": Decimal("450000.00")},
                    includes=("mongolian-for-beginners-a1", "mongolian-elementary-a2", "mongolian-intermediate-b1",
                              "mongolian-upper-intermediate-b2", "mongolian-advanced-c1", "mongolian-mastery-c2")),
        CoursePrice("traditional-script-first-steps", "Traditional Mongolian Script: First Steps",
                    {"USD": Decimal("20.00"), "MNT": Decimal("69000.00")}),
        CoursePrice("life-in-the-ger", "Life in the Ger: Customs and Etiquette",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("mongolian-music-and-arts", "Mongolian Music: Traditional Instruments",
                    {"USD": Decimal("30.00"), "MNT": Decimal("104000.00")}),
        # Every Mongolian course at once: $80 (owner, 2026-12-08; was $100).
        CoursePrice("all-courses", "Mongolian Courses bundle",
                    {"USD": Decimal("80.00"), "MNT": Decimal("276000.00")},
                    includes=("mongolian-for-beginners-a1", "traditional-script-first-steps", "life-in-the-ger",
                              "mongolian-music-and-arts", "mongolian-history-introduction")),
        # English courses for Mongolian speakers (owner's prices, 2026-12-02).
                CoursePrice("english-for-beginners-a1", "English for Beginners — A1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("english-elementary-a2", "English — Elementary A2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("english-intermediate-b1", "English — Intermediate B1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("english-upper-intermediate-b2", "English — Upper intermediate B2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("english-advanced-c1", "English — Advanced C1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("english-mastery-c2", "English — Mastery C2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("english-all-levels", "English, all levels (A1–C2)",
                    {"USD": Decimal("130.00"), "MNT": Decimal("450000.00")},
                    includes=("english-for-beginners-a1", "english-elementary-a2", "english-intermediate-b1",
                              "english-upper-intermediate-b2", "english-advanced-c1", "english-mastery-c2")),
        CoursePrice("english-speaking-world-culture", "The English-Speaking World: Culture and Customs",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("english-starter", "All English courses",
                    {"USD": Decimal("80.00"), "MNT": Decimal("276000.00")},
                    includes=("english-for-beginners-a1", "english-speaking-world-culture", "british-art-and-music", "story-of-english-introduction")),
        # Chinese, Korean and Russian, same prices as English (owner, 2026-12-02).
        CoursePrice("chinese-for-beginners-a1", "Chinese for Beginners — A1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("chinese-elementary-a2", "Chinese — Elementary A2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("chinese-intermediate-b1", "Chinese — Intermediate B1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("chinese-upper-intermediate-b2", "Chinese — Upper intermediate B2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("chinese-advanced-c1", "Chinese — Advanced C1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("chinese-mastery-c2", "Chinese — Mastery C2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("chinese-all-levels", "Chinese, all levels (A1–C2)",
                    {"USD": Decimal("130.00"), "MNT": Decimal("450000.00")},
                    includes=("chinese-for-beginners-a1", "chinese-elementary-a2", "chinese-intermediate-b1",
                              "chinese-upper-intermediate-b2", "chinese-advanced-c1", "chinese-mastery-c2")),
        CoursePrice("chinese-culture-and-customs", "Chinese Culture and Customs",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("chinese-starter", "All Chinese courses",
                    {"USD": Decimal("80.00"), "MNT": Decimal("276000.00")},
                    includes=("chinese-for-beginners-a1", "chinese-culture-and-customs", "chinese-art", "chinese-history-introduction")),
        CoursePrice("korean-for-beginners-a1", "Korean for Beginners — A1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("korean-culture-and-customs", "Korean Culture and Customs",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("korean-elementary-a2", "Korean — Elementary A2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("korean-intermediate-b1", "Korean — Intermediate B1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("korean-upper-intermediate-b2", "Korean — Upper intermediate B2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("korean-advanced-c1", "Korean — Advanced C1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("korean-mastery-c2", "Korean — Mastery C2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("korean-all-levels", "Korean, all levels (A1–C2)",
                    {"USD": Decimal("130.00"), "MNT": Decimal("450000.00")},
                    includes=("korean-for-beginners-a1", "korean-elementary-a2", "korean-intermediate-b1",
                              "korean-upper-intermediate-b2", "korean-advanced-c1", "korean-mastery-c2")),
        CoursePrice("korean-starter", "All Korean courses",
                    {"USD": Decimal("80.00"), "MNT": Decimal("276000.00")},
                    includes=("korean-for-beginners-a1", "korean-culture-and-customs", "korean-art", "korean-history-introduction")),
        CoursePrice("russian-for-beginners-a1", "Russian for Beginners — A1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("russian-culture-and-customs", "Russian Culture and Customs",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("russian-elementary-a2", "Russian — Elementary A2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("russian-intermediate-b1", "Russian — Intermediate B1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("russian-upper-intermediate-b2", "Russian — Upper intermediate B2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("russian-advanced-c1", "Russian — Advanced C1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("russian-mastery-c2", "Russian — Mastery C2",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("russian-all-levels", "Russian, all levels (A1–C2)",
                    {"USD": Decimal("130.00"), "MNT": Decimal("450000.00")},
                    includes=("russian-for-beginners-a1", "russian-elementary-a2", "russian-intermediate-b1",
                              "russian-upper-intermediate-b2", "russian-advanced-c1", "russian-mastery-c2")),
        CoursePrice("russian-starter", "All Russian courses",
                    {"USD": Decimal("80.00"), "MNT": Decimal("276000.00")},
                    includes=("russian-for-beginners-a1", "russian-culture-and-customs", "russian-art", "russian-history-introduction")),
        # German, Dutch and Spanish, same prices (owner, 2026-12-02).
        CoursePrice("german-for-beginners-a1", "German for Beginners — A1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("german-culture-and-customs", "German Culture and Customs",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("german-starter", "All German courses",
                    {"USD": Decimal("80.00"), "MNT": Decimal("276000.00")},
                    includes=("german-for-beginners-a1", "german-culture-and-customs", "german-art-and-music", "german-history-introduction")),
        CoursePrice("dutch-for-beginners-a1", "Dutch for Beginners — A1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("dutch-culture-and-customs", "Dutch Culture and Customs",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("dutch-starter", "All Dutch courses",
                    {"USD": Decimal("80.00"), "MNT": Decimal("276000.00")},
                    includes=("dutch-for-beginners-a1", "dutch-culture-and-customs", "dutch-art", "dutch-history-introduction")),
        CoursePrice("spanish-for-beginners-a1", "Spanish for Beginners — A1",
                    {"USD": Decimal("25.00"), "MNT": Decimal("87000.00")}),
        CoursePrice("spanish-culture-and-customs", "Spanish Culture and Customs",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("spanish-starter", "All Spanish courses",
                    {"USD": Decimal("80.00"), "MNT": Decimal("276000.00")},
                    includes=("spanish-for-beginners-a1", "spanish-culture-and-customs", "spanish-art", "spanish-history-introduction")),
        # One art course per world language (owner, 2026-12-03): $30 like Mongolian Music. Each language's
        # "-starter" pack (slug kept for old orders) now holds all four courses (A1, culture, art, history): $99 separately, $80 together.
        CoursePrice("british-art-and-music", "British Art, Theatre and Music",
                    {"USD": Decimal("30.00"), "MNT": Decimal("104000.00")}),
        CoursePrice("chinese-art", "Chinese Art: Calligraphy, Painting and Porcelain",
                    {"USD": Decimal("30.00"), "MNT": Decimal("104000.00")}),
        CoursePrice("korean-art", "Korean Art: from Celadon to K-pop",
                    {"USD": Decimal("30.00"), "MNT": Decimal("104000.00")}),
        CoursePrice("russian-art", "Russian Art: Icons, Painting and Ballet",
                    {"USD": Decimal("30.00"), "MNT": Decimal("104000.00")}),
        CoursePrice("german-art-and-music", "German Art and Music",
                    {"USD": Decimal("30.00"), "MNT": Decimal("104000.00")}),
        CoursePrice("dutch-art", "Dutch Art: from Rembrandt to Mondrian",
                    {"USD": Decimal("30.00"), "MNT": Decimal("104000.00")}),
        CoursePrice("spanish-art", "Spanish Art: from Velázquez to Flamenco",
                    {"USD": Decimal("30.00"), "MNT": Decimal("104000.00")}),
        # Every history course, $15 like the culture courses (owner, 2026-12-03). Before that they were free.
        CoursePrice("mongolian-history-introduction", "Mongolian History: An Introduction",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("story-of-english-introduction", "The Story of English: An Introduction",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("chinese-history-introduction", "Chinese History: An Introduction",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("korean-history-introduction", "Korean History: An Introduction",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("russian-history-introduction", "Russian History: An Introduction",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("german-history-introduction", "German History: An Introduction",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("dutch-history-introduction", "Dutch History: An Introduction",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
        CoursePrice("spanish-history-introduction", "Spanish History: An Introduction",
                    {"USD": Decimal("15.00"), "MNT": Decimal("52000.00")}),
    ]
}


def granted_courses(slug: str) -> tuple[str, ...]:
    """The courses an order for `slug` unlocks: the bundle's courses, or the course itself."""
    course = COURSES.get(slug)
    return course.includes if course and course.includes else (slug,)

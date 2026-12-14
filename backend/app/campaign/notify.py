"""Learn & Win emails, in English and Mongolian, sent through the existing Brevo mailer.

Participant emails (entry, exam result, video received, qualification, winner/reserve) go only to that
participant about their own entry. Announcement emails go only to confirmed subscribers (double opt-in)
and always carry an unsubscribe link. No email ever promises a prize, a date or a trip that isn't decided.
Every send runs after the response (BackgroundTasks) so a mail failure never loses a record.
"""

from __future__ import annotations

from datetime import datetime

from app.config import get_settings

FOOTER = {
    "en": "You receive this because of your STEPPEUM Learn & Win entry. Questions: reply through steppeum.com.",
    "mn": "Та STEPPEUM Learn & Win-д оролцож буй тул энэ и-мэйлийг хүлээн авлаа. Асуулт байвал steppeum.com-оор холбогдоно уу.",
}
NOT_A_WIN = {
    "en": "Taking part does not guarantee a prize. Prizes are decided only by the judges' scores under the official rules.",
    "mn": "Оролцох нь шагнал авахыг баталгаажуулахгүй. Шагналыг зөвхөн албан ёсны дүрмийн дагуу шүүгчдийн оноогоор шийднэ.",
}


def lang(locale: str | None) -> str:
    return "mn" if locale == "mn" else "en"


def learn_url(path: str) -> str:
    return get_settings().learn_site_url.rstrip("/") + path


def _day(value: datetime | None, lg: str) -> str:
    if value is None:
        return "—"
    return value.strftime("%Y-%m-%d") if lg == "mn" else value.strftime("%d %b %Y")


# --- participant emails ------------------------------------------------------------------------------


def entry_received(name: str, locale: str, *, pass_percent: int, min_s: int, max_s: int, video_deadline: datetime | None):
    lg = lang(locale)
    first = (name or "").split()[0] if name else ""
    if lg == "mn":
        return ("STEPPEUM Learn & Win: таны бүртгэл баталгаажлаа", [
            f"Сайн байна уу, {first}!",
            "Та STEPPEUM Learn & Win-д амжилттай бүртгүүллээ.",
            f"Эрх авахын тулд: худалдан авалт тань баталгаажих, курсээ дуусгаж эцсийн шалгалтад {pass_percent}%-иас дээш оноо авах, "
            f"{min_s}–{max_s} секундын видеогоо {_day(video_deadline, lg)}-ний дотор илгээх шаардлагатай.",
            "Явцаа хянах самбараасаа харах боломжтой.",
            NOT_A_WIN[lg],
        ], ("Миний явц", learn_url("/mn/dashboard/learn-and-win")))
    return ("STEPPEUM Learn & Win: you're registered", [
        f"Hello {first},",
        "You are registered for STEPPEUM Learn & Win.",
        f"To qualify: your purchase must be verified, you finish your course and score at least {pass_percent}% in the final exam, "
        f"and you upload a {min_s}–{max_s} second video by {_day(video_deadline, lg)}.",
        "You can follow every step in your dashboard.",
        NOT_A_WIN[lg],
    ], ("My progress", learn_url("/en/dashboard/learn-and-win")))


def exam_result(name: str, locale: str, *, course: str, score: int, max_score: int, passed: bool, pass_percent: int):
    lg = lang(locale)
    pct = round(100 * score / max_score) if max_score else 0
    if lg == "mn":
        body = ([f"Баяр хүргэе! Та {course} шалгалтад {pct}% ({score}/{max_score}) авч тэнцлээ."] if passed else
                [f"Та {course} шалгалтад {pct}% ({score}/{max_score}) авлаа. Тэнцэх босго {pass_percent}%.",
                 "Үлдсэн оролдлого байгаа бол дахин өгч болно."])
        return (f"Шалгалтын дүн: {course}", [f"Сайн байна уу, {name.split()[0] if name else ''}!", *body],
                ("Миний явц", learn_url("/mn/dashboard/learn-and-win")))
    body = ([f"Well done: you passed the {course} exam with {pct}% ({score}/{max_score})."] if passed else
            [f"You scored {pct}% ({score}/{max_score}) in the {course} exam. The pass mark is {pass_percent}%.",
             "If you have attempts left, you can try again."])
    return (f"Your exam result: {course}", [f"Hello {name.split()[0] if name else ''},", *body],
            ("My progress", learn_url("/en/dashboard/learn-and-win")))


def video_received(name: str, locale: str, *, qualified: bool):
    lg = lang(locale)
    if lg == "mn":
        return ("Таны видеог хүлээн авлаа", [
            f"Сайн байна уу, {name.split()[0] if name else ''}!",
            "Таны видео амжилттай хадгалагдаж, урт, формат нь шалгагдлаа.",
            "Та бүх шаардлагыг хангаж, шүүлтэд оролцох эрхтэй боллоо." if qualified else
            "Шүүлтэд оролцохын тулд бусад алхмуудаа хянах самбараасаа шалгана уу.",
            NOT_A_WIN[lg],
        ], ("Миний явц", learn_url("/mn/dashboard/learn-and-win")))
    return ("We received your video", [
        f"Hello {name.split()[0] if name else ''},",
        "Your video is stored securely and its length and format were checked.",
        "You now meet every requirement and your entry will be judged." if qualified else
        "Check your dashboard for any remaining steps before judging.",
        NOT_A_WIN[lg],
    ], ("My progress", learn_url("/en/dashboard/learn-and-win")))


def winner_contact(name: str, locale: str, *, position: int, prize_title: str, due: datetime | None):
    lg = lang(locale)
    if lg == "mn":
        return (f"STEPPEUM Learn & Win: та {position}-р байрын шагналд урьдчилсан байдлаар шалгарлаа", [
            f"Сайн байна уу, {name.split()[0] if name else ''}!",
            f"Шүүгчдийн онооны дагуу та {position}-р байр буюу «{prize_title}» шагналд урьдчилсан байдлаар шалгарлаа.",
            "Энэ нь эцсийн шийдвэр биш: таны нас, улс, бүртгэл болон албан ёсны дүрмийн бусад нөхцөлийг шалгасны дараа баталгаажна.",
            f"Шагналаа хүлээн авах эсэхээ {_day(due, lg)}-ний дотор энэ и-мэйлд хариулж мэдэгдэнэ үү. "
            "Хугацаандаа хариу өгөхгүй бол шагналыг нөөц оролцогчид шилжүүлж болно.",
        ], None)
    return (f"STEPPEUM Learn & Win: you are the provisional winner of prize {position}", [
        f"Hello {name.split()[0] if name else ''},",
        f"Based on the judges' scores you are the provisional winner of prize {position}: {prize_title}.",
        "This is not final yet: we must first verify your age, country, entry and the other conditions in the official rules.",
        f"Please reply to this email by {_day(due, lg)} to say whether you accept the prize. "
        "Without a reply in time the prize may pass to a reserve.",
    ], None)


def reserve_notice(name: str, locale: str, *, rank: int):
    lg = lang(locale)
    if lg == "mn":
        return ("STEPPEUM Learn & Win: та нөөц оролцогчоор шалгарлаа", [
            f"Сайн байна уу, {name.split()[0] if name else ''}!",
            f"Шүүгчдийн оноогоор та {rank}-р байр эзэлж, нөөц оролцогч боллоо.",
            "Шагналт оролцогч шагналаас татгалзах эсвэл шаардлага хангахгүй бол бид тантай холбогдоно. Одоогоор шагнал олгогдоогүй.",
        ], None)
    return ("STEPPEUM Learn & Win: you are a reserve", [
        f"Hello {name.split()[0] if name else ''},",
        f"The judges' scores place you at rank {rank}, which makes you a reserve.",
        "We will contact you only if a winner declines or is not eligible. No prize has been awarded to you at this stage.",
    ], None)


# --- announcements (opt-in only) ---------------------------------------------------------------------


def confirm_subscription(locale: str, token: str):
    lg = lang(locale)
    url = learn_url(f"/{lg}/learn-and-win/subscribe?token={token}")
    if lg == "mn":
        return ("STEPPEUM Learn & Win: бүртгэлээ баталгаажуулна уу", [
            "Та STEPPEUM Learn & Win-ийн мэдээг и-мэйлээр авахыг хүссэн байна.",
            "Доорх товчийг дарж баталгаажуулна уу. Хэрэв та хүсээгүй бол энэ и-мэйлийг үл тоомсорлоно уу: бид танд дахин бичихгүй.",
        ], ("Баталгаажуулах", url), "Та хүсэлт илгээсэн тул энэ нэг удаагийн и-мэйлийг хүлээн авлаа.")
    return ("Confirm your STEPPEUM Learn & Win updates", [
        "You asked to receive news about STEPPEUM Learn & Win by email.",
        "Please confirm with the button below. If this wasn't you, ignore this email and we won't write again.",
    ], ("Confirm", url), "You receive this one-time email because someone entered this address on learn.steppeum.com.")


def launch_announcement(locale: str, token: str):
    lg = lang(locale)
    unsub = learn_url(f"/{lg}/learn-and-win/subscribe?token={token}&unsubscribe=1")
    if lg == "mn":
        return ("STEPPEUM Learn & Win нээгдлээ", [
            "STEPPEUM Learn & Win-д бүртгэл нээгдлээ.",
            "Хэл сурах эрхтэй багцаа худалдан авч, курсээ дуусгаад шалгалтаа өгч, богино видео илгээгээрэй. "
            "Шүүгчдийн оноогоор шалгарсан гурван оролцогч Монгол руу аялах шагнал хүртэнэ.",
            "Нөхцөл, хугацаа, эрхтэй улс орнууд болон шагналын дэлгэрэнгүйг албан ёсны дүрмээс уншина уу.",
            NOT_A_WIN[lg],
        ], ("Дэлгэрэнгүй", learn_url("/mn/learn-and-win")),
            f"Та энэ мэдээг авахыг баталгаажуулсан. Цуцлах: {unsub}")
    return ("STEPPEUM Learn & Win is open", [
        "Entries for STEPPEUM Learn & Win are now open.",
        "Buy an eligible language course, finish it, pass the final exam and send a short video. "
        "The three highest-scoring entries, as judged, win a trip to Mongolia.",
        "Read the official rules for the conditions, deadlines, eligible countries and prize details.",
        NOT_A_WIN[lg],
    ], ("Learn more", learn_url("/en/learn-and-win")),
        f"You confirmed you want these updates. Unsubscribe: {unsub}")


# --- sending -----------------------------------------------------------------------------------------


def send(to_email: str, to_name: str, locale: str, message: tuple, *, tag: str = "campaign") -> bool:
    from app.mailer import send_email

    subject, paragraphs, button = message[0], message[1], message[2]
    footer = message[3] if len(message) > 3 else FOOTER[lang(locale)]
    return send_email(to_email, to_name or to_email, subject, paragraphs, button=button, footer=footer, tag=tag)

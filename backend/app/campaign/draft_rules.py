"""Draft official rules for Learn & Win 2027 (English + Mongolian), for owner and legal review.

Storing a rules version never approves it: the campaign's rules_version link and the 'official_rules',
'privacy_consent' and 'legal_review' gates are separate owner actions. Everything not decided yet is
marked «OWNER DECISION» in the text; no date, country, value or supplier is invented here.

    python -m app.campaign.draft_rules --owner-id 2            # dry run: shows what would be stored
    python -m app.campaign.draft_rules --owner-id 2 --apply    # stores version DRAFT_VERSION (insert-only)
"""

from __future__ import annotations

import argparse

DRAFT_VERSION = "2027-draft-3"

BODY_EN = """STEPPEUM LEARN & WIN 2027 — OFFICIAL RULES (DRAFT {version}, NOT YET APPROVED)

This draft has not been approved and has not had a legal review. It does not take effect until the
organiser publishes an approved version on learn.steppeum.com. Items marked «OWNER DECISION» are not decided.

1. ORGANISER
Learn & Win 2027 ("the Competition") is organised by STEPPEUM («OWNER DECISION: registered legal name,
registration number and address of the organising company»), Ulaanbaatar, Mongolia ("we", "us").

2. WHAT THE COMPETITION IS
The Competition is a competition of skill. Prizes are awarded only on the scores given by a judging panel
to the videos of qualified entrants under section 8. There is no draw and no element of chance.

3. WHO CAN ENTER
3.1 You must be at least 18 years old on the day you enter. (Proposed: adults only, so no parental
    consent process is needed. «OWNER DECISION: confirm 18+».)
3.2 The Competition is open worldwide, except to residents of: countries under comprehensive international
    sanctions (North Korea, Iran, Syria and Cuba); and Italy, Brazil and the Canadian province of Quebec,
    where prize competitions need a licence, registration or authorisation we have not obtained. You must
    live in an eligible country when you enter; the Competition page lists them. The Competition is void
    where prohibited by law.
3.3 Employees, contractors and judges of STEPPEUM, their immediate families and members of their
    households may not enter.
3.4 One entry per person. Entries made through several accounts, false details or automated means are
    disqualified.

4. HOW TO TAKE PART
4.1 Create a free STEPPEUM Learn account and register for the Competition on the Competition page,
    giving your country of residence and date of birth and accepting these rules and the privacy notice.
4.2 Buy one of the eligible courses or bundles listed on the Competition page during the enrolment
    period. Card payments count from the time the card processor confirms them; bank transfers count from
    the time our bank records the money as received. Refunded, charged-back or disputed payments do not count.
4.3 Pass the final exam of the eligible course with at least {pass_percent}%. The exam is taken online, is
    timed and has a limited number of attempts shown before you start. Answers are marked by our server.
4.4 Upload one video of {min_s} to {max_s} seconds (MP4 or MOV) in which you speak in the language you studied
    and talk about Mongolia or what you learned. It must be your own work, show you speaking, and must not
    include other people without their permission, music or images you have no right to use, or anything
    unlawful, hateful or sexual.
4.5 Enrolment is open from 20 December 2026 00:00 to 4 January 2027 23:59. The learning and qualification
    period runs until 15 February 2027: the final exam must be passed and the video uploaded by 15 February
    2027 23:59. Judging and verification take place from 16 to 25 February 2027. All times are Ulaanbaatar
    time (UTC+8).

5. COST
Buying an eligible course is a condition of entry. The course is a normal purchase with its normal content;
you pay nothing extra to enter. The course price is not refunded because you do not win.
«LEGAL REVIEW REQUIRED: whether a purchase-required competition of skill is permitted in each eligible country.»

6. PRIZES
Three prizes are offered, one for each of the three highest-ranked qualified entrants. Each of the three
winners receives one Mongolia group-tour prize package. The package is intended to include: international
return economy-class airfare; accommodation; a guided Mongolia group tour; selected meals; selected cultural
experiences; and a Mongolian gift package valued at USD 200. The three winners travel together on one shared
group tour, subject to the final itinerary and supplier availability. The total value of all three prizes
will not exceed USD 6,000. Travel dates, the itinerary and exactly what is included are confirmed in writing
to each winner before travel. «OWNER DECISION: travel period and departure airports covered.»
6.1 Participation reward: every qualified entrant who does not win a prize receives a 20% discount on one
    Steppeum Learn course in a different language from the one they studied for the Competition, valid
    «OWNER DECISION: validity period» after the winners are announced. It cannot be exchanged for cash.
Unless the prize description says otherwise: travel must be taken within the period stated in the prize
description; the winner is responsible for passports, visas, travel insurance and personal expenses;
prizes cannot be exchanged for cash or transferred; we may substitute a prize of equal or greater value if
a component becomes unavailable for reasons outside our control.

7. QUALIFICATION CHECK
An entry is "qualified" only when our records show: a verified eligible purchase in the enrolment period,
a passed final exam, a valid video before the deadline, and the required consents. Progress reported by
your browser is not proof of learning and is not used for qualification.

8. JUDGING
8.1 A panel of three judges and at least one reserve judge, each of whom has signed a conflict-of-interest
    declaration, scores every qualified video. Judges do not see entrants' names, emails or other identifying
    details beyond what appears in the video.
8.2 Criteria (0–100 each): language accuracy for the level studied, pronunciation, creativity, and
    cultural curiosity. The weights are shown on the Competition page before entries open.
8.3 Scores are final once given and cannot be changed by staff. A judge with a conflict must recuse; a
    reserve judge then scores instead.
8.4 Ties are broken by the language accuracy score, then pronunciation, then a score from a reserve judge.

9. WINNERS
9.1 The three highest-ranked qualified entrants are provisional winners; the next ranked entrants are reserves.
9.2 We contact provisional winners by the email on their account. A winner must reply within 14 days
    and pass verification of identity, age, country of residence and entry. Otherwise the prize passes to
    the highest-ranked reserve.
9.3 Winners are announced on the Competition page on 1 March 2027. We publish only the first name
    and country of winners who agreed to publicity; otherwise only the country.

10. VIDEOS AND YOUR RIGHTS
You keep ownership of your video. By uploading it you allow STEPPEUM to store it and show it to the judges
and to staff who check entries, for the purposes of the Competition only. We publish or share a video
publicly only if you separately agree to publicity, and you can withdraw that agreement at any time for
future use.

11. PRIVACY NOTICE
11.1 We process: your account details (name, email), country of residence, date of birth, purchase and
     payment records, exam answers and results, your video and its technical details, consents, and records
     of judging. We use them to run the Competition, check eligibility, prevent fraud, award prizes and meet
     legal obligations.
11.2 Videos are kept in private storage, are never publicly linked, and are viewable only through
     short-lived signed links by judges and authorised staff. Every view is recorded.
11.3 Retention: videos of entrants who do not win are deleted within 90 days after the winners are
     announced; winners' records are kept for as long as needed to arrange the prize and meet accounting
     and legal obligations. «OWNER DECISION: confirm periods.»
11.4 You can ask to see, correct or delete your data, or withdraw from the Competition, through
     steppeum.com. Withdrawing ends your entry.
11.5 Email providers and storage providers we use: Brevo (email), Cloudflare R2 (video storage), and our
     payment processors. «LEGAL REVIEW: data transfer wording for entrants' countries.»

12. FAIRNESS AND DISQUALIFICATION
We may disqualify entries that break these rules, use another person's work, use AI or editing to fake the
speaker's own speech, or try to interfere with the exam, the judging or other entrants. Disqualification
decisions are recorded and can be disputed once through steppeum.com within 14 days.

13. CHANGES AND CANCELLATION
We change these rules only by publishing a new version; changes never apply retroactively against
entrants. If the Competition must be suspended or cancelled for reasons outside our control, we announce it
on the Competition page. «LEGAL REVIEW: what entrants receive if the Competition is cancelled.»

14. LIABILITY AND LAW
Nothing in these rules limits rights you have by law. These rules are governed by the laws of Mongolia.
«LEGAL REVIEW REQUIRED.»

15. CONTACT
Questions about the Competition: through steppeum.com. «OWNER DECISION: contact email for the Competition.»
"""

BODY_MN = """STEPPEUM LEARN & WIN 2027 — АЛБАН ЁСНЫ ДҮРЭМ (ТӨСӨЛ {version}, ХАРААХАН БАТЛАГДААГҮЙ)

Энэ төсөл батлагдаагүй бөгөөд хуулийн хяналт хийгдээгүй. Зохион байгуулагч батлагдсан хувилбарыг
learn.steppeum.com дээр нийтэлтэл хүчин төгөлдөр болохгүй. «ЭЗНИЙ ШИЙДВЭР» гэж тэмдэглэсэн зүйлс шийдэгдээгүй.

1. ЗОХИОН БАЙГУУЛАГЧ
Learn & Win 2027 («Тэмцээн»)-ийг STEPPEUM («ЭЗНИЙ ШИЙДВЭР: компанийн бүртгэлтэй нэр, регистрийн дугаар,
хаяг»), Улаанбаатар, Монгол Улс («бид») зохион байгуулна.

2. ТЭМЦЭЭНИЙ МӨН ЧАНАР
Энэ бол ур чадварын тэмцээн. Шагналыг зөвхөн 8-р зүйлийн дагуу шүүгчдийн зөвлөл эрх авсан оролцогчдын
видеонд өгсөн оноогоор олгоно. Сугалаа, азын элемент байхгүй.

3. ХЭН ОРОЛЦОХ ВЭ
3.1 Бүртгүүлэх өдөр 18 нас хүрсэн байх. (Санал: зөвхөн насанд хүрэгчид. «ЭЗНИЙ ШИЙДВЭР: 18+ эсэхийг батлах».)
3.2 Тэмцээн дэлхий даяар нээлттэй. Дараах газрын оршин суугчид оролцох эрхгүй: олон улсын бүрэн хориг
    арга хэмжээнд байгаа улсууд (Хойд Солонгос, Иран, Сири, Куба); мөн шагналт тэмцээнд бидний аваагүй
    тусгай зөвшөөрөл, бүртгэл шаарддаг Итали, Бразил, Канадын Квебек муж. Бүртгүүлэх үедээ эрхтэй улсад
    оршин суудаг байх ёстой; жагсаалтыг Тэмцээний хуудсанд нийтэлнэ. Хуулиар хориглосон газарт Тэмцээн
    хүчингүй.
3.3 STEPPEUM-ийн ажилтан, гэрээт ажилтан, шүүгчид болон тэдний гэр бүлийн гишүүд оролцох эрхгүй.
3.4 Нэг хүн нэг удаа оролцоно. Олон бүртгэл, худал мэдээлэл, автомат хэрэгслээр оролцвол хасагдана.

4. ХЭРХЭН ОРОЛЦОХ ВЭ
4.1 STEPPEUM Learn-д үнэгүй бүртгэл үүсгэж, Тэмцээний хуудсанд оршин суугаа улс, төрсөн огноогоо
    оруулан энэ дүрэм болон нууцлалын мэдэгдлийг хүлээн зөвшөөрч бүртгүүлнэ.
4.2 Бүртгэлийн хугацаанд Тэмцээний хуудсанд жагсаасан эрхтэй курс эсвэл багцыг худалдан авна. Картын
    төлбөрийг картын үйлчилгээ баталгаажуулсан цагаас, банкны шилжүүлгийг манай банк хүлээн авсан цагаас
    тооцно. Буцаагдсан, маргаантай төлбөр тооцогдохгүй.
4.3 Эрхтэй курсийн эцсийн шалгалтад {pass_percent}%-иас дээш оноо авна. Шалгалт онлайн, хугацаатай,
    оролдлогын тоо хязгаартай; хариултыг манай сервер шалгана.
4.4 Сурсан хэлээрээ Монголын тухай эсвэл юу сурснаа ярьсан {min_s}–{max_s} секундын нэг видео (MP4 эсвэл MOV)
    илгээнэ. Видео нь таны өөрийн бүтээл байх, таныг ярьж буйг харуулах; бусдыг зөвшөөрөлгүйгээр, эрхгүй
    хөгжим, зураг, хууль бус, үзэн ядалт, бэлгийн агуулга оруулж болохгүй.
4.5 Бүртгэл 2026 оны 12-р сарын 20-ны 00:00-аас 2027 оны 1-р сарын 4-ний 23:59 хүртэл нээлттэй. Суралцах,
    эрх авах хугацаа 2027 оны 2-р сарын 15 хүртэл: эцсийн шалгалтад тэнцэж, видеогоо 2027 оны 2-р сарын
    15-ны 23:59-өөс өмнө илгээнэ. Шүүлт, шалгалт 2027 оны 2-р сарын 16-25-нд явагдана. Бүх цаг
    Улаанбаатарын цагаар (UTC+8).

5. ЗАРДАЛ
Эрхтэй курс худалдан авах нь оролцох нөхцөл. Курс нь ердийн худалдан авалт бөгөөд оролцохын тулд нэмэлт
төлбөр төлөхгүй. Шагнал авахгүй бол курсийн төлбөр буцаагдахгүй.
«ХУУЛИЙН ХЯНАЛТ ШААРДЛАГАТАЙ: худалдан авалт шаардсан ур чадварын тэмцээн эрхтэй улс бүрт зөвшөөрөгдөх эсэх.»

6. ШАГНАЛ
Хамгийн өндөр байр эзэлсэн гурван эрхтэй оролцогч тус бүрт нэг шагнал олгоно. Гурван ялагч тус бүр Монголд
аялах нэг бүлгийн аяллын шагнал авна. Шагналд багтахаар төлөвлөж буй зүйлс: олон улсын хоёр талын эконом
ангиллын нислэг; байр; хөтөчтэй бүлгийн аялал; сонгосон хоол; сонгосон соёлын арга хэмжээ; 200 ам.долларын
үнэ бүхий монгол бэлгийн багц. Гурван ялагч эцсийн маршрут, нийлүүлэгчийн боломжоос хамааран нэг бүлгийн
аялалд хамт оролцоно. Гурван шагналын нийт үнэ 6,000 ам.доллараас хэтрэхгүй. Аяллын огноо, маршрут, яг юу
багтахыг аяллаас өмнө ялагч бүрт бичгээр баталгаажуулна. «ЭЗНИЙ ШИЙДВЭР: аяллын хугацаа, хамрах нисэх буудал.»
6.1 Оролцсоны урамшуулал: шагнал аваагүй эрх авсан оролцогч бүр Тэмцээнд суралцсанаас өөр хэлний Steppeum
    Learn-ийн нэг курсэд 20% хөнгөлөлт авна. Ялагчдыг зарласнаас хойш «ЭЗНИЙ ШИЙДВЭР: хүчинтэй хугацаа»
    хүчинтэй. Бэлэн мөнгөөр солихгүй.
Шагналын тайлбарт өөрөөр заагаагүй бол: аяллыг заасан хугацаанд хийнэ; паспорт, виз, аяллын даатгал,
хувийн зардлыг ялагч хариуцна; шагналыг бэлэн мөнгөөр солих, бусдад шилжүүлэх боломжгүй; бидний хяналтаас
гадуурх шалтгаанаар бүрэлдэхүүн боломжгүй болбол ижил буюу илүү үнэ цэнэтэйгээр сольж болно.

7. ЭРХ АВАХ ШАЛГАЛТ
Манай бүртгэлд: бүртгэлийн хугацаанд баталгаажсан эрхтэй худалдан авалт, тэнцсэн эцсийн шалгалт,
хугацаандаа илгээсэн хүчинтэй видео, шаардлагатай зөвшөөрлүүд байвал л «эрх авсан» гэж тооцно. Хөтчөөс
мэдээлсэн явц нь суралцсаны нотолгоо биш тул тооцохгүй.

8. ШҮҮЛТ
8.1 Ашиг сонирхлын зөрчилгүй гэдгээ мэдүүлж гарын үсэг зурсан гурван шүүгч, дор хаяж нэг нөөц шүүгч
    эрх авсан бүх видеог дүгнэнэ. Шүүгчид оролцогчийн нэр, и-мэйл зэрэг мэдээллийг харахгүй.
8.2 Шалгуур (тус бүр 0–100): сурсан түвшиндээ тохирох хэлний зөв байдал, дуудлага, бүтээлч байдал,
    соёлын сониуч зан. Жинг бүртгэл нээгдэхээс өмнө Тэмцээний хуудсанд зарлана.
8.3 Өгсөн оноо эцсийнх бөгөөд ажилтнууд өөрчлөх боломжгүй. Зөрчилтэй шүүгч татгалзаж, нөөц шүүгч оронд нь дүгнэнэ.
8.4 Тэнцсэн тохиолдолд хэлний зөв байдлын оноо, дараа нь дуудлага, дараа нь нөөц шүүгчийн оноогоор шийднэ.

9. ЯЛАГЧИД
9.1 Хамгийн өндөр байр эзэлсэн гурван эрхтэй оролцогч урьдчилсан ялагч, дараагийнх нь нөөц болно.
9.2 Урьдчилсан ялагчтай бүртгэлийн и-мэйлээр холбогдоно. Ялагч 14 хоногийн дотор хариулж, хэн болох,
    нас, оршин суугаа улс, оролцоог шалгуулна. Эс бөгөөс шагнал хамгийн өндөр байртай нөөцөд шилжинэ.
9.3 Ялагчдыг 2027 оны 3-р сарын 1-нд Тэмцээний хуудсанд зарлана. Олон нийтэд зарлахыг зөвшөөрсөн бол
    нэр, улсыг, эс бөгөөс зөвхөн улсыг нийтэлнэ.

10. ВИДЕО БА ТАНЫ ЭРХ
Видеоны өмчлөгч нь та хэвээр байна. Илгээснээр STEPPEUM-д видеог хадгалж, зөвхөн Тэмцээний зорилгоор
шүүгчид болон оролцоог шалгах ажилтнуудад үзүүлэх зөвшөөрөл өгнө. Та тусад нь зөвшөөрсөн тохиолдолд л
видеог олон нийтэд нийтэлнэ; энэ зөвшөөрлөө хүссэн үедээ цуцалж болно.

11. НУУЦЛАЛЫН МЭДЭГДЭЛ
11.1 Бид таны бүртгэлийн мэдээлэл (нэр, и-мэйл), оршин суугаа улс, төрсөн огноо, худалдан авалт ба
     төлбөрийн бүртгэл, шалгалтын хариулт ба дүн, видео ба түүний техникийн мэдээлэл, зөвшөөрөл, шүүлтийн
     бүртгэлийг Тэмцээнийг зохион байгуулах, эрхийг шалгах, залилангаас сэргийлэх, шагнал олгох, хуулийн
     үүргээ биелүүлэх зорилгоор боловсруулна.
11.2 Видеог хаалттай хадгалалтад хадгалж, олон нийтэд холбоос өгөхгүй; зөвхөн шүүгч, эрх бүхий ажилтан
     богино хугацааны гарын үсэгтэй холбоосоор үзнэ. Үзсэн бүрийг бүртгэнэ.
11.3 Хадгалах хугацаа: ялагч болоогүй оролцогчдын видеог ялагчдыг зарласнаас хойш 90 хоногийн дотор
     устгана; ялагчдын мэдээллийг шагнал олгох, нягтлан бодох болон хуулийн үүрэгт шаардлагатай хугацаанд
     хадгална. «ЭЗНИЙ ШИЙДВЭР: хугацааг батлах.»
11.4 Та өөрийн мэдээллийг харах, засах, устгуулах, Тэмцээнээс гарах хүсэлтээ steppeum.com-оор илгээж
     болно. Гарвал оролцоо тань дуусна.
11.5 Бидний ашигладаг үйлчилгээ: Brevo (и-мэйл), Cloudflare R2 (видео хадгалалт), төлбөрийн үйлчилгээ
     үзүүлэгчид. «ХУУЛИЙН ХЯНАЛТ: оролцогчдын улсад мэдээлэл дамжуулах тухай заалт.»

12. ШУДАРГА БАЙДАЛ БА ХАСАЛТ
Дүрэм зөрчсөн, бусдын бүтээл ашигласан, ярьж буй хүний яриаг хиймэл оюун ухаан, засвараар хуурамчаар
бүтээсэн, шалгалт, шүүлт, бусад оролцогчид саад учруулахыг оролдсон оролцоог хасаж болно. Хасах шийдвэрийг
бүртгэх бөгөөд 14 хоногийн дотор steppeum.com-оор нэг удаа гомдол гаргаж болно.

13. ӨӨРЧЛӨЛТ БА ЦУЦЛАЛТ
Дүрмийг зөвхөн шинэ хувилбар нийтлэх замаар өөрчилнө; өөрчлөлт оролцогчдын хохиролд өмнөх үйлдэлд хамаарахгүй.
Бидний хяналтаас гадуурх шалтгаанаар Тэмцээнийг түр зогсоох, цуцлах бол Тэмцээний хуудсанд зарлана.
«ХУУЛИЙН ХЯНАЛТ: цуцлагдвал оролцогчид юу авах.»

14. ХАРИУЦЛАГА БА ХУУЛЬ
Энэ дүрэм таны хуулиар олгогдсон эрхийг хязгаарлахгүй. Монгол Улсын хуулиар зохицуулна. «ХУУЛИЙН ХЯНАЛТ ШААРДЛАГАТАЙ.»

15. ХОЛБОО БАРИХ
Тэмцээний талаарх асуулт: steppeum.com-оор. «ЭЗНИЙ ШИЙДВЭР: Тэмцээний холбоо барих и-мэйл.»
"""


def bodies(pass_percent: int, min_s: int, max_s: int) -> tuple[str, str]:
    values = {"version": DRAFT_VERSION, "pass_percent": pass_percent, "min_s": min_s, "max_s": max_s}
    return BODY_EN.format(**values), BODY_MN.format(**values)


FINAL_VERSION = "2027-2"  # 2027-1 said 20 Dec; owner opened entries on 14 Dec 2026
CONTACT = "odolgion222@gmail.com"  # already published in the Learn site footer

# The owner's 2026-12-14 decisions and launch defaults, replacing every open marker in the draft.
_FINAL_EN = [
    ("""STEPPEUM LEARN & WIN 2027 — OFFICIAL RULES (DRAFT {v}, NOT YET APPROVED)

This draft has not been approved and has not had a legal review. It does not take effect until the
organiser publishes an approved version on learn.steppeum.com. Items marked «OWNER DECISION» are not decided.
""", """STEPPEUM LEARN & WIN 2027 — OFFICIAL RULES (VERSION {v})

These rules take effect on 14 December 2026. By entering you agree to them.
"""),
    (""" («OWNER DECISION: registered legal name,
registration number and address of the organising company»)""", ""),
    (""" (Proposed: adults only, so no parental
    consent process is needed. «OWNER DECISION: confirm 18+».)""", ""),
    ("""«LEGAL REVIEW REQUIRED: whether a purchase-required competition of skill is permitted in each eligible country.»""",
     """The Competition is void where a purchase-required competition of skill is prohibited."""),
    ("""«OWNER DECISION: travel period and departure airports covered.»""",
     """Travel takes place between June and September 2027 on dates we agree with the winners. Airfare is
covered from one international airport in the winner's country of residence."""),
    ("""«OWNER DECISION: validity period» after the winners are announced.""", """for three months after the winners are announced."""),
    (""" «OWNER DECISION: confirm periods.»""", ""),
    ("""«LEGAL REVIEW: data transfer wording for entrants' countries.»""",
     """These providers may process your data outside your country."""),
    ("""«LEGAL REVIEW: what entrants receive if the Competition is cancelled.»""",
     """If it is cancelled, entrants keep full access to the courses they bought."""),
    ("""Mongolia.
«LEGAL REVIEW REQUIRED.»""", """Mongolia."""),
    ("""through steppeum.com. «OWNER DECISION: contact email for the Competition.»""", f"""{CONTACT}."""),
    ("""Enrolment is open from 20 December 2026 00:00 to""", """Enrolment is open from 14 December 2026 to"""),
]
_FINAL_MN = [
    ("""STEPPEUM LEARN & WIN 2027 — АЛБАН ЁСНЫ ДҮРЭМ (ТӨСӨЛ {v}, ХАРААХАН БАТЛАГДААГҮЙ)

Энэ төсөл батлагдаагүй бөгөөд хуулийн хяналт хийгдээгүй. Зохион байгуулагч батлагдсан хувилбарыг
learn.steppeum.com дээр нийтэлтэл хүчин төгөлдөр болохгүй. «ЭЗНИЙ ШИЙДВЭР» гэж тэмдэглэсэн зүйлс шийдэгдээгүй.
""", """STEPPEUM LEARN & WIN 2027 — АЛБАН ЁСНЫ ДҮРЭМ (ХУВИЛБАР {v})

Энэ дүрэм 2026 оны 12-р сарын 14-нд хүчин төгөлдөр болно. Бүртгүүлснээр та үүнийг зөвшөөрнө.
"""),
    (""" («ЭЗНИЙ ШИЙДВЭР: компанийн бүртгэлтэй нэр, регистрийн дугаар,
хаяг»)""", ""),
    (""" (Санал: зөвхөн насанд хүрэгчид. «ЭЗНИЙ ШИЙДВЭР: 18+ эсэхийг батлах».)""", ""),
    ("""«ХУУЛИЙН ХЯНАЛТ ШААРДЛАГАТАЙ: худалдан авалт шаардсан ур чадварын тэмцээн эрхтэй улс бүрт зөвшөөрөгдөх эсэх.»""",
     """Худалдан авалт шаардсан ур чадварын тэмцээнийг хориглосон газарт Тэмцээн хүчингүй."""),
    ("""«ЭЗНИЙ ШИЙДВЭР: аяллын хугацаа, хамрах нисэх буудал.»""",
     """Аялал 2027 оны 6-9-р сарын хооронд ялагчидтай тохирсон өдрүүдэд болно. Нислэгийг ялагчийн оршин суугаа
улсын нэг олон улсын нисэх буудлаас хариуцна."""),
    ("""Ялагчдыг зарласнаас хойш «ЭЗНИЙ ШИЙДВЭР: хүчинтэй хугацаа»
    хүчинтэй.""", """Ялагчдыг зарласнаас хойш гурван сар
    хүчинтэй."""),
    (""" «ЭЗНИЙ ШИЙДВЭР: хугацааг батлах.»""", ""),
    ("""«ХУУЛИЙН ХЯНАЛТ: оролцогчдын улсад мэдээлэл дамжуулах тухай заалт.»""",
     """Эдгээр үйлчилгээ таны мэдээллийг таны улсаас гадна боловсруулж болно."""),
    ("""«ХУУЛИЙН ХЯНАЛТ: цуцлагдвал оролцогчид юу авах.»""", """Цуцлагдвал оролцогчид худалдаж авсан курсээ бүрэн ашигласаар байна."""),
    (""" «ХУУЛИЙН ХЯНАЛТ ШААРДЛАГАТАЙ.»""", ""),
    ("""steppeum.com-оор. «ЭЗНИЙ ШИЙДВЭР: Тэмцээний холбоо барих и-мэйл.»""", f"""{CONTACT}."""),
    ("""Бүртгэл 2026 оны 12-р сарын 20-ны 00:00-аас""", """Бүртгэл 2026 оны 12-р сарын 14-нөөс"""),
]


def final_bodies(pass_percent: int, min_s: int, max_s: int) -> tuple[str, str]:
    """The public rules: the draft with the owner's decisions and launch defaults filled in. No open markers."""
    values = {"version": "{v}", "pass_percent": pass_percent, "min_s": min_s, "max_s": max_s}
    en, mn = BODY_EN.format(**values), BODY_MN.format(**values)
    for old, new in _FINAL_EN:
        assert old in en, old[:60]
        en = en.replace(old, new)
    for old, new in _FINAL_MN:
        assert old in mn, old[:60]
        mn = mn.replace(old, new)
    en, mn = en.replace("{v}", FINAL_VERSION), mn.replace("{v}", FINAL_VERSION)
    assert "«" not in en and "»" not in en.replace("»", "", 0) and "OWNER DECISION" not in en and "ЭЗНИЙ" not in mn and "ХЯНАЛТ:" not in mn
    return en, mn


def main() -> None:
    import app.main  # noqa: F401
    from sqlalchemy import select

    from app.audit import audit
    from app.campaign.models import Campaign, RulesVersion
    from app.db import Base, SessionLocal, engine
    from app.models import AdminUser

    ap = argparse.ArgumentParser()
    ap.add_argument("--slug", default="learn-and-win-2027")
    ap.add_argument("--owner-id", type=int, required=True)
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--final", action="store_true", help=f"store the public version {FINAL_VERSION} instead of the draft")
    args = ap.parse_args()
    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        campaign = db.scalar(select(Campaign).where(Campaign.slug == args.slug))
        owner = db.get(AdminUser, args.owner_id)
        if campaign is None or owner is None:
            raise SystemExit("Campaign or owner account not found.")
        version = FINAL_VERSION if args.final else DRAFT_VERSION
        if db.scalar(select(RulesVersion.id).where(RulesVersion.campaign_id == campaign.id, RulesVersion.version == version)):
            raise SystemExit(f"Version {version} is already stored (rules are insert-only).")
        make = final_bodies if args.final else bodies
        en, mn = make(campaign.exam_pass_percent, campaign.video_min_seconds, campaign.video_max_seconds)
        print(f"{campaign.slug}: would store rules {version} ({len(en)} + {len(mn)} chars), NOT linked, NOT approved")
        if not args.apply:
            print("dry run; add --apply")
            return
        db.add(RulesVersion(campaign_id=campaign.id, version=version, body_en=en, body_mn=mn, created_by_name=owner.name))
        audit(db, owner, "campaign.rules.add", f"{campaign.slug}: rules {version} stored for the owner's approval (not approved)",
              entity_type="campaign", entity_id=campaign.id, meta={"version": version, "draft": not args.final})
        db.commit()
        print("stored; the rules_version link and gate approvals are still the owner's decision")


if __name__ == "__main__":
    main()

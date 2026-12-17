import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * German — C1 (Advanced, Goethe-Zertifikat C1 level), modules 5–6, for Mongolian speakers. To be checked by a German teacher.
 * The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 5: Work and business ───────────── */

const m5 = [
  L(
    "gc1-bewerbung",
    ["Applying for a job in Germany", "Германд ажилд өргөдөл гаргах"],
    ["Anschreiben, Lebenslauf, Zeugnisse and the job interview.", "Хамрах бичиг, намтар, тодорхойлолт, ажлын ярилцлага."],
    30,
    [
      T(
        "The application folder",
        "Өргөдлийн материал",
        "A German application (Bewerbung) usually contains:\n• Anschreiben (cover letter, one page): why this company, why you, what you offer.\n• Lebenslauf (CV), in reverse order, often with a professional photo (optional by law, but still common), signed and dated.\n• Zeugnisse: school and university certificates and Arbeitszeugnisse (references from former employers).\n• Language certificates (Goethe, TestDaF) and recognition of foreign degrees (Anerkennung, for Mongolian degrees via anabin / the ZAB).\n\nCover-letter phrases:\n• Mit großem Interesse habe ich Ihre Stellenanzeige auf … gelesen.\n• Ich verfüge über fünf Jahre Berufserfahrung im Bereich …\n• Zu meinen Stärken zählen …\n• Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr.",
        "Германы ажлын өргөдөл (Bewerbung) ихэвчлэн:\n• Anschreiben (хамрах бичиг, нэг хуудас): яагаад энэ компани, яагаад та, юу санал болгох вэ.\n• Lebenslauf (намтар), урвуу дарааллаар, ихэвчлэн мэргэжлийн зурагтай (хуулиар заавал биш ч түгээмэл), гарын үсэг, огноотой.\n• Zeugnisse: сургууль, их сургуулийн гэрчилгээ, Arbeitszeugnisse (өмнөх ажил олгогчийн тодорхойлолт).\n• Хэлний гэрчилгээ (Goethe, TestDaF), гадаад дипломын хүлээн зөвшөөрөлт (Anerkennung, монгол дипломыг anabin / ZAB-аар).\n\nХамрах бичгийн хэллэг:\n• Mit großem Interesse habe ich Ihre Stellenanzeige auf … gelesen. (Таны … дээрх ажлын зарыг их сонирхон уншлаа.)\n• Ich verfüge über fünf Jahre Berufserfahrung im Bereich … (Надад … салбарт таван жилийн ажлын туршлага бий.)\n• Zu meinen Stärken zählen … (Миний давуу талд … ордог.)\n• Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr. (Биечлэн уулзахад урих юм бол маш их баярлах болно.)",
      ),
      T(
        "The interview",
        "Ярилцлага",
        "Typical questions in a Vorstellungsgespräch:\n• Erzählen Sie etwas über sich.\n• Warum möchten Sie bei uns arbeiten?\n• Wo sehen Sie sich in fünf Jahren?\n• Was sind Ihre Stärken und Schwächen?\n• Welche Gehaltsvorstellungen haben Sie? (salary expectations: give a yearly gross figure, Bruttojahresgehalt)\n\nAt the end you are expected to ask questions: Wie sieht ein typischer Arbeitstag aus? Wie ist das Team aufgebaut? Wann kann ich mit einer Rückmeldung rechnen?\n\nPunctuality, a firm handshake and eye contact are important. Mongolian modesty is good, but do describe your achievements concretely.",
        "Ярилцлагын (Vorstellungsgespräch) түгээмэл асуулт:\n• Erzählen Sie etwas über sich. (Өөрийнхөө тухай ярина уу.)\n• Warum möchten Sie bei uns arbeiten? (Яагаад манайд ажиллахыг хүсэж байна вэ?)\n• Wo sehen Sie sich in fünf Jahren? (Таван жилийн дараа өөрийгөө хаана харж байна вэ?)\n• Was sind Ihre Stärken und Schwächen?\n• Welche Gehaltsvorstellungen haben Sie? (цалингийн хүлээлт: жилийн нийт дүн, Bruttojahresgehalt хэлнэ)\n\nТөгсгөлд асуулт асуухыг хүлээдэг: Wie sieht ein typischer Arbeitstag aus? (Ердийн ажлын өдөр ямар байдаг вэ?) Wie ist das Team aufgebaut? Wann kann ich mit einer Rückmeldung rechnen? (Хэзээ хариу авах вэ?)\n\nЦаг баримтлах, бат гар барих, нүд рүү харах чухал. Монгол даруу байдал сайн ч амжилтаа тодорхой тайлбарла.",
      ),
      N("Arbeitszeugnisse use a secret code: „stets zu unserer vollsten Zufriedenheit“ = very good; „zu unserer Zufriedenheit“ = only satisfactory.", "Arbeitszeugnis-д нууц код байдаг: „stets zu unserer vollsten Zufriedenheit“ = маш сайн; „zu unserer Zufriedenheit“ = зөвхөн хангалттай."),
    ],
    [
      ["die Bewerbung", "ди бэвэрбунг", "application", "ажлын өргөдөл"],
      ["das Anschreiben", "дас аншрайбэн", "cover letter", "хамрах бичиг"],
      ["der Lebenslauf", "дэр лээбэнслауф", "CV", "намтар"],
      ["das Arbeitszeugnis", "дас арбайтсцойгнис", "employer's reference", "ажлын тодорхойлолт"],
      ["das Vorstellungsgespräch", "дас форштэллунгсгэшпрээх", "job interview", "ажлын ярилцлага"],
      ["die Anerkennung", "ди анэркэннунг", "recognition (of a degree)", "хүлээн зөвшөөрөлт"],
      ["das Gehalt", "дас гэхальт", "salary", "цалин"],
    ],
    [
      ["Mit großem Interesse habe ich Ihre Anzeige gelesen.", "мит гроосэм интэрэссэ хаабэ их иирэ анцайгэ гэлээзэн", "Таны зарыг их сонирхон уншлаа."],
      ["Ich verfüge über gute Kenntnisse in Buchhaltung.", "их фэрфүүгэ үүбэр гуутэ кэнтнисэ ин бууххальтунг", "Би нягтлан бодох бүртгэлийн сайн мэдлэгтэй."],
      ["Wo sehen Sie sich in fünf Jahren?", "воо зээн зи зих ин фүнф яарэн", "Таван жилийн дараа өөрийгөө хаана харж байна вэ?"],
      ["Wann kann ich mit einer Rückmeldung rechnen?", "ван кан их мит айнэр рүкмэльдунг рэхнэн", "Хэзээ хариу авах вэ?"],
    ],
    [
      ["The cover letter is called…", "Хамрах бичгийг … гэдэг", ["Lebenslauf", "Anschreiben", "Zeugnis", "Vertrag"], 1],
      ["„zu unserer vollsten Zufriedenheit“ in a reference means…", "Тодорхойлолтод „zu unserer vollsten Zufriedenheit“ гэдэг нь…", ["poor", "satisfactory", "very good", "fired"], 2],
      ["Salary expectations in Germany are usually given as…", "Германд цалингийн хүлээлтийг ихэвчлэн … хэлдэг", ["net per week", "gross per year", "net per day", "in dollars"], 1],
      ["„Ich verfüge über …“ means…", "„Ich verfüge über …“ гэдэг нь…", ["I have / possess …", "I refuse …", "I forget …", "I look for …"], 0],
    ],
  ),
  L(
    "gc1-geschaeftskorrespondenz",
    ["Business correspondence", "Бизнесийн захидал харилцаа"],
    ["Enquiries, offers, complaints and reminders in correct business German.", "Лавлагаа, санал, гомдол, сануулгыг бизнесийн зөв герман хэлээр."],
    25,
    [
      T(
        "Structure and formulas",
        "Бүтэц ба тогтсон хэллэг",
        "German business letters follow DIN 5008: sender, recipient, date, Betreff (no word „Betreff“ written), salutation, text, closing.\n\n• Salutation: Sehr geehrte Frau Dr. Wagner, / Sehr geehrte Damen und Herren, (comma, then lower case)\n• Reference: Bezug nehmend auf Ihre Anfrage vom 12. Mai … / Vielen Dank für Ihr Angebot vom …\n• Request: Wir bitten Sie, uns bis zum … ein Angebot zukommen zu lassen.\n• Attachment: Anbei erhalten Sie … / Im Anhang finden Sie …\n• Closing: Für Rückfragen stehen wir Ihnen gern zur Verfügung. Mit freundlichen Grüßen\n\nIn e-mails between colleagues who know each other, „Liebe Frau Weber,“ or „Hallo Herr Koch,“ and „Viele Grüße“ / „Beste Grüße“ are common.",
        "Германы бизнесийн захидал DIN 5008 стандартыг дагана: илгээгч, хүлээн авагч, огноо, сэдэв (Betreff гэдэг үгийг бичихгүй), мэндчилгээ, текст, төгсгөл.\n\n• Мэндчилгээ: Sehr geehrte Frau Dr. Wagner, / Sehr geehrte Damen und Herren, (таслал, дараа нь жижиг үсэг)\n• Лавлах: Bezug nehmend auf Ihre Anfrage vom 12. Mai … (Таны 5-р сарын 12-ны лавлагааны дагуу …) / Vielen Dank für Ihr Angebot vom …\n• Хүсэлт: Wir bitten Sie, uns bis zum … ein Angebot zukommen zu lassen. (… хүртэл бидэнд санал ирүүлэхийг хүсье.)\n• Хавсралт: Anbei erhalten Sie … / Im Anhang finden Sie …\n• Төгсгөл: Für Rückfragen stehen wir Ihnen gern zur Verfügung. (Асуух зүйл байвал бидэнтэй холбогдоно уу.) Mit freundlichen Grüßen\n\nБие биеэ таньдаг хамт олны имэйлд „Liebe Frau Weber,“ эсвэл „Hallo Herr Koch,“ болон „Viele Grüße“ / „Beste Grüße“ түгээмэл.",
      ),
      T(
        "Complaints and reminders",
        "Гомдол ба сануулга",
        "Reklamation (complaint about goods):\n„Leider mussten wir feststellen, dass die Lieferung unvollständig war. Wir bitten Sie, die fehlenden Teile umgehend nachzuliefern.“\n\nMahnung (payment reminder), usually in three steps, getting stricter:\n1. Zahlungserinnerung: „Sicherlich haben Sie übersehen, dass die Rechnung Nr. 4711 noch offen ist.“\n2. 1. Mahnung: „Wir bitten Sie, den Betrag bis zum … zu überweisen.“\n3. Letzte Mahnung: „Sollte der Betrag nicht bis zum … eingehen, sehen wir uns gezwungen, rechtliche Schritte einzuleiten.“\n\nThe tone stays polite even when it is firm.",
        "Reklamation (бараа бүтээгдэхүүний гомдол):\n„Leider mussten wir feststellen, dass die Lieferung unvollständig war. Wir bitten Sie, die fehlenden Teile umgehend nachzuliefern.“ (Харамсалтай нь хүргэлт дутуу байсныг тогтоолоо. Дутуу хэсгийг нэн даруй нэмж хүргэхийг хүсье.)\n\nMahnung (төлбөрийн сануулга), ихэвчлэн гурван алхамтай, улам хатуурна:\n1. Zahlungserinnerung: „Sicherlich haben Sie übersehen, dass die Rechnung Nr. 4711 noch offen ist.“ (4711 дугаартай нэхэмжлэх төлөгдөөгүй байгааг та анзаараагүй байх.)\n2. 1. Mahnung: „Wir bitten Sie, den Betrag bis zum … zu überweisen.“\n3. Letzte Mahnung: „Sollte der Betrag nicht bis zum … eingehen, sehen wir uns gezwungen, rechtliche Schritte einzuleiten.“ (Хэрэв дүн … хүртэл орж ирэхгүй бол бид хуулийн арга хэмжээ авахаас аргагүй болно.)\n\nХатуу байсан ч өнгө аяс эелдэг хэвээр байна.",
      ),
      N("„Sollte …, …“ (Konjunktiv II with inversion) replaces „Falls …“ in formal letters: „Sollten Sie Fragen haben, rufen Sie uns an.“", "„Sollte …, …“ (урвуу дараалалтай Konjunktiv II) албан захидалд „Falls …“-ийг орлоно: „Sollten Sie Fragen haben, rufen Sie uns an.“ (Асуулт байвал бидэн рүү залгаарай.)"),
    ],
    [
      ["die Anfrage", "ди анфраагэ", "enquiry", "лавлагаа"],
      ["das Angebot", "дас ангэбоот", "offer, quotation", "үнийн санал"],
      ["die Reklamation", "ди рэкламациоон", "complaint", "гомдол"],
      ["die Mahnung", "ди маанунг", "payment reminder", "төлбөрийн сануулга"],
      ["anbei", "анбай", "enclosed", "хавсаргав"],
      ["umgehend", "умгээнт", "immediately", "нэн даруй"],
      ["die Rechnung", "ди рэхнунг", "invoice", "нэхэмжлэх"],
    ],
    [
      ["Bezug nehmend auf Ihre Anfrage senden wir Ihnen unser Angebot.", "бэцуук нээмэнт ауф иирэ анфраагэ зэндэн вир иинэн унзэр ангэбоот", "Таны лавлагааны дагуу бид үнийн саналаа илгээж байна."],
      ["Anbei erhalten Sie die gewünschten Unterlagen.", "анбай эрхальтэн зи ди гэвүншэн унтэрлаагэн", "Таны хүссэн бичиг баримтыг хавсаргав."],
      ["Sollten Sie Fragen haben, stehe ich Ihnen gern zur Verfügung.", "зольтэн зи фраагэн хаабэн штээ их иинэн гэрн цуур фэрфүүгунг", "Асуулт байвал надтай холбогдоно уу."],
      ["Die Rechnung ist leider noch offen.", "ди рэхнунг ист ляйдэр нох оффэн", "Харамсалтай нь нэхэмжлэх төлөгдөөгүй байна."],
    ],
    [
      ["„Sehr geehrte Damen und Herren,“ — the next word starts with…", "„Sehr geehrte Damen und Herren,“ — дараагийн үг … эхэлнэ", ["a capital letter always", "a lower-case letter (unless a noun)", "a number", "a dash"], 1],
      ["„die Mahnung“ is…", "„die Mahnung“ бол…", ["an offer", "a payment reminder", "an invitation", "a contract"], 1],
      ["„anbei“ means…", "„anbei“ гэдэг нь…", ["enclosed", "nearby", "unfortunately", "therefore"], 0],
      ["Formal way to say „Falls Sie Fragen haben“:", "„Falls Sie Fragen haben“-ийн албан хэлбэр:", ["Sollten Sie Fragen haben", "Haben Sie Fragen", "Wenn Fragen", "Weil Sie Fragen haben"], 0],
    ],
  ),
  L(
    "gc1-besprechung-verhandlung",
    ["Meetings and negotiations", "Хурал ба хэлэлцээ"],
    ["Run a Besprechung, negotiate a price and record the result.", "Хурал удирдах, үнэ тохирох, үр дүнг тэмдэглэх."],
    25,
    [
      T(
        "In a meeting",
        "Хурал дээр",
        "German meetings are usually punctual, have an agenda (Tagesordnung) and end with clear results (Protokoll).\n• Opening: Ich begrüße Sie zu unserer heutigen Besprechung. Auf der Tagesordnung stehen drei Punkte.\n• Giving the floor: Frau Lee, möchten Sie dazu etwas sagen?\n• Proposing: Ich schlage vor, dass wir … / Mein Vorschlag wäre, …\n• Summarising: Halten wir fest: … / Als Ergebnis können wir festhalten, dass …\n• Delegating: Wer übernimmt das? — Das übernehme ich. / Herr Bold kümmert sich bis Freitag darum.\n• Closing: Damit sind wir am Ende. Das Protokoll schicke ich Ihnen bis morgen.",
        "Германы хурал ихэвчлэн цагтаа эхэлж, хэлэлцэх асуудалтай (Tagesordnung), тодорхой үр дүнгээр (Protokoll) төгсдөг.\n• Нээх: Ich begrüße Sie zu unserer heutigen Besprechung. Auf der Tagesordnung stehen drei Punkte. (Өнөөдрийн хуралд тавтай морил. Хэлэлцэх гурван асуудал байна.)\n• Үг өгөх: Frau Lee, möchten Sie dazu etwas sagen?\n• Санал болгох: Ich schlage vor, dass wir … / Mein Vorschlag wäre, …\n• Дүгнэх: Halten wir fest: … / Als Ergebnis können wir festhalten, dass …\n• Даалгах: Wer übernimmt das? (Үүнийг хэн хариуцах вэ?) — Das übernehme ich. / Herr Bold kümmert sich bis Freitag darum.\n• Хаах: Damit sind wir am Ende. Das Protokoll schicke ich Ihnen bis morgen. (Ингээд дууслаа. Протоколыг маргааш хүртэл илгээнэ.)",
      ),
      T(
        "Negotiating",
        "Хэлэлцээ хийх",
        "• Stating a position: Unser Angebot liegt bei 12.000 Euro. / Wir können Ihnen einen Rabatt von 5 Prozent einräumen.\n• Rejecting softly: Das ist für uns leider nicht annehmbar. / Da kommen wir nicht ganz zusammen.\n• Conditions: Wenn Sie 500 Stück abnehmen, könnten wir den Preis senken. / Unter der Bedingung, dass …\n• Meeting halfway: Wie wäre es, wenn wir uns in der Mitte treffen? / Ich komme Ihnen gern entgegen.\n• Closing a deal: Dann sind wir uns einig. / Abgemacht! / Ich schicke Ihnen den Vertrag zur Unterschrift.\n\nGerman partners value preparation, facts and reliability (Zuverlässigkeit) more than personal charm. A promise made in a meeting is taken seriously.",
        "• Байр суурь илэрхийлэх: Unser Angebot liegt bei 12.000 Euro. / Wir können Ihnen einen Rabatt von 5 Prozent einräumen. (Бид танд 5%-ийн хөнгөлөлт үзүүлж чадна.)\n• Зөөлөн татгалзах: Das ist für uns leider nicht annehmbar. (Харамсалтай нь энэ бидэнд хүлээн зөвшөөрөгдөхгүй.) / Da kommen wir nicht ganz zusammen.\n• Нөхцөл: Wenn Sie 500 Stück abnehmen, könnten wir den Preis senken. (500 ширхэг авбал үнийг бууруулж болно.) / Unter der Bedingung, dass …\n• Дундаас уулзах: Wie wäre es, wenn wir uns in der Mitte treffen? / Ich komme Ihnen gern entgegen. (Би танд дуртайяа тааламжтай нөхцөл гаргаж өгье.)\n• Гэрээ хийх: Dann sind wir uns einig. (Тэгвэл бид тохиролцлоо.) / Abgemacht! / Ich schicke Ihnen den Vertrag zur Unterschrift.\n\nГерман түншүүд хувийн сэтгэл татахаас илүү бэлтгэл, баримт, найдвартай байдлыг (Zuverlässigkeit) үнэлдэг. Хурал дээр өгсөн амлалтыг ноцтой авч үздэг.",
      ),
      N("„Zeit ist Geld“: in Germany, being five minutes late to a business meeting without notice is a bad start. Send a message if you are delayed.", "„Цаг бол мөнгө“: Германд бизнесийн уулзалтад мэдэгдэлгүй таван минут хоцрох нь муу эхлэл. Хоцрох бол мессеж илгээ."),
    ],
    [
      ["die Besprechung", "ди бэшпрээхунг", "meeting", "хурал, уулзалт"],
      ["die Tagesordnung", "ди таагэсордунг", "agenda", "хэлэлцэх асуудал"],
      ["das Protokoll", "дас протоколь", "minutes", "протокол"],
      ["übernehmen", "үүбэрнээмэн", "to take on", "хариуцах"],
      ["annehmbar", "аннээмбаар", "acceptable", "хүлээн зөвшөөрч болох"],
      ["entgegenkommen", "энтгээгэнкоммэн", "to meet halfway", "тааламжтай нөхцөл гаргах"],
      ["die Zuverlässigkeit", "ди цуфэрлэссихкайт", "reliability", "найдвартай байдал"],
    ],
    [
      ["Auf der Tagesordnung stehen heute drei Punkte.", "ауф дэр таагэсордунг штээн хойтэ драй пунктэ", "Өнөөдөр хэлэлцэх гурван асуудал байна."],
      ["Wer übernimmt die Organisation?", "вээр үүбэрнимт ди органисациоон", "Зохион байгуулалтыг хэн хариуцах вэ?"],
      ["Dieser Preis ist für uns leider nicht annehmbar.", "диизэр прайс ист фүр унс ляйдэр нихт аннээмбаар", "Харамсалтай нь энэ үнэ бидэнд хүлээн зөвшөөрөгдөхгүй."],
      ["Gut, dann sind wir uns einig.", "гуут дан зинт вир унс айних", "За, тэгвэл бид тохиролцлоо."],
    ],
    [
      ["„die Tagesordnung“ is…", "„die Tagesordnung“ бол…", ["the agenda", "the daily news", "the timetable of trains", "the bill"], 0],
      ["„Das übernehme ich.“ means…", "„Das übernehme ich.“ гэдэг нь…", ["I'll take care of it.", "I refuse it.", "I've forgotten it.", "I'll buy it."], 0],
      ["Meeting halfway:", "Дундаас уулзах:", ["Wir treffen uns in der Mitte.", "Wir brechen ab.", "Das ist unmöglich.", "Wir gehen."], 0],
      ["„Abgemacht!“ means…", "„Abgemacht!“ гэдэг нь…", ["Cancelled!", "Deal!", "Too expensive!", "Wait!"], 1],
    ],
  ),
  L(
    "gc1-arbeitswelt",
    ["The German world of work", "Германы ажлын орчин"],
    ["Contracts, rights, the Betriebsrat, work–life balance and new forms of work.", "Гэрээ, эрх, ажилчдын зөвлөл, ажил амьдралын тэнцвэр, ажлын шинэ хэлбэр."],
    25,
    [
      T(
        "Rights and institutions",
        "Эрх ба байгууллага",
        "German employees enjoy strong protection:\n• Arbeitsvertrag: written contract with Probezeit (probation, usually up to 6 months), Kündigungsfrist (notice period).\n• Urlaub: legally at least 20 days for a 5-day week; most companies give 25–30.\n• Mindestlohn: a legal minimum wage per hour (it is raised regularly; check the current figure).\n• Lohnfortzahlung: pay continues during illness for up to six weeks with a doctor's note (Krankmeldung / AU).\n• Betriebsrat: works council elected by employees in companies with five or more staff; it has a say in hiring, working hours and dismissals.\n• Gewerkschaft: trade union (e.g. IG Metall, ver.di) negotiating Tarifverträge (collective agreements); a Streik is legal only in this context.",
        "Германы ажилтнууд хүчтэй хамгаалалттай:\n• Arbeitsvertrag: Probezeit (туршилтын хугацаа, ихэвчлэн 6 сар хүртэл), Kündigungsfrist (ажлаас гарах мэдэгдлийн хугацаа)-тай бичгээр хийсэн гэрээ.\n• Urlaub: 5 өдрийн ажлын долоо хоногт хуулиар хамгийн багадаа 20 өдөр; ихэнх компани 25–30 өдөр өгдөг.\n• Mindestlohn: цагийн хөдөлмөрийн хөлсний хуулийн доод хэмжээ (тогтмол нэмэгддэг; одоогийн дүнг шалга).\n• Lohnfortzahlung: өвчтэй үед эмчийн тодорхойлолттой (Krankmeldung / AU) зургаан долоо хоног хүртэл цалин үргэлжилнэ.\n• Betriebsrat: тав ба түүнээс дээш ажилтантай компанид ажилтнуудын сонгодог ажилчдын зөвлөл; ажилд авах, ажлын цаг, халалтад дуу хоолойтой.\n• Gewerkschaft: үйлдвэрчний эвлэл (IG Metall, ver.di), Tarifvertrag (хамтын гэрээ) байгуулахаар хэлэлцдэг; ажил хаялт (Streik) зөвхөн энэ хүрээнд хууль ёсных.",
      ),
      T(
        "Changing work culture",
        "Өөрчлөгдөж буй ажлын соёл",
        "Current debates in German workplaces:\n• Homeoffice / mobiles Arbeiten: since the pandemic many work partly from home.\n• Viertagewoche: four-day week pilots.\n• Fachkräftemangel: shortage of skilled workers — nurses, IT specialists, craftsmen. The Fachkräfteeinwanderungsgesetz makes it easier for qualified people from outside the EU (including Mongolia) to come.\n• Work–Life-Balance and Feierabend: after work, e-mails are often ignored; some companies switch off servers in the evening.\n• Duzen at work: start-ups and some big firms use du from the start; traditional firms use Sie. Wait until the older or senior person offers du.",
        "Германы ажлын байрны өнөөгийн маргаан:\n• Homeoffice / mobiles Arbeiten: цар тахлаас хойш олон хүн хэсэгчлэн гэрээсээ ажилладаг.\n• Viertagewoche: дөрвөн өдрийн ажлын долоо хоногийн туршилт.\n• Fachkräftemangel: мэргэжилтэй ажилчдын хомсдол — сувилагч, мэдээллийн технологийн мэргэжилтэн, гар урчууд. Fachkräfteeinwanderungsgesetz хууль нь ЕХ-ноос гаднах (Монгол орно) мэргэшсэн хүмүүсийг ирэхэд хялбар болгосон.\n• Ажил амьдралын тэнцвэр ба Feierabend: ажлын дараа имэйлийг ихэвчлэн үл тоодог; зарим компани оройд серверээ унтраадаг.\n• Ажил дээр du гэх: стартап, зарим том компани эхнээсээ du хэрэглэдэг; уламжлалт компани Sie хэрэглэдэг. Ахмад эсвэл дээд албан тушаалтан du гэхийг санал болгохыг хүлээ.",
      ),
      N("Laws and figures (minimum wage, visa rules) change. For decisions, always check official sources such as make-it-in-germany.com.", "Хууль, тоо (хөдөлмөрийн хөлсний доод хэмжээ, визийн дүрэм) өөрчлөгддөг. Шийдвэр гаргахдаа make-it-in-germany.com зэрэг албан эх сурвалжийг үргэлж шалга."),
    ],
    [
      ["die Probezeit", "ди прообэцайт", "probation period", "туршилтын хугацаа"],
      ["die Kündigung", "ди күндигунг", "dismissal, notice", "ажлаас халах/гарах мэдэгдэл"],
      ["der Betriebsrat", "дэр бэтриипсраат", "works council", "ажилчдын зөвлөл"],
      ["die Gewerkschaft", "ди гэвэркшафт", "trade union", "үйлдвэрчний эвлэл"],
      ["der Fachkräftemangel", "дэр фахкрэфтэмангэль", "skills shortage", "мэргэжилтний хомсдол"],
      ["der Feierabend", "дэр файэраабэнт", "end of the working day", "ажлын дараах цаг"],
    ],
    [
      ["Die Probezeit dauert sechs Monate.", "ди прообэцайт дауэрт зэкс моонатэ", "Туршилтын хугацаа зургаан сар үргэлжилнэ."],
      ["Der Betriebsrat muss der Kündigung zustimmen.", "дэр бэтриипсраат мус дэр күндигунг цуштиммэн", "Ажилчдын зөвлөл халалтыг зөвшөөрөх ёстой."],
      ["In Deutschland herrscht Fachkräftemangel in der Pflege.", "ин дойчланд хэршт фахкрэфтэмангэль ин дэр пфлээгэ", "Германд асаргаа сувилгааны салбарт мэргэжилтний хомсдол байна."],
      ["Schönen Feierabend!", "шёонэн файэраабэнт", "Ажлын дараах цагаа сайхан өнгөрүүлээрэй!"],
    ],
    [
      ["„die Probezeit“ is…", "„die Probezeit“ бол…", ["a test at school", "a probation period", "a lunch break", "a holiday"], 1],
      ["Who negotiates Tarifverträge?", "Tarifvertrag-ийг хэн хэлэлцдэг вэ?", ["the police", "trade unions and employers", "only the government", "students"], 1],
      ["„Fachkräftemangel“ means…", "„Fachkräftemangel“ гэдэг нь…", ["a shortage of skilled workers", "too many workers", "a strike", "a pay rise"], 0],
      ["„Schönen Feierabend!“ is said…", "„Schönen Feierabend!“-ийг … хэлдэг", ["at the start of work", "at the end of the working day", "at a funeral", "on a birthday"], 1],
    ],
  ),
  L(
    "gc1-wirtschaft",
    ["The economy: Mittelstand, exports and the Mongolia link", "Эдийн засаг: дунд бизнес, экспорт, Монголтой холбоо"],
    ["Understand economic news and Germany's role as Mongolia's partner.", "Эдийн засгийн мэдээг ойлгож, Германы Монголын түнш болох үүргийг мэдэх."],
    25,
    [
      T(
        "How the German economy works",
        "Германы эдийн засаг хэрхэн ажилладаг вэ",
        "Germany has the largest economy in the EU. Its strengths:\n• Mittelstand: thousands of medium-sized, often family-owned firms; many are „Hidden Champions“, world leaders in a niche (machines, valves, tools).\n• Export: cars, machinery, chemicals, medical technology. „Made in Germany“ began in 1887 as a British warning label and became a mark of quality.\n• Soziale Marktwirtschaft: social market economy, free markets plus a strong welfare state.\n• Duale Ausbildung: vocational training in a company and a Berufsschule at the same time.\n\nNews vocabulary: das Bruttoinlandsprodukt (BIP, GDP), die Inflation, die Konjunktur (economic situation), der Aufschwung (upturn), die Rezession, die Arbeitslosenquote, die Zinsen (interest rates).",
        "Герман нь ЕХ-ны хамгийн том эдийн засагтай. Түүний давуу тал:\n• Mittelstand: олон мянган дунд хэмжээний, ихэвчлэн гэр бүлийн компани; ихэнх нь „Hidden Champions“ буюу тодорхой салбартаа (машин, хавхлага, багаж) дэлхийд тэргүүлэгч.\n• Экспорт: автомашин, машин механизм, химийн бүтээгдэхүүн, эмнэлгийн техник. „Made in Germany“ нь 1887 онд Британийн анхааруулах шошго болж эхэлсэн ч чанарын тэмдэг болсон.\n• Soziale Marktwirtschaft: нийгмийн зах зээлийн эдийн засаг, чөлөөт зах зээл ба хүчтэй нийгмийн халамж.\n• Duale Ausbildung: компанид ба мэргэжлийн сургуульд (Berufsschule) зэрэг суралцах мэргэжлийн сургалт.\n\nМэдээний үг: das Bruttoinlandsprodukt (BIP, ДНБ), die Inflation, die Konjunktur (эдийн засгийн нөхцөл), der Aufschwung (сэргэлт), die Rezession, die Arbeitslosenquote (ажилгүйдлийн түвшин), die Zinsen (хүү).",
      ),
      T(
        "Germany and Mongolia",
        "Герман ба Монгол",
        "Germany and Mongolia have had diplomatic relations since 1974 (with the GDR since 1950). Germany calls Mongolia a „Rohstoffpartner“: in 2011 the two countries signed a raw-materials partnership (Rohstoffpartnerschaft).\n\nOther links:\n• Tens of thousands of Mongolians studied or worked in the GDR; many Mongolian engineers, doctors and leaders speak German.\n• The German-Mongolian Institute for Resources and Technology (GMIT) near Ulaanbaatar trains engineers in German standards.\n• German development cooperation (GIZ) works in areas such as vocational training, energy and city development.\n• German tourists are among the important visitors to Mongolia's countryside.\n\nThis background is great material for a presentation in the C1 exam.",
        "Герман, Монгол 1974 оноос (БНАГУ-тай 1950 оноос) дипломат харилцаатай. Герман Монголыг „Rohstoffpartner“ (түүхий эдийн түнш) гэдэг: 2011 онд хоёр улс түүхий эдийн түншлэлийн (Rohstoffpartnerschaft) гэрээ байгуулсан.\n\nБусад холбоо:\n• Олон арван мянган монгол хүн БНАГУ-д суралцаж, ажилласан; олон монгол инженер, эмч, удирдагч герман хэлтэй.\n• Улаанбаатарын ойролцоох Монгол-Германы хамтарсан Ашигт малтмал, технологийн их сургууль (GMIT) Германы стандартаар инженер бэлтгэдэг.\n• Германы хөгжлийн хамтын ажиллагаа (GIZ) мэргэжлийн сургалт, эрчим хүч, хот байгуулалт зэрэг салбарт ажилладаг.\n• Герман жуулчид Монголын хөдөө нутгийн чухал зочдын нэг.\n\nЭнэ мэдээлэл C1 шалгалтын илтгэлд гайхалтай материал болно.",
      ),
      N("„die Konjunktur“ is a false friend: it means the economic situation, not conjecture.", "„die Konjunktur“ бол хуурамч найз үг: таамаг биш, эдийн засгийн нөхцөл байдал гэсэн утгатай."),
    ],
    [
      ["der Mittelstand", "дэр миттэльштант", "small and medium-sized businesses", "жижиг дунд бизнес"],
      ["das Bruttoinlandsprodukt", "дас брутоинландспродукт", "GDP", "дотоодын нийт бүтээгдэхүүн"],
      ["die Konjunktur", "ди конюнктуур", "economic situation", "эдийн засгийн нөхцөл"],
      ["der Aufschwung", "дэр ауфшвунг", "upturn", "сэргэлт"],
      ["der Rohstoff", "дэр роошторф", "raw material", "түүхий эд"],
      ["die Ausbildung", "ди аусбильдунг", "vocational training", "мэргэжлийн сургалт"],
    ],
    [
      ["Der Mittelstand gilt als Rückgrat der deutschen Wirtschaft.", "дэр миттэльштант гильт альс рүкграт дэр дойчэн виртшафт", "Дунд бизнесийг Германы эдийн засгийн нуруу гэж үздэг."],
      ["Die Konjunktur hat sich leicht erholt.", "ди конюнктуур хат зих ляйхт эрхоольт", "Эдийн засгийн нөхцөл бага зэрэг сэргэсэн."],
      ["Die Mongolei ist reich an Rohstoffen.", "ди монголай ист райх ан роошторфэн", "Монгол улс түүхий эдээр баялаг."],
      ["Viele Mongolen haben in der DDR studiert.", "фиилэ монгоолэн хаабэн ин дэр дэ-дэ-эр штудиирт", "Олон монгол хүн БНАГУ-д суралцсан."],
    ],
    [
      ["„Hidden Champions“ are…", "„Hidden Champions“ гэдэг нь…", ["famous football clubs", "small world leaders in a niche", "state banks", "TV stars"], 1],
      ["„die Konjunktur“ means…", "„die Konjunktur“ гэдэг нь…", ["guess", "economic situation", "conjunction", "contract"], 1],
      ["The 2011 German–Mongolian agreement was about…", "2011 оны Герман-Монголын гэрээ юуны тухай байсан бэ?", ["football", "raw materials", "space travel", "fishing"], 1],
      ["„Duale Ausbildung“ combines…", "„Duale Ausbildung“ юуг хослуулдаг вэ?", ["two universities", "work in a company and vocational school", "two languages", "sport and music"], 1],
    ],
  ),
];

/* ───────────── Module 6: Politics and society ───────────── */

const m6 = [
  L(
    "gc1-politisches-system",
    ["The political system", "Улс төрийн тогтолцоо"],
    ["Grundgesetz, Bundestag, Bundesrat, Kanzler and federalism.", "Үндсэн хууль, Бундестаг, Бундесрат, канцлер, холбооны тогтолцоо."],
    30,
    [
      T(
        "Federal and parliamentary",
        "Холбооны ба парламентын",
        "The Federal Republic of Germany (Bundesrepublik Deutschland) is a parliamentary democracy and a federal state of 16 Länder (states), each with its own parliament and government.\n• Grundgesetz (Basic Law, 1949): the constitution. Article 1: „Die Würde des Menschen ist unantastbar.“ (Human dignity is inviolable.)\n• Bundestag: the parliament, elected every four years; it elects the Bundeskanzler/in (chancellor), who leads the government.\n• Bundesrat: the chamber of the Länder governments; it must approve many laws.\n• Bundespräsident/in: head of state with mainly representative duties, elected by the Bundesversammlung.\n• Bundesverfassungsgericht (Karlsruhe): the constitutional court, which can strike down laws.\n\nCompare: Mongolia has a single-chamber parliament (the State Great Khural) and a directly elected president.",
        "Холбооны Бүгд Найрамдах Герман Улс (Bundesrepublik Deutschland) нь парламентын ардчилал бөгөөд тус бүр өөрийн парламент, засгийн газартай 16 мужаас (Länder) бүрдсэн холбооны улс.\n• Grundgesetz (Үндсэн хууль, 1949): үндсэн хууль. 1-р зүйл: „Die Würde des Menschen ist unantastbar.“ (Хүний нэр төр халдашгүй.)\n• Bundestag: дөрвөн жил тутам сонгогддог парламент; засгийн газрыг тэргүүлэх канцлерыг (Bundeskanzler/in) сонгоно.\n• Bundesrat: мужуудын засгийн газрын танхим; олон хуулийг батлах ёстой.\n• Bundespräsident/in: голчлон төлөөллийн үүрэгтэй төрийн тэргүүн, Bundesversammlung сонгодог.\n• Bundesverfassungsgericht (Карлсруэ): хуулийг хүчингүй болгож чадах үндсэн хуулийн шүүх.\n\nХарьцуул: Монгол нэг танхимтай парламент (Улсын Их Хурал), шууд сонгогддог ерөнхийлөгчтэй.",
      ),
      T(
        "Elections and parties",
        "Сонгууль ба нам",
        "In a Bundestag election every voter has two votes:\n• Erststimme: for a candidate in the local constituency (Wahlkreis).\n• Zweitstimme: for a party list; it decides the share of seats.\nA party needs at least 5 percent of the Zweitstimmen (Fünf-Prozent-Hürde) to enter parliament, with some exceptions.\n\nUsually no party wins a majority, so parties form a Koalition and sign a Koalitionsvertrag. Coalitions are often named by party colours (for example „Ampel“ = red-yellow-green).\n\nVocabulary: wählen, die Wahl, die Wahlbeteiligung (turnout), die Regierung, die Opposition, der Abgeordnete (MP), ein Gesetz verabschieden (pass a law).",
        "Бундестагийн сонгуульд сонгогч бүр хоёр санал өгнө:\n• Erststimme: орон нутгийн тойргийн (Wahlkreis) нэр дэвшигчид.\n• Zweitstimme: намын жагсаалтад; суудлын хувийг шийднэ.\nПарламентад орохын тулд нам Zweitstimme-ийн дор хаяж 5 хувийг (Fünf-Prozent-Hürde) авах шаардлагатай, зарим үл хамаарах зүйлтэй.\n\nИхэвчлэн аль ч нам олонх болдоггүй тул намууд эвсэл (Koalition) байгуулж, эвслийн гэрээ (Koalitionsvertrag) байгуулна. Эвслийг ихэвчлэн намын өнгөөр нэрлэдэг (жишээ нь „Ampel“ = улаан-шар-ногоон).\n\nҮг: wählen (сонгох), die Wahl (сонгууль), die Wahlbeteiligung (ирц), die Regierung (засгийн газар), die Opposition (сөрөг хүчин), der Abgeordnete (парламентын гишүүн), ein Gesetz verabschieden (хууль батлах).",
      ),
      N("Party names and coalitions change over time. For current information, read the news (tagesschau.de) rather than memorising who governs.", "Намын нэр, эвсэл цаг хугацааны явцад өөрчлөгддөг. Хэн засаглаж байгааг цээжлэхийн оронд одоогийн мэдээллийг мэдээнээс (tagesschau.de) унш."),
    ],
    [
      ["das Grundgesetz", "дас грунтгэзэц", "Basic Law, constitution", "Үндсэн хууль"],
      ["der Bundestag", "дэр бундэстаак", "federal parliament", "Холбооны парламент"],
      ["das Bundesland", "дас бундэсланд", "federal state", "холбооны муж"],
      ["die Koalition", "ди коалициоон", "coalition", "эвсэл"],
      ["der Abgeordnete", "дэр апгэордэнэтэ", "member of parliament", "парламентын гишүүн"],
      ["verabschieden", "фэрапшиидэн", "to pass (a law); to say goodbye", "батлах; үдэх"],
      ["die Wahlbeteiligung", "ди ваальбэтайлигунг", "voter turnout", "сонгуулийн ирц"],
    ],
    [
      ["Die Würde des Menschen ist unantastbar.", "ди вүрдэ дэс мэншэн ист унантастбаар", "Хүний нэр төр халдашгүй."],
      ["Deutschland besteht aus sechzehn Bundesländern.", "дойчланд бэштээт аус зэхцээн бундэслэндэрн", "Герман арван зургаан мужаас бүрддэг."],
      ["Der Bundestag hat das Gesetz verabschiedet.", "дэр бундэстаак хат дас гэзэц фэрапшиидэт", "Бундестаг хуулийг баталсан."],
      ["Die Wahlbeteiligung lag bei über 80 Prozent.", "ди ваальбэтайлигунг лаак бай үүбэр ахтцих процэнт", "Сонгуулийн ирц 80 хувиас дээш байсан."],
    ],
    [
      ["Who elects the Federal Chancellor?", "Холбооны канцлерыг хэн сонгодог вэ?", ["the people directly", "the Bundestag", "the Bundesrat", "the President alone"], 1],
      ["The Zweitstimme decides…", "Zweitstimme юуг шийддэг вэ?", ["the local candidate", "the parties' share of seats", "the President", "the court"], 1],
      ["Germany has how many Länder?", "Германд хэдэн муж байдаг вэ?", ["12", "16", "20", "26"], 1],
      ["„ein Gesetz verabschieden“ means…", "„ein Gesetz verabschieden“ гэдэг нь…", ["to abolish a law", "to pass a law", "to break a law", "to read a law"], 1],
    ],
  ),
  L(
    "gc1-migration-integration",
    ["Migration and integration", "Шилжин суурьшилт ба нэгдэн уусалт"],
    ["Germany as a country of immigration: debates, terms and personal stories.", "Цагаачлалын орон болох Герман: маргаан, нэр томьёо, хувийн түүх."],
    25,
    [
      T(
        "A country of immigration",
        "Цагаачлалын орон",
        "For decades politicians said „Deutschland ist kein Einwanderungsland“. Reality was different:\n• 1955–1973: Gastarbeiter (guest workers) from Italy, Turkey, Greece, Yugoslavia and others came to West Germany; Vertragsarbeiter from Vietnam, Mozambique and other socialist countries came to the GDR.\n• 1990s: Spätaussiedler (ethnic Germans) from the former Soviet Union; refugees from the Yugoslav wars.\n• 2015–2016: more than a million asylum seekers, many from Syria. „Wir schaffen das“ (We can do this) became a famous and controversial phrase.\n• 2022: over a million refugees from Ukraine.\n\nToday more than a quarter of people in Germany have a Migrationshintergrund (a migration background), now often called Einwanderungsgeschichte.",
        "Олон арван жилийн турш улс төрчид „Deutschland ist kein Einwanderungsland“ (Герман цагаачлалын орон биш) гэж хэлдэг байв. Бодит байдал өөр байсан:\n• 1955–1973: Итали, Турк, Грек, Югослав зэрэг орноос зочин ажилчид (Gastarbeiter) Баруун Германд ирсэн; Вьетнам, Мозамбик болон бусад социалист орноос гэрээт ажилчид (Vertragsarbeiter) БНАГУ-д ирсэн.\n• 1990-ээд он: хуучин ЗХУ-аас герман угсаатнууд (Spätaussiedler); Югославын дайны дүрвэгсэд.\n• 2015–2016: сая гаруй орогнол хүсэгч, ихэнх нь Сириэс. „Wir schaffen das“ (Бид үүнийг даван туулна) алдартай бөгөөд маргаантай хэллэг болсон.\n• 2022: Украинаас сая гаруй дүрвэгч.\n\nӨнөөдөр Германд амьдарч буй хүмүүсийн дөрөвний нэгээс илүү нь шилжин суурьших гарал үүсэлтэй (Migrationshintergrund, одоо ихэвчлэн Einwanderungsgeschichte гэдэг).",
      ),
      T(
        "Talking about integration",
        "Нэгдэн уусалтын тухай ярих",
        "Key terms: der Integrationskurs (language and orientation course), die Einbürgerung (naturalisation), die doppelte Staatsbürgerschaft (dual citizenship), die Aufenthaltserlaubnis (residence permit), die Willkommenskultur, die Teilhabe (participation), die Diskriminierung, der Fachkräftezuzug.\n\nBalanced arguments:\n• „Zuwanderung kann den Fachkräftemangel lindern und die Gesellschaft bereichern.“\n• „Gleichzeitig stellt sie Kommunen vor große Herausforderungen, etwa bei Wohnraum und Schulen.“\n\nC1 means you can discuss sensitive topics objectively and respectfully, presenting several perspectives before your own.",
        "Гол нэр томьёо: der Integrationskurs (хэл, чиг баримжаа олгох сургалт), die Einbürgerung (иргэншил авах), die doppelte Staatsbürgerschaft (давхар иргэншил), die Aufenthaltserlaubnis (оршин суух зөвшөөрөл), die Willkommenskultur (угтан авах соёл), die Teilhabe (оролцоо), die Diskriminierung, der Fachkräftezuzug (мэргэжилтний цагаачлал).\n\nТэнцвэртэй үндэслэл:\n• „Zuwanderung kann den Fachkräftemangel lindern und die Gesellschaft bereichern.“ (Цагаачлал мэргэжилтний хомсдлыг зөөлрүүлж, нийгмийг баяжуулж чадна.)\n• „Gleichzeitig stellt sie Kommunen vor große Herausforderungen, etwa bei Wohnraum und Schulen.“ (Үүний зэрэгцээ орон сууц, сургууль зэрэгт орон нутагт томоохон сорилт үүсгэдэг.)\n\nC1 гэдэг нь эмзэг сэдвийг бодитой, хүндэтгэлтэйгээр хэлэлцэж, өөрийн байр сууриас өмнө хэд хэдэн өнцгийг танилцуулж чаддаг гэсэн үг.",
      ),
      N("Many Mongolians live in Germany, especially in Berlin, Munich and Leipzig. Their experiences are good examples for a personal opinion in the exam.", "Олон монгол хүн Германд, ялангуяа Берлин, Мюнхен, Лейпцигт амьдардаг. Тэдний туршлага шалгалтад хувийн санаа бодол илэрхийлэхэд сайн жишээ болно."),
    ],
    [
      ["die Einwanderung", "ди айнвандэрунг", "immigration", "цагаачлал"],
      ["die Einbürgerung", "ди айнбүргэрунг", "naturalisation", "иргэншил олгох"],
      ["die Aufenthaltserlaubnis", "ди ауфэнтхальтсэрлаупнис", "residence permit", "оршин суух зөвшөөрөл"],
      ["die Teilhabe", "ди тайльхаабэ", "participation", "оролцоо"],
      ["lindern", "линдэрн", "to ease", "зөөлрүүлэх"],
      ["bereichern", "бэрайхэрн", "to enrich", "баяжуулах"],
    ],
    [
      ["Meine Aufenthaltserlaubnis muss verlängert werden.", "майнэ ауфэнтхальтсэрлаупнис мус фэрлэнгэрт вэрдэн", "Миний оршин суух зөвшөөрлийг сунгах шаардлагатай."],
      ["Der Integrationskurs umfasst Sprache und Orientierung.", "дэр интэграциоонскурс умфаст шпраахэ унт ориэнтиирунг", "Интеграцийн сургалт хэл, чиг баримжаа олгох хэсгээс бүрдэнэ."],
      ["Zuwanderung kann eine Gesellschaft bereichern.", "цуувандэрунг кан айнэ гэзэльшафт бэрайхэрн", "Цагаачлал нийгмийг баяжуулж чадна."],
      ["Sie hat die deutsche Staatsbürgerschaft beantragt.", "зи хат ди дойчэ штаатсбүргэршафт бэантраакт", "Тэр Германы иргэншил хүссэн өргөдөл гаргасан."],
    ],
    [
      ["„die Einbürgerung“ is…", "„die Einbürgerung“ бол…", ["tourism", "naturalisation", "deportation", "a visa"], 1],
      ["West Germany's „Gastarbeiter“ came mainly…", "Баруун Германы „Gastarbeiter“ гол төлөв … ирсэн", ["1955–1973", "after 2015", "before 1900", "in 2022"], 0],
      ["„lindern“ means…", "„lindern“ гэдэг нь…", ["to worsen", "to ease", "to count", "to forbid"], 1],
      ["A C1 discussion of migration should be…", "Шилжин суурьшилтын C1 хэлэлцүүлэг … байх ёстой", ["one-sided", "objective and respectful", "very short", "only emotional"], 1],
    ],
  ),
  L(
    "gc1-medien-nachrichten",
    ["News and media literacy", "Мэдээ ба мэдээллийн бичиг үсэг"],
    ["Public broadcasting, quality press, fake news and how to read critically.", "Олон нийтийн өргөн нэвтрүүлэг, чанартай хэвлэл, худал мэдээ, шүүмжлэлтэй унших."],
    25,
    [
      T(
        "The German media landscape",
        "Германы хэвлэл мэдээллийн орчин",
        "• Öffentlich-rechtlicher Rundfunk: public broadcasters ARD (with the Tagesschau, the most-watched news at 8 pm), ZDF and Deutschlandfunk, financed by a household fee (Rundfunkbeitrag) — every household pays it, also foreign students.\n• Qualitätspresse: national newspapers such as the Süddeutsche Zeitung, Frankfurter Allgemeine Zeitung (FAZ), Die Zeit (weekly), Der Spiegel (news magazine).\n• Boulevardpresse: tabloids, most famously Bild, with big headlines and emotion.\n\nFor learners: „Tagesschau in 100 Sekunden“, „nachrichtenleicht.de“ (easy German) and Deutsche Welle's „Langsam gesprochene Nachrichten“ are excellent daily practice.",
        "• Öffentlich-rechtlicher Rundfunk: олон нийтийн өргөн нэвтрүүлэгч ARD (оройн 8 цагийн хамгийн их үзэгддэг мэдээ Tagesschau-тай), ZDF, Deutschlandfunk; өрхийн хураамжаар (Rundfunkbeitrag) санхүүждэг — өрх бүр, гадаад оюутан ч төлнө.\n• Qualitätspresse: Süddeutsche Zeitung, Frankfurter Allgemeine Zeitung (FAZ), Die Zeit (долоо хоног тутмын), Der Spiegel (мэдээний сэтгүүл) зэрэг үндэсний сонин.\n• Boulevardpresse: шар хэвлэл, хамгийн алдартай нь том гарчиг, сэтгэл хөдлөлтэй Bild.\n\nСуралцагчдад: „Tagesschau in 100 Sekunden“, „nachrichtenleicht.de“ (хялбар герман хэл), Deutsche Welle-ийн „Langsam gesprochene Nachrichten“ (удаан уншсан мэдээ) нь өдөр бүрийн гайхалтай дасгал.",
      ),
      T(
        "Reading critically",
        "Шүүмжлэлтэй унших",
        "Ask: Wer ist die Quelle? Ist das eine Nachricht (report) oder ein Kommentar (opinion)? Welche Wörter sind wertend (evaluative)?\n\nNews language signals distance: angeblich, mutmaßlich (suspected: der mutmaßliche Täter), Konjunktiv I (Der Sprecher sagte, man prüfe die Vorwürfe), sollen (Er soll …).\n\nFalschmeldungen / Fake News spread fast online. Check: Gibt es andere seriöse Quellen? Wann wurde das veröffentlicht? Ist das Bild echt (Rückwärtssuche / reverse image search)? Faktenchecker such as the „ARD-faktenfinder“ or „Correctiv“ help.",
        "Асуу: Эх сурвалж нь хэн бэ? Энэ мэдээ (Nachricht) үү, эсвэл тайлбар (Kommentar) уу? Ямар үг үнэлэмжтэй (wertend) вэ?\n\nМэдээний хэл зай барихыг илтгэдэг: angeblich (гэх), mutmaßlich (сэжиглэгдэж буй: der mutmaßliche Täter), Konjunktiv I (Der Sprecher sagte, man prüfe die Vorwürfe. Хэвлэлийн төлөөлөгч буруутгалыг шалгаж байна гэв), sollen (Er soll …).\n\nХудал мэдээ (Falschmeldungen / Fake News) онлайнаар хурдан тархдаг. Шалга: Өөр найдвартай эх сурвалж бий юу? Хэзээ нийтлэгдсэн бэ? Зураг жинхэнэ үү (урвуу хайлт)? „ARD-faktenfinder“, „Correctiv“ зэрэг баримт шалгагч тусална.",
      ),
      N("„mutmaßlich“ protects the presumption of innocence: until a court decides, the news says „der mutmaßliche Täter“, not „der Täter“.", "„mutmaßlich“ нь гэм буруугүйн зарчмыг хамгаална: шүүх шийдэх хүртэл мэдээнд „der Täter“ биш „der mutmaßliche Täter“ гэдэг."),
    ],
    [
      ["der Rundfunk", "дэр рунтфунк", "broadcasting", "өргөн нэвтрүүлэг"],
      ["die Schlagzeile", "ди шлаакцайлэ", "headline", "гарчиг"],
      ["der Kommentar", "дэр коммэнтаар", "opinion piece", "тайлбар нийтлэл"],
      ["mutmaßlich", "мутмааслих", "suspected, alleged", "сэжиглэгдэж буй"],
      ["die Falschmeldung", "ди фальшмэльдунг", "false report", "худал мэдээ"],
      ["seriös", "зэриёос", "reputable", "найдвартай"],
    ],
    [
      ["Die Tagesschau läuft jeden Abend um 20 Uhr.", "ди таагэсшау лойфт йээдэн аабэнт ум цванциг уур", "Tagesschau орой бүр 20 цагт гардаг."],
      ["Der mutmaßliche Täter wurde festgenommen.", "дэр мутмаасликэ тээтэр вурдэ фэстгэноммэн", "Сэжигтэн баривчлагдсан."],
      ["Das ist ein Kommentar, keine neutrale Nachricht.", "дас ист айн коммэнтаар кайнэ нойтраалэ наахрихт", "Энэ бол төвийг сахисан мэдээ биш, тайлбар нийтлэл."],
      ["Prüfen Sie, ob seriöse Quellen das bestätigen.", "прүүфэн зи об зэриёозэ квэллэн дас бэштээтигэн", "Найдвартай эх сурвалж үүнийг баталж байгаа эсэхийг шалгаарай."],
    ],
    [
      ["The most famous German TV news programme is…", "Германы хамгийн алдартай телевизийн мэдээний нэвтрүүлэг…", ["Bild", "Tagesschau", "Spiegel", "Duden"], 1],
      ["„der mutmaßliche Täter“ is…", "„der mutmaßliche Täter“ бол…", ["the convicted criminal", "the suspected perpetrator", "the victim", "the judge"], 1],
      ["„Boulevardpresse“ means…", "„Boulevardpresse“ гэдэг нь…", ["tabloids", "quality press", "radio", "street signs"], 0],
      ["Who must pay the Rundfunkbeitrag?", "Rundfunkbeitrag-ийг хэн төлөх ёстой вэ?", ["only TV owners", "every household", "only Germans", "nobody"], 1],
    ],
  ),
  L(
    "gc1-umwelt-energiewende",
    ["Climate policy and the Energiewende", "Уур амьсгалын бодлого ба эрчим хүчний шилжилт"],
    ["Germany's energy transition, its successes and controversies.", "Германы эрчим хүчний шилжилт, түүний амжилт ба маргаан."],
    25,
    [
      T(
        "What the Energiewende is",
        "Energiewende гэж юу вэ",
        "Energiewende (energy transition) is Germany's long-term plan to replace nuclear power and fossil fuels with renewable energy (erneuerbare Energien: Wind, Sonne, Biomasse, Wasser).\n• Atomausstieg: after the Fukushima disaster in 2011, Germany decided to leave nuclear power; the last three nuclear plants were shut down in April 2023.\n• Kohleausstieg: coal power is to end by 2038 at the latest.\n• Renewables now produce more than half of Germany's electricity.\n\nControversies: high electricity prices, the need for new power lines from the windy north to the industrial south, dependence on gas, and protests against wind turbines near villages („nicht in meinem Hinterhof“).",
        "Energiewende (эрчим хүчний шилжилт) нь цөмийн эрчим хүч, чулуужсан түлшийг сэргээгдэх эрчим хүчээр (erneuerbare Energien: салхи, нар, биомасс, ус) солих Германы урт хугацааны төлөвлөгөө.\n• Atomausstieg: 2011 оны Фукушимагийн гамшгийн дараа Герман цөмийн эрчим хүчнээс татгалзахаар шийдсэн; сүүлийн гурван цөмийн станцыг 2023 оны 4-р сард хаасан.\n• Kohleausstieg: нүүрсний эрчим хүчийг хамгийн оройтоод 2038 он гэхэд зогсооно.\n• Сэргээгдэх эрчим хүч одоо Германы цахилгааны талаас илүүг үйлдвэрлэдэг.\n\nМаргаан: цахилгааны өндөр үнэ, салхитай хойд нутгаас үйлдвэржсэн өмнөд нутаг руу шинэ цахилгаан дамжуулах шугам хэрэгтэй, хийн хамаарал, тосгоны ойролцоох салхин турбины эсрэг жагсаал („миний арын хашаанд биш“).",
      ),
      T(
        "Mongolia's perspective",
        "Монголын өнцөг",
        "Mongolia faces a mirror-image situation: it depends heavily on coal (Ulaanbaatar's winter air pollution comes largely from coal heating and power plants), but it has enormous potential for wind and solar energy in the Gobi. German companies and development agencies have taken part in Mongolian renewable projects.\n\nUseful phrases for a discussion:\n• Einerseits …, andererseits …\n• Langfristig betrachtet …\n• Die Kosten dürfen nicht allein auf die Verbraucher abgewälzt werden.\n• Es bedarf (+ Gen) massiver Investitionen in die Netze. (It requires…)\n• Klimaschutz und Wirtschaftswachstum schließen sich nicht aus.",
        "Монгол эсрэг дүр төрхтэй нөхцөлд байна: нүүрснээс ихээхэн хамааралтай (Улаанбаатарын өвлийн агаарын бохирдол голдуу нүүрсээр халаах, цахилгаан станцаас үүсдэг), гэхдээ Говьд салхи, нарны эрчим хүчний асар их нөөцтэй. Германы компани, хөгжлийн байгууллагууд Монголын сэргээгдэх эрчим хүчний төсөлд оролцож ирсэн.\n\nХэлэлцүүлэгт хэрэгтэй хэллэг:\n• Einerseits …, andererseits … (Нэг талаас …, нөгөө талаас …)\n• Langfristig betrachtet … (Урт хугацаанд авч үзвэл …)\n• Die Kosten dürfen nicht allein auf die Verbraucher abgewälzt werden. (Зардлыг зөвхөн хэрэглэгчдэд үүрүүлж болохгүй.)\n• Es bedarf (+ Gen) massiver Investitionen in die Netze. (Сүлжээнд асар их хөрөнгө оруулалт шаардлагатай.)\n• Klimaschutz und Wirtschaftswachstum schließen sich nicht aus. (Уур амьсгалыг хамгаалах ба эдийн засгийн өсөлт бие биеэ үгүйсгэхгүй.)",
      ),
      N("„Es bedarf + Genitiv“ is a very formal C1 structure: „Es bedarf weiterer Forschung.“ (Further research is needed.)", "„Es bedarf + Genitiv“ бол маш албан C1 бүтэц: „Es bedarf weiterer Forschung.“ (Цаашдын судалгаа шаардлагатай.)"),
    ],
    [
      ["die Energiewende", "ди энэргиивэндэ", "energy transition", "эрчим хүчний шилжилт"],
      ["erneuerbar", "эрнойэрбаар", "renewable", "сэргээгдэх"],
      ["der Ausstieg", "дэр аусштиик", "exit, phase-out", "татгалзах, гарах"],
      ["die Windkraft", "ди винткрафт", "wind power", "салхины эрчим хүч"],
      ["abwälzen auf", "апвэльцэн ауф", "to pass on (costs) to", "үүрүүлэх, шилжүүлэх"],
      ["der Verbraucher", "дэр фэрбраухэр", "consumer", "хэрэглэгч"],
    ],
    [
      ["Deutschland ist 2023 aus der Atomkraft ausgestiegen.", "дойчланд ист цванциг драйунтцванциг аус дэр аатомкрафт аусгэштиигэн", "Герман 2023 онд цөмийн эрчим хүчнээс татгалзсан."],
      ["Die Gobi hat ein riesiges Potenzial für Solarenergie.", "ди гоби хат айн риизигэс потэнциаль фүр золаарэнэргии", "Говь нарны эрчим хүчний асар их нөөцтэй."],
      ["Es bedarf massiver Investitionen in die Netze.", "эс бэдарф массиивэр инвэстициоонэн ин ди нэцэ", "Сүлжээнд асар их хөрөнгө оруулалт шаардлагатай."],
      ["Einerseits ist Strom teuer, andererseits sinken die Emissionen.", "айнэрзайтс ист штроом тойэр андэрэрзайтс зинкэн ди эмисиоонэн", "Нэг талаас цахилгаан үнэтэй, нөгөө талаас ялгарал буурч байна."],
    ],
    [
      ["When did Germany shut down its last nuclear plants?", "Герман сүүлийн цөмийн станцуудаа хэзээ хаасан бэ?", ["2011", "2023", "2038", "1990"], 1],
      ["„erneuerbare Energien“ are…", "„erneuerbare Energien“ бол…", ["fossil fuels", "renewable energies", "nuclear energies", "imported energies"], 1],
      ["„Es bedarf weiterer Studien“ means…", "„Es bedarf weiterer Studien“ гэдэг нь…", ["Further studies are needed.", "Studies are finished.", "Studies are useless.", "There are many studies."], 0],
      ["„Kohleausstieg“ is the plan to…", "„Kohleausstieg“ бол … төлөвлөгөө", ["open more coal mines", "end coal power", "export coal", "tax cars"], 1],
    ],
  ),
  L(
    "gc1-erorterung-gesellschaft",
    ["Writing a C1 argumentative text", "C1 түвшний үндэслэлтэй бичвэр бичих"],
    ["Plan, structure and phrase a Stellungnahme on a social issue.", "Нийгмийн асуудлаар байр суурь илэрхийлсэн бичвэрийг төлөвлөж, бүтэцлэж, илэрхийлэх."],
    30,
    [
      T(
        "From B2 Erörterung to C1 Stellungnahme",
        "B2 Erörterung-аас C1 Stellungnahme руу",
        "At B2 you listed pros and cons. At C1 you must weigh arguments, use examples and evidence, and write in a varied, precise style. In the Goethe C1 writing test (Teil 1) you write about 230 words on a topic, often based on a graph or several opinions.\n\nStructure:\n1. Einleitung: introduce the topic with a hook (a figure, a question, a current event) — „In Zeiten von …“, „Kaum ein Thema wird derzeit so kontrovers diskutiert wie …“\n2. Hauptteil: arguments with examples; counter-arguments and your rebuttal (Einwand und Entkräftung).\n3. Schluss: your weighed opinion and an outlook (Ausblick).",
        "B2-т та давуу, сул талыг жагсаасан. C1-д үндэслэлүүдийг жинлэж, жишээ, нотолгоо ашиглан, олон янзын, нарийн хэв маягаар бичих ёстой. Goethe C1-ийн бичгийн шалгалтад (1-р хэсэг) ихэвчлэн график эсвэл хэд хэдэн санал бодол дээр тулгуурлан 230 орчим үгтэй бичвэр бичнэ.\n\nБүтэц:\n1. Einleitung (оршил): сэдвийг сонирхол татахуйц зүйлээр (тоо, асуулт, өнөөгийн үйл явдал) танилцуул — „In Zeiten von …“ (… цаг үед), „Kaum ein Thema wird derzeit so kontrovers diskutiert wie …“ (Одоогоор … шиг маргаантай хэлэлцэгдэж буй сэдэв бараг байхгүй.)\n2. Hauptteil (гол хэсэг): жишээтэй үндэслэл; эсрэг үндэслэл ба түүнийг няцаах (Einwand und Entkräftung).\n3. Schluss (төгсгөл): жинлэсэн санал бодол ба ирээдүйн төсөөлөл (Ausblick).",
      ),
      T(
        "Phrases that score points",
        "Оноо авчрах хэллэг",
        "• Introducing an argument: Für … spricht vor allem, dass … / Ein gewichtiges Argument ist …\n• Example: Dies lässt sich am Beispiel … verdeutlichen. / So zeigt etwa …\n• Counter-argument: Dem lässt sich entgegenhalten, dass … / Kritiker wenden ein, dass …\n• Rebuttal: Dieses Argument greift jedoch zu kurz, da … (This argument falls short because…)\n• Weighing: Wägt man die Argumente gegeneinander ab, so … / Unterm Strich …\n• Opinion: Meines Erachtens … / Ich vertrete die Auffassung, dass …\n• Outlook: Es bleibt abzuwarten, ob … / Künftig wird es darauf ankommen, …",
        "• Үндэслэл оруулах: Für … spricht vor allem, dass … (… -ыг дэмжих гол зүйл нь …) / Ein gewichtiges Argument ist … (Жинтэй үндэслэл нь …)\n• Жишээ: Dies lässt sich am Beispiel … verdeutlichen. (Үүнийг … -ын жишээгээр тодруулж болно.) / So zeigt etwa …\n• Эсрэг үндэслэл: Dem lässt sich entgegenhalten, dass … (Үүний эсрэг … гэж хэлж болно.) / Kritiker wenden ein, dass … (Шүүмжлэгчид … гэж эсэргүүцдэг.)\n• Няцаах: Dieses Argument greift jedoch zu kurz, da … (Гэвч энэ үндэслэл дутмаг, учир нь …)\n• Жинлэх: Wägt man die Argumente gegeneinander ab, so … (Үндэслэлүүдийг жинлэвэл …) / Unterm Strich … (Эцсийн дүндээ …)\n• Санал: Meines Erachtens … (Миний бодлоор …) / Ich vertrete die Auffassung, dass …\n• Төсөөлөл: Es bleibt abzuwarten, ob … (… эсэхийг хүлээж харах хэрэгтэй.) / Künftig wird es darauf ankommen, … (Ирээдүйд … нь шийдвэрлэх ач холбогдолтой болно.)",
      ),
      N("Example topic for practice: „Sollte das Wahlalter auf 16 Jahre gesenkt werden?“ Write 230 words using at least five phrases from this lesson.", "Дасгалын сэдвийн жишээ: „Сонгуулийн насыг 16 болгож бууруулах уу?“ Энэ хичээлийн дор хаяж таван хэллэгийг ашиглан 230 үг бич."),
    ],
    [
      ["die Stellungnahme", "ди штэллунгнаамэ", "statement of opinion", "байр суурь"],
      ["gewichtig", "гэвихтих", "weighty", "жинтэй"],
      ["entgegenhalten", "энтгээгэнхальтэн", "to counter", "эсрэг хэлэх"],
      ["zu kurz greifen", "цу курц грайфэн", "to fall short", "дутмаг байх"],
      ["abwägen", "апвээгэн", "to weigh up", "жинлэх"],
      ["meines Erachtens", "майнэс эрахтэнс", "in my view", "миний бодлоор"],
      ["der Ausblick", "дэр аусблик", "outlook", "ирээдүйн төсөөлөл"],
    ],
    [
      ["Kaum ein Thema wird so kontrovers diskutiert wie dieses.", "каум айн тээма вирт зоо контровэрс дискутиирт вии диизэс", "Энэ шиг маргаантай хэлэлцэгдэж буй сэдэв бараг байхгүй."],
      ["Dieses Argument greift jedoch zu kurz.", "диизэс аргумэнт грайфт йэдох цу курц", "Гэвч энэ үндэслэл дутмаг байна."],
      ["Meines Erachtens überwiegen die Vorteile.", "майнэс эрахтэнс үүбэрвийгэн ди фортайлэ", "Миний бодлоор давуу тал нь давамгайлж байна."],
      ["Es bleibt abzuwarten, ob die Reform Erfolg hat.", "эс блайпт апцувартэн об ди рэформ эрфольк хат", "Шинэчлэл амжилттай болох эсэхийг хүлээж харах хэрэгтэй."],
    ],
    [
      ["„Dieses Argument greift zu kurz“ means it…", "„Dieses Argument greift zu kurz“ гэдэг нь…", ["is too long", "falls short", "is perfect", "is funny"], 1],
      ["„meines Erachtens“ =", "„meines Erachtens“ =", ["in my view", "in my house", "at my expense", "in my absence"], 0],
      ["„Kritiker wenden ein, dass …“ introduces…", "„Kritiker wenden ein, dass …“ юуг оруулдаг вэ?", ["a counter-argument", "a conclusion", "a greeting", "statistics only"], 0],
      ["A C1 conclusion should contain…", "C1 бичвэрийн төгсгөлд … байх ёстой", ["new unrelated topics", "a weighed opinion and an outlook", "only a question", "a list of words"], 1],
    ],
  ),
];

export const germanC1Part3: Module[] = [
  mod(5, "beruf-und-wirtschaft", bi("Work and business", "Ажил ба бизнес"), bi("Applications, business letters, meetings and negotiations, the world of work and the economy.", "Ажлын өргөдөл, бизнесийн захидал, хурал ба хэлэлцээ, ажлын орчин, эдийн засаг."), m5),
  mod(6, "politik-und-gesellschaft", bi("Politics and society", "Улс төр ба нийгэм"), bi("The political system, migration, the media, the Energiewende and argumentative writing.", "Улс төрийн тогтолцоо, шилжин суурьшилт, хэвлэл мэдээлэл, эрчим хүчний шилжилт, үндэслэлтэй бичвэр."), m6),
];

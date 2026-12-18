import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Intermediate B1, modules 3–4 (work and careers; travel experiences). For Mongolian speakers. To be checked by a French teacher. */

const m3 = [
  FL(
    "fb1-cv-and-cover-letter",
    ["The French CV and cover letter", "Францын CV ба мотивацын захидал"],
    ["What a French CV contains and how a lettre de motivation is built.", "Францын CV юу агуулдаг, мотивацын захидал хэрхэн бүтдэг вэ."],
    16,
    [
      T(
        "Le CV",
        "CV",
        "A French CV is usually one page: état civil (name, contact), titre (the job you want), expérience professionnelle (most recent first), formation (education), compétences (skills), langues, centres d'intérêt (interests). A photo is common but optional; do not include your salary.\nLanguage levels are given with the CEFR: Français : B1 (DELF B1). Mongolien : langue maternelle.\nUse noun phrases and past participles: Gestion d'une équipe de cinq personnes. Accueil des clients étrangers.",
        "Францын CV ихэвчлэн нэг хуудас: état civil (нэр, холбоо барих), titre (хүсэж буй ажил), expérience professionnelle (ажлын туршлага, хамгийн сүүлийнхийг эхэнд), formation (боловсрол), compétences (ур чадвар), langues (хэл), centres d'intérêt (сонирхол). Зураг түгээмэл боловч заавал биш; цалингаа бичихгүй.\нХэлний түвшинг Европын стандартаар өгнө: Français : B1 (DELF B1). Mongolien : langue maternelle (эх хэл).\нНэр үгийн хэллэг хэрэглэ: Gestion d'une équipe de cinq personnes. (Таван хүний багийг удирдсан.) Accueil des clients étrangers. (Гадаад үйлчлүүлэгч хүлээн авсан.)",
      ),
      T(
        "La lettre de motivation",
        "Мотивацын захидал",
        "Three parts, often called « vous, moi, nous »:\n1. Vous — why this company: Votre entreprise, leader dans…, m'intéresse particulièrement car…\n2. Moi — what I bring: Fort(e) d'une expérience de deux ans dans…, je maîtrise…\n3. Nous — what we can do together: Je serais ravi(e) de vous rencontrer pour…\nClosing formula: Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.",
        "Гурван хэсэг, ихэвчлэн «та, би, бид» гэж нэрлэдэг:\n1. Та — яагаад энэ компани: Votre entreprise, leader dans…, m'intéresse particulièrement car… (… салбарын тэргүүлэгч танай компани намайг онцгой сонирхуулж байна, учир нь…)\n2. Би — юу авчрах вэ: Fort(e) d'une expérience de deux ans dans…, je maîtrise… (… -д хоёр жилийн туршлагатай, би … -ийг эзэмшсэн.)\n3. Бид — хамтдаа юу хийж чадах вэ: Je serais ravi(e) de vous rencontrer pour… (Тантай уулзвал баяртай байх болно…)\нТөгсгөлийн томьёо: Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées. (Хүндэтгэсэн, …)",
      ),
    ],
    [
      ["la formation", "ла формасьон", "education, training", "боловсрол, сургалт"],
      ["les compétences (f)", "лэ компэтанс", "skills", "ур чадвар"],
      ["la lettre de motivation", "ла лэтр дө мотивасьон", "cover letter", "мотивацын захидал"],
      ["maîtriser", "мэтризэ", "to master", "эзэмших"],
      ["l'expérience professionnelle", "лэкспэрьянс профэсьонэль", "work experience", "ажлын туршлага"],
      ["la langue maternelle", "ла ланг матэрнэль", "mother tongue", "эх хэл"],
    ],
    [
      ["Je maîtrise l'anglais et le russe.", "жө мэтриз лангле э лө рюс", "I have a good command of English and Russian.", "Би англи, орос хэлийг сайн эзэмшсэн."],
      ["Votre entreprise m'intéresse particulièrement.", "вотр антрөприз мэнтэрэс партикюльермөман", "Your company particularly interests me.", "Танай компани намайг онцгой сонирхуулж байна."],
      ["Je serais ravie de vous rencontrer.", "жө сөрэ рави дө ву ранконтрэ", "I would be delighted to meet you.", "Тантай уулзвал би баяртай байх болно."],
    ],
    [
      ["In a French CV, experience is listed…", "Францын CV-д туршлагыг… жагсаадаг", [["most recent first", "хамгийн сүүлийнхийг эхэнд"], ["oldest first", "хамгийн эртнийхийг эхэнд"], ["alphabetically", "цагаан толгойн дарааллаар"]], 0],
      ["“la formation” on a CV means…", "CV дээрх “la formation” гэдэг нь…", [["education", "боловсрол"], ["the company's form", "компанийн маягт"], ["sport", "спорт"]], 0],
      ["The three parts of a lettre de motivation are often called…", "Мотивацын захидлын гурван хэсгийг ихэвчлэн… гэдэг", ["vous, moi, nous", "je, tu, il", "hier, aujourd'hui, demain"], 0],
    ],
  ),
  FL(
    "fb1-formal-job-interview",
    ["A formal job interview", "Албан ёсны ажлын ярилцлага"],
    ["Answer classic interview questions and ask your own.", "Ярилцлагын сонгодог асуултад хариулж, өөрөө асуулт асуух."],
    16,
    [
      T(
        "Classic questions",
        "Сонгодог асуултууд",
        "• Parlez-moi de vous / de votre parcours. — Tell me about yourself / your background.\n• Pourquoi avez-vous choisi notre entreprise ?\n• Quelles sont vos qualités et vos défauts ?\n• Où vous voyez-vous dans cinq ans ?\n• Quelles sont vos prétentions salariales ? — What salary do you expect?\nUseful answers: Je suis quelqu'un de rigoureux / dynamique / organisé. J'ai le sens du contact. Mon point faible, c'est que je suis parfois trop perfectionniste, mais j'apprends à…\nYour questions: Comment se passe une journée type ? Quelles sont les possibilités d'évolution ? Quand aurai-je une réponse ?",
        "• Parlez-moi de vous / de votre parcours. — Өөрийнхөө тухай / замналаа яриач.\n• Pourquoi avez-vous choisi notre entreprise ? — Яагаад манай компанийг сонгосон бэ?\n• Quelles sont vos qualités et vos défauts ? — Таны давуу болон сул тал юу вэ?\n• Où vous voyez-vous dans cinq ans ? — Таван жилийн дараа өөрийгөө хаана харж байна вэ?\n• Quelles sont vos prétentions salariales ? — Ямар цалин хүсэж байна вэ?\нХэрэгтэй хариулт: Je suis quelqu'un de rigoureux / dynamique / organisé. (Би нягт нямбай / эрч хүчтэй / зохион байгуулалттай хүн.) J'ai le sens du contact. (Би хүнтэй харилцах чадвартай.) Mon point faible, c'est que je suis parfois trop perfectionniste, mais j'apprends à… (Миний сул тал бол заримдаа хэт төгс хандах, гэхдээ … сурч байна.)\нТаны асуулт: Comment se passe une journée type ? (Ердийн нэг өдөр ямар байдаг вэ?) Quelles sont les possibilités d'évolution ? (Өсөх боломж ямар вэ?) Quand aurai-je une réponse ? (Хариуг хэзээ авах вэ?)",
      ),
      N(
        "Keep vous throughout, even if the interviewer is young and friendly, unless they invite you to use tu.",
        "Ярилцлага авагч залуу, найрсаг байсан ч тэр tu хэрэглэхийг санал болгохгүй л бол үргэлж vous хэрэглэ.",
      ),
    ],
    [
      ["le parcours", "лө паркур", "background, career path", "замнал"],
      ["les qualités et les défauts", "лэ калитэ э лэ дэфо", "strengths and weaknesses", "давуу ба сул тал"],
      ["rigoureux / rigoureuse", "ригурө / ригурөз", "rigorous, meticulous", "нягт нямбай"],
      ["l'évolution (f)", "лэволюсьон", "career progression", "ахиц, өсөлт"],
      ["la journée type", "ла журнэ тип", "a typical day", "ердийн өдөр"],
      ["le poste", "лө пост", "position, job", "албан тушаал"],
    ],
    [
      ["Je suis quelqu'un de très organisé.", "жө сүи кэлькэн дө трэ зорганизэ", "I'm a very organised person.", "Би маш зохион байгуулалттай хүн."],
      ["Pourquoi avez-vous postulé à ce poste ?", "пуркуа авэ-ву постюлэ а сө пост", "Why did you apply for this position?", "Яагаад энэ албан тушаалд өргөдөл гаргасан бэ?"],
      ["Comment se passe une journée type ?", "коман сө пас үн журнэ тип", "What does a typical day look like?", "Ердийн нэг өдөр ямар байдаг вэ?"],
    ],
    [
      ["“postuler” means…", "“postuler” гэдэг нь…", [["to apply (for a job)", "(ажилд) өргөдөл гаргах"], ["to post a letter", "захидал илгээх"], ["to sit down", "суух"]], 0],
      ["“Quelles sont vos prétentions salariales ?” asks about…", "“Quelles sont vos prétentions salariales ?” нь… асууж байна", [["the salary you expect", "хүсэж буй цалин"], ["your pretensions", "таны дүр эсгэлт"], ["your last employer", "өмнөх ажил олгогч"]], 0],
      ["In a French interview you should use…", "Францын ярилцлагад та… хэрэглэх ёстой", [["vous, unless invited to use tu", "tu хэрэглэхийг санал болгохоос нааш vous"], ["tu from the start", "эхнээсээ tu"], ["the infinitive only", "зөвхөн үйлийн эх"]], 0],
    ],
  ),
  FL(
    "fb1-professional-emails",
    ["Professional emails", "Ажлын имэйл"],
    ["Openings, requests, attachments and closings at work.", "Ажлын орчинд эхлэл, хүсэлт, хавсралт, төгсгөл."],
    14,
    [
      T(
        "Email formulas",
        "Имэйлийн томьёо",
        "Opening: Madame, Monsieur, (unknown) / Bonjour Madame Martin, (known, neutral) / Bonjour Paul, (colleague).\nPurpose: Je vous écris au sujet de… / Je me permets de vous contacter pour… / Suite à notre conversation téléphonique, …\nRequest: Pourriez-vous m'envoyer… ? Je vous serais reconnaissant(e) de… (I would be grateful if…)\nAttachment: Vous trouverez ci-joint (attached) le rapport. Je vous joins le devis (the quote).\nClosing: Je reste à votre disposition pour tout renseignement complémentaire. Bien cordialement, / Cordialement, (standard) — Bonne journée, (friendly).",
        "Эхлэл: Madame, Monsieur, (үл мэдэх) / Bonjour Madame Martin, (мэдэх, саармаг) / Bonjour Paul, (хамтран ажиллагч).\нЗорилго: Je vous écris au sujet de… (… -ийн талаар бичиж байна) / Je me permets de vous contacter pour… (… -ийн тулд тантай холбогдохыг зөвшөөрнө үү) / Suite à notre conversation téléphonique, … (Утсаар ярьсны дагуу…)\нХүсэлт: Pourriez-vous m'envoyer… ? (Надад … илгээж болох уу?) Je vous serais reconnaissant(e) de… (… бол талархах болно.)\нХавсралт: Vous trouverez ci-joint le rapport. (Тайланг хавсаргав.) Je vous joins le devis. (Үнийн саналыг хавсаргаж байна.)\нТөгсгөл: Je reste à votre disposition pour tout renseignement complémentaire. (Нэмэлт мэдээлэл хэрэгтэй бол бэлэн байна.) Bien cordialement, / Cordialement, (стандарт) — Bonne journée, (найрсаг).",
      ),
    ],
    [
      ["ci-joint", "си-жуэн", "attached", "хавсаргасан"],
      ["le devis", "лө дөви", "quote, estimate", "үнийн санал"],
      ["au sujet de", "о сюжэ дө", "about, regarding", "… -ийн талаар"],
      ["reconnaissant(e)", "рөконэсан(т)", "grateful", "талархсан"],
      ["à votre disposition", "а вотр диспозисьон", "at your disposal", "таны мэдэлд, бэлэн"],
      ["Cordialement", "кордьяльман", "Kind regards", "Хүндэтгэсэн"],
    ],
    [
      ["Je vous écris au sujet de la réunion de lundi.", "жө ву зэкри о сюжэ дө ла рэюньон дө лэнди", "I'm writing to you about Monday's meeting.", "Даваа гарагийн хурлын талаар танд бичиж байна."],
      ["Vous trouverez ci-joint le programme du séminaire.", "ву трувөрэ си-жуэн лө програм дү сэминэр", "Please find attached the seminar programme.", "Семинарын хөтөлбөрийг хавсаргав."],
      ["Je reste à votre disposition.", "жө рэст а вотр диспозисьон", "I remain at your disposal.", "Танд туслахад бэлэн байна."],
    ],
    [
      ["“Vous trouverez ci-joint…” announces…", "“Vous trouverez ci-joint…” нь… -ийг мэдэгдэнэ", [["an attachment", "хавсралт"], ["a meeting", "хурал"], ["a complaint", "гомдол"]], 0],
      ["The most standard email closing is…", "Хамгийн стандарт имэйлийн төгсгөл бол…", ["Cordialement,", "Bisous,", "Salut,"], 0],
      ["“le devis” is…", "“le devis” бол…", [["a quote / estimate", "үнийн санал"], ["a device", "төхөөрөмж"], ["a motto", "уриа"]], 0],
    ],
  ),
  FL(
    "fb1-on-the-phone-at-work",
    ["On the phone at work", "Ажил дээр утсаар ярих"],
    ["Calling, transferring, leaving a message and spelling names.", "Залгах, шилжүүлэх, мессеж үлдээх, нэр үсэглэх."],
    14,
    [
      T(
        "Phone phrases",
        "Утасны хэллэг",
        "Caller: Bonjour, ici Bat-Erdene, de la société Gobi Tours. Je voudrais parler à Madame Lefèvre, s'il vous plaît.\nReceptionist: C'est de la part de qui ? (Who's calling?) Ne quittez pas, je vous la passe. (Hold on, I'll put you through.) Elle est en ligne / en réunion. Voulez-vous laisser un message ? Pouvez-vous rappeler plus tard ?\nCaller: Pouvez-vous lui dire de me rappeler au 06 12 34 56 78 ? Je vous épelle mon nom : B comme Bernard, A comme Anatole…\nFrench phone numbers are said in pairs: 06 12 34 56 78 = zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit.",
        "Залгагч: Bonjour, ici Bat-Erdene, de la société Gobi Tours. Je voudrais parler à Madame Lefèvre, s'il vous plaît. (Сайн байна уу, Говь Турс компаниас Бат-Эрдэнэ байна. Хатагтай Лёфэвртэй ярих гэсэн юм.)\нХүлээн авагч: C'est de la part de qui ? (Хэн гэж хэлэх вэ?) Ne quittez pas, je vous la passe. (Түр хүлээгээрэй, холбож өгье.) Elle est en ligne / en réunion. (Тэр утсаар ярьж / хуралд байна.) Voulez-vous laisser un message ? Pouvez-vous rappeler plus tard ? (Дараа залгаж болох уу?)\нЗалгагч: Pouvez-vous lui dire de me rappeler au 06 12 34 56 78 ? (Над руу энэ дугаараар залгахыг түүнд хэлж өгөөч.) Je vous épelle mon nom : B comme Bernard, A comme Anatole… (Нэрээ үсэглэе: B — Bernard…)\нФранцад утасны дугаарыг хосоор нь хэлдэг: 06 12 34 56 78 = zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit.",
      ),
    ],
    [
      ["C'est de la part de qui ?", "сэ дө ла пар дө ки", "Who's calling?", "Хэн гэж хэлэх вэ?"],
      ["Ne quittez pas.", "нө китэ па", "Hold the line.", "Түр хүлээгээрэй."],
      ["passer quelqu'un", "пасэ кэлькэн", "to put someone through", "холбож өгөх"],
      ["laisser un message", "лэсэ эн мэсаж", "to leave a message", "мессеж үлдээх"],
      ["épeler", "эплэ", "to spell", "үсэглэх"],
      ["en ligne", "ан линь", "on the line, busy", "утсаар ярьж байгаа"],
    ],
    [
      ["Ne quittez pas, je vous le passe.", "нө китэ па, жө ву лө пас", "Hold on, I'll put you through to him.", "Түр хүлээгээрэй, түүнтэй холбож өгье."],
      ["Il est en réunion. Voulez-vous laisser un message ?", "иль э тан рэюньон. вулэ-ву лэсэ эн мэсаж", "He's in a meeting. Would you like to leave a message?", "Тэр хуралд байна. Мессеж үлдээх үү?"],
      ["Pouvez-vous épeler votre nom, s'il vous plaît ?", "пувэ-ву эплэ вотр ном, силь ву плэ", "Could you spell your name, please?", "Нэрээ үсэглэж өгнө үү?"],
    ],
    [
      ["“C'est de la part de qui ?” means…", "“C'est de la part de qui ?” гэдэг нь…", [["Who's calling?", "Хэн гэж хэлэх вэ?"], ["Which part is it?", "Аль хэсэг вэ?"], ["Who is leaving?", "Хэн явж байна вэ?"]], 0],
      ["“Ne quittez pas” on the phone means…", "Утсаар “Ne quittez pas” гэдэг нь…", [["hold the line", "түр хүлээ"], ["don't leave the company", "компаниас бүү гар"], ["hang up", "утсаа тасал"]], 0],
      ["French phone numbers are usually read…", "Францын утасны дугаарыг ихэвчлэн… уншдаг", [["in pairs of digits", "хос хосоор"], ["digit by digit", "нэг нэгээр"], ["in groups of three", "гурав гурваар"]], 0],
    ],
  ),
  FL(
    "fb1-reading-a-job-offer",
    ["Reading: a job offer", "Уншлага: ажлын зар"],
    ["Understand the structure and abbreviations of a French job advert.", "Францын ажлын зарын бүтэц, товчлолыг ойлгох."],
    14,
    [
      T(
        "Offre d'emploi",
        "Ажлын зар",
        "AGENCE DE VOYAGES « HORIZONS » — LYON\nRecrute : conseiller / conseillère voyages (H/F) — CDI, temps plein\nVos missions : accueillir et conseiller les clients ; organiser des circuits en Asie centrale et en Mongolie ; gérer les réservations (vols, hôtels, guides).\nProfil recherché : Bac+2 en tourisme ou expérience équivalente ; excellent relationnel ; anglais courant ; la connaissance du russe ou du mongol est un atout.\nNous offrons : salaire selon expérience + primes ; tickets-restaurant ; deux voyages d'étude par an.\nPoste à pourvoir dès que possible. Envoyez CV et lettre de motivation à recrutement@horizons-voyages.fr",
        "«ОРИЗОН» АЯЛАЛ ЖУУЛЧЛАЛЫН АГЕНТЛАГ — ЛИОН\нАжилтан авна: аяллын зөвлөх (эр/эм) — байнгын гэрээ, бүтэн цаг\нТаны үүрэг: үйлчлүүлэгчдийг хүлээн авч зөвлөх; Төв Ази, Монгол руу аялал зохион байгуулах; захиалга (нислэг, буудал, хөтөч) хариуцах.\нШаардлага: аялал жуулчлалын чиглэлээр Bac+2 (ахлах сургуулийн дараа 2 жил) эсвэл адил туршлага; харилцааны маш сайн чадвар; англи хэлээр чөлөөтэй; орос эсвэл монгол хэл мэдэх нь давуу тал.\нБид санал болгоно: туршлагаас хамаарсан цалин + урамшуулал; хоолны талон; жилд хоёр судалгааны аялал.\нАль болох хурдан ажилд орно. CV болон мотивацын захидлаа илгээнэ үү.",
      ),
    ],
    [
      ["recruter", "рөкрютэ", "to recruit, hire", "ажилд авах"],
      ["à temps plein / partiel", "а тан плэн / парсьель", "full-time / part-time", "бүтэн / хагас цагаар"],
      ["un atout", "эн нату", "an asset, a plus", "давуу тал"],
      ["les primes (f)", "лэ прим", "bonuses", "урамшуулал"],
      ["H/F", "аш / эф", "M/F (any gender)", "эр/эм (хүйс хамаарахгүй)"],
      ["à pourvoir", "а пурвуар", "to be filled (job)", "сул орон тоо"],
    ],
    [
      ["La connaissance du mongol est un atout.", "ла конэсанс дү монголь э тэн нату", "Knowledge of Mongolian is an asset.", "Монгол хэл мэдэх нь давуу тал."],
      ["C'est un CDI à temps plein.", "сэ тэн сэдэи а тан плэн", "It's a permanent full-time contract.", "Энэ бол бүтэн цагийн байнгын гэрээ."],
      ["Le poste est à pourvoir dès que possible.", "лө пост э та пурвуар дэ кө посибль", "The position is to be filled as soon as possible.", "Энэ ажлын байранд аль болох хурдан хүн авна."],
    ],
    [
      ["What type of contract is offered?", "Ямар төрлийн гэрээ санал болгож байна вэ?", [["permanent, full-time", "байнгын, бүтэн цаг"], ["fixed-term, part-time", "хугацаатай, хагас цаг"], ["an internship", "дадлага"]], 0],
      ["Which language is “un atout”?", "Аль хэл “давуу тал” вэ?", [["Russian or Mongolian", "орос эсвэл монгол"], ["German", "герман"], ["Spanish", "испани"]], 0],
      ["“H/F” in a job ad means…", "Ажлын зарт “H/F” гэдэг нь…", [["men or women can apply", "эр, эм хэн ч өргөдөл гаргаж болно"], ["hours per week", "долоо хоногийн цаг"], ["hotel/flight", "буудал/нислэг"]], 0],
      ["What is NOT among the benefits?", "Аль нь урамшууллын жагсаалтад байхгүй вэ?", [["a company car", "компанийн машин"], ["bonuses", "урамшуулал"], ["meal vouchers", "хоолны талон"]], 0],
    ],
  ),
];

const m4 = [
  FL(
    "fb1-relative-pronouns-qui-que-ou",
    ["Relative pronouns: qui, que, où", "Харьцангуй төлөөний үг: qui, que, où"],
    ["Join sentences to describe people, places and things.", "Хүн, газар, зүйлийг тайлбарлахдаа өгүүлбэрүүдийг нэгтгэх."],
    16,
    [
      T(
        "Which pronoun?",
        "Аль төлөөний үг?",
        "• qui = subject of the next verb (person or thing): J'ai un ami qui habite à Nice. (The friend lives.)\n• que (qu') = direct object: Le livre que je lis est passionnant. (I read the book.) With que, the past participle agrees: La ville que j'ai visitée.\n• où = place or time: La ville où je suis né. Le jour où je suis arrivé.\nTip: after qui comes a verb; after que comes a subject.\nMongolian puts the description before the noun (миний уншиж буй ном); French puts it after (le livre que je lis).",
        "• qui = дараагийн үйл үгийн өгүүлэгдэхүүн (хүн эсвэл зүйл): J'ai un ami qui habite à Nice. (Ниццад амьдардаг найз надад бий.)\n• que (qu') = шууд тусагдахуун: Le livre que je lis est passionnant. (Миний уншиж буй ном сонирхолтой.) que-тэй үед өнгөрсөн үйлт нэр зохицно: La ville que j'ai visitée.\n• où = газар эсвэл цаг: La ville où je suis né. (Миний төрсөн хот.) Le jour où je suis arrivé. (Намайг ирсэн өдөр.)\нЗөвлөгөө: qui-ийн дараа үйл үг, que-ийн дараа өгүүлэгдэхүүн ирнэ.\нМонгол хэлэнд тайлбар нь нэр үгийн өмнө (миний уншиж буй ном), франц хэлэнд араас нь (le livre que je lis) ордог.",
      ),
    ],
    [
      ["le guide", "лө гид", "guide", "хөтөч"],
      ["le séjour", "лө сэжур", "stay", "байрлал, аялал"],
      ["inoubliable", "инублиябль", "unforgettable", "мартагдашгүй"],
      ["le paysage", "лө пэизаж", "landscape", "байгалийн үзэмж"],
      ["l'auberge (f)", "лобэрж", "inn, hostel", "дэн буудал"],
      ["recommander", "рөкомандэ", "to recommend", "зөвлөх"],
    ],
    [
      ["C'est le guide qui nous a montré le lac.", "сэ лө гид ки ну за монтрэ лө лак", "He's the guide who showed us the lake.", "Энэ бол бидэнд нуурыг үзүүлсэн хөтөч."],
      ["L'auberge que tu m'as recommandée était parfaite.", "лобэрж кө тү ма рөкомандэ этэ парфэт", "The hostel you recommended to me was perfect.", "Чиний зөвлөсөн дэн буудал төгс байсан."],
      ["Je n'oublierai jamais le village où nous avons dormi.", "жө нублирэ жамэ лө вилаж у ну завон дорми", "I'll never forget the village where we slept.", "Бидний хоносон тосгоныг би хэзээ ч мартахгүй."],
    ],
    [
      ["“J'ai une amie ___ parle cinq langues.”", "“J'ai une amie ___ parle cinq langues.”", ["qui", "que", "où"], 0],
      ["“Le film ___ nous avons vu était long.”", "“Le film ___ nous avons vu était long.”", ["que", "qui", "où"], 0],
      ["“C'est le café ___ on s'est rencontrés.”", "“C'est le café ___ on s'est rencontrés.”", ["où", "que", "qui"], 0],
      ["“Les photos que j'ai ___ sont belles.” (prendre)", "“Les photos que j'ai ___ sont belles.” (prendre)", ["prises", "pris", "prenées"], 0],
    ],
  ),
  FL(
    "fb1-booking-and-travel-problems",
    ["Bookings and travel problems", "Захиалга ба аяллын бэрхшээл"],
    ["Lost luggage, delays, cancellations and changing a booking.", "Ачаа алдагдах, саатал, цуцлалт, захиалга өөрчлөх."],
    16,
    [
      T(
        "When things go wrong",
        "Зүйл буруу эргэхэд",
        "At the airport: Mon vol a été annulé / retardé. J'ai raté ma correspondance. Ma valise n'est pas arrivée — I need to fill in a déclaration de perte (loss report) at the baggage counter.\nChanging plans: Je voudrais modifier / annuler ma réservation. Est-ce que c'est remboursable ? Y a-t-il des frais (fees) ?\nAt the hotel: La chambre ne correspond pas à ce que j'ai réservé. Le chauffage ne marche pas. Il y a une erreur sur la facture.\nAsk for help: Qu'est-ce que vous pouvez me proposer ? J'aimerais parler au responsable.\nPassive “a été annulé” = was cancelled (you will study the passive at B2).",
        "Нисэх буудалд: Mon vol a été annulé / retardé. (Нислэг маань цуцлагдсан / хойшилсон.) J'ai raté ma correspondance. (Дамжин нислэгээсээ хоцорсон.) Ma valise n'est pas arrivée — ачааны цонхонд déclaration de perte (алдагдлын мэдүүлэг) бөглөх хэрэгтэй.\нТөлөвлөгөө өөрчлөх: Je voudrais modifier / annuler ma réservation. (Захиалгаа өөрчлөх / цуцлах гэсэн юм.) Est-ce que c'est remboursable ? (Мөнгө буцаагддаг уу?) Y a-t-il des frais ? (Хураамж байгаа юу?)\нЗочид буудалд: La chambre ne correspond pas à ce que j'ai réservé. (Өрөө миний захиалсантай таарахгүй байна.) Le chauffage ne marche pas. (Халаалт ажиллахгүй байна.) Il y a une erreur sur la facture. (Нэхэмжлэхэд алдаа байна.)\нТусламж хүсэх: Qu'est-ce que vous pouvez me proposer ? (Надад юу санал болгож чадах вэ?) J'aimerais parler au responsable. (Хариуцсан хүнтэй ярьмаар байна.)\n«a été annulé» = цуцлагдсан (үйлдэгдэх хэвийг B2-т судална).",
      ),
    ],
    [
      ["annulé(e)", "анюлэ", "cancelled", "цуцлагдсан"],
      ["retardé(e)", "рөтардэ", "delayed", "хойшилсон"],
      ["la valise", "ла вализ", "suitcase", "чемодан"],
      ["remboursable", "рамбурсабль", "refundable", "мөнгө буцаагддаг"],
      ["les frais (m)", "лэ фрэ", "fees, costs", "хураамж, зардал"],
      ["le / la responsable", "лө / ла рэспонсабль", "the person in charge", "хариуцсан хүн"],
    ],
    [
      ["Mon vol pour Paris a été annulé à cause de la neige.", "мон воль пур пари а этэ анюлэ а коз дө ла нэж", "My flight to Paris was cancelled because of the snow.", "Парис руу нисэх нислэг маань цаснаас болж цуцлагдсан."],
      ["Ma valise n'est pas arrivée à Oulan-Bator.", "ма вализ нэ па зарива а улан-батор", "My suitcase didn't arrive in Ulaanbaatar.", "Миний чемодан Улаанбаатарт ирээгүй."],
      ["Est-ce que je peux modifier ma réservation sans frais ?", "эс кө жө пө модифие ма рэзэрвасьон сан фрэ", "Can I change my booking without a fee?", "Захиалгаа хураамжгүйгээр өөрчилж болох уу?"],
    ],
    [
      ["“Mon vol a été retardé” means…", "“Mon vol a été retardé” гэдэг нь…", [["my flight was delayed", "нислэг маань хойшилсон"], ["my flight was early", "нислэг маань эрт ирсэн"], ["I missed my flight", "нислэгээсээ хоцорсон"]], 0],
      ["To report lost luggage you fill in…", "Алдагдсан ачааг мэдэгдэхийн тулд… бөглөнө", ["une déclaration de perte", "une lettre de motivation", "un devis"], 0],
      ["“Y a-t-il des frais ?” asks…", "“Y a-t-il des frais ?” нь… асууж байна", [["whether there are fees", "хураамж байгаа эсэхийг"], ["whether it's fresh", "шинэхэн эсэхийг"], ["whether it's cold", "хүйтэн эсэхийг"]], 0],
    ],
  ),
  FL(
    "fb1-telling-a-trip",
    ["Telling a trip", "Аяллаа ярих"],
    ["Describe a past journey: places, people, impressions and a highlight.", "Өнгөрсөн аяллаа тайлбарлах: газар, хүмүүс, сэтгэгдэл, онцлох мөч."],
    14,
    [
      T(
        "Impressions",
        "Сэтгэгдэл",
        "Describe (imparfait): Le paysage était magnifique. Il y avait du monde partout. Les gens étaient très accueillants.\nNarrate (passé composé): On a loué une voiture, on a traversé les Alpes, on a dormi chez l'habitant (in a local's home).\nImpressions: Ce qui m'a le plus marqué, c'est… (What struck me most was…) J'ai été impressionné(e) par… Ça valait le coup ! (It was worth it!) C'était dépaysant (a change of scenery, exotic).\nRegret or advice: Si c'était à refaire, je… Je te conseille de…",
        "Дүрслэх (imparfait): Le paysage était magnifique. (Байгаль үзэсгэлэнтэй байсан.) Il y avait du monde partout. (Хаа сайгүй хүн их байсан.) Les gens étaient très accueillants. (Хүмүүс маш зочломтгой байсан.)\нХүүрнэх (passé composé): On a loué une voiture, on a traversé les Alpes, on a dormi chez l'habitant. (Машин түрээслээд Альпийг гаталж, нутгийн хүний гэрт хоносон.)\нСэтгэгдэл: Ce qui m'a le plus marqué, c'est… (Хамгийн их сэтгэлд үлдсэн нь…) J'ai été impressionné(e) par… (… намайг гайхшруулсан.) Ça valait le coup ! (Үнэ цэнэтэй байсан!) C'était dépaysant. (Огт өөр орчин байсан.)\нХарамсал эсвэл зөвлөгөө: Si c'était à refaire, je… (Дахин хийх байсан бол би…) Je te conseille de… (Чамд … -ийг зөвлөе.)",
      ),
    ],
    [
      ["accueillant(e)", "акөйан(т)", "welcoming", "зочломтгой"],
      ["louer", "луэ", "to rent", "түрээслэх"],
      ["chez l'habitant", "шэ лабитан", "in a local's home", "нутгийн хүний гэрт"],
      ["marquer", "маркэ", "to leave a mark, impress", "сэтгэлд үлдэх"],
      ["Ça valait le coup !", "са валэ лө ку", "It was worth it!", "Үнэ цэнэтэй байсан!"],
      ["dépaysant(e)", "дэпэизан(т)", "exotic, a change of scene", "огт өөр орчин"],
    ],
    [
      ["Ce qui m'a le plus marqué, c'est le silence du désert.", "сө ки ма лө плю маркэ, сэ лө силанс дү дэзэр", "What struck me most was the silence of the desert.", "Хамгийн их сэтгэлд үлдсэн нь цөлийн нам гүм байлаа."],
      ["On a dormi chez l'habitant en Provence.", "он на дорми шэ лабитан ан прованс", "We stayed in a local's home in Provence.", "Бид Прованст нутгийн хүний гэрт хоносон."],
      ["Le voyage était long, mais ça valait le coup !", "лө вуаяж этэ лон, мэ са валэ лө ку", "The trip was long but it was worth it!", "Аялал урт байсан ч үнэ цэнэтэй байлаа!"],
    ],
    [
      ["“Ça valait le coup” means…", "“Ça valait le coup” гэдэг нь…", [["it was worth it", "үнэ цэнэтэй байсан"], ["it was a blow", "цохилт байсан"], ["it was expensive", "үнэтэй байсан"]], 0],
      ["Which tense describes the landscape of your trip?", "Аяллын байгалийг аль цаг дүрсэлдэг вэ?", ["imparfait", "passé composé", "futur proche"], 0],
      ["“Les gens étaient accueillants” means people were…", "“Les gens étaient accueillants” — хүмүүс… байсан", [["welcoming", "зочломтгой"], ["busy", "завгүй"], ["absent", "байхгүй"]], 0],
    ],
  ),
  FL(
    "fb1-making-a-complaint",
    ["Making a complaint", "Гомдол гаргах"],
    ["Complain politely but firmly, in person and in writing.", "Биечлэн болон бичгээр эелдэг боловч тууштай гомдол гаргах."],
    14,
    [
      T(
        "Firm and polite",
        "Тууштай бас эелдэг",
        "Explain: Je vous contacte pour vous signaler un problème. J'ai acheté… le…, or… (and yet…)\nDescribe: L'article est arrivé endommagé (damaged). La commande est incomplète. Le service était vraiment décevant (disappointing).\nDemand: Je souhaiterais être remboursé(e) / obtenir un échange / un geste commercial (a goodwill gesture). Je vous demande de… dans les plus brefs délais (as soon as possible).\nStay calm: Je comprends que ce n'est pas de votre faute, mais…\nIn France, a written complaint (une réclamation) is often more effective than a phone call; keep a copy.",
        "Тайлбарлах: Je vous contacte pour vous signaler un problème. (Асуудал мэдэгдэхээр тантай холбогдож байна.) J'ai acheté… le…, or… (… -нд … худалдаж авсан, гэтэл…)\нДүрслэх: L'article est arrivé endommagé. (Бараа эвдэрсэн ирсэн.) La commande est incomplète. (Захиалга дутуу байна.) Le service était vraiment décevant. (Үйлчилгээ үнэхээр сэтгэл дундуур байлаа.)\нШаардах: Je souhaiterais être remboursé(e) / obtenir un échange / un geste commercial. (Мөнгөө буцааж авах / солих / нөхөн олговор авахыг хүсэж байна.) Je vous demande de… dans les plus brefs délais. (Аль болох богино хугацаанд … -ийг хүсэж байна.)\нТайван байх: Je comprends que ce n'est pas de votre faute, mais… (Таны буруу биш гэдгийг ойлгож байна, гэхдээ…)\нФранцад бичгээр гаргасан гомдол (une réclamation) утсаар ярихаас илүү үр дүнтэй байдаг; хуулбарыг хадгал.",
      ),
    ],
    [
      ["la réclamation", "ла рэкламасьон", "complaint, claim", "гомдол"],
      ["endommagé(e)", "андомажэ", "damaged", "гэмтсэн"],
      ["décevant(e)", "дэсөван(т)", "disappointing", "сэтгэл дундуур"],
      ["signaler", "синьялэ", "to report, point out", "мэдэгдэх"],
      ["dans les plus brefs délais", "дан лэ плю брэф дэлэ", "as soon as possible", "аль болох богино хугацаанд"],
      ["le geste commercial", "лө жэст комэрсьяль", "goodwill gesture", "нөхөн олговор"],
    ],
    [
      ["Je vous écris pour signaler un problème avec ma commande.", "жө ву зэкри пур синьялэ эн проблэм авэк ма командь", "I'm writing to report a problem with my order.", "Захиалгатай холбоотой асуудал мэдэгдэхээр бичиж байна."],
      ["Le téléphone est arrivé endommagé.", "лө тэлэфон э тарива андомажэ", "The phone arrived damaged.", "Утас гэмтэлтэй ирсэн."],
      ["Je souhaiterais être remboursée dans les plus brefs délais.", "жө суэтөрэ этр рамбурсэ дан лэ плю брэф дэлэ", "I would like to be refunded as soon as possible.", "Мөнгөө аль болох хурдан буцааж авахыг хүсэж байна."],
    ],
    [
      ["“décevant” means…", "“décevant” гэдэг нь…", [["disappointing", "сэтгэл дундуур"], ["deceiving", "хуурамч"], ["exciting", "сэтгэл хөдөлгөм"]], 0],
      ["“une réclamation” is…", "“une réclamation” бол…", [["a complaint", "гомдол"], ["an advert", "сурталчилгаа"], ["a receipt", "баримт"]], 0],
      ["In France, a complaint is often more effective…", "Францад гомдол ихэвчлэн… илүү үр дүнтэй", [["in writing", "бичгээр"], ["shouted loudly", "чанга хашгирвал"], ["on social media only", "зөвхөн сошиал дээр"]], 0],
    ],
  ),
  FL(
    "fb1-listening-travel-podcast",
    ["Listening: a travel podcast", "Сонсгол: аяллын подкаст"],
    ["A French traveller talks about her trip along the Silk Road.", "Франц аялагч Торгоны замаар хийсэн аяллаа ярьж байна."],
    16,
    [
      T(
        "Le podcast « Ailleurs »",
        "«Өөр газар» подкаст",
        "Listen to the examples first, then read.\n\nBonjour à tous et bienvenue dans « Ailleurs ». Aujourd'hui, je vous raconte mon voyage sur la route de la soie. Je suis partie de Samarcande en mai, avec un sac à dos et très peu d'argent. Ce qui m'a le plus surprise, c'est l'hospitalité : partout où j'allais, des familles m'invitaient à boire le thé. En Mongolie, j'ai passé deux semaines avec des éleveurs nomades. Le matin, on trayait les juments ; le soir, on écoutait les chants longs sous les étoiles. Bien sûr, tout n'était pas facile : un jour, mon bus est resté bloqué dans la boue pendant six heures ! Mais si c'était à refaire, je repartirais demain. Mon conseil : voyagez lentement.",
        "Эхлээд жишээнүүдийг сонсоод дараа нь унш.\n\нБүгдэд нь сайн байна уу, «Өөр газар»-т тавтай морил. Өнөөдөр би Торгоны замаар хийсэн аяллаа ярья. Би тавдугаар сард Самаркандаас үүргэвч, маш бага мөнгөтэй гарсан. Намайг хамгийн их гайхшруулсан нь зочломтгой байдал: хаашаа ч явсан айлууд намайг цайнд урьдаг байлаа. Монголд би нүүдэлчин малчидтай хоёр долоо хоног өнгөрөөсөн. Өглөө гүү сааж, орой нь оддын дор уртын дуу сонсдог байлаа. Мэдээж бүх зүйл амар байгаагүй: нэг өдөр автобус маань шаварт зургаан цаг суусан! Гэхдээ дахин хийх байсан бол маргааш л явна. Миний зөвлөгөө: удаан аялаарай.",
      ),
    ],
    [
      ["la route de la soie", "ла рут дө ла суа", "the Silk Road", "Торгоны зам"],
      ["le sac à dos", "лө сак а до", "backpack", "үүргэвч"],
      ["l'hospitalité (f)", "лоспиталитэ", "hospitality", "зочломтгой байдал"],
      ["traire", "трэр", "to milk", "саах"],
      ["la jument", "ла жүман", "mare", "гүү"],
      ["la boue", "ла бу", "mud", "шавар"],
    ],
    [
      ["Partout où j'allais, des familles m'invitaient à boire le thé.", "партү у жалэ, дэ фамий мэнвитэ а буар лө тэ", "Everywhere I went, families invited me for tea.", "Хаашаа ч явсан айлууд намайг цайнд урьдаг байлаа."],
      ["Le matin, on trayait les juments.", "лө матэн, он трэйэ лэ жүман", "In the morning we milked the mares.", "Өглөө бид гүү саадаг байлаа."],
      ["Mon bus est resté bloqué dans la boue pendant six heures.", "мон бүс э рэстэ блокэ дан ла бу пандан си зөр", "My bus was stuck in the mud for six hours.", "Автобус маань шаварт зургаан цаг суусан."],
    ],
    [
      ["Where did the traveller start her trip?", "Аялагч аяллаа хаанаас эхлүүлсэн бэ?", [["Samarkand", "Самарканд"], ["Ulaanbaatar", "Улаанбаатар"], ["Paris", "Парис"]], 0],
      ["What surprised her most?", "Түүнийг юу хамгийн их гайхшруулсан бэ?", [["the hospitality", "зочломтгой байдал"], ["the prices", "үнэ"], ["the food", "хоол"]], 0],
      ["What happened to her bus?", "Түүний автобусанд юу тохиолдсон бэ?", [["it was stuck in the mud", "шаварт суусан"], ["it was cancelled", "цуцлагдсан"], ["it was stolen", "хулгайлагдсан"]], 0],
      ["What is her advice?", "Түүний зөвлөгөө юу вэ?", [["travel slowly", "удаан аял"], ["travel in a group", "бүлгээр аял"], ["take a lot of money", "их мөнгө ав"]], 0],
    ],
  ),
];

export const frenchB1Part2: Module[] = [
  mod(3, "work-and-careers", ["Work and careers", "Ажил ба карьер"], ["CV, interview, emails, phone and job offers.", "CV, ярилцлага, имэйл, утас, ажлын зар."], m3),
  mod(4, "travel-experiences", ["Travel experiences", "Аяллын туршлага"], ["Relative pronouns, travel problems, complaints and stories.", "Харьцангуй төлөөний үг, аяллын бэрхшээл, гомдол, түүх."], m4),
];

import type { Module } from "../types";
import { FL, mod, T } from "./french-common";

/* French — Mastery C2, modules 7–8 (cultural and linguistic nuance; ideas and philosophy). For Mongolian speakers. To be checked by a French teacher.
   Quotations are short and from public-domain authors. */

const m7 = [
  FL(
    "fc2-academie-francaise",
    ["The Académie française and the norm", "Францын академи ба хэм хэмжээ"],
    ["Who decides what is « correct » French? Norm, usage and dictionaries.", "« Зөв » франц хэлийг хэн шийддэг вэ? Хэм хэмжээ, хэрэглээ, толь бичиг."],
    16,
    [
      T(
        "Les Immortels",
        "Үхэшгүй мөнхийнхөн",
        "Founded in 1635 by Cardinal Richelieu, the Académie française has 40 members elected for life, nicknamed « les Immortels », who wear a green embroidered uniform (l'habit vert) and a sword. Its mission: to watch over the French language and to write its Dictionary (the 9th edition was completed in 2024, after about a century of work).\nIn reality, its decisions are recommendations: usage is shaped by speakers, schools, the media and dictionaries like Le Petit Robert and Le Petit Larousse, which add new words every year (e.g. « divulgâcher », « écoanxiété »).\nThe norm (la norme) vs usage (l'usage): « Après qu'il soit parti » is very common but the norm requires « après qu'il est parti » (indicative). « Malgré que » is condemned by purists but widely used. At C2, know the norm, recognise usage, and choose consciously.\nThe 1990 spelling reform (les rectifications orthographiques) allows « nénufar », « ognon », « evènement », « il paraît/parait »: both spellings are accepted.",
        "1635 онд кардинал Ришельёгийн үүсгэн байгуулсан Францын академи насан туршдаа сонгогдсон 40 гишүүнтэй бөгөөд тэднийг « les Immortels » (Үхэшгүй мөнхийнхөн) гэдэг; тэд хатгамалтай ногоон дүрэмт хувцас (l'habit vert), сэлэм зүүдэг. Зорилго нь: франц хэлийг хамгаалах, Толь бичгийг нь бичих (9-р хэвлэл нь бараг зуун жилийн ажлын дараа 2024 онд дууссан).\нБодит байдал дээр түүний шийдвэр зөвлөмж төдий: хэрэглээг хэлэгчид, сургууль, хэвлэл мэдээлэл, жил бүр шинэ үг нэмдэг Le Petit Robert, Le Petit Larousse зэрэг толь бичгүүд бүрдүүлдэг (жишээ нь « divulgâcher », « écoanxiété » — экологийн түгшүүр).\нХэм хэмжээ (la norme) ба хэрэглээ (l'usage): « Après qu'il soit parti » маш түгээмэл боловч хэм хэмжээ « après qu'il est parti » (ердийн хэв)-г шаарддаг. « Malgré que »-г цэвэршүүлэгчид буруушаадаг ч өргөн хэрэглэдэг. C2 түвшинд хэм хэмжээг мэдэж, хэрэглээг таньж, ухамсартайгаар сонго.\n1990 оны үсгийн шинэчлэл (les rectifications orthographiques) « nénufar », « ognon », « evènement », « il paraît/parait »-г зөвшөөрдөг: хоёр бичлэг хоёулаа хүлээн зөвшөөрөгддөг.",
      ),
    ],
    [
      ["l'Académie française", "лакадэми франсэз", "the French Academy", "Францын академи"],
      ["les Immortels", "лэ зимортэль", "members of the Académie", "академийн гишүүд"],
      ["la norme", "ла норм", "the norm, standard", "хэм хэмжээ"],
      ["l'usage (m)", "люзаж", "usage", "хэрэглээ"],
      ["le puriste", "лө пюрист", "purist", "цэвэршүүлэгч"],
      ["l'orthographe (f)", "лортограф", "spelling", "зөв бичих дүрэм"],
    ],
    [
      ["L'Académie française a été fondée en 1635.", "лакадэми франсэз а этэ фондэ ан сэз сан трант-сэнк", "The Académie française was founded in 1635.", "Францын академи 1635 онд байгуулагдсан."],
      ["Selon la norme, on dit « après qu'il est parti ».", "сөлон ла норм, он ди апрэ киль э парти", "According to the norm, one says “après qu'il est parti”.", "Хэм хэмжээний дагуу « après qu'il est parti » гэж хэлнэ."],
      ["Les deux orthographes sont acceptées.", "лэ дө зортограф сон таксэптэ", "Both spellings are accepted.", "Хоёр бичлэг хоёулаа хүлээн зөвшөөрөгддөг."],
    ],
    [
      ["How many members does the Académie française have?", "Францын академи хэдэн гишүүнтэй вэ?", ["40", "100", "12"], 0],
      ["According to the norm, “après que” is followed by…", "Хэм хэмжээний дагуу “après que”-гийн дараа… ирнэ", [["the indicative", "ердийн хэв"], ["the subjunctive", "subjonctif"], ["the infinitive", "үйлт нэр"]], 0],
      ["The Académie's decisions are…", "Академийн шийдвэр…", [["recommendations; usage decides in practice", "зөвлөмж; бодит байдалд хэрэглээ шийддэг"], ["laws with fines", "торгуультай хууль"], ["ignored by everyone", "хэн ч тоодоггүй"]], 0],
    ],
  ),
  FL(
    "fc2-feminisation",
    ["Feminisation of job titles", "Мэргэжлийн нэрийг эмэгтэйлэх"],
    ["Madame la ministre or Madame le ministre? A linguistic and social debate.", "Madame la ministre уу, Madame le ministre үү? Хэл шинжлэл ба нийгмийн маргаан."],
    16,
    [
      T(
        "La féminisation des noms de métiers",
        "Мэргэжлийн нэрийг эмэгтэйлэх",
        "For a long time, the prestigious professions had only a masculine form: le ministre, le professeur, le docteur, l'écrivain, l'auteur. Women in these jobs were called « Madame le ministre ».\nQuebec, Belgium and Switzerland feminised job titles from the 1970s–90s. In France, a circular of 1998 encouraged feminisation in administration, and in 2019 the Académie française finally accepted it, after decades of resistance.\nCurrent forms: la ministre, la professeure, la docteure, l'autrice (or l'auteure), l'écrivaine, la cheffe (or la chef), la pompière, la sapeuse-pompière, la procureure, l'ingénieure.\nDebates remain: « autrice » vs « auteure », and some women prefer the masculine form for their title. Rule of thumb: follow the person's own choice and the usage of the institution.\nThis debate shows a C2 point: grammar is linked to society. Grammatical gender in French is not neutral, unlike Mongolian, which has no grammatical gender.",
        "Удаан хугацааны турш нэр хүндтэй мэргэжлүүд зөвхөн эр хүйсийн хэлбэртэй байсан: le ministre (сайд), le professeur (багш, профессор), le docteur (эмч), l'écrivain (зохиолч), l'auteur (зохиогч). Эдгээр ажилд байгаа эмэгтэйчүүдийг « Madame le ministre » гэдэг байв.\нКвебек, Бельги, Швейцарь 1970–90-ээд онд мэргэжлийн нэрийг эмэгтэйлсэн. Францад 1998 оны тойрох бичиг захиргаанд эмэгтэйлэхийг дэмжиж, 2019 онд Францын академи олон арван жилийн эсэргүүцлийн эцэст эцэслэн хүлээн зөвшөөрсөн.\нОдоогийн хэлбэр: la ministre, la professeure, la docteure, l'autrice (эсвэл l'auteure), l'écrivaine, la cheffe (эсвэл la chef), la pompière (гал сөнөөгч), la sapeuse-pompière, la procureure (прокурор), l'ingénieure (инженер).\нМаргаан үргэлжилсээр: « autrice » ба « auteure », зарим эмэгтэй цолдоо эр хүйсийн хэлбэрийг илүүд үздэг. Ерөнхий дүрэм: тухайн хүний өөрийн сонголт ба байгууллагын хэрэглээг дага.\нЭнэ маргаан C2-ын нэг санааг харуулдаг: дүрэм нийгэмтэй холбоотой. Франц хэлний хүйс саармаг биш, хүйсгүй монгол хэлээс ялгаатай.",
      ),
    ],
    [
      ["la féminisation", "ла фэминизасьон", "feminisation", "эмэгтэйлэх"],
      ["l'autrice (f)", "лотрис", "female author", "эмэгтэй зохиогч"],
      ["la cheffe", "ла шэф", "female chief, chef", "эмэгтэй дарга, тогооч"],
      ["le genre grammatical", "лө жанр граматикаль", "grammatical gender", "хэлзүйн хүйс"],
      ["la circulaire", "ла сиркюлэр", "official circular", "тойрох бичиг"],
      ["la résistance", "ла рэзистанс", "resistance", "эсэргүүцэл"],
    ],
    [
      ["Madame la ministre a pris la parole.", "мадам ла министр а при ла пароль", "The (woman) minister took the floor.", "Сайд хатагтай үг хэлэв."],
      ["L'Académie a accepté la féminisation en 2019.", "лакадэми а аксэптэ ла фэминизасьон ан дө мийль дизнөф", "The Académie accepted feminisation in 2019.", "Академи 2019 онд эмэгтэйлэхийг хүлээн зөвшөөрсөн."],
      ["Le mongol n'a pas de genre grammatical.", "лө монголь на па дө жанр граматикаль", "Mongolian has no grammatical gender.", "Монгол хэлэнд хэлзүйн хүйс байхгүй."],
    ],
    [
      ["When did the Académie française accept feminisation?", "Францын академи эмэгтэйлэхийг хэзээ хүлээн зөвшөөрсөн бэ?", ["2019", "1635", "1998"], 0],
      ["The feminine of “auteur” can be…", "“auteur”-ийн эм хүйс нь… байж болно", ["autrice or auteure", "auteuse only", "auteurette"], 0],
      ["What is the best practice with titles?", "Цолны талаар хамгийн сайн арга юу вэ?", [["follow the person's choice and institutional usage", "тухайн хүний сонголт ба байгууллагын хэрэглээг дагах"], ["always use the masculine", "үргэлж эр хүйс хэрэглэх"], ["avoid titles entirely", "цолноос бүрэн зайлсхийх"]], 0],
    ],
  ),
  FL(
    "fc2-inclusive-writing",
    ["Inclusive writing (écriture inclusive)", "Хүртээмжтэй бичиг (écriture inclusive)"],
    ["The middle dot, double forms and epicene words: practice and controversy.", "Дундах цэг, давхар хэлбэр, хүйсгүй үг: хэрэглээ ба маргаан."],
    16,
    [
      T(
        "L'écriture inclusive",
        "Хүртээмжтэй бичиг",
        "Traditional rule: « le masculin l'emporte sur le féminin » (in agreement, masculine wins): Les étudiants et les étudiantes sont venus. Inclusive writing aims to make women visible. Techniques:\n• Double forms (la double flexion): les étudiantes et les étudiants; toutes et tous; Françaises, Français.\n• Epicene words (no gender marking): les élèves, le personnel, les personnes, le corps enseignant.\n• The middle dot (le point médian): les étudiant·es, les lecteur·rices, tou·tes.\n• Proximity agreement (l'accord de proximité, used until the 17th century): les hommes et les femmes sont belles.\nControversy: the middle dot is the most debated: critics say it harms readability and accessibility (for dyslexic or blind readers); the Académie called it a « péril mortel » in 2017; in 2017 and 2021 the government banned it in official texts and in schools. Supporters see it as fairer.\nAt C2: recognise all forms, use double forms and epicene words in professional writing; follow the house style of your organisation for the middle dot.",
        "Уламжлалт дүрэм: « le masculin l'emporte sur le féminin » (зохицолд эр хүйс давамгайлна): Les étudiants et les étudiantes sont venus. Хүртээмжтэй бичиг эмэгтэйчүүдийг харагдахуйц болгохыг зорьдог. Арга:\n• Давхар хэлбэр (la double flexion): les étudiantes et les étudiants; toutes et tous; Françaises, Français.\n• Хүйсгүй үг (хүйсийн тэмдэггүй): les élèves (сурагчид), le personnel (ажилтнууд), les personnes (хүмүүс), le corps enseignant (багш нар).\n• Дундах цэг (le point médian): les étudiant·es, les lecteur·rices, tou·tes.\n• Ойролцоо зохицол (l'accord de proximité, XVII зууныг хүртэл хэрэглэж байсан): les hommes et les femmes sont belles.\нМаргаан: дундах цэг хамгийн маргаантай: шүүмжлэгчид унших, хүртээмжид (дислекси эсвэл хараагүй уншигчдад) хохиролтой гэдэг; Академи 2017 онд « үхлийн аюул » гэж нэрлэсэн; засгийн газар 2017, 2021 онд албан бичиг, сургуульд хориглосон. Дэмжигчид илүү шударга гэж үздэг.\nC2 түвшинд: бүх хэлбэрийг таньж, мэргэжлийн бичигт давхар хэлбэр, хүйсгүй үг хэрэглэ; дундах цэгийн хувьд байгууллагынхаа хэв маягийг дага.",
      ),
    ],
    [
      ["l'écriture inclusive", "лэкритюр энклюзив", "inclusive writing", "хүртээмжтэй бичиг"],
      ["le point médian", "лө пуэн мэдьян", "middle dot", "дундах цэг"],
      ["épicène", "эписэн", "epicene, gender-neutral", "хүйсгүй"],
      ["la double flexion", "ла дубль флэксьон", "double form", "давхар хэлбэр"],
      ["la lisibilité", "ла лизибилитэ", "readability", "уншихад хялбар байдал"],
      ["l'emporter sur", "ланпортэ сюр", "to prevail over", "давамгайлах"],
    ],
    [
      ["Chères toutes, chers tous, merci d'être venus.", "шэр тут, шэр тус, мэрси дэтр вөню", "Dear all (women and men), thank you for coming.", "Эрхэм бүх эмэгтэйчүүд, эрэгтэйчүүд ээ, ирсэнд баярлалаа."],
      ["Le corps enseignant est en grève.", "лө кор ансэньян э тан грэв", "The teaching staff are on strike.", "Багш нар ажил хаяж байна."],
      ["Le point médian nuit-il à la lisibilité ?", "лө пуэн мэдьян нюи-тиль а ла лизибилитэ", "Does the middle dot harm readability?", "Дундах цэг уншихад саад болдог уу?"],
    ],
    [
      ["Which is an epicene (gender-neutral) word?", "Аль нь хүйсгүй үг вэ?", ["les élèves", "les étudiants", "les acteurs"], 0],
      ["“les étudiant·es” uses…", "“les étudiant·es” нь… -ийг хэрэглэсэн", ["the middle dot", "a double form", "proximity agreement"], 0],
      ["What is the main criticism of the middle dot?", "Дундах цэгийн гол шүүмжлэл юу вэ?", [["it harms readability and accessibility", "унших болон хүртээмжид хохиролтой"], ["it is too short", "хэт богино"], ["it comes from English", "англи хэлнээс гаралтай"]], 0],
    ],
  ),
  FL(
    "fc2-anglicisms-debate",
    ["Anglicisms and the defence of French", "Англи үгс ба франц хэлийг хамгаалах"],
    ["Le weekend, le meeting, « faire du shopping »… and official alternatives.", "Le weekend, le meeting, « faire du shopping »… ба албан ёсны орлуулга."],
    14,
    [
      T(
        "Le franglais",
        "Франгле",
        "Le franglais (French + English) worries some and amuses others. Types:\n• Direct borrowings: le weekend, le parking, le marketing, le streaming, le burn-out, le podcast.\n• Fake anglicisms (they don't exist in English!): un smoking (a dinner jacket), un brushing (a blow-dry), le footing (jogging), un pressing (dry cleaner's), un relooking (a makeover), un baby-foot.\n• Semantic calques: « réaliser » for « se rendre compte », « opportunité » for « occasion », « supporter » for « soutenir ».\nOfficial alternatives (Commission d'enrichissement de la langue française): courriel (email), logiciel (software), baladodiffusion (podcast, used in Quebec), mot-dièse (hashtag), infox (fake news), jeu décisif (tie-break), mercatique (marketing).\nSome succeed (logiciel, ordinateur — invented in 1955), others don't (mercatique). Quebec is often more creative and consistent than France.\nThe borrowing goes both ways: about a third of English vocabulary comes from French via Norman (1066).",
        "Le franglais (франц + англи) заримыг нь санаа зовоож, заримыг нь хөгжөөдөг. Төрөл:\n• Шууд зээл: le weekend, le parking, le marketing, le streaming, le burn-out, le podcast.\n• Хуурамч англи үгс (англи хэлэнд байхгүй!): un smoking (оройн хүрэм), un brushing (үс хатаах засал), le footing (гүйлт), un pressing (хими цэвэрлэгээ), un relooking (дүр төрх өөрчлөх), un baby-foot (ширээний хөл бөмбөг).\n• Утгын үгчилсэн: « se rendre compte »-ийн оронд « réaliser », « occasion »-ий оронд « opportunité », « soutenir »-ийн оронд « supporter ».\нАлбан ёсны орлуулга (Франц хэлийг баяжуулах комисс): courriel (имэйл), logiciel (програм хангамж), baladodiffusion (подкаст, Квебект), mot-dièse (хаштаг), infox (худал мэдээ), jeu décisif (тай-брейк), mercatique (маркетинг).\нЗарим нь амжилттай (logiciel, ordinateur — 1955 онд зохиосон), зарим нь үгүй (mercatique). Квебек ихэвчлэн Францаас илүү бүтээлч, тууштай.\нЗээл хоёр талтай: англи хэлний үгсийн сангийн гуравны нэг орчим нь Норманаар дамжин (1066) франц хэлнээс гаралтай.",
      ),
    ],
    [
      ["le franglais", "лө франглэ", "Franglais", "франгле"],
      ["le faux anglicisme", "лө фо занглисисм", "fake anglicism", "хуурамч англи үг"],
      ["le logiciel", "лө ложисьель", "software", "програм хангамж"],
      ["l'infox (f)", "лэнфокс", "fake news (official term)", "худал мэдээ"],
      ["le pressing", "лө прэсинг", "dry cleaner's", "хими цэвэрлэгээ"],
      ["l'ordinateur (m)", "лординатөр", "computer", "компьютер"],
    ],
    [
      ["« Smoking » est un faux anglicisme.", "смокинг э тэн фо занглисисм", "“Smoking” is a fake anglicism.", "« Smoking » бол хуурамч англи үг."],
      ["Le mot « ordinateur » a été inventé en 1955.", "лө мо ординатөр а этэ энванте ан мийль нөф сан сэнкант-сэнк", "The word “ordinateur” was invented in 1955.", "« Ordinateur » гэдэг үгийг 1955 онд зохиосон."],
      ["Méfiez-vous des infox sur les réseaux sociaux.", "мэфье-ву дэ зэнфокс сюр лэ рэзо сосьё", "Beware of fake news on social networks.", "Олон нийтийн сүлжээн дэх худал мэдээнээс болгоомжил."],
    ],
    [
      ["What is “un smoking” in French?", "Франц хэлэнд “un smoking” юу вэ?", [["a dinner jacket", "оройн хүрэм"], ["the act of smoking", "тамхи татах үйлдэл"], ["a smoking room", "тамхины өрөө"]], 0],
      ["The official French term for “fake news” is…", "“Fake news”-ийн албан ёсны франц нэр томьёо…", ["infox", "fausnouv", "mensongerie"], 0],
      ["About how much of English vocabulary comes from French?", "Англи хэлний үгсийн сангийн хэр хэсэг нь франц хэлнээс гаралтай вэ?", [["about a third", "гуравны нэг орчим"], ["almost none", "бараг байхгүй"], ["90%", "90%"]], 0],
    ],
  ),
  FL(
    "fc2-varieties-of-french",
    ["Varieties of French around the world", "Дэлхий дахины франц хэлний хувилбарууд"],
    ["Quebec, Belgium, Switzerland, Africa: recognise the main differences.", "Квебек, Бельги, Швейцарь, Африк: гол ялгааг таних."],
    16,
    [
      T(
        "Les français du monde",
        "Дэлхийн франц хэлнүүд",
        "There is no single French. European standard French (taught in this course) is one variety among many.\n• Québec: affrication (« tu dis » sounds like « tsu dzis »), diphthongs, joual (popular speech). Vocabulary: le char (car), magasiner (to shop), le dépanneur (corner shop), la fin de semaine (weekend), le courriel, présentement (now), bienvenue! (you're welcome), « tantôt ». Swear words come from the Church (tabarnak, câlisse).\n• Belgium: septante, nonante; « une fois » as a filler; le GSM (mobile phone), la drache (downpour), le kot (student room), à tantôt (see you later).\n• Switzerland: septante, huitante (in some cantons), nonante; le natel (mobile), la panosse (mop), un cornet (plastic bag), le déjeuner = breakfast, le dîner = lunch, le souper = dinner.\n• Africa: more than half of French speakers. Ivory Coast nouchi, Senegal, Cameroon: « camfranglais ». Words: une essencerie (petrol station, Senegal), un maquis (open-air restaurant, Ivory Coast), « avoir le cœur à l'œil », « gâter le coin ». Africanisms enrich dictionaries every year.\nRespect: no variety is « wrong »; each is a full norm in its community.",
        "Ганц франц хэл гэж байхгүй. Европын стандарт франц хэл (энэ сургалтад заадаг) олон хувилбарын нэг.\n• Квебек: аффрикаци (« tu dis » нь « цү дзи » мэт сонсогдоно), хоёр эгшигт, joual (ардын яриа). Үгс: le char (машин), magasiner (дэлгүүр хэсэх), le dépanneur (булангийн дэлгүүр), la fin de semaine (амралтын өдөр), le courriel, présentement (одоо), bienvenue! (зүгээр зүгээр), « tantôt » (удахгүй / саяхан). Хараалын үгс сүмээс гаралтай (tabarnak, câlisse).\n• Бельги: septante (70), nonante (90); дүүргэгч « une fois »; le GSM (гар утас), la drache (аадар бороо), le kot (оюутны өрөө), à tantôt (дараа уулзъя).\n• Швейцарь: septante, huitante (зарим кантонд, 80), nonante; le natel (гар утас), la panosse (шал арчуур), un cornet (гялгар уут), le déjeuner = өглөөний цай, le dîner = өдрийн хоол, le souper = оройн хоол.\n• Африк: франц хэлтнүүдийн талаас илүү. Кот-д'Ивуарын нуши, Сенегал, Камерун: « камфрангле ». Үгс: une essencerie (шатахуун түгээх станц, Сенегал), un maquis (задгай ресторан, Кот-д'Ивуар), « gâter le coin ». Африкийн үгс жил бүр толь бичгийг баяжуулдаг.\нХүндэтгэл: ямар ч хувилбар « буруу » биш; тус бүр өөрийн нийгэмлэгт бүрэн хэм хэмжээ юм.",
      ),
    ],
    [
      ["magasiner (Québec)", "магазинэ", "to go shopping", "дэлгүүр хэсэх"],
      ["le dépanneur (Québec)", "лө дэпанөр", "corner shop", "булангийн дэлгүүр"],
      ["la drache (Belgique)", "ла драш", "downpour", "аадар бороо"],
      ["le natel (Suisse)", "лө натэль", "mobile phone", "гар утас"],
      ["huitante (Suisse)", "юитант", "eighty", "наян"],
      ["le maquis (Côte d'Ivoire)", "лө маки", "open-air restaurant", "задгай ресторан"],
    ],
    [
      ["Au Québec, on va magasiner la fin de semaine.", "о кэбэк, он ва магазинэ ла фэн дө сөмэн", "In Quebec, people go shopping at the weekend.", "Квебект амралтын өдрөөр дэлгүүр хэсдэг."],
      ["En Suisse, le dîner, c'est le repas de midi.", "ан сюис, лө динэ, сэ лө рөпа дө миди", "In Switzerland, “le dîner” is the midday meal.", "Швейцарьт « le dîner » бол өдрийн хоол."],
      ["On se retrouve au maquis ce soir ?", "он сө рөтрув о маки сө суар", "Shall we meet at the maquis tonight?", "Өнөө орой макид уулзах уу?"],
    ],
    [
      ["In Switzerland, “le dîner” is…", "Швейцарьт “le dîner” бол…", [["lunch", "өдрийн хоол"], ["dinner", "оройн хоол"], ["breakfast", "өглөөний цай"]], 0],
      ["“septante” and “nonante” are used in…", "“septante” ба “nonante”-г… хэрэглэдэг", [["Belgium and Switzerland", "Бельги, Швейцарьт"], ["Paris", "Парист"], ["Quebec only", "зөвхөн Квебект"]], 0],
      ["Where do most French speakers live?", "Франц хэлтнүүдийн ихэнх нь хаана амьдардаг вэ?", [["in Africa", "Африкт"], ["in Europe", "Европт"], ["in America", "Америкт"]], 0],
    ],
  ),
];

const m8 = [
  FL(
    "fc2-montaigne",
    ["Montaigne and the essay", "Монтень ба эссэ"],
    ["« Que sais-je ? » — the invention of the essay and the art of self-examination.", "« Би юу мэдэх билээ? » — эссэ хэмээх төрлийг бүтээсэн нь ба өөрийгөө шинжих урлаг."],
    16,
    [
      T(
        "Michel de Montaigne (1533–1592)",
        "Мишель де Монтень (1533–1592)",
        "Montaigne invented the essay: « essai » means attempt, trial. In his Essais (1580–1595), he examines himself to understand humankind: « Je suis moi-même la matière de mon livre. »\nKey ideas:\n• Scepticism: his motto « Que sais-je ? » (What do I know?) — doubt as a method, distrust of certainties.\n• Cultural relativism: in « Des cannibales », he writes that the Europeans who call Brazilian peoples barbaric are no less barbaric: « chacun appelle barbarie ce qui n'est pas de son usage ».\n• Friendship: about his friend La Boétie: « Parce que c'était lui, parce que c'était moi. »\n• Education: « Mieux vaut une tête bien faite que bien pleine » (a well-formed mind rather than a full one).\nMontaigne's style is free, digressive, personal — the opposite of a dissertation. His relativism is useful for anyone who travels between cultures, as Mongolian and French readers do.",
        "Монтень эссэ хэмээх төрлийг бүтээсэн: « essai » нь оролдлого, туршилт гэсэн утгатай. «Эссэ» (1580–1595)-дээ тэр хүн төрөлхтнийг ойлгохын тулд өөрийгөө шинждэг: « Би өөрөө номынхоо материал юм. »\нГол санаа:\n• Эргэлзээ: түүний уриа « Que sais-je ? » (Би юу мэдэх билээ?) — эргэлзээг арга болгох, тодорхой зүйлд үл итгэх.\n• Соёлын харьцангуй үзэл: « Хүн иддэг хүмүүсийн тухай »-д Бразилийн ард түмнийг зэрлэг гэдэг европчууд өөрсдөө дутахгүй зэрлэг гэж бичдэг: « хүн бүр өөрийн заншилд үгүй зүйлийг зэрлэг гэдэг ».\n• Нөхөрлөл: найз Ла Боэсигийн тухай: « Учир нь тэр нь тэр байсан, би нь би байсан. »\n• Боловсрол: « Mieux vaut une tête bien faite que bien pleine » (Дүүрэн толгойноос зөв бүтсэн толгой дээр).\нМонтенийн хэв маяг чөлөөт, хазайлттай, хувийн — dissertation-ий эсрэг. Түүний харьцангуй үзэл монгол, франц уншигчдын адил соёлын хооронд аялдаг хэн бүхэнд хэрэгтэй.",
      ),
    ],
    [
      ["l'essai (m)", "лэсэ", "essay; attempt", "эссэ; оролдлого"],
      ["le scepticisme", "лө сэптисисм", "scepticism", "эргэлзээ үзэл"],
      ["le relativisme", "лө рөлативисм", "relativism", "харьцангуй үзэл"],
      ["la barbarie", "ла барбари", "barbarity", "зэрлэг байдал"],
      ["la matière", "ла матьер", "subject matter, material", "материал"],
      ["bien faite", "бьен фэт", "well formed", "зөв бүтсэн"],
    ],
    [
      ["Que sais-je ?", "кө сэ-ж", "What do I know?", "Би юу мэдэх билээ?"],
      ["Chacun appelle barbarie ce qui n'est pas de son usage.", "шакэн напэль барбари сө ки нэ па дө сон нюзаж", "Everyone calls barbarity what is not their own custom.", "Хүн бүр өөрийн заншилд үгүй зүйлийг зэрлэг гэдэг."],
      ["Mieux vaut une tête bien faite que bien pleine.", "мьё во үн тэт бьен фэт кө бьен плэн", "Better a well-formed mind than a full one.", "Дүүрэн толгойноос зөв бүтсэн толгой дээр."],
    ],
    [
      ["What does “essai” originally mean?", "“Essai” анх ямар утгатай байсан бэ?", [["attempt, trial", "оролдлого, туршилт"], ["school exam", "сургуулийн шалгалт"], ["story", "өгүүллэг"]], 0],
      ["Montaigne's motto “Que sais-je ?” expresses…", "Монтенийн уриа “Que sais-je ?” нь… -ийг илэрхийлдэг", ["scepticism", "certainty", "anger"], 0],
      ["In “Des cannibales”, Montaigne suggests that…", "« Хүн иддэг хүмүүсийн тухай »-д Монтень… гэж санал болгодог", [["everyone calls barbaric what differs from their customs", "хүн бүр өөрийн заншлаас ялгаатайг зэрлэг гэдэг"], ["cannibals should be punished", "хүн иддэг хүмүүсийг шийтгэх ёстой"], ["Europe is perfect", "Европ төгс"]], 0],
    ],
  ),
  FL(
    "fc2-descartes-and-pascal",
    ["Descartes and Pascal", "Декарт ба Паскаль"],
    ["Reason and doubt, heart and faith: two founding voices of French thought.", "Оюун ухаан ба эргэлзээ, зүрх ба итгэл: Францын сэтгэлгээний хоёр үндэслэгч дуу хоолой."],
    16,
    [
      T(
        "La raison et le cœur",
        "Оюун ухаан ба зүрх",
        "René Descartes (1596–1650), in the Discours de la méthode (1637) — written in French, not Latin, to reach a wide public — proposes methodical doubt: reject everything that can be doubted, until one certainty remains: « Je pense, donc je suis. » His four rules (evidence, analysis, order, enumeration) shaped the French ideal of clear, logical thinking — « l'esprit cartésien ». Today « être cartésien » means to be rational and methodical.\nBlaise Pascal (1623–1662), mathematician and inventor of a calculating machine, answers that reason has limits. In the Pensées (published 1670):\n• « Le cœur a ses raisons que la raison ne connaît point. »\n• « L'homme n'est qu'un roseau, le plus faible de la nature ; mais c'est un roseau pensant. »\n• His famous « pari » (wager): betting on God's existence costs little and may gain everything.\nPascal distinguishes « l'esprit de géométrie » (logic) and « l'esprit de finesse » (intuition). Both are needed — a good summary of C2 French, too.",
        "Рене Декарт (1596–1650) «Аргын тухай яриа» (1637)-даа — өргөн олонд хүрэхийн тулд латинаар биш франц хэлээр бичсэн — аргачилсан эргэлзээг санал болгодог: эргэлзэж болох бүхнийг үгүйсгэж, нэг л тодорхой зүйл үлдэх хүртэл: « Би бодож байна, иймээс би оршиж байна. » Түүний дөрвөн дүрэм (тодорхой байдал, задлан шинжилгээ, дараалал, тоочилт) тодорхой, логик сэтгэлгээний францын үзэл санааг бүрдүүлсэн — « l'esprit cartésien ». Өнөөдөр « être cartésien » нь оновчтой, аргачилсан байх гэсэн утгатай.\нМатематикч, тооны машин зохион бүтээгч Блез Паскаль (1623–1662) оюун ухаан хязгаартай гэж хариулдаг. «Бодлууд» (1670 онд хэвлэгдсэн)-д:\n• « Зүрх оюун ухааны мэдэхгүй өөрийн шалтгаантай. »\n• « Хүн бол байгалийн хамгийн сул зэгс; гэвч сэтгэдэг зэгс. »\n• Түүний алдарт « бооцоо »: Бурхан оршин буйд бооцоо тавих нь бага зардалтай бөгөөд бүхнийг хожиж магадгүй.\нПаскаль « l'esprit de géométrie » (логик) ба « l'esprit de finesse » (зөн совин)-г ялгадаг. Хоёулаа хэрэгтэй — энэ нь C2 франц хэлний ч сайн дүгнэлт.",
      ),
    ],
    [
      ["le doute méthodique", "лө дут мэтодик", "methodical doubt", "аргачилсан эргэлзээ"],
      ["cartésien / cartésienne", "картэзьен / картэзьен", "Cartesian, rational", "декартын, оновчтой"],
      ["le roseau", "лө розо", "reed", "зэгс"],
      ["le pari", "лө пари", "wager, bet", "бооцоо"],
      ["la finesse", "ла финэс", "subtlety, intuition", "нарийн мэдрэмж"],
      ["la pensée", "ла пансэ", "thought", "бодол"],
    ],
    [
      ["Je pense, donc je suis.", "жө панс, донк жө сюи", "I think, therefore I am.", "Би бодож байна, иймээс би оршиж байна."],
      ["L'homme est un roseau pensant.", "лом э тэн розо пансан", "Man is a thinking reed.", "Хүн бол сэтгэдэг зэгс."],
      ["Il est très cartésien : il veut des preuves pour tout.", "иль э трэ картэзьен : иль вө дэ прөв пур ту", "He's very Cartesian: he wants proof of everything.", "Тэр их декартын үзэлтэй: бүх зүйлд нотолгоо шаарддаг."],
    ],
    [
      ["Why did Descartes write the Discours de la méthode in French?", "Декарт «Аргын тухай яриа»-г яагаад франц хэлээр бичсэн бэ?", [["to reach a wide public", "өргөн олонд хүрэхийн тулд"], ["because he didn't know Latin", "латин хэл мэддэггүй байсан учраас"], ["it was required by law", "хуулиар шаардсан учраас"]], 0],
      ["“Le cœur a ses raisons que la raison ne connaît point” is by…", "“Le cœur a ses raisons que la raison ne connaît point” бол… -ийнх", ["Pascal", "Descartes", "Montaigne"], 0],
      ["Today “être cartésien” means…", "Өнөөдөр “être cartésien” гэдэг нь…", [["to be rational and methodical", "оновчтой, аргачилсан байх"], ["to be emotional", "сэтгэл хөдлөлтэй байх"], ["to be religious", "шашинлаг байх"]], 0],
    ],
  ),
  FL(
    "fc2-enlightenment",
    ["The Enlightenment: Voltaire and Rousseau", "Гэгээрэл: Вольтер ба Руссо"],
    ["Tolerance, satire, the social contract and the rights of man.", "Хүлцэл, элэглэл, нийгмийн гэрээ ба хүний эрх."],
    16,
    [
      T(
        "Les Lumières",
        "Гэгээрэл",
        "In the 18th century, the philosophes used reason against prejudice, intolerance and absolute power.\n• Voltaire (1694–1778): satirist and fighter for tolerance. Candide (1759) mocks blind optimism (« tout est pour le mieux dans le meilleur des mondes possibles ») and ends with « il faut cultiver notre jardin ». His Traité sur la tolérance (1763) defended Jean Calas, a Protestant unjustly executed.\n• Jean-Jacques Rousseau (1712–1778): Du contrat social (1762): « L'homme est né libre, et partout il est dans les fers. » Legitimate power comes from the general will (la volonté générale). Émile is about natural education.\n• Montesquieu: De l'esprit des lois (1748): separation of powers (legislative, executive, judicial).\n• Diderot and d'Alembert: the Encyclopédie (1751–1772), the sum of the knowledge of the time.\nThese ideas led to the Déclaration des droits de l'homme et du citoyen (1789): « Les hommes naissent et demeurent libres et égaux en droits. »",
        "XVIII зуунд философичид оюун ухааныг өрөөсгөл үзэл, үл тэвчих байдал, туйлын эрх мэдлийн эсрэг ашигласан.\n• Вольтер (1694–1778): элэглэгч, хүлцлийн төлөө тэмцэгч. «Кандид» (1759) сохор өөдрөг үзлийг шоолж (« боломжит ертөнцүүдийн хамгийн сайнд бүх зүйл хамгийн сайнаар байна »), « цэцэрлэгээ тарих хэрэгтэй » гэж төгсдөг. Түүний «Хүлцлийн тухай зохиол» (1763) шударга бусаар цаазлагдсан протестант Жан Каласыг хамгаалсан.\n• Жан-Жак Руссо (1712–1778): «Нийгмийн гэрээний тухай» (1762): « Хүн эрх чөлөөтэй төрсөн боловч хаа сайгүй гинжинд байна. » Хууль ёсны эрх мэдэл нийтийн хүсэл (la volonté générale)-ээс үүсдэг. «Эмиль» бол байгалийн боловсролын тухай.\n• Монтескьё: «Хуулийн сүнсний тухай» (1748): эрх мэдлийн хуваарилалт (хууль тогтоох, гүйцэтгэх, шүүх).\n• Дидро, д'Аламбер: Нэвтэрхий толь (1751–1772), тухайн үеийн мэдлэгийн нийлбэр.\нЭдгээр санаа Хүн ба иргэний эрхийн тунхаглал (1789)-д хүргэсэн: « Хүмүүс эрх чөлөөтэй, эрхийн хувьд тэгш төрж, тийм хэвээр байна. »",
      ),
    ],
    [
      ["les Lumières", "лэ люмьер", "the Enlightenment", "Гэгээрэл"],
      ["la tolérance", "ла толэранс", "tolerance", "хүлцэл"],
      ["le préjugé", "лө прэжюжэ", "prejudice", "өрөөсгөл үзэл"],
      ["la volonté générale", "ла волонтэ жэнэраль", "general will", "нийтийн хүсэл"],
      ["la séparation des pouvoirs", "ла сэпарасьон дэ пувуар", "separation of powers", "эрх мэдлийн хуваарилалт"],
      ["les fers (m)", "лэ фэр", "chains, irons", "гинж"],
    ],
    [
      ["L'homme est né libre, et partout il est dans les fers.", "лом э нэ либр, э парту иль э дан лэ фэр", "Man is born free, and everywhere he is in chains.", "Хүн эрх чөлөөтэй төрсөн боловч хаа сайгүй гинжинд байна."],
      ["Il faut cultiver notre jardin.", "иль фо кюльтивэ нотр жардэн", "We must cultivate our garden.", "Цэцэрлэгээ тарих хэрэгтэй."],
      ["Les hommes naissent et demeurent libres et égaux en droits.", "лэ зом нэс э дөмөр либр э эго ан друа", "Men are born and remain free and equal in rights.", "Хүмүүс эрх чөлөөтэй, эрхийн хувьд тэгш төрж, тийм хэвээр байна."],
    ],
    [
      ["Candide mocks…", "«Кандид» … -ийг шоолдог", [["blind optimism", "сохор өөдрөг үзлийг"], ["gardening", "цэцэрлэгжүүлэлтийг"], ["science", "шинжлэх ухааныг"]], 0],
      ["Who theorised the separation of powers?", "Эрх мэдлийн хуваарилалтыг хэн онолжуулсан бэ?", ["Montesquieu", "Rousseau", "Voltaire"], 0],
      ["“L'homme est né libre, et partout il est dans les fers” is from…", "“L'homme est né libre, et partout il est dans les fers” нь… -ээс", ["Du contrat social", "Candide", "the Encyclopédie"], 0],
    ],
  ),
  FL(
    "fc2-existentialism-and-engagement",
    ["Existentialism and the committed intellectual", "Экзистенциализм ба тууштай сэхээтэн"],
    ["Sartre, Beauvoir, Camus: freedom, responsibility and the absurd.", "Сартр, Бовуар, Камю: эрх чөлөө, хариуцлага ба утгагүй байдал."],
    16,
    [
      T(
        "L'existentialisme",
        "Экзистенциализм",
        "After 1945, Paris — especially the cafés of Saint-Germain-des-Prés — became the capital of existentialism.\n• Jean-Paul Sartre: « l'existence précède l'essence »: there is no fixed human nature; we define ourselves by our acts. We are « condamnés à être libres » and fully responsible. He promoted l'engagement: the writer must take a stand on the issues of his time.\n• Simone de Beauvoir: Le Deuxième Sexe (1949), a founding text of feminism. Her famous idea: one is not born a woman but becomes one — gender is a social construction.\n• Albert Camus (Nobel Prize 1957): the absurd — the conflict between our need for meaning and a silent world. His answer is revolt, lucidity and solidarity (L'Étranger, La Peste, Le Mythe de Sisyphe). Camus broke with Sartre in 1952 over political violence and communism.\nVocabulary of the intellectual debate: un intellectuel engagé, prendre position, une tribune (op-ed), signer une pétition, la responsabilité, la mauvaise foi (self-deception, in Sartre's sense).\nNote: these authors are still under copyright; we summarise their ideas rather than quote long passages.",
        "1945 оноос хойш Парис — ялангуяа Сен-Жермен-де-Пре-гийн кафенууд — экзистенциализмын нийслэл болсон.\n• Жан-Поль Сартр: « оршихуй мөн чанараас өмнө »: тогтмол хүний мөн чанар гэж байхгүй; бид үйлдлээрээ өөрийгөө тодорхойлдог. Бид « эрх чөлөөтэй байхаар яллагдсан » бөгөөд бүрэн хариуцлагатай. Тэр l'engagement-ийг дэмжсэн: зохиолч цаг үеийнхээ асуудлаар байр сууриа илэрхийлэх ёстой.\n• Симон де Бовуар: «Хоёрдугаар хүйс» (1949), феминизмын үндэслэгч бүтээл. Түүний алдарт санаа: хүн эмэгтэй болж төрдөггүй, эмэгтэй болдог — хүйс бол нийгмийн бүтээгдэхүүн.\n• Альбер Камю (Нобелийн шагнал 1957): утгагүй байдал — утга учрын хэрэгцээ ба чимээгүй ертөнцийн зөрчил. Түүний хариулт бол бослого, саруул ухаан, эв нэгдэл («Танихгүй хүн», «Тахал», «Сизифийн домог»). Камю 1952 онд улс төрийн хүчирхийлэл, коммунизмын асуудлаар Сартраас салсан.\нСэхээтний маргааны үгсийн сан: un intellectuel engagé (тууштай сэхээтэн), prendre position (байр сууриа илэрхийлэх), une tribune (үзэл бодлын нийтлэл), signer une pétition (өргөдөлд гарын үсэг зурах), la responsabilité, la mauvaise foi (Сартрын утгаар өөрийгөө хуурах).\нТэмдэглэл: эдгээр зохиолчийн бүтээл зохиогчийн эрхээр хамгаалагдсан хэвээр байгаа тул урт хэсэг иш татахгүйгээр санааг нь хураангуйлав.",
      ),
    ],
    [
      ["l'existentialisme (m)", "лэгзистансьялисм", "existentialism", "экзистенциализм"],
      ["l'engagement (m)", "ланганжман", "commitment (political)", "тууштай байр суурь"],
      ["l'absurde (m)", "лабсюрд", "the absurd", "утгагүй байдал"],
      ["la mauvaise foi", "ла мовэз фуа", "bad faith, self-deception", "өөрийгөө хуурах"],
      ["la révolte", "ла рэвольт", "revolt", "бослого"],
      ["la tribune", "ла трибюн", "op-ed, platform", "үзэл бодлын нийтлэл"],
    ],
    [
      ["Pour Sartre, l'existence précède l'essence.", "пур сартр, лэгзистанс прэсэд лэсанс", "For Sartre, existence precedes essence.", "Сартрын хувьд оршихуй мөн чанараас өмнө."],
      ["Camus répond à l'absurde par la révolte.", "камю рэпон а лабсюрд пар ла рэвольт", "Camus answers the absurd with revolt.", "Камю утгагүй байдалд бослогоор хариулдаг."],
      ["Plusieurs écrivains ont signé une tribune dans Le Monde.", "плюзьёр зэкривэн он синье үн трибюн дан лө монд", "Several writers signed an op-ed in Le Monde.", "Хэд хэдэн зохиолч Le Monde сонинд нийтлэлд гарын үсэг зурав."],
    ],
    [
      ["According to Sartre, we define ourselves…", "Сартрын хэлснээр бид өөрийгөө…", [["by our acts", "үйлдлээрээ тодорхойлдог"], ["by our birth", "төрөлтөөрөө тодорхойлдог"], ["by our nationality", "үндэс угсаагаараа тодорхойлдог"]], 0],
      ["Le Deuxième Sexe was written by…", "«Хоёрдугаар хүйс»-ийг… бичсэн", ["Simone de Beauvoir", "Albert Camus", "Voltaire"], 0],
      ["Camus's answer to the absurd is…", "Камюгийн утгагүй байдалд өгөх хариулт…", [["revolt, lucidity and solidarity", "бослого, саруул ухаан, эв нэгдэл"], ["despair", "цөхрөл"], ["indifference", "хайхрамжгүй байдал"]], 0],
    ],
  ),
  FL(
    "fc2-philosophy-dissertation",
    ["The philosophy dissertation", "Философийн диссертаци (эссэ)"],
    ["How the French bac de philo works, with a subject on nature and culture.", "Францын философийн бакалаврын шалгалт хэрхэн явагддаг, байгаль ба соёлын сэдвээр."],
    16,
    [
      T(
        "Le bac de philo",
        "Философийн бакалавр",
        "Every June, all French final-year students sit a four-hour philosophy exam — the subjects are front-page news. Examples: « Peut-on être libre sans loi ? », « La technique nous libère-t-elle de la nature ? », « Faut-il toujours dire la vérité ? »\nMethod:\n1. Analyse each term (« la nature »: the physical world? human nature? what is innate?).\n2. Find the paradox / problem: Les lois limitent ma liberté, mais sans lois, la liberté de chacun est menacée par celle des autres.\n3. Plan (often dialectical): I. Thèse (a first answer, with an author: Rousseau, Hobbes…) II. Antithèse (its limits) III. Dépassement (a deeper answer that redefines the terms: la liberté n'est pas l'absence de contraintes, mais l'obéissance à la loi qu'on s'est prescrite — Rousseau).\n4. Examples from life, history, literature; never just a list of authors.\nA Mongolian example could illustrate « nature et culture »: the nomadic way of life as a culture that adapts to nature rather than dominating it.",
        "Жил бүрийн 6-р сард Францын төгсөх ангийн бүх сурагч дөрвөн цагийн философийн шалгалт өгдөг — сэдвүүд нь нүүр хуудасны мэдээ болдог. Жишээ: « Хуульгүйгээр эрх чөлөөтэй байж болох уу? », « Техник биднийг байгалиас чөлөөлдөг үү? », « Үргэлж үнэнийг хэлэх ёстой юу? »\нАрга:\n1. Нэр томьёо бүрийг шинжил (« байгаль »: физик ертөнц үү? хүний мөн чанар уу? төрөлхийн зүйл үү?).\n2. Парадокс / асуудлыг ол: Хууль миний эрх чөлөөг хязгаарладаг, гэвч хуульгүйгээр хүн бүрийн эрх чөлөөнд бусдын эрх чөлөө заналхийлнэ.\n3. Төлөвлөгөө (ихэвчлэн диалектик): I. Тезис (зохиолчтой анхны хариулт: Руссо, Гоббс…) II. Антитезис (түүний хязгаар) III. Давж гарах (нэр томьёог дахин тодорхойлсон илүү гүн хариулт: эрх чөлөө бол хязгаарлалт байхгүй байх биш, өөртөө тогтоосон хуульд захирагдах явдал — Руссо).\n4. Амьдрал, түүх, уран зохиолоос жишээ; хэзээ ч зөвхөн зохиолчдын жагсаалт биш.\нМонгол жишээ « байгаль ба соёл »-ыг тайлбарлаж болно: байгалийг ноёрхохын оронд түүнд дасан зохицдог соёл болох нүүдлийн амьдралын хэв маяг.",
      ),
    ],
    [
      ["le sujet", "лө сюжэ", "exam question, topic", "сэдэв"],
      ["la thèse", "ла тэз", "thesis", "тезис"],
      ["l'antithèse (f)", "лантитэз", "antithesis", "антитезис"],
      ["le dépassement", "лө дэпасман", "going beyond, synthesis", "давж гарах"],
      ["inné(e)", "иннэ", "innate", "төрөлхийн"],
      ["la contrainte", "ла контрэнт", "constraint", "хязгаарлалт"],
    ],
    [
      ["Peut-on être libre sans loi ?", "пө-тон нэтр либр сан луа", "Can one be free without law?", "Хуульгүйгээр эрх чөлөөтэй байж болох уу?"],
      ["Il faut d'abord analyser les termes du sujet.", "иль фо дабор анализэ лэ тэрм дү сюжэ", "First you must analyse the terms of the question.", "Эхлээд сэдвийн нэр томьёог шинжлэх хэрэгтэй."],
      ["La culture nomade s'adapte à la nature au lieu de la dominer.", "ла кюльтюр номад садапт а ла натюр о льё дө ла доминэ", "Nomadic culture adapts to nature instead of dominating it.", "Нүүдлийн соёл байгалийг ноёрхохын оронд түүнд дасан зохицдог."],
    ],
    [
      ["How long is the French bac philosophy exam?", "Францын философийн бакалаврын шалгалт хэр удаан үргэлжилдэг вэ?", [["four hours", "дөрвөн цаг"], ["one hour", "нэг цаг"], ["two days", "хоёр өдөр"]], 0],
      ["The first step of the method is to…", "Аргын эхний алхам бол…", [["analyse each term of the question", "асуултын нэр томьёо бүрийг шинжлэх"], ["list authors", "зохиолчдыг жагсаах"], ["write the conclusion", "дүгнэлт бичих"]], 0],
      ["In a dialectical plan, part III is…", "Диалектик төлөвлөгөөнд III хэсэг бол…", [["a deeper answer that goes beyond thesis and antithesis", "тезис, антитезисийг давсан илүү гүн хариулт"], ["a summary of part I", "I хэсгийн хураангуй"], ["a list of examples", "жишээний жагсаалт"]], 0],
    ],
  ),
];

export const frenchC2Part4: Module[] = [
  mod(7, "cultural-and-linguistic-nuance", ["Cultural and linguistic nuance", "Соёл ба хэлний нарийн ялгаа"], ["The Académie française, feminisation, inclusive writing, anglicisms and varieties of French.", "Францын академи, эмэгтэйлэх, хүртээмжтэй бичиг, англи үгс, франц хэлний хувилбарууд."], m7),
  mod(8, "ideas-and-philosophy", ["Ideas and philosophy", "Санаа ба философи"], ["Montaigne, Descartes and Pascal, the Enlightenment, existentialism and the philosophy dissertation.", "Монтень, Декарт ба Паскаль, Гэгээрэл, экзистенциализм, философийн эссэ."], m8),
];

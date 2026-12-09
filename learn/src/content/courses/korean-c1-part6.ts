import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Korean — C1 (Advanced, about TOPIK II level 5), modules 9–10, for Mongolian speakers. DRAFT until reviewed by a Korean teacher. Reading = Mongolian Cyrillic guide. */

/* ───────────── Module 9: Mongolia and Korea ───────────── */

const m9 = [
  L(
    "kc1-goryeo-and-mongolia",
    ["Goryeo and the Mongol Empire", "Горёо ба Монголын эзэнт гүрэн"],
    ["Learn the history behind Mongolian words and customs in Korea, and the form -다시피.", "Солонгос дахь монгол үг, ёс заншлын цаадах түүх, -다시피 хэлбэрийг сурах."],
    25,
    [
      T(
        "Eighty years of close ties",
        "Найман арван жилийн ойр харилцаа",
        "In the 13th century the Mongol Empire invaded 고려 (Goryeo) several times. After 1270 Goryeo kept its own kings but became a son-in-law state of the 원 (Yuan) dynasty: Goryeo crown princes married Mongol princesses and lived in Dadu (Beijing). Koreans call this period 원 간섭기 (the period of Yuan interference).\n\nFor about eighty years the two courts exchanged people, fashion and words. Mongol-style customs became popular in Goryeo — called 몽골풍 (Mongol style) — while Korean customs became fashionable in the Yuan court — called 고려양 (Goryeo style).",
        "XIII зуунд Монголын эзэнт гүрэн 고려 (Горёо)-д хэд хэдэн удаа довтолжээ. 1270 оноос хойш Горёо өөрийн хаадтай хэвээр үлдсэн ч Юань улсын хүргэн улс болов: Горёогийн угсаа залгамжлах ханхүү нар Монгол гүнжтэй гэрлэж, Дайду (Бээжин)-д амьдардаг байв. Солонгосчууд энэ үеийг 원 간섭기 (Юаны хөндлөнгийн үе) гэдэг.\n\nНайман арав орчим жилийн турш хоёр ордон хүн, загвар, үгээ солилцов. Горёод монгол маягийн ёс заншил моодонд орж, 몽골풍 (монгол хэв маяг) гэж нэрлэгдсэн бол Юанийн ордонд солонгос ёс заншил моод болж, 고려양 (Горёо хэв маяг) гэж нэрлэгджээ.",
      ),
      T(
        "Traces in today's Korean, and -다시피",
        "Өнөөгийн солонгос хэл дэх ул мөр, -다시피",
        "Words often linked to Mongolian: 수라 (the king's meal, compare Mongolian шүлэн), 보라매 and 송골매 (falcons; compare шонхор), and the suffix -치 / -아치 for a person with a job (벼슬아치 = official; compare Mongolian -ч as in малчин, бичээч). The bridal headdress 족두리 and the red cheek dots 연지곤지 are also often said to come from this period. Scholars debate some of these, so say “-다고 알려져 있다” (it is said that).\n\nGrammar: -다시피 = “as (you know / see)”: 아시다시피 (as you know), 보시다시피 (as you can see). -다시피 하다 = “almost, practically”: 그 시절 왕자들은 원나라에서 살다시피 했다 (In those days the princes practically lived in the Yuan capital).",
        "Монгол гаралтай гэж ихэвчлэн холбогддог үгс: 수라 (хааны зоог, монгол «шүлэн»-тэй харьцуул), 보라매, 송골매 (шонхор шувуу; «шонхор»-той харьцуул), мэргэжилтэй хүнийг заах -치 / -아치 дагавар (벼슬아치 = түшмэл; монголын малчин, бичээч дэх -ч-тэй харьцуул). Сүйт бүсгүйн 족두리 малгай, хацрын улаан цэг 연지곤지 ч энэ үеэс гаралтай гэж ярьдаг. Эрдэмтэд заримыг нь маргадаг тул «-다고 알려져 있다» (…гэж ярьдаг) гэж хэлээрэй.\n\nДүрэм: -다시피 = «…ын адил, …члан»: 아시다시피 (таны мэдэж байгаачлан), 보시다시피 (таны харж буйчлан). -다시피 하다 = «бараг, шахам»: 그 시절 왕자들은 원나라에서 살다시피 했다 (Тэр үед ханхүү нар Юань улсад бараг амьдардаг байв).",
      ),
      N("The same period is remembered differently: for Koreans it was a time of hardship under foreign power; for Mongolians it is part of the empire's history. A good C1 speaker can present both views calmly.", "Энэ үеийг өөр өөрөөр санадаг: солонгосчуудын хувьд гадны эрх мэдлийн дор зовлонтой үе; монголчуудын хувьд эзэнт гүрний түүхийн нэг хэсэг. Сайн C1 яригч хоёр үзлийг тайвнаар илэрхийлж чадна."),
    ],
    [
      ["고려", "корё", "Goryeo (918–1392)", "Горёо улс"],
      ["침입", "чхимип", "invasion", "довтолгоо"],
      ["간섭", "кансоп", "interference", "хөндлөнгөөс оролцох"],
      ["풍습", "пхунсып", "custom", "ёс заншил"],
      ["유행하다", "юхэнхада", "to be in fashion", "моодонд орох"],
      ["흔적", "хынчжок", "trace", "ул мөр"],
    ],
    [
      ["아시다시피 고려는 원나라와 깊은 관계를 맺었습니다.", "ашидашипхи корёнын воннарава кипхын квангерыль мэджоссымнида", "Таны мэдэж байгаачлан Горёо Юань улстай гүн харилцаа тогтоосон."],
      ["고려 왕자들은 원나라에서 살다시피 했다.", "корё ванъджадырын воннараесо сальдашипхи хэтта", "Горёогийн ханхүү нар Юань улсад бараг амьдардаг байв."],
      ["족두리는 몽골에서 전해졌다고 알려져 있다.", "чоктурынын монголесо чонхэджёттаго алльёджё итта", "Зогдури малгай Монголоос дамжсан гэж ярьдаг."],
      ["보시다시피 두 나라의 문화에는 공통점이 많습니다.", "пошидашипхи ту нарае мунхваенын конъгтхончжоми мансымнида", "Таны харж буйчлан хоёр орны соёлд нийтлэг зүйл олон."],
    ],
    [
      ["What were Goryeo-style customs in the Yuan court called?", "Юанийн ордон дахь Горёо маягийн ёс заншлыг юу гэдэг байсан бэ?", ["몽골풍", "고려양", "원 간섭기", "족두리"], 1],
      ["아시다시피 means…", "아시다시피 гэдэг нь…", ["as you know", "if you know", "you don't know", "please know"], 0],
      ["살다시피 했다 means…", "살다시피 했다 гэдэг нь…", ["practically lived (there)", "did not live", "wanted to live", "died"], 0],
      ["Why say -다고 알려져 있다 about word origins?", "Үгийн гарлын талаар яагаад -다고 알려져 있다 гэх вэ?", ["because scholars debate some of them", "because it is a command", "because it is the past tense", "because it is rude"], 0],
    ],
  ),
  L(
    "kc1-solongos-today",
    ["Solongos today: Mongolians in Korea", "Өнөөгийн Солонгос: Солонгос дахь монголчууд"],
    ["Talk about migration, study and the Mongolian community, with -(으)ㄹ 정도로 and -에 못지않게.", "Шилжин суурьшилт, суралцах, монгол нийгэмлэгийн тухай -(으)ㄹ 정도로, -에 못지않게-ээр ярих."],
    25,
    [
      T(
        "A community in Seoul",
        "Сөүл дэх нийгэмлэг",
        "Since diplomatic relations began in 1990, Korea has become one of the main destinations for Mongolians abroad: workers through EPS, university students, nurses, drivers, and families. Around 동대문 (Dongdaemun) in Seoul, a building often called “몽골타운” has Mongolian shops, restaurants, cargo companies and travel agencies.\n\nMongolians call Korea 솔롱고스, from Mongolian солонго (rainbow) — often explained as “the land of the rainbow”. Koreans who visit Mongolia are often surprised that so many Mongolians speak Korean and know K-dramas.",
        "1990 онд дипломат харилцаа тогтоосноос хойш Солонгос гадаадад гарч буй монголчуудын гол чиглэлийн нэг болсон: EPS-ээр ажилчид, их сургуулийн оюутнууд, сувилагч, жолооч, гэр бүлүүд. Сөүлийн 동대문 (Дундэмүн) орчимд «Монгол таун» гэж нэрлэгддэг байранд монгол дэлгүүр, ресторан, карго, аялал жуулчлалын компаниуд бий.\n\nМонголчууд Солонгосыг «Солонгос» гэж нэрлэдэг нь «солонго» гэсэн үгнээс гаралтай — «солонгын орон» гэж тайлбарладаг. Монголд ирсэн солонгосчууд олон монгол хүн солонгосоор ярьж, солонгос драма мэддэгт гайхдаг.",
      ),
      T(
        "Grammar: degree and comparison",
        "Дүрэм: хэмжээ ба харьцуулалт",
        "• -(으)ㄹ 정도로 = to the extent that: 울란바토르에는 한국 식당이 셀 수 없을 정도로 많다 (There are so many Korean restaurants in Ulaanbaatar you can't count them).\n• -(으)ㄹ 만큼 = as much as, enough to: 한국 사람이라고 착각할 만큼 한국어를 잘한다.\n• N에 못지않게 = no less than, as … as: 몽골에서도 한국 드라마의 인기는 한국에 못지않다.\n• N 못지않은 = not inferior to: 전문가 못지않은 실력.",
        "• -(으)ㄹ 정도로 = …хэмжээнд: 울란바토르에는 한국 식당이 셀 수 없을 정도로 많다 (Улаанбаатарт солонгос ресторан тоолж барахааргүй олон).\n• -(으)ㄹ 만큼 = …хэрээр, …хүртэл: 한국 사람이라고 착각할 만큼 한국어를 잘한다 (Солонгос хүн гэж андуурахаар солонгосоор сайн ярьдаг).\n• N에 못지않게 = …-аас дутахгүй: 몽골에서도 한국 드라마의 인기는 한국에 못지않다.\n• N 못지않은 = …-аас дутахгүй: 전문가 못지않은 실력 (мэргэжилтнээс дутахгүй ур чадвар).",
      ),
      N("Korean speakers of Mongolian sometimes joke that they feel “at home” in Ulaanbaatar because of the many Korean shops and brands — a sign of how close everyday ties have become.", "Монголоор ярьдаг солонгосчууд олон солонгос дэлгүүр, брэндээс болж Улаанбаатарт «гэртээ байгаа юм шиг» санагддаг гэж хошигнодог нь өдөр тутмын харилцаа хэр ойр болсныг харуулна."),
    ],
    [
      ["수교", "сугё", "establishing diplomatic relations", "дипломат харилцаа тогтоох"],
      ["이주", "иджу", "migration", "шилжин суурьших"],
      ["유학생", "юхаксэн", "international student", "гадаад оюутан"],
      ["공동체", "конъдончхе", "community", "нийгэмлэг"],
      ["무지개", "муджигэ", "rainbow", "солонго"],
      ["착각하다", "чхакгакхада", "to mistake (for)", "андуурах"],
      ["실력", "щильлёк", "skill, ability", "ур чадвар"],
    ],
    [
      ["두 나라는 1990년에 수교를 맺었다.", "ту наранын чхонгубэккучжимнёне сугёрыль мэджотта", "Хоёр улс 1990 онд дипломат харилцаа тогтоосон."],
      ["울란바토르에는 한국 식당이 셀 수 없을 정도로 많다.", "уллабатхорыенын ханъгук щиктани сель су опсыль чондоро манта", "Улаанбаатарт солонгос ресторан тоолж барахааргүй олон."],
      ["그는 한국 사람이라고 착각할 만큼 한국어를 잘한다.", "кынын ханъгук сарамирадо чхакгакхаль манкхым ханъгугорыль чаранда", "Тэр солонгос хүн гэж андуурахаар солонгосоор сайн ярьдаг."],
      ["몽골에서도 한국 드라마의 인기는 한국에 못지않다.", "монголесодо ханъгук тырамае инкинын ханъгуге мотчжианта", "Монголд ч солонгос драмын нэр хүнд Солонгосоос дутахгүй."],
    ],
    [
      ["When did Korea and Mongolia establish diplomatic relations?", "Солонгос, Монгол хэзээ дипломат харилцаа тогтоосон бэ?", ["1960", "1990", "2004", "2010"], 1],
      ["Where is “Mongol Town” in Seoul?", "Сөүл дэх «Монгол таун» хаана байдаг вэ?", ["Gangnam", "around Dongdaemun", "Jeju", "Incheon airport"], 1],
      ["셀 수 없을 정도로 많다 means…", "셀 수 없을 정도로 많다 гэдэг нь…", ["too many to count", "only a few", "we cannot sell them", "not counted yet"], 0],
      ["전문가 못지않은 실력 means…", "전문가 못지않은 실력 гэдэг нь…", ["skill no less than an expert's", "no skill at all", "an expert without skill", "skill worse than a beginner's"], 0],
    ],
  ),
  L(
    "kc1-proverbs",
    ["Korean proverbs and their Mongolian twins", "Солонгос зүйр үгс ба монгол ихрүүд нь"],
    ["Use eight common 속담 naturally, and find Mongolian equivalents.", "Түгээмэл найман 속담-г зөв хэрэглэж, монгол дүйцлийг олох."],
    25,
    [
      T(
        "Eight proverbs",
        "Найман зүйр үг",
        "1. 가는 말이 고와야 오는 말이 곱다 — speak kindly and you'll be spoken to kindly. (Mongolian: «Сайхан үг сэтгэлийн цэцэг».)\n2. 낮말은 새가 듣고 밤말은 쥐가 듣는다 — birds hear day words, mice hear night words: walls have ears. («Ханан чихтэй, хана нүдтэй».)\n3. 백지장도 맞들면 낫다 — even a sheet of paper is easier carried by two. («Ганц мод гал болдоггүй, ганц хүн айл болдоггүй».)\n4. 우물 안 개구리 — a frog in a well: someone with a narrow view. («Худгийн мэлхий».)\n5. 소 잃고 외양간 고친다 — fixing the barn after losing the cow: too late. («Хэрэг болсны хойно хэлэлцэж яана».)\n6. 원숭이도 나무에서 떨어진다 — even monkeys fall from trees. («Морь ч бүдэрнэ, хүн ч алдана».)\n7. 고생 끝에 낙이 온다 — after hardship comes joy. («Зовлонгийн эцэст жаргал».)\n8. 시작이 반이다 — starting is half the work. («Эхлэл нь хагас».)",
        "1. 가는 말이 고와야 오는 말이 곱다 — явсан үг зөөлөн байж ирэх үг зөөлөн. (Монгол: «Сайхан үг сэтгэлийн цэцэг».)\n2. 낮말은 새가 듣고 밤말은 쥐가 듣는다 — өдрийн үгийг шувуу, шөнийн үгийг хулгана сонсоно. («Ханан чихтэй, хана нүдтэй».)\n3. 백지장도 맞들면 낫다 — цаас ч хоёулаа өргөвөл амар. («Ганц мод гал болдоггүй, ганц хүн айл болдоггүй».)\n4. 우물 안 개구리 — худгийн мэлхий: явцуу үзэлтэй хүн. («Худгийн мэлхий».)\n5. 소 잃고 외양간 고친다 — үхрээ алдаад саравчаа засна: оройтсон. («Хэрэг болсны хойно хэлэлцэж яана».)\n6. 원숭이도 나무에서 떨어진다 — сармагчин ч модноос унана. («Морь ч бүдэрнэ, хүн ч алдана».)\n7. 고생 끝에 낙이 온다 — зовлонгийн эцэст жаргал ирнэ. («Зовлонгийн эцэст жаргал».)\n8. 시작이 반이다 — эхлэл бол тал. («Эхлэл нь хагас».)",
      ),
      T(
        "Using proverbs in speech and essays",
        "Зүйр үгийг яриа, эсээнд хэрэглэх",
        "Introduce a proverb with a frame:\n• “…”라는 속담이 있듯이 (as the proverb “…” says): ‘시작이 반이다’라는 속담이 있듯이 일단 시작하는 것이 중요하다.\n• 옛말에 “…”라고 했다 (the old saying goes).\n• Use only the first half when everyone knows it: 가는 말이 고와야… — the listener completes it.\nIn TOPIK essays, one well-placed proverb in the introduction or conclusion makes the writing look natural; more than one looks forced.",
        "Зүйр үгийг хүрээтэйгээр оруул:\n• “…”라는 속담이 있듯이 («…» гэсэн зүйр үг байдгийн адил): ‘시작이 반이다’라는 속담이 있듯이 일단 시작하는 것이 중요하다.\n• 옛말에 “…”라고 했다 (эртний үгэнд … гэжээ).\n• Хүн бүр мэддэг бол эхний хагасыг л хэл: 가는 말이 고와야… — сонсогч өөрөө гүйцээнэ.\nTOPIK эсээнд оршил эсвэл дүгнэлтэд нэг зөв байрлуулсан зүйр үг бичвэрийг байгалийн болгоно; нэгээс олон бол хүчээр оруулсан мэт.",
      ),
      N("Mongolian equivalents are close matches in meaning, not word-for-word translations.", "Монгол дүйцлүүд нь утгын хувьд ойр, үг үгээр орчуулга биш."),
    ],
    [
      ["속담", "соктам", "proverb", "зүйр үг"],
      ["우물", "умуль", "well", "худаг"],
      ["외양간", "веянкан", "cowshed", "саравч, хашаа"],
      ["맞들다", "матдылда", "to lift together", "хамт өргөх"],
      ["고생", "косэн", "hardship", "зовлон"],
      ["옛말", "енмаль", "old saying", "эртний үг"],
    ],
    [
      ["‘시작이 반이다’라는 속담이 있듯이 일단 시작해 보세요.", "щиджаги панидарадын соктами иттыщи ильтан щиджакхэ посеё", "«Эхлэл нь хагас» гэдгийн адил эхлээд үзээрэй."],
      ["사고가 난 뒤에 대책을 세우는 것은 소 잃고 외양간 고치는 격이다.", "сагога нан твие тэчхэгыль сеунын косын со ильго веянкан кочхинын кёгида", "Осол болсны дараа арга хэмжээ авах нь үхрээ алдаад саравчаа засахтай адил."],
      ["백지장도 맞들면 낫다고, 같이 하면 금방 끝날 거예요.", "пэкчжиджандо матдыльмён натдаго, качхи хамён кымбан ккынналь коеё", "Цаас ч хоёулаа өргөвөл амар гэдэг, хамт хийвэл удахгүй дуусна."],
    ],
    [
      ["Which proverb means “walls have ears”?", "«Ханан чихтэй» гэсэн утгатай зүйр үг аль нь вэ?", ["낮말은 새가 듣고 밤말은 쥐가 듣는다", "시작이 반이다", "우물 안 개구리", "고생 끝에 낙이 온다"], 0],
      ["소 잃고 외양간 고친다 describes…", "소 잃고 외양간 고친다 юуг дүрсэлдэг вэ?", ["acting too late", "buying a cow", "working together", "a happy ending"], 0],
      ["우물 안 개구리 is someone who…", "우물 안 개구리 гэдэг нь ямар хүн бэ?", ["has a narrow view of the world", "is very brave", "swims well", "travels a lot"], 0],
      ["How should proverbs be used in a TOPIK essay?", "TOPIK эсээнд зүйр үгийг яаж хэрэглэх вэ?", ["one, well placed", "as many as possible", "only in English", "never with a frame"], 0],
    ],
  ),
  L(
    "kc1-four-character-idioms",
    ["Four-character idioms (사자성어)", "Дөрвөн ханзат хэлц (사자성어)"],
    ["Learn ten idioms from Chinese characters that appear in news and essays.", "Мэдээ, эсээнд гардаг ханзаас гаралтай арван хэлц сурах."],
    25,
    [
      T(
        "Ten everyday idioms",
        "Өдөр тутмын арван хэлц",
        "사자성어 are four-syllable idioms built from Chinese characters (漢字). Koreans use them in speech, headlines and essays.\n• 일석이조 (一石二鳥) — two birds with one stone.\n• 작심삼일 (作心三日) — a resolution that lasts three days.\n• 고진감래 (苦盡甘來) — when bitterness ends, sweetness comes.\n• 동문서답 (東問西答) — asked east, answered west: an irrelevant answer.\n• 우왕좌왕 (右往左往) — going right and left: confused, disorganised.\n• 금상첨화 (錦上添花) — adding flowers to silk: even better.\n• 자업자득 (自業自得) — you get what you did: you reap what you sow.\n• 이심전심 (以心傳心) — heart to heart: understanding without words.\n• 설상가상 (雪上加霜) — frost on snow: one bad thing after another.\n• 다다익선 (多多益善) — the more the better.",
        "사자성어 нь ханзаас (漢字) бүтсэн дөрвөн үет хэлц. Солонгосчууд яриа, гарчиг, эсээнд хэрэглэдэг.\n• 일석이조 (一石二鳥) — нэг чулуугаар хоёр шувуу.\n• 작심삼일 (作心三日) — гурав хоног үргэлжлэх шийдвэр.\n• 고진감래 (苦盡甘來) — гашуун дуусахад амттан ирнэ.\n• 동문서답 (東問西答) — зүүнээс асуухад барууныг хариулах: хамаагүй хариулт.\n• 우왕좌왕 (右往左往) — баруун зүүн тийш гүйх: сандарч эмх замбараагүй.\n• 금상첨화 (錦上添花) — торгон дээр цэцэг нэмэх: бүр ч сайхан.\n• 자업자득 (自業自得) — өөрийн үйлийн үр.\n• 이심전심 (以心傳心) — сэтгэлээс сэтгэлд: үггүйгээр ойлголцох.\n• 설상가상 (雪上加霜) — цасан дээр хяруу: гай дээр гай.\n• 다다익선 (多多益善) — олон байх тусам сайн.",
      ),
      T(
        "How to use them",
        "Хэрхэн хэрэглэх",
        "Most idioms work as nouns with 이다 or as modifiers with 인/의:\n• 운동도 하고 돈도 아끼니 일석이조다.\n• 올해 다이어트도 작심삼일로 끝났다.\n• 비가 오는데 설상가상으로 우산까지 잃어버렸다 (설상가상으로 = to make matters worse).\n• 우왕좌왕하다 can be a verb: 사람들이 출구를 못 찾아 우왕좌왕했다.\nTip: knowing the characters helps — 고 (苦, bitter) appears in 고생, 고통; 감 (甘, sweet) in 감미료 (sweetener).",
        "Ихэнх хэлц 이다-тай нэр үг эсвэл 인/의-тэй тодотгол болж ажиллана:\n• 운동도 하고 돈도 아끼니 일석이조다 (Дасгал ч хийж, мөнгө ч хэмнэх тул нэг чулуугаар хоёр шувуу).\n• 올해 다이어트도 작심삼일로 끝났다.\n• 비가 오는데 설상가상으로 우산까지 잃어버렸다 (설상가상으로 = гай дээр гай болж).\n• 우왕좌왕하다 үйл үг болж болно: 사람들이 출구를 못 찾아 우왕좌왕했다.\nЗөвлөгөө: ханзыг мэдвэл тусална — 고 (苦, гашуун) нь 고생, 고통-д; 감 (甘, амтлаг) нь 감미료 (чихэрлэг бодис)-д бий.",
      ),
      N("Mongolian has its own pairs: 설상가상 ≈ «Гай дээр гай», 작심삼일 ≈ «Гурав хоногийн гал», 이심전심 ≈ «Үггүй ойлголцох».", "Монголд өөрийн дүйцэл бий: 설상가상 ≈ «Гай дээр гай», 작심삼일 ≈ «Гурав хоногийн гал», 이심전심 ≈ «Үггүй ойлголцох»."),
    ],
    [
      ["사자성어", "саджасоно", "four-character idiom", "дөрвөн ханзат хэлц"],
      ["일석이조", "ильсогиджо", "two birds with one stone", "нэг чулуугаар хоёр шувуу"],
      ["작심삼일", "чакшимсамиль", "short-lived resolution", "гурав хоногийн шийдвэр"],
      ["설상가상", "сольсангасан", "one misfortune after another", "гай дээр гай"],
      ["동문서답", "тонмунсодап", "irrelevant answer", "хамаагүй хариулт"],
      ["이심전심", "ишимджоншим", "unspoken understanding", "үггүй ойлголцох"],
    ],
    [
      ["운동도 하고 돈도 아끼니 일석이조다.", "ундондо хаго тондо аккини ильсогиджода", "Дасгал ч хийж, мөнгө ч хэмнэх тул нэг чулуугаар хоёр шувуу."],
      ["올해 다이어트도 작심삼일로 끝났다.", "орхэ таиотхыдо чакшимсамилло ккыннатта", "Энэ жилийн хоолны дэглэм ч гурав хоногийн гал болж дуусав."],
      ["비가 오는데 설상가상으로 우산까지 잃어버렸다.", "пига онындэ сольсангасанъыро усанкаджи ироборётта", "Бороо орж байхад гай дээр гай болж шүхрээ ч гээчихэв."],
      ["질문과 상관없는 동문서답을 하지 마세요.", "чильмунгва санъгванъомнын тонмунсодабыль хаджи масеё", "Асуулттай хамаагүй хариулт бүү өг."],
    ],
    [
      ["작심삼일 describes…", "작심삼일 юуг дүрсэлдэг вэ?", ["a resolution that doesn't last", "three lucky days", "a three-day holiday", "a strong will"], 0],
      ["Which idiom means “to make matters worse”?", "«Гай дээр гай» гэсэн хэлц аль нь вэ?", ["금상첨화", "설상가상", "다다익선", "고진감래"], 1],
      ["금상첨화 means…", "금상첨화 гэдэг нь…", ["even better", "even worse", "the same", "too expensive"], 0],
      ["An answer that has nothing to do with the question is…", "Асуулттай хамаагүй хариултыг юу гэдэг вэ?", ["이심전심", "동문서답", "자업자득", "일석이조"], 1],
    ],
  ),
  L(
    "kc1-reading-korea-mongolia-30",
    ["Reading: more than thirty years of Korea–Mongolia friendship", "Уншлага: Солонгос–Монголын гуч гаруй жилийн нөхөрлөл"],
    ["Read a feature on how the relationship grew and where it is going.", "Харилцаа хэрхэн өргөжиж, хаашаа чиглэж буй тухай нийтлэл унших."],
    30,
    [
      T(
        "Text",
        "Бичвэр",
        "1990년 3월, 한국과 몽골은 공식적으로 외교 관계를 수립했다. 그로부터 30여 년이 지난 지금, 두 나라는 서로에게 빼놓을 수 없는 동반자가 되었다. 한국에 거주하는 몽골인은 수만 명에 이르고, 몽골에서는 한국어가 가장 인기 있는 외국어 중 하나로 자리 잡았다.\n\n경제 협력도 꾸준히 확대되어 왔다. 울란바토르 거리에서는 한국 편의점과 화장품 가게를 쉽게 볼 수 있으며, 한국 기업들은 몽골의 풍부한 광물 자원과 재생 에너지에 관심을 보이고 있다. 보시다시피 교류는 문화와 경제를 넘어 사람과 사람 사이의 관계로 깊어지고 있다.\n\n물론 과제도 남아 있다. 비자 절차가 까다롭다는 지적이 끊이지 않고, 몽골 근로자의 인권 문제도 꾸준히 제기된다. 또한 몽골의 사막화와 미세먼지는 한국에도 영향을 미치는 만큼 두 나라가 함께 해결해야 할 문제이다. ‘백지장도 맞들면 낫다’는 말처럼, 앞으로의 30년은 서로의 어려움을 함께 짊어지는 진정한 동반자 관계가 되기를 기대해 본다.",
        "Орчуулга:\n1990 оны 3-р сард Солонгос, Монгол хоёр албан ёсоор дипломат харилцаа тогтоов. Түүнээс хойш 30 гаруй жил өнгөрсөн өнөө үед хоёр улс бие биедээ салшгүй түнш болжээ. Солонгост амьдарч буй монголчуудын тоо хэдэн арван мянгад хүрч, Монголд солонгос хэл хамгийн эрэлттэй гадаад хэлний нэг болж тогтсон.\n\nЭдийн засгийн хамтын ажиллагаа ч тогтвортой өргөжсөөр ирсэн. Улаанбаатарын гудамжинд солонгос дэлгүүр, гоо сайхны дэлгүүрийг амархан харж болох бөгөөд солонгос компаниуд Монголын баялаг ашигт малтмал, сэргээгдэх эрчим хүчийг сонирхож байна. Таны харж буйчлан харилцаа соёл, эдийн засгаас давж хүн хоорондын харилцаа болж гүнзгийрч байна.\n\nМэдээж сорилт ч үлдсэн. Визийн журам хүндрэлтэй гэсэн шүүмжлэл тасрахгүй, монгол ажилчдын хүний эрхийн асуудал ч байнга хөндөгддөг. Түүнчлэн Монголын цөлжилт, нарийн ширхэгт тоос Солонгост ч нөлөөлж байгаа тул хоёр улс хамтдаа шийдвэрлэх асуудал юм. «Цаас ч хоёулаа өргөвөл амар» гэдгийн адил ирэх 30 жил бие биеийнхээ бэрхшээлийг хамтдаа үүрэх жинхэнэ түншлэл болохыг хүсэн хүлээж байна.",
      ),
      N("Figures are rounded for learning. The text practises -아/어 오다 (has been … up to now), -다시피, -(으)ㄴ 만큼 and a proverb used as a closing frame.", "Тоонуудыг сургалтын зорилгоор тоймлосон. Бичвэр -아/어 오다 (…сээр ирсэн), -다시피, -(으)ㄴ 만큼, төгсгөлийн хүрээ болсон зүйр үгийг давтуулна."),
    ],
    [
      ["수립하다", "сурипхада", "to establish", "тогтоох"],
      ["동반자", "тонбанджа", "partner, companion", "түнш, хамтрагч"],
      ["광물 자원", "квангмуль чавон", "mineral resources", "ашигт малтмал"],
      ["까다롭다", "ккадаропта", "to be complicated, strict", "хүндрэлтэй, нарийн"],
      ["제기되다", "чегидведа", "to be raised (an issue)", "хөндөгдөх"],
      ["미세먼지", "мисемонджи", "fine dust", "нарийн ширхэгт тоос"],
      ["짊어지다", "чильмоджида", "to shoulder, to carry", "үүрэх"],
    ],
    [
      ["경제 협력도 꾸준히 확대되어 왔다.", "кёнъдже хёмнёкто ккуджуни хвактэдвео ватта", "Эдийн засгийн хамтын ажиллагаа ч тогтвортой өргөжсөөр ирсэн."],
      ["몽골의 사막화는 한국에도 영향을 미친다.", "монголе самакхванын ханъгугедо ёнхянъыль мичхинда", "Монголын цөлжилт Солонгост ч нөлөөлдөг."],
      ["서로의 어려움을 함께 짊어지는 관계가 되기를 기대한다.", "сорое орёумыль хамкке чильмоджинын квангега твегирыль кидэханда", "Бие биеийнхээ бэрхшээлийг хамтдаа үүрэх харилцаа болохыг хүсэн хүлээж байна."],
    ],
    [
      ["Which language has become one of the most popular foreign languages in Mongolia?", "Монголд аль хэл хамгийн эрэлттэй гадаад хэлний нэг болсон бэ?", ["French", "Korean", "Japanese", "German"], 1],
      ["What are Korean companies interested in?", "Солонгос компаниуд юуг сонирхож байна вэ?", ["Mongolian minerals and renewable energy", "Mongolian fishing", "Mongolian car factories", "Mongolian rice"], 0],
      ["Which problem affects both countries?", "Аль асуудал хоёр улсад нөлөөлдөг вэ?", ["desertification and fine dust", "too much rain", "a shortage of K-dramas", "high mountains"], 0],
      ["What is the proverb used for at the end?", "Төгсгөлд зүйр үгийг юунд хэрэглэсэн бэ?", ["to call for sharing difficulties together", "to criticise Korea", "to describe food", "to start a new topic"], 0],
    ],
  ),
];

/* ───────────── Module 10: Writing, speaking and the final assessment ───────────── */

const m10 = [
  L(
    "kc1-topik-essay-structure",
    ["The TOPIK II argumentative essay", "TOPIK II-ийн үндэслэлт эсээ"],
    ["Plan and write a 600–700 character essay (question 54) in 한다체.", "54-р даалгаврын 600–700 тэмдэгттэй эсээг 한다체-ээр төлөвлөж бичих."],
    30,
    [
      T(
        "The task and the structure",
        "Даалгавар ба бүтэц",
        "TOPIK II question 54 gives a topic and 2–3 guiding questions. You write 600–700 characters (spaces included) in 50 minutes, in 한다체 (-ㄴ다/-는다, -다), never -아요 or -습니다.\n\nA safe three-part plan:\n• 서론 (introduction, ~20%): present the issue and your position: 최근 …이/가 사회적 문제로 떠오르고 있다. 필자는 …다고 생각한다.\n• 본론 (body, ~60%): answer each guiding question in its own paragraph with a reason and an example: 첫째, … 둘째, … 예를 들어 …\n• 결론 (conclusion, ~20%): sum up and look ahead: 이상에서 살펴본 바와 같이 … 따라서 …아/어야 할 것이다.\n\nBalance matters more than length: a 700-character essay with three clear parts scores higher than a messy 700 characters.",
        "TOPIK II-ийн 54-р даалгавар нэг сэдэв ба 2–3 чиглүүлэх асуулт өгнө. 50 минутад 600–700 тэмдэгт (зай орно) 한다체 (-ㄴ다/-는다, -다)-ээр бичнэ, -아요, -습니다 хэзээ ч бичихгүй.\n\nНайдвартай гурван хэсэгтэй төлөвлөгөө:\n• 서론 (оршил, ~20%): асуудлыг гаргаж, байр сууриа илэрхийлэх: 최근 …이/가 사회적 문제로 떠오르고 있다. 필자는 …다고 생각한다.\n• 본론 (гол хэсэг, ~60%): чиглүүлэх асуулт бүрт шалтгаан, жишээтэй тусдаа догол мөрөөр хариулах: 첫째, … 둘째, … 예를 들어 …\n• 결론 (дүгнэлт, ~20%): нэгтгэж, цаашдыг харах: 이상에서 살펴본 바와 같이 … 따라서 …아/어야 할 것이다.\n\nУртаас илүү тэнцвэр чухал: тодорхой гурван хэсэгтэй 700 тэмдэгт эмх замбараагүй 700 тэмдэгтээс өндөр оноо авна.",
      ),
      T(
        "Phrases that score",
        "Оноо авчирдаг хэллэг",
        "• Stating a position: 필자는 …다는 입장이다 / …는 것이 바람직하다고 본다.\n• Reasons: 그 이유는 …기 때문이다. / 무엇보다 …\n• Contrast: 물론 …(으)ㄴ/는 측면도 있다. 그러나 …\n• Example: 실제로 … / 예컨대 …\n• Conclusion: 요컨대 (in short), 결론적으로, 이처럼.\nWrite 필자 (the writer) instead of 나/저. Avoid: 너무 → 매우, 되게 → 상당히, 근데 → 그런데/그러나, 같아요 → -(으)ㄴ/는 것으로 보인다.",
        "• Байр суурь: 필자는 …다는 입장이다 / …는 것이 바람직하다고 본다.\n• Шалтгаан: 그 이유는 …기 때문이다. / 무엇보다 …\n• Эсрэгцэл: 물론 …(으)ㄴ/는 측면도 있다. 그러나 …\n• Жишээ: 실제로 … / 예컨대 …\n• Дүгнэлт: 요컨대 (товчхондоо), 결론적으로, 이처럼.\n나/저-ийн оронд 필자 (зохиогч) гэж бич. Зайлсхий: 너무 → 매우, 되게 → 상당히, 근데 → 그런데/그러나, 같아요 → -(으)ㄴ/는 것으로 보인다.",
      ),
      N("Count characters as you plan: about 150 for the introduction, 400 for the body, 150 for the conclusion.", "Төлөвлөхдөө тэмдэгтээ тоол: оршил 150, гол хэсэг 400, дүгнэлт 150 орчим."),
    ],
    [
      ["서론", "соррон", "introduction", "оршил"],
      ["본론", "поллон", "body (of an essay)", "гол хэсэг"],
      ["결론", "кёллон", "conclusion", "дүгнэлт"],
      ["필자", "пхильчжа", "the writer (formal)", "зохиогч"],
      ["입장", "ипчжан", "position, stance", "байр суурь"],
      ["측면", "чхыңмён", "aspect, side", "тал, өнцөг"],
      ["요컨대", "ёкхондэ", "in short", "товчхондоо"],
    ],
    [
      ["최근 1인 가구의 증가가 사회적 문제로 떠오르고 있다.", "чхвегын ириль кагуе чынгага сахвечжок мунчжеро тторыго итта", "Сүүлийн үед ганц хүний өрхийн өсөлт нийгмийн асуудал болж байна."],
      ["필자는 원격 근무를 확대해야 한다는 입장이다.", "пхильчжанын вонгёк кынмурыль хвактэхэя ханданын ипчжанида", "Зохиогч зайнаас ажиллахыг өргөжүүлэх ёстой гэсэн байр суурьтай."],
      ["물론 비용이 든다는 측면도 있다. 그러나 장기적으로 보면 이익이 크다.", "муллон пиёни тынданын чхыңмёндо итта. кырона чангичжогыро помён ииги кхыда", "Мэдээж зардал гарах тал бий. Гэвч урт хугацаанд харвал ашиг их."],
      ["이상에서 살펴본 바와 같이 교육 방식의 변화가 필요하다.", "исанъесо сальпхёбон пава катхи кёюк паншиге пёнхвага пхирёхада", "Дээр авч үзсэнчлэн боловсролын арга барилын өөрчлөлт хэрэгтэй."],
    ],
    [
      ["Which style must the TOPIK 54 essay use?", "TOPIK-ийн 54-р эсээ ямар хэв маягаар бичигдэх ёстой вэ?", ["-아요", "-습니다", "한다체 (-ㄴ다/-다)", "반말 (-아/어)"], 2],
      ["How long is the essay?", "Эсээ хэр урт вэ?", ["100–200 characters", "600–700 characters", "2,000 characters", "one sentence"], 1],
      ["What replaces 나/저 in an essay?", "Эсээнд 나/저-ийн оронд юу бичих вэ?", ["필자", "우리 엄마", "당신", "너"], 0],
      ["Which word is too spoken for an essay?", "Аль үг эсээнд хэт ярианы вэ?", ["매우", "그러나", "되게", "상당히"], 2],
    ],
  ),
  L(
    "kc1-cohesion",
    ["Cohesion: linking ideas across a text", "Уялдаа: бичвэрийн санаануудыг холбох"],
    ["Use discourse markers to guide the reader from paragraph to paragraph.", "Уншигчийг догол мөрөөс догол мөрд хөтлөх холбоос хэрэглэх."],
    25,
    [
      T(
        "Markers by function",
        "Үүргээр нь ангилсан холбоосууд",
        "• Adding: 게다가, 또한, 뿐만 아니라, 더불어.\n• Contrast: 그러나, 반면(에), 그럼에도 불구하고 (nevertheless), 오히려.\n• Cause/result: 따라서, 그러므로, 그 결과, 이로 인해.\n• Example: 예를 들어, 예컨대, 실제로.\n• Restating: 즉 (that is), 다시 말해.\n• Summing up: 이처럼, 요컨대, 결국, 이상에서 살펴본 바와 같이.\n• Ordering: 우선/먼저 → 다음으로 → 마지막으로.\nA paragraph that starts with a clear marker tells the reader its role before they read a word of content.",
        "• Нэмэх: 게다가, 또한, 뿐만 아니라, 더불어.\n• Эсрэгцэл: 그러나, 반면(에), 그럼에도 불구하고 (гэсэн хэдий ч), 오히려.\n• Шалтгаан/үр дүн: 따라서, 그러므로, 그 결과, 이로 인해.\n• Жишээ: 예를 들어, 예컨대, 실제로.\n• Дахин хэлэх: 즉 (өөрөөр хэлбэл), 다시 말해.\n• Нэгтгэх: 이처럼, 요컨대, 결국, 이상에서 살펴본 바와 같이.\n• Дараалал: 우선/먼저 → 다음으로 → 마지막으로.\nТодорхой холбоосоор эхэлсэн догол мөр агуулгаа уншихаас өмнө үүргээ уншигчид хэлдэг.",
      ),
      T(
        "Referring back",
        "Буцаан заах",
        "Avoid repeating the same noun. Refer back with:\n• 이는 / 이것은 (this): 출산율이 떨어지고 있다. 이는 경제에도 큰 영향을 준다.\n• 이러한 / 이와 같은 + noun (such a…): 이러한 현상은 다른 나라에서도 나타난다.\n• 전자 (the former) / 후자 (the latter): 도시와 농촌 중 전자는 …, 후자는 …\n• 해당 (the … in question): 해당 정책은 내년부터 시행된다.\nThese small words are what make a C1 text sound connected rather than a list of sentences.",
        "Нэг нэр үгийг давтахаас зайлсхий. Буцаан заахдаа:\n• 이는 / 이것은 (энэ нь): 출산율이 떨어지고 있다. 이는 경제에도 큰 영향을 준다.\n• 이러한 / 이와 같은 + нэр үг (ийм…): 이러한 현상은 다른 나라에서도 나타난다.\n• 전자 (өмнөх нь) / 후자 (сүүлийнх нь): 도시와 농촌 중 전자는 …, 후자는 …\n• 해당 (тухайн): 해당 정책은 내년부터 시행된다.\nЭдгээр жижиг үг C1 бичвэрийг өгүүлбэрийн жагсаалт биш, уялдаатай болгодог.",
      ),
      N("Mongolian essays use the same toolkit: «Үүнээс гадна», «Гэсэн хэдий ч», «Өөрөөр хэлбэл», «Дээрх нь», «Товчхондоо».", "Монгол эсээ ч ижил хэрэгсэл хэрэглэдэг: «Үүнээс гадна», «Гэсэн хэдий ч», «Өөрөөр хэлбэл», «Дээрх нь», «Товчхондоо»."),
    ],
    [
      ["게다가", "кедага", "moreover", "үүн дээр нэмээд"],
      ["그럼에도 불구하고", "кыромедо пульгухаго", "nevertheless", "гэсэн хэдий ч"],
      ["즉", "чык", "that is, namely", "өөрөөр хэлбэл"],
      ["전자", "чонджа", "the former", "өмнөх нь"],
      ["후자", "худжа", "the latter", "сүүлийнх нь"],
      ["해당", "хэдан", "the … concerned", "тухайн"],
      ["현상", "хёнсан", "phenomenon", "үзэгдэл"],
    ],
    [
      ["출산율이 떨어지고 있다. 이는 경제에도 큰 영향을 준다.", "чхульсанъюри тторёджиго итта. инын кёнъджеэдо кхын ёнхянъыль чунда", "Төрөлтийн түвшин буурч байна. Энэ нь эдийн засагт ч их нөлөөлнө."],
      ["비용이 많이 든다. 그럼에도 불구하고 투자할 가치가 있다.", "пиёни мани тында. кыромедо пульгухаго тхуджахаль качхига итта", "Зардал их гарна. Гэсэн хэдий ч хөрөнгө оруулах үнэ цэнэтэй."],
      ["이러한 현상은 다른 나라에서도 나타난다.", "ирохан хёнсанын тарын нараесодо натананда", "Ийм үзэгдэл бусад оронд ч ажиглагддаг."],
    ],
    [
      ["Which marker means “nevertheless”?", "«Гэсэн хэдий ч» гэсэн холбоос аль нь вэ?", ["그럼에도 불구하고", "예컨대", "게다가", "즉"], 0],
      ["즉 is used to…", "즉-г юунд хэрэглэдэг вэ?", ["restate / explain", "add a new point", "give a contrast", "end the essay"], 0],
      ["후자 means…", "후자 гэдэг нь…", ["the former", "the latter", "the writer", "the reader"], 1],
      ["Why use 이는 / 이러한?", "이는 / 이러한-г яагаад хэрэглэх вэ?", ["to refer back without repeating", "to ask a question", "to sound casual", "to count items"], 0],
    ],
  ),
  L(
    "kc1-formal-speech",
    ["Giving a formal speech or presentation", "Албан илтгэл, танилцуулга хийх"],
    ["Open, structure and close a presentation in polite formal Korean.", "Танилцуулгыг эелдэг албан солонгосоор нээх, зохион байгуулах, хаах."],
    25,
    [
      T(
        "Opening and structure",
        "Нээлт ба бүтэц",
        "• Greeting: 안녕하십니까. 바쁘신 와중에 참석해 주신 여러분께 감사드립니다.\n• Introducing yourself: 오늘 발표를 맡은 ○○대학교 경영학과 바트입니다.\n• Topic: 오늘 저는 ‘몽골의 재생 에너지 가능성’에 대해 말씀드리고자 합니다.\n• Map of the talk: 발표 순서는 다음과 같습니다. 먼저 …, 이어서 …, 마지막으로 …\n• Moving on: 다음으로 넘어가겠습니다 / 화면을 봐 주시기 바랍니다.\nSpeeches use -습니다 and humble verbs throughout; -고자 하다 (intend to) is a key formal verb.",
        "• Мэндчилгээ: 안녕하십니까. 바쁘신 와중에 참석해 주신 여러분께 감사드립니다 (Завгүй байхдаа оролцсон та бүхэнд талархъя).\n• Өөрийгөө танилцуулах: 오늘 발표를 맡은 ○○대학교 경영학과 바트입니다.\n• Сэдэв: 오늘 저는 ‘몽골의 재생 에너지 가능성’에 대해 말씀드리고자 합니다.\n• Илтгэлийн бүтэц: 발표 순서는 다음과 같습니다. 먼저 …, 이어서 …, 마지막으로 …\n• Шилжих: 다음으로 넘어가겠습니다 / 화면을 봐 주시기 바랍니다.\nИлтгэлд эхнээс нь дуустал -습니다 ба даруу үйл үг хэрэглэнэ; -고자 하다 (…хэмээн зорих) бол гол албан үйл үг.",
      ),
      T(
        "Closing and questions",
        "Хаалт ба асуулт",
        "• Summary: 지금까지 말씀드린 내용을 정리하면 …\n• Closing: 이상으로 발표를 마치겠습니다. 경청해 주셔서 감사합니다.\n• Inviting questions: 질문이 있으시면 말씀해 주십시오.\n• Answering: 좋은 질문 감사합니다. / 그 부분은 제가 확인한 후 다시 말씀드리겠습니다 (I will check and get back to you) — honest and polite when you don't know.\n• Ceremonial speeches (weddings, openings) often start with 존경하는 … 여러분 (Respected …).",
        "• Нэгтгэл: 지금까지 말씀드린 내용을 정리하면 …\n• Хаалт: 이상으로 발표를 마치겠습니다. 경청해 주셔서 감사합니다 (Ингээд илтгэлээ дуусгая. Анхааралтай сонсогдсонд баярлалаа).\n• Асуулт урих: 질문이 있으시면 말씀해 주십시오.\n• Хариулах: 좋은 질문 감사합니다. / 그 부분은 제가 확인한 후 다시 말씀드리겠습니다 (Тэр хэсгийг шалгаад дараа хариулъя) — мэдэхгүй үед шударга, эелдэг.\n• Ёслолын үг (хурим, нээлт) ихэвчлэн 존경하는 … 여러분 (Эрхэм хүндэт …)-ээр эхэлдэг.",
      ),
      N("TOPIK has no speaking section in the standard test, but the TOPIK Speaking test and university presentations use exactly these phrases.", "Энгийн TOPIK-д ярианы хэсэг байдаггүй ч TOPIK-ийн ярианы шалгалт, их сургуулийн илтгэлд яг эдгээр хэллэгийг хэрэглэдэг."),
    ],
    [
      ["발표", "пальпхё", "presentation", "илтгэл, танилцуулга"],
      ["참석하다", "чхамсокхада", "to attend", "оролцох"],
      ["순서", "сунсо", "order, sequence", "дараалал"],
      ["넘어가다", "номогада", "to move on", "шилжих"],
      ["마치다", "мачхида", "to finish", "дуусгах"],
      ["존경하다", "чонгёнхада", "to respect", "хүндлэх"],
    ],
    [
      ["오늘 저는 몽골의 재생 에너지에 대해 말씀드리고자 합니다.", "оныль чонын монголе чэсэн энеджие тэхэ мальссым тырыгоджа хамнида", "Өнөөдөр би Монголын сэргээгдэх эрчим хүчний тухай ярихыг зорьж байна."],
      ["발표 순서는 다음과 같습니다.", "пальпхё сунсонын таымгва катсымнида", "Илтгэлийн дараалал дараах байдалтай."],
      ["이상으로 발표를 마치겠습니다. 경청해 주셔서 감사합니다.", "исанъыро пальпхёрыль мачхигессымнида. кёнъчхонхэ чушёсо камсахамнида", "Ингээд илтгэлээ дуусгая. Анхааралтай сонссонд баярлалаа."],
      ["그 부분은 확인한 후 다시 말씀드리겠습니다.", "кы пубунын хвагинхан ху таши мальссым тырыгессымнида", "Тэр хэсгийг шалгаад дахин хэлье."],
    ],
    [
      ["Which phrase closes a presentation?", "Аль хэллэг илтгэлийг хаадаг вэ?", ["이상으로 발표를 마치겠습니다", "다름이 아니라", "아니 땐 굴뚝에", "작심삼일"], 0],
      ["말씀드리고자 합니다 means…", "말씀드리고자 합니다 гэдэг нь…", ["I intend to tell you (humbly)", "Please tell me", "I told you already", "I don't want to say"], 0],
      ["What should you say if you don't know an answer?", "Хариултыг мэдэхгүй бол юу гэх вэ?", ["확인한 후 다시 말씀드리겠습니다", "몰라요", "질문이 이상해요", "다음!"], 0],
      ["존경하는 여러분 is typical of…", "존경하는 여러분 нь юунд онцлог вэ?", ["ceremonial speeches", "text messages", "shopping", "recipes"], 0],
    ],
  ),
  L(
    "kc1-model-essay",
    ["Model essay: social media and young people", "Жишиг эсээ: олон нийтийн сүлжээ ба залуучууд"],
    ["Analyse a full TOPIK-style essay paragraph by paragraph.", "TOPIK маягийн бүтэн эсээг догол мөр бүрээр задлан шинжлэх."],
    30,
    [
      T(
        "Model essay (about 690 characters)",
        "Жишиг эсээ (690 орчим тэмдэгт)",
        "최근 청소년들이 하루 평균 서너 시간을 SNS에 쓴다는 조사 결과가 발표되었다. SNS는 이제 청소년의 일상에서 빼놓을 수 없는 부분이 되었다. 필자는 SNS의 장점을 인정하면서도 올바른 사용 교육이 반드시 필요하다고 생각한다.\n\n우선 SNS는 긍정적인 측면을 지니고 있다. 청소년들은 SNS를 통해 다양한 정보를 빠르게 얻고, 멀리 있는 친구와도 쉽게 소통할 수 있다. 실제로 많은 학생이 SNS에서 공부 자료를 공유하며 서로 돕고 있다.\n\n그러나 부정적인 영향도 결코 작지 않다. 다른 사람의 화려한 모습과 자신을 비교하다 보면 자존감이 낮아지기 십상이다. 게다가 늦은 밤까지 휴대폰을 보느라 수면이 부족해지는 경우도 많다. 이는 학업과 건강 모두에 나쁜 영향을 준다.\n\n이처럼 SNS는 양날의 검과 같다. 따라서 무조건 금지하기보다 학교와 가정에서 스스로 사용 시간을 조절하고 정보를 비판적으로 받아들이는 법을 가르쳐야 할 것이다.",
        "Орчуулга:\nСүүлийн үед өсвөр насныхан өдөрт дунджаар гурав, дөрвөн цагийг олон нийтийн сүлжээнд зарцуулдаг гэсэн судалгааны дүн гарсан. Олон нийтийн сүлжээ одоо өсвөр насныхны өдөр тутмын амьдралын салшгүй хэсэг болжээ. Зохиогч сүлжээний давуу талыг хүлээн зөвшөөрөхийн зэрэгцээ зөв хэрэглэх боловсрол заавал хэрэгтэй гэж үзэж байна.\n\nЮуны өмнө сүлжээ эерэг талтай. Өсвөр насныхан сүлжээгээр төрөл бүрийн мэдээллийг хурдан олж, хол байгаа найзтайгаа ч амархан харилцаж чадна. Бодит байдалд олон сурагч сүлжээнд хичээлийн материал хуваалцаж, бие биедээ тусалж байна.\n\nГэвч сөрөг нөлөө ч хэзээ ч бага биш. Бусдын гоё дүр төрхтэй өөрийгөө харьцуулсаар байвал өөрийгөө үнэлэх үнэлэмж буурах нь гарцаагүй шахам. Үүн дээр нэмээд шөнө орой болтол утас харсаар нойр дутах тохиолдол олон. Энэ нь сурлага, эрүүл мэнд хоёуланд муугаар нөлөөлнө.\n\nИйнхүү олон нийтийн сүлжээ хоёр иртэй сэлэмтэй адил. Иймд шууд хориглохоос илүү сургууль, гэр бүлд хэрэглэх цагаа өөрөө зохицуулж, мэдээллийг шүүмжлэлтэй хүлээн авахыг заах хэрэгтэй.",
      ),
      T(
        "Why it scores well",
        "Яагаад өндөр оноо авдаг вэ",
        "• Introduction: a fact (조사 결과) → the issue → a clear position with 필자는.\n• Body 1 opens with 우선 and gives an example with 실제로.\n• Body 2 opens with 그러나, adds with 게다가 and refers back with 이는.\n• C1 grammar: -(으)면서도, -기 십상이다, -느라, -다 보면.\n• Conclusion: 이처럼 + an image (양날의 검, a double-edged sword) + a balanced proposal with -아/어야 할 것이다.\n• Whole essay in 한다체, no spoken words.",
        "• Оршил: баримт (조사 결과) → асуудал → 필자는-ээр тодорхой байр суурь.\n• Гол хэсэг 1 нь 우선-аар эхэлж, 실제로-оор жишээ өгнө.\n• Гол хэсэг 2 нь 그러나-аар эхэлж, 게다가-аар нэмж, 이는-ээр буцаан заана.\n• C1 дүрэм: -(으)면서도, -기 십상이다, -느라, -다 보면.\n• Дүгнэлт: 이처럼 + дүрслэл (양날의 검, хоёр иртэй сэлэм) + -아/어야 할 것이다-тай тэнцвэртэй санал.\n• Бүхэлдээ 한다체, ярианы үггүй.",
      ),
      N("Practice: write your own essay on “원격 수업의 장단점” (pros and cons of online classes) using the same four-paragraph plan.", "Дасгал: «원격 수업의 장단점» (онлайн хичээлийн давуу ба сул тал) сэдвээр ижил дөрвөн догол мөрийн төлөвлөгөөгөөр өөрийн эсээ бич."),
    ],
    [
      ["청소년", "чхонсонён", "teenagers, youth", "өсвөр насныхан"],
      ["소통하다", "сотхонхада", "to communicate", "харилцах"],
      ["자존감", "чаджонгам", "self-esteem", "өөрийгөө үнэлэх үнэлэмж"],
      ["양날의 검", "яннаре ком", "double-edged sword", "хоёр иртэй сэлэм"],
      ["조절하다", "чочжорхада", "to adjust, to control", "зохицуулах"],
      ["비판적", "пипханчжок", "critical", "шүүмжлэлтэй"],
    ],
    [
      ["필자는 SNS의 장점을 인정하면서도 올바른 사용 교육이 필요하다고 생각한다.", "пхильчжанын эсэнэсые чанчжомыль инчжонхамёнсодо ольбарын саён кёюги пхирёхадаго сэнгакханда", "Зохиогч сүлжээний давуу талыг хүлээн зөвшөөрөхийн зэрэгцээ зөв хэрэглэх боловсрол хэрэгтэй гэж үзэж байна."],
      ["다른 사람과 자신을 비교하다 보면 자존감이 낮아지기 십상이다.", "тарын сарамгва чашиныль пигёхада побмён чаджонгами наджаджиги щипсанъида", "Бусадтай өөрийгөө харьцуулсаар байвал өөрийгөө үнэлэх үнэлэмж буурах нь гарцаагүй шахам."],
      ["이처럼 SNS는 양날의 검과 같다.", "ичхором эсэнэсынын яннаре комгва катта", "Ийнхүү олон нийтийн сүлжээ хоёр иртэй сэлэмтэй адил."],
    ],
    [
      ["What is the writer's position?", "Зохиогчийн байр суурь юу вэ?", ["SNS should be banned completely.", "SNS has merits, but education on proper use is needed.", "SNS has no problems.", "Teenagers should use SNS more."], 1],
      ["Which word opens the paragraph about negative effects?", "Сөрөг нөлөөний догол мөр аль үгээр эхэлдэг вэ?", ["우선", "그러나", "이처럼", "실제로"], 1],
      ["양날의 검 means…", "양날의 검 гэдэг нь…", ["a double-edged sword", "a sharp pen", "two good things", "a weapon ban"], 0],
      ["What does the conclusion propose?", "Дүгнэлтэд юу санал болгосон бэ?", ["teaching self-control and critical use", "banning phones", "more SNS hours", "closing schools"], 0],
    ],
  ),
  L(
    "kc1-final-assessment",
    ["C1 final assessment", "C1-ийн эцсийн үнэлгээ"],
    ["Twelve questions covering all ten modules.", "Арван модулийг бүгдийг хамарсан арван хоёр асуулт."],
    40,
    [
      T(
        "How to take this test",
        "Энэ шалгалтыг хэрхэн өгөх вэ",
        "This assessment checks the grammar and vocabulary of the whole C1 course: speculation, business language, advanced connectors, legal and news language, science vocabulary, the environment, literature, health, Mongolia–Korea topics and essay writing.\n\nAnswer without notes first. If you score 10 or more out of 12, you are ready for TOPIK II level 5 practice tests and the C2 course. If not, go back to the modules of the questions you missed — each question names the topic it comes from.",
        "Энэ үнэлгээ C1 курсийн бүх дүрэм, үгсийн санг шалгана: таамаглал, бизнесийн хэл, ахисан холбоос, хууль ба мэдээний хэл, шинжлэх ухааны үг, байгаль орчин, уран зохиол, эрүүл мэнд, Монгол–Солонгосын сэдэв, эсээ бичих.\n\nЭхлээд тэмдэглэлгүйгээр хариул. 12-оос 10 ба түүнээс дээш оноо авбал TOPIK II-ийн 5-р түвшний сорил ба C2 курст бэлэн. Үгүй бол алдсан асуултынхаа модульд буцаарай — асуулт бүр аль сэдвээс гарсныг заасан.",
      ),
      N("Final writing task (not graded here): write a 600–700 character essay on “인공지능 시대에 필요한 능력” (skills needed in the age of AI) using the four-paragraph plan from this module.", "Эцсийн бичгийн даалгавар (энд дүгнэхгүй): энэ модулийн дөрвөн догол мөрийн төлөвлөгөөгөөр «인공지능 시대에 필요한 능력» (хиймэл оюуны эрин үед хэрэгтэй чадвар) сэдвээр 600–700 тэмдэгттэй эсээ бич."),
    ],
    [
      ["평가", "пхёнга", "assessment", "үнэлгээ"],
      ["점검하다", "чомгомхада", "to check, to review", "шалгах"],
      ["복습", "поксып", "review (of lessons)", "давталт"],
      ["실력", "щильлёк", "ability, skill", "ур чадвар"],
    ],
    [
      ["틀린 문제는 해당 단원을 다시 복습하세요.", "тхыллин мунчженын хэдан таноныль таши поксыпхасеё", "Алдсан асуултын холбогдох бүлгийг дахин давтаарай."],
      ["열두 문제 중 열 문제 이상 맞히면 다음 단계로 넘어가도 됩니다.", "ёльту мунчже чун ёль мунчже исан мачхимён таым танъгеро номогадо твемнида", "12 асуултаас 10-аас дээшийг зөв хариулбал дараагийн шат руу шилжиж болно."],
    ],
    [
      ["(Module 1) 표정을 보니 무슨 일이 있는 ___. (a careful written guess)", "(1-р модуль) 표정을 보니 무슨 일이 있는 ___. (болгоомжтой бичгийн таамаг)", ["듯하다", "기로 하다", "기 마련이다", "따름이다"], 0],
      ["(Module 2) Which is the humble form of 보다 (to see a person)?", "(2-р модуль) 보다 (хүнтэй уулзах)-ийн даруу хэлбэр аль нь вэ?", ["보시다", "뵙다", "드리다", "여쭙다"], 1],
      ["(Module 2) 내부적으로 논의해 보겠습니다 in a negotiation often means…", "(2-р модуль) Хэлэлцээрт 내부적으로 논의해 보겠습니다 ихэвчлэн юу гэсэн үг вэ?", ["a polite no", "a definite yes", "a price increase", "an apology"], 0],
      ["(Module 3) 사과하___ 오히려 화를 냈다.", "(3-р модуль) 사과하___ 오히려 화를 냈다.", ["기는커녕", "ㄹ뿐더러", "는 한", "거니와"], 0],
      ["(Module 3) 굶을지언정 훔치지는 않겠다 expresses…", "(3-р модуль) 굶을지언정 훔치지는 않겠다 юуг илэрхийлэх вэ?", ["keeping a principle despite a bad outcome", "a plan to steal", "hunger only", "a guess"], 0],
      ["(Module 4) 만 65세 이상___ 무료입니다 (only for).", "(4-р модуль) 만 65세 이상___ 무료입니다 (зөвхөн …-д).", ["에 한해", "에 의해", "으로 인해", "을 제외하고"], 0],
      ["(Module 4) 경제 성장률이 2%에 그칠 것으로 ___ (is forecast).", "(4-р модуль) 경제 성장률이 2%에 그칠 것으로 ___ (төлөвтэй).", ["전망된다", "부인했다", "해명했다", "제정되었다"], 0],
      ["(Module 5) 재생 에너지를 사용___ 탄소 배출을 줄일 수 있다 (by using).", "(5-р модуль) 재생 에너지를 사용___ 탄소 배출을 줄일 수 있다 (хэрэглэснээр).", ["함으로써", "하므로", "할수록", "하기는커녕"], 0],
      ["(Module 6) Which expresses the writer's own resolution?", "(6-р модуль) Аль нь зохиогчийн өөрийн шийдвэрийг илэрхийлэх вэ?", ["-아/어야겠다", "-(으)ㄹ 필요가 있다", "-지 않으면 안 된다", "-아/어야 할 것이다"], 0],
      ["(Module 7) The emotion of quiet, held-in sorrow in Korean poetry is called…", "(7-р модуль) Солонгос яруу найраг дахь чимээгүй, тэвчсэн гунигийг юу гэдэг вэ?", ["흥", "한", "정", "멋"], 1],
      ["(Module 8) 준비 없이 시작하면 실패하___ (very likely).", "(8-р модуль) 준비 없이 시작하면 실패하___ (магадлал өндөр).", ["기 십상이다", "기 일쑤였다", "ㄹ 따름이다", "는 바이다"], 0],
      ["(Modules 9–10) Which belongs in a TOPIK essay?", "(9–10-р модуль) Аль нь TOPIK эсээнд тохирох вэ?", ["근데 진짜 너무 좋아요", "필자는 …다는 입장이다", "ㅋㅋㅋ 맞아", "제 생각엔 되게 좋은 것 같아요"], 1],
    ],
  ),
];

export const koreanC1Part6: Module[] = [
  mod(9, "mongolia-and-korea", bi("Mongolia and Korea", "Монгол ба Солонгос"), bi("Goryeo and the Mongol Empire, Mongolians in Korea today, proverbs, four-character idioms and 30+ years of friendship.", "Горёо ба Монголын эзэнт гүрэн, өнөөгийн Солонгос дахь монголчууд, зүйр үг, дөрвөн ханзат хэлц, 30 гаруй жилийн нөхөрлөл."), m9),
  mod(10, "writing-speaking-and-assessment", bi("Writing, speaking and the final assessment", "Бичих, ярих, эцсийн үнэлгээ"), bi("The TOPIK II essay, cohesion, formal speeches, a model essay and the C1 final assessment.", "TOPIK II эсээ, уялдаа, албан илтгэл, жишиг эсээ, C1-ийн эцсийн үнэлгээ."), m10),
];

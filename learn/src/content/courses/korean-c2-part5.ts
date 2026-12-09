import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Korean — C2 (Mastery), modules 9–10, for Mongolian speakers. DRAFT until reviewed by a Korean teacher. Reading = Mongolian Cyrillic guide. */

/* ───────────── Module 9: Fine distinctions ───────────── */

const m9 = [
  L(
    "kc2-topic-vs-subject",
    ["은/는 vs 이/가: the advanced rules", "은/는 ба 이/가: ахисан дүрэм"],
    ["Master the topic and subject markers in contrast, focus and embedded clauses.", "Сэдэв ба өгүүлэгдэхүүний нөхцөлийг эсрэгцэл, онцлол, дагавар өгүүлбэрт эзэмших."],
    25,
    [
      T(
        "Five rules",
        "Таван дүрэм",
        "1. New vs known information: 옛날에 한 왕이 살았다. 그 왕은… (a king → the king).\n2. Answer to a 'who/what' question takes 이/가 (focus): 누가 왔어요? — 민수가 왔어요. (not 민수는)\n3. Contrast takes 은/는: 저는 커피는 마시지만 술은 안 마셔요.\n4. Inside a modifying or subordinate clause, the subject takes 이/가, not 은/는: 내가 만든 음식, 비가 오면, 동생이 아플 때.\n5. General truths and definitions take 은/는: 고래는 포유류이다.\nCompare: 제가 김민수입니다 (I am the Kim Minsu you're looking for) vs 저는 김민수입니다 (As for me, I'm Kim Minsu — a normal introduction).",
        "1. Шинэ ба мэдэгдэж буй мэдээлэл: 옛날에 한 왕이 살았다. 그 왕은… (нэгэн хаан → тэр хаан).\n2. «Хэн/юу» асуултын хариулт 이/가 авна (онцлол): 누가 왔어요? — 민수가 왔어요. (민수는 биш)\n3. Эсрэгцэл 은/는 авна: 저는 커피는 마시지만 술은 안 마셔요.\n4. Тодотгол, дагавар өгүүлбэр дотор өгүүлэгдэхүүн 은/는 биш 이/가 авна: 내가 만든 음식, 비가 오면, 동생이 아플 때.\n5. Ерөнхий үнэн, тодорхойлолт 은/는 авна: 고래는 포유류이다 (Халим бол хөхтөн амьтан).\nХарьцуул: 제가 김민수입니다 (Таны хайж буй Ким Минсү бол би) ба 저는 김민수입니다 (Би Ким Минсү — энгийн танилцуулга).",
      ),
      T(
        "Subtle cases",
        "Нарийн тохиолдол",
        "• 이 책이 재미있어요 (this book — the one in front of us — is fun) vs 이 책은 재미있어요 (this book, unlike others, is fun).\n• 코끼리는 코가 길다 (As for elephants, their noses are long): double subject — 은/는 for the topic, 이/가 for the part.\n• Negative contrast: 영화는 봤는데 재미는 없었어요 — 은/는 after 재미 suggests “but at least…” or “as for fun, none”.\n• In headlines and signs, 이/가 is often dropped completely.\nMongolian has no separate topic marker, so learners often overuse 은/는. Rule of thumb: when in doubt inside a clause, use 이/가.",
        "• 이 책이 재미있어요 (энэ ном — бидний өмнөх ном — сонирхолтой) ба 이 책은 재미있어요 (энэ ном бусдаас ялгаатай нь сонирхолтой).\n• 코끼리는 코가 길다 (Зааны хувьд хамар нь урт): давхар өгүүлэгдэхүүн — сэдэвт 은/는, хэсэгт 이/가.\n• Сөрөг эсрэгцэл: 영화는 봤는데 재미는 없었어요 — 재미-ийн дараах 은/는 «ядаж…» эсвэл «сонирхол гэвэл алга» гэсэн санааг өгнө.\n• Гарчиг, тэмдэгт 이/가 ихэвчлэн бүр гээгддэг.\nМонгол хэлэнд тусдаа сэдвийн нөхцөл байхгүй тул суралцагчид 은/는-г хэт олон хэрэглэдэг. Ерөнхий дүрэм: өгүүлбэр дотор эргэлзвэл 이/가 хэрэглэ.",
      ),
      N("A useful Mongolian comparison: «Би бол…» (topic-like, contrastive) vs plain «Би…». Korean grammaticalises this difference.", "Монголын хэрэгтэй харьцуулалт: «Би бол…» (сэдэв мэт, эсрэгцүүлсэн) ба энгийн «Би…». Солонгос хэл энэ ялгааг дүрмийн хэлбэрт оруулсан."),
    ],
    [
      ["주격 조사", "чукёк чоса", "subject particle", "өгүүлэгдэхүүний нөхцөл"],
      ["보조사", "поджоса", "auxiliary particle (e.g. 은/는)", "туслах нөхцөл"],
      ["대조", "тэджо", "contrast", "эсрэгцэл"],
      ["초점", "чхоччом", "focus", "онцлол"],
      ["포유류", "пхоюрю", "mammals", "хөхтөн амьтан"],
      ["관형절", "квангёнчжоль", "relative / modifying clause", "тодотгол өгүүлбэр"],
    ],
    [
      ["누가 창문을 깼어요? — 제가 깼어요. 죄송합니다.", "нуга чханмуныль ккэссоё? — чега ккэссоё. чвесонхамнида", "Хэн цонх хагалсан бэ? — Би хагалсан. Уучлаарай."],
      ["내가 어제 만든 음식이 아직 남아 있다.", "нэга оджэ мандын ымщиги аджик нама итта", "Миний өчигдөр хийсэн хоол одоо ч үлдсэн байна."],
      ["코끼리는 코가 길다.", "кхоккиринын кхога кильда", "Зааны хамар урт."],
    ],
    [
      ["Answer to 누가 왔어요?", "누가 왔어요?-ийн хариулт:", ["민수가 왔어요", "민수는 왔어요", "민수를 왔어요", "민수도 왔어요"], 0],
      ["Inside a modifying clause, the subject takes…", "Тодотгол өгүүлбэр дотор өгүүлэгдэхүүн юу авах вэ?", ["이/가", "은/는", "을/를", "에게"], 0],
      ["Which shows contrast?", "Аль нь эсрэгцлийг харуулах вэ?", ["커피는 마시지만 술은 안 마셔요", "커피가 맛있어요", "제가 할게요", "비가 와요"], 0],
      ["제가 김민수입니다 suggests…", "제가 김민수입니다 юуг илэрхийлэх вэ?", ["I am the one you're looking for", "a normal self-introduction", "a question", "a contrast with others' names"], 0],
    ],
  ),
  L(
    "kc2-cause-connectors",
    ["Five ways to say 'because' — and their limits", "«Учир нь»-ийг хэлэх таван арга ба хязгаар"],
    ["Choose correctly between -아서, -(으)니까, -느라고, -는 바람에 and -기에.", "-아서, -(으)니까, -느라고, -는 바람에, -기에-ийн хооронд зөв сонгох."],
    25,
    [
      T(
        "The constraints",
        "Хязгаарлалт",
        "• -아/어서: neutral cause; NO commands or suggestions after it, NO past tense before it: 늦어서 죄송합니다 (not 늦었어서), 비가 와서 *가자 ✗.\n• -(으)니까: subjective reason, ALLOWS commands and suggestions: 비가 오니까 우산 가져가세요. Can sound pushy in apologies: 늦었으니까 죄송합니다 ✗.\n• -느라고: same subject, an ongoing activity that prevented something (usually negative result): 숙제하느라고 못 잤어요. Not with adjectives, not with commands.\n• -는 바람에: an unexpected event caused a bad result: 차가 막히는 바람에 늦었다. Main clause is past.\n• -기에 / -길래: a reason based on what one saw (written / spoken): 날씨가 좋기에 산책을 나갔다 / 세일하길래 샀어.",
        "• -아/어서: төвийг сахисан шалтгаан; араас нь тушаал, санал ОРОХГҮЙ, өмнө нь өнгөрсөн цаг ОРОХГҮЙ: 늦어서 죄송합니다 (늦었어서 биш), 비가 와서 *가자 ✗.\n• -(으)니까: субъектив шалтгаан, тушаал, санал ЗӨВШӨӨРНӨ: 비가 오니까 우산 가져가세요. Уучлалт гуйхад тулгаж буй мэт сонсогдоно: 늦었으니까 죄송합니다 ✗.\n• -느라고: ижил өгүүлэгдэхүүн, ямар нэг зүйлд саад болсон үргэлжилсэн үйл (ихэвчлэн сөрөг үр дүн): 숙제하느라고 못 잤어요. Тэмдэг нэр, тушаалтай хэрэглэхгүй.\n• -는 바람에: санаандгүй үйл явдал муу үр дүнд хүргэсэн: 차가 막히는 바람에 늦었다. Гол өгүүлбэр өнгөрсөн цагт.\n• -기에 / -길래: харсан зүйлдээ тулгуурласан шалтгаан (бичиг / яриа): 날씨가 좋기에 산책을 나갔다 / 세일하길래 샀어.",
      ),
      T(
        "Choosing well",
        "Зөв сонгох",
        "Same situation, different nuance:\n• 길이 막혀서 늦었어요 — neutral explanation, polite.\n• 길이 막히는 바람에 늦었어요 — stresses it was unexpected / not my fault.\n• 준비하느라고 늦었어요 — I was busy getting ready (my own activity).\n• 길이 막히니까 지하철 타세요 — advice: only -니까 works here.\nTOPIK level 6 often tests exactly these constraints in “choose the wrong sentence” questions.",
        "Ижил нөхцөл, өөр өнгө аяс:\n• 길이 막혀서 늦었어요 — төвийг сахисан, эелдэг тайлбар.\n• 길이 막히는 바람에 늦었어요 — санаандгүй / миний буруу биш гэдгийг онцолно.\n• 준비하느라고 늦었어요 — бэлдэхээр завгүй байсан (өөрийн үйл).\n• 길이 막히니까 지하철 타세요 — зөвлөгөө: энд зөвхөн -니까 тохирно.\nTOPIK-ийн 6-р түвшин «буруу өгүүлбэрийг сонго» асуултаар яг эдгээр хязгаарлалтыг шалгадаг.",
      ),
      N("Mongolian «…тул», «…болохоор», «…гээд» do not carry these restrictions, which is why Mongolian speakers often say 비가 와서 가지 마세요 ✗. Train your ear on the correct pattern.", "Монголын «…тул», «…болохоор», «…гээд» ийм хязгаарлалтгүй тул монгол хүмүүс 비가 와서 가지 마세요 ✗ гэж их хэлдэг. Зөв хэв загвараар чихээ дадлагажуул."),
    ],
    [
      ["막히다", "макхида", "to be blocked (traffic)", "түгжрэх"],
      ["바람", "парам", "wind; (-는 바람에) because of", "салхи; (-는 바람에) …-ын улмаас"],
      ["세일", "сеиль", "sale", "хямдрал"],
      ["제약", "чеяк", "constraint", "хязгаарлалт"],
      ["뉘앙스", "нвиансы", "nuance", "өнгө аяс"],
      ["비문", "пимун", "ungrammatical sentence", "дүрмийн алдаатай өгүүлбэр"],
    ],
    [
      ["늦어서 죄송합니다.", "ныджосо чвесонхамнида", "Хоцорсонд уучлаарай."],
      ["비가 오니까 우산 가져가세요.", "пига оникка усан качжогасеё", "Бороо орж байгаа тул шүхрээ аваад яв."],
      ["숙제하느라고 한숨도 못 잤어요.", "сукчжехананыраго хансумдо мот чассоё", "Даалгавраа хийгээд огт унтаж чадсангүй."],
      ["차가 막히는 바람에 회의에 늦었다.", "чхага макхинын парамэ хвеые ныджотта", "Замын түгжрэлээс болж хуралд хоцорсон."],
    ],
    [
      ["Which sentence is WRONG?", "Аль өгүүлбэр БУРУУ вэ?", ["비가 와서 우산을 가져가세요", "비가 오니까 우산을 가져가세요", "비가 와서 우산을 가져갔어요", "비가 오길래 우산을 가져갔어요"], 0],
      ["Which is natural in an apology?", "Уучлалт гуйхад аль нь байгалийн вэ?", ["늦어서 죄송합니다", "늦었으니까 죄송합니다", "늦었어서 죄송합니다", "늦느라고 죄송하세요"], 0],
      ["-는 바람에 stresses…", "-는 바람에 юуг онцолдог вэ?", ["an unexpected cause of a bad result", "a planned purpose", "a command", "a wish"], 0],
      ["-느라고 requires…", "-느라고 юуг шаарддаг вэ?", ["the same subject and an ongoing activity", "an adjective", "a command after it", "a future tense"], 0],
    ],
  ),
  L(
    "kc2-deoni-and-friends",
    ["-더니 vs -았/었더니, -다가 vs -았/었다가", "-더니 ба -았/었더니, -다가 ба -았/었다가"],
    ["Distinguish four tricky past-time connectors.", "Өнгөрсөн цагийн төвөгтэй дөрвөн холбоосыг ялгах."],
    25,
    [
      T(
        "-더니 and -았/었더니",
        "-더니 ба -았/었더니",
        "• -더니: the speaker observed someone/something (usually NOT the speaker), then a change or contrast followed: 아침에는 맑더니 오후에 비가 온다 (It was clear in the morning, but now it's raining). 동생이 열심히 공부하더니 합격했다.\n• -았/었더니: the speaker (usually first person) did something, then discovered a result: 창문을 열었더니 시원한 바람이 들어왔다 (I opened the window and a cool breeze came in). 친구에게 전화했더니 안 받았다.\nKey: -더니 → observing another; -았/었더니 → my action → discovery.",
        "• -더니: яригч хэн нэгнийг/ямар нэг зүйлийг (ихэвчлэн өөрийгөө биш) ажигласан, дараа нь өөрчлөлт, эсрэгцэл гарсан: 아침에는 맑더니 오후에 비가 온다 (Өглөө цэлмэг байснаа үдээс хойш бороо орж байна). 동생이 열심히 공부하더니 합격했다 (Дүү минь хичээнгүйлэн сурснаа тэнцлээ).\n• -았/었더니: яригч (ихэвчлэн нэгдүгээр бие) ямар нэг юм хийж, дараа нь үр дүнг олж мэдсэн: 창문을 열었더니 시원한 바람이 들어왔다 (Цонх онгойлготол сэрүүн салхи орж ирэв). 친구에게 전화했더니 안 받았다.\nГол нь: -더니 → бусдыг ажиглах; -았/었더니 → миний үйл → нээлт.",
      ),
      T(
        "-다가 and -았/었다가",
        "-다가 ба -았/었다가",
        "• -다가: an action is interrupted midway by another: 길을 걷다가 친구를 만났다 (While walking, I met a friend). 공부하다가 잠이 들었다.\n• -았/었다가: an action is completed, then reversed or followed by something else: 옷을 샀다가 환불했다 (I bought the clothes and then returned them). 불을 켰다가 껐다.\nCompare: 학교에 가다가 돌아왔다 (I was on the way to school and came back) vs 학교에 갔다가 돌아왔다 (I went to school and came back).",
        "• -다가: үйл дундаа өөр үйлээр тасалдсан: 길을 걷다가 친구를 만났다 (Замаар алхаж явтал найзтайгаа таарав). 공부하다가 잠이 들었다.\n• -았/었다가: үйл дууссаны дараа буцаагдсан эсвэл өөр зүйл дагасан: 옷을 샀다가 환불했다 (Хувцас аваад буцааж өгсөн). 불을 켰다가 껐다.\nХарьцуул: 학교에 가다가 돌아왔다 (Сургууль руу явж байгаад буцаж ирэв) ба 학교에 갔다가 돌아왔다 (Сургуульд очоод буцаж ирэв).",
      ),
      N("Mongolian «…ж байтал», «…аад» cover similar ground: 가다가 ≈ «явж байтал», 갔다가 ≈ «яваад».", "Монголын «…ж байтал», «…аад» ойролцоо утгыг илэрхийлнэ: 가다가 ≈ «явж байтал», 갔다가 ≈ «яваад»."),
    ],
    [
      ["맑다", "мактта", "to be clear (weather)", "цэлмэг"],
      ["합격하다", "хапкёкхада", "to pass (an exam)", "тэнцэх"],
      ["시원하다", "щивонхада", "to be cool, refreshing", "сэрүүн"],
      ["환불하다", "хванбурхада", "to get a refund", "буцаан олголт авах"],
      ["잠이 들다", "чами тылда", "to fall asleep", "унтчих"],
      ["관찰", "кванчхаль", "observation", "ажиглалт"],
    ],
    [
      ["아침에는 맑더니 오후에 비가 온다.", "ачхименын малькдони оху пига онда", "Өглөө цэлмэг байснаа үдээс хойш бороо орж байна."],
      ["창문을 열었더니 시원한 바람이 들어왔다.", "чханмуныль ёродони щивонхан парами тыроватта", "Цонх онгойлготол сэрүүн салхи орж ирэв."],
      ["옷을 샀다가 환불했다.", "осыль саттага хванбурхэтта", "Хувцас аваад буцааж өгсөн."],
      ["길을 걷다가 친구를 만났다.", "кирыль коттага чхингурыль маннатта", "Замаар алхаж явтал найзтайгаа таарав."],
    ],
    [
      ["Which fits 'I opened the door and found…'?", "«Хаалга онгойлготол … байв» гэдэгт аль нь тохирох вэ?", ["문을 열었더니", "문을 열더니", "문을 열다가", "문을 열느라고"], 0],
      ["동생이 열심히 공부하더니 합격했다 — who was observed?", "동생이 열심히 공부하더니 합격했다 — хэнийг ажигласан бэ?", ["the younger sibling", "the speaker", "the teacher", "nobody"], 0],
      ["학교에 갔다가 돌아왔다 means…", "학교에 갔다가 돌아왔다 гэдэг нь…", ["went to school and came back", "was on the way and turned back", "never went", "is going now"], 0],
      ["Which shows an interrupted action?", "Аль нь тасалдсан үйлийг харуулах вэ?", ["공부하다가 잠이 들었다", "옷을 샀다가 환불했다", "창문을 열었더니", "맑더니"], 0],
    ],
  ),
  L(
    "kc2-honorific-pitfalls",
    ["Honorific pitfalls native speakers notice", "Төрөлх хэлтнүүдийн анзаардаг хүндэтгэлийн алдаа"],
    ["Avoid object-honorific errors, 압존법 confusion and over-politeness.", "Юмыг хүндэлсэн алдаа, 압존법-ийн будлиан, хэт эелдэг байдлаас зайлсхийх."],
    25,
    [
      T(
        "Honouring things instead of people",
        "Хүний оронд юмыг хүндлэх",
        "A famous modern error, especially in cafés and shops, is 사물 존대 (honouring objects):\n✗ 주문하신 커피 나오셨습니다 → ✓ 주문하신 커피 나왔습니다.\n✗ 이 상품은 품절이세요 → ✓ 이 상품은 품절입니다.\n✗ 사이즈가 없으세요 → ✓ 사이즈가 없습니다.\n-(으)시- honours the subject only when the subject is the respected person (or their body, belongings closely tied to them: 할머니께서는 귀가 밝으시다 is fine).\n있다 has two honorifics: 계시다 (a person is somewhere) and 있으시다 (a person has something): 선생님께서 교실에 계십니다 / 선생님께서 질문이 있으십니다. ✗ 말씀이 계시겠습니다 → ✓ 말씀이 있으시겠습니다.",
        "Орчин үеийн алдартай алдаа, ялангуяа кафе, дэлгүүрт 사물 존대 (юмыг хүндлэх):\n✗ 주문하신 커피 나오셨습니다 → ✓ 주문하신 커피 나왔습니다.\n✗ 이 상품은 품절이세요 → ✓ 이 상품은 품절입니다.\n✗ 사이즈가 없으세요 → ✓ 사이즈가 없습니다.\n-(으)시- нь өгүүлэгдэхүүн хүндлэгдэх хүн (эсвэл түүний бие, түүнтэй нягт холбоотой зүйл) байхад л хүндэтгэнэ: 할머니께서는 귀가 밝으시다 зөв.\n있다 хоёр хүндэтгэлийн хэлбэртэй: 계시다 (хүн хаа нэг газар байх), 있으시다 (хүнд ямар нэг зүйл байх): 선생님께서 교실에 계십니다 / 선생님께서 질문이 있으십니다. ✗ 말씀이 계시겠습니다 → ✓ 말씀이 있으시겠습니다.",
      ),
      T(
        "압존법 and over-politeness",
        "압존법 ба хэт эелдэг байдал",
        "압존법: when speaking to someone of higher rank about someone who is above you but below the listener, traditionally you do not honour the middle person: 할아버지, 아버지가 아직 안 왔습니다. In companies, the National Institute of Korean Language now says it is acceptable to honour your manager even in front of the CEO: 사장님, 김 부장님께서 회의 중이십니다.\n\nOver-politeness also sounds odd: 저희 나라 is wrong when talking to foreigners about your own country (a nation does not humble itself): ✓ 우리나라. Double honorifics (-시-시-) and 하시겠으세요 are mistakes.",
        "압존법: өөрөөсөө дээгүүр ч сонсогчоос доогуур хүний тухай дээд албан тушаалтанд ярихдаа уламжлал ёсоор дундах хүнийг хүндэлдэггүй: 할아버지, 아버지가 아직 안 왔습니다. Компанид Үндэсний солонгос хэлний хүрээлэн одоо захирлын өмнө ч даргаа хүндэтгэж болно гэж үздэг: 사장님, 김 부장님께서 회의 중이십니다.\n\nХэт эелдэг байдал ч хачин сонсогдоно: гадаадынханд өөрийн улсын тухай ярихдаа 저희 나라 буруу (улс өөрийгөө доошлуулдаггүй): ✓ 우리나라. Давхар хүндэтгэл (-시-시-), 하시겠으세요 нь алдаа.",
      ),
      N("Mongolian has honorific words (бие, морилох, айлтгах) but no verb ending like -시-. That is why Mongolian speakers either forget -시- or put it everywhere. Ask: is the subject a respected PERSON?", "Монгол хэлэнд хүндэтгэлийн үгс (бие, морилох, айлтгах) байдаг ч -시- шиг үйл үгийн нөхцөл байхгүй. Тиймээс монгол хүмүүс -시--г мартах эсвэл хаа сайгүй тавих нь элбэг. Өөрөөсөө асуу: өгүүлэгдэхүүн хүндлэгдэх ХҮН мөн үү?"),
    ],
    [
      ["사물 존대", "самуль чондэ", "honouring objects (error)", "юмыг хүндлэх (алдаа)"],
      ["품절", "пхумчжоль", "sold out", "дууссан"],
      ["계시다", "кешида", "to be (honorific, location)", "байх (хүндэтгэл, байршил)"],
      ["압존법", "апчжонъпоп", "honorific suppression rule", "хүндэтгэлийг дарах дүрэм"],
      ["과잉 존대", "кваин чондэ", "excessive honorifics", "хэт хүндэтгэл"],
      ["우리나라", "уринара", "our country", "манай улс"],
    ],
    [
      ["주문하신 커피 나왔습니다.", "чумунхашин кхопхи наватсымнида", "Таны захиалсан кофе бэлэн боллоо."],
      ["선생님께서 질문이 있으십니다.", "сонсэнънимккесо чильмуни иссышимнида", "Багшид асуулт байна."],
      ["사장님, 김 부장님께서는 지금 회의 중이십니다.", "сачжанъним, ким пуджанънимккесонын чигым хвеый чунъишимнида", "Захирал аа, хэлтсийн дарга Ким одоо хуралдаж байна."],
    ],
    [
      ["Which is correct?", "Аль нь зөв вэ?", ["커피 나왔습니다", "커피 나오셨습니다", "커피 나오시겠습니다", "커피께서 나왔습니다"], 0],
      ["말씀이 ___ (there will be a speech).", "말씀이 ___ (үг хэлнэ).", ["있으시겠습니다", "계시겠습니다", "계셨습니다", "있겠으세요"], 0],
      ["Talking to a foreigner about Korea, say…", "Гадаад хүнд Солонгосын тухай ярихдаа…", ["우리나라", "저희 나라", "저의 국가님", "우리 나라님"], 0],
      ["사물 존대 means…", "사물 존대 гэдэг нь…", ["wrongly honouring objects", "respecting teachers", "speaking to children", "writing letters"], 0],
    ],
  ),
  L(
    "kc2-spelling-spacing",
    ["Spelling and spacing traps (맞춤법, 띄어쓰기)", "Зөв бичих, зай авах урхи (맞춤법, 띄어쓰기)"],
    ["Fix the errors that even Koreans make: 되/돼, 안/않, -든지/-던지, 로서/로써.", "Солонгосчууд ч гаргадаг алдааг засах: 되/돼, 안/않, -든지/-던지, 로서/로써."],
    25,
    [
      T(
        "Spelling pairs",
        "Бичлэгийн хосууд",
        "• 되 / 돼: 돼 = 되어. Test: replace with 하/해. If 해 fits → 돼; if 하 fits → 되. 안 돼요 (안 해요 ✓), 되는 (하는 ✓), 됐다 (했다 ✓).\n• 안 / 않: 안 = 아니 (before a verb); 않 = 아니하 (after -지): 안 가요 / 가지 않아요.\n• -든지 (choice: whether…or) / -던지 (past recollection): 가든지 말든지 마음대로 해 / 얼마나 춥던지 손이 얼었다.\n• (으)로서 (as, in the capacity of) / (으)로써 (by means of): 교사로서 책임 / 대화로써 해결.\n• 웬 (what kind of) / 왠지 (= 왜인지, somehow): 웬일이야? / 왠지 불안하다.\n• 어떻게 (how) / 어떡해 (= 어떻게 해, what do I do?): 어떡해, 지갑을 잃어버렸어!",
        "• 되 / 돼: 돼 = 되어. Шалгалт: 하/해-ээр солиод үз. 해 тохирвол → 돼; 하 тохирвол → 되. 안 돼요 (안 해요 ✓), 되는 (하는 ✓), 됐다 (했다 ✓).\n• 안 / 않: 안 = 아니 (үйл үгийн өмнө); 않 = 아니하 (-지-ийн дараа): 안 가요 / 가지 않아요.\n• -든지 (сонголт: …ч бай, …ч бай) / -던지 (өнгөрсний дурсамж): 가든지 말든지 마음대로 해 / 얼마나 춥던지 손이 얼었다.\n• (으)로서 (…-ын хувьд, …байх үүднээс) / (으)로써 (…-аар, арга): 교사로서 책임 / 대화로써 해결.\n• 웬 (ямар) / 왠지 (= 왜인지, яагаад ч юм): 웬일이야? / 왠지 불안하다.\n• 어떻게 (яаж) / 어떡해 (= 어떻게 해, яах вэ?): 어떡해, 지갑을 잃어버렸어!",
      ),
      T(
        "Spacing rules",
        "Зай авах дүрэм",
        "Korean writes words with spaces between them, but particles attach to nouns and bound nouns stand apart:\n• Particles attach: 학교에서, 친구랑, 저만.\n• Bound nouns (의존 명사) are separate: 할 수 있다, 먹을 것, 간 지 3년, 아는 척, 갈 데가 없다.\n• But connectors written together: -는데 (connector) vs 는 데 (place / situation): 비가 오는데 (connector) / 가는 데 3시간 걸린다 (bound noun 데).\n• 만 particle vs 만 bound noun (time): 너만 와 / 3년 만에.\n• Units: 한 개, 두 명, 세 시 (spaced), but numbers with digits may join: 3개, 2명.\nTOPIK writing loses points for repeated spacing errors; editors and civil-service exams care even more.",
        "Солонгос хэл үгсийг зайтай бичдэг ч нөхцөл нэр үгтэй залгаж, холбоос нэр үг тусдаа зогсдог:\n• Нөхцөл залгана: 학교에서, 친구랑, 저만.\n• Холбоос нэр үг (의존 명사) тусдаа: 할 수 있다, 먹을 것, 간 지 3년, 아는 척, 갈 데가 없다.\n• Гэхдээ холбоос нөхцөл залгаж бичигдэнэ: -는데 (холбоос) ба 는 데 (газар / нөхцөл): 비가 오는데 (холбоос) / 가는 데 3시간 걸린다 (холбоос нэр үг 데).\n• 만 нөхцөл ба 만 холбоос нэр үг (хугацаа): 너만 와 / 3년 만에.\n• Нэгж: 한 개, 두 명, 세 시 (зайтай), цифртэй бол залгаж болно: 3개, 2명.\nTOPIK бичлэгт давтагдсан зайны алдаа оноо хасдаг; редактор, төрийн албаны шалгалт бүр ч их анхаардаг.",
      ),
      N("Mongolian has its own classic traps (e.g. suffix spelling after long vowels and diphthongs: -иар vs -аар). The skill of checking spelling systematically transfers between languages.", "Монгол хэлэнд ч өөрийн сонгодог урхи бий (эгшгийн дараах дагаврын бичлэг гэх мэт). Зөв бичгийг системтэй шалгах чадвар хэл хооронд шилждэг."),
    ],
    [
      ["맞춤법", "матчхумъпоп", "spelling rules", "зөв бичих дүрэм"],
      ["띄어쓰기", "ттиоссыги", "word spacing", "зай авах"],
      ["의존 명사", "ыйджон мёнса", "bound noun", "холбоос нэр үг"],
      ["어떡해", "оттокхэ", "what do I do? (= 어떻게 해)", "яах вэ?"],
      ["왠지", "вэнджи", "somehow, for some reason", "яагаад ч юм"],
      ["교정하다", "кёджонхада", "to proofread, to correct", "засварлах"],
    ],
    [
      ["그러면 안 돼요.", "кыромён ан твэё", "Тэгж болохгүй."],
      ["교사로서 책임을 다하겠습니다.", "кёсаросо чхэгимыль тахагессымнида", "Багшийн хувьд үүргээ биелүүлнэ."],
      ["한국에 온 지 3년 만에 처음 고향에 간다.", "ханъгуге он чи самнён мане чхоым кохянъе канда", "Солонгост ирээд 3 жилийн дараа анх удаа нутагтаа очиж байна."],
      ["어떡해, 지갑을 잃어버렸어!", "оттокхэ, чигабыль ироборёссо", "Яанаа, түрийвчээ гээчихлээ!"],
    ],
    [
      ["Correct: 그러면 안 ___.", "Зөв нь: 그러면 안 ___.", ["돼요", "되요", "되어요요", "됬어요"], 0],
      ["'As a teacher' is…", "«Багшийн хувьд» гэдэг нь…", ["교사로서", "교사로써", "교사로세", "교사로사"], 0],
      ["Which spacing is correct?", "Аль зай авалт зөв вэ?", ["할 수 있다", "할수있다", "할 수있다", "할수 있다"], 0],
      ["Which means 'somehow'?", "«Яагаад ч юм» гэсэн аль нь вэ?", ["왠지", "웬지", "왠일", "웬지도"], 0],
    ],
  ),
];

/* ───────────── Module 10: Translation, interpreting and the final assessment ───────────── */

const m10 = [
  L(
    "kc2-translate-mn-ko",
    ["Translating Mongolian into Korean", "Монголоос солонгос руу орчуулах"],
    ["Use the shared grammar of the two languages and avoid the traps.", "Хоёр хэлний нийтлэг дүрмийг ашиглаж, урхинаас зайлсхийх."],
    30,
    [
      T(
        "What helps",
        "Юу тусалдаг вэ",
        "Mongolian and Korean are typologically close: both are SOV, agglutinative, use postpositions (case suffixes / particles), put modifiers before nouns and use converbs to link clauses. So word order rarely needs to change:\nБи өчигдөр номын санд ном уншсан. → 나는 어제 도서관에서 책을 읽었다.\n• -д/-т ↔ 에/에서 (watch out: action place = 에서).\n• -ыг/-ийг ↔ 을/를.\n• -тай/-тэй ↔ 와/과, 하고, (이)랑.\n• Converbs: -ж/-ч ↔ -고 / -아서; -вал/-вэл ↔ -(으)면; -саар ↔ -(으)면서 / -아/어 오다.",
        "Монгол, солонгос хэл хэв шинжийн хувьд ойр: хоёулаа ЭТҮ (өгүүлэгдэхүүн–тусагдахуун–үйл үг) дараалалтай, залгамал, тийн ялгалын дагавар / нөхцөлтэй, тодотгол нэр үгийн өмнө ордог, өгүүлбэрийг нөхцөл үйл үгээр холбодог. Тиймээс үгийн дараалал бараг өөрчлөгдөхгүй:\nБи өчигдөр номын санд ном уншсан. → 나는 어제 도서관에서 책을 읽었다.\n• -д/-т ↔ 에/에서 (анхаар: үйл болж буй газар = 에서).\n• -ыг/-ийг ↔ 을/를.\n• -тай/-тэй ↔ 와/과, 하고, (이)랑.\n• Нөхцөл үйл үг: -ж/-ч ↔ -고 / -아서; -вал/-вэл ↔ -(으)면; -саар ↔ -(으)면서 / -아/어 오다.",
      ),
      T(
        "Traps",
        "Урхи",
        "1. Honorifics: Mongolian «та» is polite but Korean needs a level for every sentence. Decide the speech level first (합니다, 해요, 해) and keep it.\n2. Subject drop: Korean drops 나/너 much more. «Би чамд хэлсэн шүү дээ» → 내가 말했잖아 (no 너에게 needed).\n3. Pronouns: avoid 당신 and 그녀 for «та», «тэр эмэгтэй»; use names, titles or nothing.\n4. Russian-origin words: компьютер → 컴퓨터 is fine, but «асуудал шийдвэрлэх» style bureaucratic Mongolian becomes 문제를 해결하다, not a literal chain of nouns.\n5. Proper nouns: use the official Korean forms: 울란바토르 (Ulaanbaatar), 칭기즈칸, 고비 사막, 나담 축제, 게르 for «гэр».",
        "1. Хүндэтгэл: монгол «та» эелдэг ч солонгос хэлэнд өгүүлбэр бүрт түвшин хэрэгтэй. Эхлээд ярианы түвшнээ (합니다, 해요, 해) шийдэж, барь.\n2. Өгүүлэгдэхүүн орхих: солонгос хэл 나/너-г илүү их орхидог. «Би чамд хэлсэн шүү дээ» → 내가 말했잖아 (너에게 хэрэггүй).\n3. Төлөөний үг: «та», «тэр эмэгтэй»-д 당신, 그녀 хэрэглэхээс зайлсхий; нэр, албан тушаал хэрэглэ эсвэл бүр орхи.\n4. Орос гаралтай үг: компьютер → 컴퓨터 зүгээр, харин «асуудал шийдвэрлэх» маягийн бичиг хэргийн монгол хэл 문제를 해결하다 болно, нэр үгийн шууд гинж биш.\n5. Оноосон нэр: албан ёсны солонгос хэлбэр хэрэглэ: 울란바토르, 칭기즈칸, 고비 사막, 나담 축제, «гэр»-т 게르.",
      ),
      N("Practice: translate a short Mongolian news paragraph into Korean every week, then compare with an official Korean version (e.g. from the Korean Embassy in Mongolia or Yonhap).", "Дасгал: долоо хоног бүр монгол мэдээний богино догол мөрийг солонгос руу орчуулж, албан ёсны солонгос хувилбартай (ж: Монгол дахь Солонгосын элчин сайдын яам, Ёнхап) харьцуул."),
    ],
    [
      ["번역", "понёк", "translation (written)", "орчуулга (бичгийн)"],
      ["어순", "осун", "word order", "үгийн дараалал"],
      ["교착어", "кёчхаго", "agglutinative language", "залгамал хэл"],
      ["직역", "чигёк", "literal translation", "шууд орчуулга"],
      ["의역", "ыйёк", "free translation", "чөлөөт орчуулга"],
      ["고유 명사", "коюмёнса", "proper noun", "оноосон нэр"],
    ],
    [
      ["나는 어제 도서관에서 책을 읽었다.", "нанын оджэ тосогванесо чхэгыль ильготта", "Би өчигдөр номын санд ном уншсан."],
      ["몽골어와 한국어는 어순이 비슷하다.", "монголова ханъгугонын осуни писытхада", "Монгол, солонгос хэлний үгийн дараалал төстэй."],
      ["직역보다 의역이 자연스러울 때가 많다.", "чигёкпода ыйёги чаёнсыроуль ттэга манта", "Шууд орчуулгаас чөлөөт орчуулга байгалийн байх нь олон."],
    ],
    [
      ["Which is true of both Mongolian and Korean?", "Монгол, солонгос хэл хоёуланд үнэн нь аль вэ?", ["SOV word order and agglutination", "tones like Chinese", "articles like English", "gender like Russian"], 0],
      ["«номын санд ном уншсан» — which particle for the place?", "«номын санд ном уншсан» — газарт аль нөхцөл вэ?", ["에서", "에", "로", "을"], 0],
      ["How should you render Mongolian «тэр эмэгтэй» in natural Korean?", "Монгол «тэр эмэгтэй»-г байгалийн солонгосоор хэрхэн илэрхийлэх вэ?", ["by name, title, or by omitting it", "always 그녀", "always 당신", "with 그것"], 0],
      ["«гэр» (Mongolian dwelling) in Korean is usually…", "«гэр»-ийг солонгосоор ихэвчлэн…", ["게르", "집", "아파트", "텐트만"], 0],
    ],
  ),
  L(
    "kc2-translate-ko-mn",
    ["Translating Korean into Mongolian", "Солонгосоос монгол руу орчуулах"],
    ["Handle honorifics, Sino-Korean terms and culture-bound words in Mongolian.", "Хүндэтгэл, ханз гаралтай нэр томьёо, соёлтой холбоотой үгсийг монголоор илэрхийлэх."],
    30,
    [
      T(
        "Honorifics and register",
        "Хүндэтгэл ба хэв маяг",
        "Korean honorifics must be rendered by other means in Mongolian:\n• -(으)시- on the subject → «та», honorific verbs (морилох, зоог барих, бие) or simply a polite tone.\n• 드리다, 여쭙다 (humble) → «айлтгах», «өргөх» in very formal texts; in normal texts just «хэлэх», «асуух».\n• 반말 among friends → informal Mongolian «чи», short sentences.\n• Korean business emails (C1 module 2) → Mongolian official-letter style: «Хүндэт …», «Танд хүндэтгэл илэрхийлье».",
        "Солонгос хүндэтгэлийг монголоор өөр аргаар илэрхийлэх ёстой:\n• Өгүүлэгдэхүүн дээрх -(으)시- → «та», хүндэтгэлийн үйл үг (морилох, зоог барих, бие) эсвэл зүгээр эелдэг өнгө.\n• 드리다, 여쭙다 (даруу) → маш албан бичигт «айлтгах», «өргөх»; энгийн бичигт «хэлэх», «асуух».\n• Найзуудын дундах 반말 → албан бус монгол «чи», богино өгүүлбэр.\n• Солонгос бизнесийн и-мэйл (C1-ийн 2-р модуль) → монгол албан бичгийн хэв маяг: «Хүндэт …», «Танд хүндэтгэл илэрхийлье».",
      ),
      T(
        "Culture-bound words",
        "Соёлтой холбоотой үгс",
        "Three strategies:\n1. Borrow and explain once: 김치 → «кимчи (даршилсан байцаа)»; 추석 → «Чусок, ургацын баяр».\n2. Use a Mongolian equivalent: 설날 → «Цагаан сар» only if the context is general; otherwise «Солонгосын шинэ жил (Соллал)».\n3. Paraphrase: 눈치 → «бусдын сэтгэлийг мэдрэх», 정 → «дотно сэтгэл, холбоо», 한 → «шаналал».\nSino-Korean terms: find the established Mongolian term, not a calque: 지속 가능한 발전 → «тогтвортой хөгжил»; 고용허가제 → «Ажлын зөвшөөрлийн систем (EPS)»; 국회 → «Үндэсний ассамблей» (South Korea's parliament).",
        "Гурван стратеги:\n1. Зээлж, нэг удаа тайлбарлах: 김치 → «кимчи (даршилсан байцаа)»; 추석 → «Чусок, ургацын баяр».\n2. Монгол дүйцэл хэрэглэх: 설날 → агуулга ерөнхий бол л «Цагаан сар»; бусад үед «Солонгосын шинэ жил (Соллал)».\n3. Тайлбарлан орчуулах: 눈치 → «бусдын сэтгэлийг мэдрэх», 정 → «дотно сэтгэл, холбоо», 한 → «шаналал».\nХанз гаралтай нэр томьёо: шууд хуулбар биш, тогтсон монгол нэр томьёог ол: 지속 가능한 발전 → «тогтвортой хөгжил»; 고용허가제 → «Ажлын зөвшөөрлийн систем (EPS)»; 국회 → «Үндэсний ассамблей» (Өмнөд Солонгосын парламент).",
      ),
      N("The best translators read widely in BOTH languages. Read Mongolian literature too — it keeps your target language rich.", "Шилдэг орчуулагчид ХОЁР хэлээр өргөн уншдаг. Монгол уран зохиол ч унш — энэ нь таны орчуулах хэлийг баялаг байлгана."),
    ],
    [
      ["문화 고유어", "мунхва коюо", "culture-specific word", "соёлын онцлог үг"],
      ["차용하다", "чхаёнхада", "to borrow (a word)", "зээлэх"],
      ["풀어 쓰다", "пхуро ссыда", "to paraphrase", "тайлбарлан бичих"],
      ["용어", "ёнъо", "term", "нэр томьёо"],
      ["대응어", "тэынъо", "equivalent", "дүйцэл"],
      ["자연스럽다", "чаёнсыропта", "to be natural", "байгалийн"],
    ],
    [
      ["번역할 수 없는 말은 풀어 쓰는 것이 좋다.", "понёкхаль су омнын марын пхуро ссынын коши чотта", "Орчуулах аргагүй үгийг тайлбарлан бичих нь дээр."],
      ["전문 용어는 이미 정착된 대응어를 찾아야 한다.", "чонмун ёнъонын ими чончхактвен тэынъорыль чхаджая ханда", "Мэргэжлийн нэр томьёонд аль хэдийн тогтсон дүйцлийг олох ёстой."],
      ["좋은 번역은 원문처럼 자연스럽게 읽힌다.", "чоын понёгын вонмунчхором чаёнсыропке ильккхинда", "Сайн орчуулга эх бичвэр шиг байгалийн уншигддаг."],
    ],
    [
      ["Best Mongolian rendering of 눈치 in a novel:", "Романд 눈치-г монголоор хамгийн сайн илэрхийлэх нь:", ["a paraphrase like «бусдын сэтгэлийг мэдрэх»", "«нүд»", "«нүдний шил»", "leave it untranslated with no explanation"], 0],
      ["지속 가능한 발전 =", "지속 가능한 발전 =", ["тогтвортой хөгжил", "үргэлжлэх боломжтой хөгжил гэсэн шууд хуулбар", "тасралтгүй өсөлт", "хөгжлийн боломж"], 0],
      ["How should 반말 among friends be translated?", "Найзуудын дундах 반말-г хэрхэн орчуулах вэ?", ["informal Mongolian with «чи»", "very formal «Та» with «айлтгах»", "in English", "with honorific verbs"], 0],
      ["When can 설날 be «Цагаан сар»?", "설날-г хэзээ «Цагаан сар» гэж болох вэ?", ["only in a general context; otherwise explain it as Korean New Year", "always", "never", "only in poems"], 0],
    ],
  ),
  L(
    "kc2-interpreting",
    ["Consecutive interpreting basics", "Дараалсан орчуулгын үндэс"],
    ["Interpret short speeches between Korean and Mongolian with notes and polite repair phrases.", "Тэмдэглэл, эелдэг засварын хэллэгээр солонгос, монгол хооронд богино үг орчуулах."],
    30,
    [
      T(
        "How consecutive interpreting works",
        "Дараалсан орчуулга хэрхэн явагддаг вэ",
        "In 순차 통역 (consecutive interpreting), the speaker talks for 1–3 minutes, then the 통역사 renders it. 동시 통역 (simultaneous) is done from a booth.\nNote-taking (노트테이킹) tips:\n• Write ideas, not words: symbols (↑ increase, ↓ decrease, → leads to, ∴ therefore, ≠ different), abbreviations (KR, MN, 정부 = gov).\n• Note numbers, names and dates exactly.\n• Write vertically, one idea per line, with links (but, because) at the left.\n• Render in the first person: the speaker says 저는…, you say «Би…», not «Тэр хэлж байна…».",
        "순차 통역 (дараалсан орчуулга)-д илтгэгч 1–3 минут ярьж, дараа нь 통역사 (хэлмэрч) орчуулна. 동시 통역 (синхрон)-ийг бүхээгээс хийдэг.\nТэмдэглэл (노트테이킹)-ийн зөвлөгөө:\n• Үг биш санааг бич: тэмдэгт (↑ өсөх, ↓ буурах, → хүргэх, ∴ иймд, ≠ өөр), товчлол (KR, MN, 정부 = зг).\n• Тоо, нэр, огноог яг бич.\n• Босоо бич, мөр бүрт нэг санаа, холбоосыг (гэхдээ, учир нь) зүүн талд.\n• Нэгдүгээр биеэр орчуул: илтгэгч 저는… гэвэл та «Би…» гэ, «Тэр … гэж байна» биш.",
      ),
      T(
        "Repair phrases",
        "Засварын хэллэг",
        "Professional interpreters ask politely when something is unclear:\n• 죄송합니다만, 마지막 숫자를 다시 한번 말씀해 주시겠습니까? (Sorry, could you repeat the last number?)\n• 조금 천천히 말씀해 주시면 감사하겠습니다.\n• 통역을 위해 잠시 끊어서 말씀해 주시겠습니까? (Could you pause so I can interpret?)\n• Correcting yourself: 통역 정정하겠습니다. 방금 ‘3천’이 아니라 ‘3만’입니다 (Correction: not 3,000 but 30,000).\nEthics: be accurate, neutral and confidential (비밀 유지); don't add your own opinion.",
        "Мэргэжлийн хэлмэрч ойлгомжгүй үед эелдгээр асуудаг:\n• 죄송합니다만, 마지막 숫자를 다시 한번 말씀해 주시겠습니까? (Уучлаарай, сүүлийн тоог дахин хэлж өгөхгүй юу?)\n• 조금 천천히 말씀해 주시면 감사하겠습니다.\n• 통역을 위해 잠시 끊어서 말씀해 주시겠습니까? (Орчуулахын тулд түр завсарлаж ярьж өгөхгүй юу?)\n• Өөрийгөө засах: 통역 정정하겠습니다. 방금 ‘3천’이 아니라 ‘3만’입니다 (Орчуулгаа засъя: 3 мянга биш 30 мянга).\nЁс зүй: нарийвчлалтай, төвийг сахисан, нууцыг хадгалах (비밀 유지); өөрийн санаа бүү нэм.",
      ),
      N("Korean numbers are grouped by 만 (10,000), Mongolian by мянга (1,000): 3만 = 30 мянга, 1억 = 100 сая. Interpreters train this conversion until it is automatic.", "Солонгос тоо 만 (10,000)-аар, монгол тоо мянгаар бүлэглэгддэг: 3만 = 30 мянга, 1억 = 100 сая. Хэлмэрчид энэ хөрвүүлэлтийг автомат болтол дадлагажуулдаг."),
    ],
    [
      ["통역사", "тхонъёкса", "interpreter", "хэлмэрч"],
      ["순차 통역", "сунчха тхонъёк", "consecutive interpreting", "дараалсан орчуулга"],
      ["동시 통역", "тонщи тхонъёк", "simultaneous interpreting", "синхрон орчуулга"],
      ["정정하다", "чонджонхада", "to correct", "засах"],
      ["비밀 유지", "пимиль юджи", "confidentiality", "нууц хадгалах"],
      ["억", "ок", "hundred million", "зуун сая"],
    ],
    [
      ["죄송합니다만, 마지막 숫자를 다시 한번 말씀해 주시겠습니까?", "чвесонхамниданман, маджимак сутчжарыль таши ханбон мальссымхэ чушигессымникка", "Уучлаарай, сүүлийн тоог дахин хэлж өгөхгүй юу?"],
      ["통역 정정하겠습니다. 3천이 아니라 3만입니다.", "тхонъёк чонджонхагессымнида. самчхони анира самманимнида", "Орчуулгаа засъя. 3 мянга биш 30 мянга."],
      ["한국의 인구는 약 5천만 명이다.", "ханъгуге ингунын як очхонман мёнида", "Солонгосын хүн ам 50 сая орчим."],
    ],
    [
      ["3만 in Mongolian is…", "3만 монголоор…", ["30 мянга", "3 мянга", "300 мянга", "3 сая"], 0],
      ["In consecutive interpreting you speak…", "Дараалсан орчуулгад та…", ["after the speaker pauses", "at the same time from a booth", "before the speaker", "never"], 0],
      ["How should you render the speaker's 저는…?", "Илтгэгчийн 저는…-г хэрхэн орчуулах вэ?", ["«Би…» (first person)", "«Тэр хэлж байна…»", "skip it", "«Бид…»"], 0],
      ["What should an interpreter never do?", "Хэлмэрч юу хэзээ ч хийх ёсгүй вэ?", ["add their own opinion", "ask for a repetition", "take notes", "correct a mistake"], 0],
    ],
  ),
  L(
    "kc2-summary-writing",
    ["Writing a summary (요약문)", "Хураангуй бичих (요약문)"],
    ["Reduce a long text to its core in clear, formal Korean.", "Урт бичвэрийг гол санаа руу нь тодорхой, албан солонгосоор товчлох."],
    30,
    [
      T(
        "Four steps",
        "Дөрвөн алхам",
        "1. Find the main claim (중심 내용) — usually in the first or last paragraph.\n2. Mark one key point per paragraph (핵심어 → 중심 문장).\n3. Delete examples, repetition, quotations and numbers unless essential.\n4. Rewrite in your own words in 한다체, using connectors that show the logic: …에 따르면, 그러나, 따라서, 결국.\nLength: about 1/4 to 1/5 of the original. Never add your own opinion in a 요약문; that belongs in a 비평문 (critical review).",
        "1. Гол санааг (중심 내용) ол — ихэвчлэн эхний эсвэл сүүлийн догол мөрөнд.\n2. Догол мөр бүрт нэг гол санааг тэмдэглэ (핵심어 → 중심 문장).\n3. Зайлшгүй биш бол жишээ, давталт, ишлэл, тоог хас.\n4. 한다체-ээр, логикийг харуулах холбоос (…에 따르면, 그러나, 따라서, 결국) хэрэглэн өөрийн үгээр дахин бич.\nУрт: эхийн 1/4–1/5 орчим. 요약문-д өөрийн санаагаа хэзээ ч бүү нэм; энэ нь 비평문 (шүүмж)-д хамаарна.",
      ),
      T(
        "Model summary",
        "Жишиг хураангуй",
        "Summary of the C2 module 4 reading on media literacy (≈ 150 characters):\n\n필자는 SNS를 통해 가짜 뉴스가 빠르게 확산되는 현상을 지적한다. 알고리즘이 이용자의 기존 생각에 맞는 정보만 제공하여 확증 편향과 사회적 갈등을 심화시킨다는 것이다. 따라서 필자는 플랫폼 규제와 함께 시민 개개인의 미디어 리터러시가 민주주의를 지키는 핵심이라고 주장한다.\n\nNote how the summary uses reporting verbs (지적한다, 주장한다) and -다는 것이다 to restate the argument without the original's examples (카더라 통신, 필터 버블).",
        "C2-ийн 4-р модулийн медиа бичиг үсгийн уншлагын хураангуй (≈ 150 тэмдэгт):\n\n필자는 SNS를 통해 가짜 뉴스가 빠르게 확산되는 현상을 지적한다. 알고리즘이 이용자의 기존 생각에 맞는 정보만 제공하여 확증 편향과 사회적 갈등을 심화시킨다는 것이다. 따라서 필자는 플랫폼 규제와 함께 시민 개개인의 미디어 리터러시가 민주주의를 지키는 핵심이라고 주장한다.\n\nХураангуй мэдээлэх үйл үг (지적한다, 주장한다), -다는 것이다-г хэрэглэж, эх бичвэрийн жишээг (카더라 통신, 필터 버블) оруулалгүйгээр санааг дахин илэрхийлснийг анзаар.",
      ),
      N("Summary writing is tested in Korean university entrance for foreigners and in many workplace reports. It is also the best way to check you really understood a text.", "Хураангуй бичих чадварыг гадаад иргэдийн их сургуулийн элсэлт, ажлын олон тайланд шалгадаг. Мөн бичвэрийг үнэхээр ойлгосон эсэхээ шалгах хамгийн сайн арга."),
    ],
    [
      ["요약문", "ёяммун", "summary", "хураангуй"],
      ["중심 내용", "чунщим нэён", "main content", "гол агуулга"],
      ["핵심어", "хэкщимо", "keyword", "түлхүүр үг"],
      ["확산되다", "хваксандведа", "to spread", "тархах"],
      ["비평문", "пипхёнмун", "critical review", "шүүмж"],
      ["간추리다", "канчхурида", "to sum up, to condense", "товчлох"],
    ],
    [
      ["필자는 가짜 뉴스가 빠르게 확산되는 현상을 지적한다.", "пхильчжанын кацча нюсыга ппарыге хваксандвенын хёнсаныль чичжокханда", "Зохиогч хуурамч мэдээ хурдан тархаж буй үзэгдлийг шүүмжилж байна."],
      ["요약문에는 자신의 의견을 넣지 않는다.", "ёяммуненын чашине ыйгёныль нотчхи аннында", "Хураангуйд өөрийн санааг оруулдаггүй."],
      ["긴 글을 핵심만 간추려 보세요.", "кин кырыль хэкщимман канчхурёбосеё", "Урт бичвэрийг гол санаа руу нь товчлоод үзээрэй."],
    ],
    [
      ["How long should a summary be?", "Хураангуй хэр урт байх ёстой вэ?", ["about 1/4–1/5 of the original", "longer than the original", "one word", "exactly half"], 0],
      ["What should NOT appear in a 요약문?", "요약문-д юу орох ёсгүй вэ?", ["your own opinion", "the main claim", "logical connectors", "reporting verbs"], 0],
      ["What is usually deleted when summarising?", "Хураангуйлахдаа ихэвчлэн юуг хасдаг вэ?", ["examples and repetition", "the main claim", "the conclusion", "all verbs"], 0],
      ["-다는 것이다 in a summary is used to…", "Хураангуйд -다는 것이다-г юунд хэрэглэдэг вэ?", ["restate the author's argument", "ask a question", "give a command", "tell a joke"], 0],
    ],
  ),
  L(
    "kc2-final-assessment",
    ["C2 final assessment", "C2-ийн эцсийн үнэлгээ"],
    ["Twelve questions covering all ten modules.", "Арван модулийг бүгдийг хамарсан арван хоёр асуулт."],
    40,
    [
      T(
        "How to take this test",
        "Энэ шалгалтыг хэрхэн өгөх вэ",
        "This assessment covers the whole C2 course: Hanja and idioms, classical texts, academic and media language, dialects, persuasion, diplomacy, culture, fine grammatical distinctions and translation.\n\nAnswer without notes. A score of 10 or more out of 12 means you are working at TOPIK II level 6 and can use Korean for university study, professional work and translation. If you miss questions, return to the module shown in brackets.\n\nFinal tasks (not graded here):\n1. Write a 700-character essay: “외국어 능력이 개인과 사회에 미치는 영향”.\n2. Translate the Hunminjeongeum preface (module 2) into natural Mongolian.\n3. Give a 3-minute 축사 for a Korea–Mongolia friendship event.",
        "Энэ үнэлгээ C2 курсийг бүхэлд нь хамарна: ханз ба хэлц, сонгодог бичвэр, эрдэм шинжилгээ ба хэвлэл мэдээллийн хэл, аялгуу, ятгалга, дипломат хэл, соёл, дүрмийн нарийн ялгаа, орчуулга.\n\nТэмдэглэлгүйгээр хариул. 12-оос 10 ба түүнээс дээш оноо нь та TOPIK II-ийн 6-р түвшинд ажиллаж, солонгос хэлийг их сургуульд суралцах, мэргэжлийн ажил, орчуулгад хэрэглэж чадна гэсэн үг. Алдсан асуултынхаа хаалтад заасан модульд буцаарай.\n\nЭцсийн даалгавар (энд дүгнэхгүй):\n1. 700 тэмдэгттэй эсээ бич: «외국어 능력이 개인과 사회에 미치는 영향» (Гадаад хэлний чадвар хувь хүн, нийгэмд үзүүлэх нөлөө).\n2. «Хүнминжонъым»-ий өмнөх үгийг (2-р модуль) байгалийн монгол хэлээр орчуул.\n3. Солонгос–Монголын нөхөрлөлийн арга хэмжээнд 3 минутын 축사 хэл.",
      ),
      N("Congratulations on reaching the end of the Korean course from A1 to C2. 수고 많으셨습니다! — Та их зүтгэлээ!", "Солонгос хэлний A1-ээс C2 хүртэлх курсийг дуусгасанд баяр хүргэе. 수고 많으셨습니다! — Та их зүтгэлээ!"),
    ],
    [
      ["숙달", "сукталь", "mastery, proficiency", "эзэмшил"],
      ["종합", "чонъхап", "comprehensive, synthesis", "нэгдсэн, иж бүрэн"],
      ["평가", "пхёнга", "assessment", "үнэлгээ"],
      ["수고하다", "сугохада", "to work hard, to take trouble", "зүтгэх"],
    ],
    [
      ["열두 문제 중 열 문제 이상 맞히면 6급 수준이다.", "ёльту мунчже чун ёль мунчже исан мачхимён юккып суджунида", "12 асуултаас 10-аас дээшийг зөв хариулбал 6-р түвшин."],
      ["끝까지 공부하시느라 수고 많으셨습니다.", "ккыткаджи конбухашинара сугомани ошёссымнида", "Эцэс хүртэл суралцахын тулд их зүтгэлээ."],
    ],
    [
      ["(Module 1) In 전쟁 and 전시, 전 is…", "(1-р модуль) 전쟁 ба 전시-д 전 нь…", ["two different Hanja", "the same Hanja", "a native word", "a loanword"], 0],
      ["(Module 1) 귀가 얇다 describes someone who…", "(1-р модуль) 귀가 얇다 ямар хүнийг дүрсэлдэг вэ?", ["is easily persuaded", "has bad hearing", "keeps secrets", "is generous"], 0],
      ["(Module 2) King Sejong created the letters so that…", "(2-р модуль) Сэжун хаан үсгийг юуны тулд зохиосон бэ?", ["ordinary people could express themselves", "China would use them", "only scholars could write", "trade would increase"], 0],
      ["(Module 3) Which is the most careful academic judgement?", "(3-р модуль) Аль нь хамгийн болгоомжтой эрдэм шинжилгээний дүгнэлт вэ?", ["…다고 단정하기는 어렵다", "…임이 분명하다", "…확인되었다", "…는 사실이다"], 0],
      ["(Module 3) Natural replacement for 교육에 있어서:", "(3-р модуль) 교육에 있어서-ийн байгалийн орлуулга:", ["교육에서", "교육으로부터", "교육을 가져서", "교육에 있어지다"], 0],
      ["(Module 4) 서울시, 요금 인상키로 means…", "(4-р модуль) 서울시, 요금 인상키로 гэдэг нь…", ["Seoul decided to raise fares", "Seoul lowered fares", "Seoul asks about fares", "Seoul key fares"], 0],
      ["(Module 5) 밥 뭇나? is from which dialect?", "(5-р модуль) 밥 뭇나? аль аялгуунаас вэ?", ["경상도", "전라도", "충청도", "제주"], 0],
      ["(Module 6) 사실이라손 치더라도 means…", "(6-р модуль) 사실이라손 치더라도 гэдэг нь…", ["even granting that it's true", "because it's true", "it is never true", "if it were false"], 0],
      ["(Module 7) 원칙적으로 합의했다 usually means…", "(7-р модуль) 원칙적으로 합의했다 ихэвчлэн…", ["agreed in principle, details open", "signed a final treaty", "disagreed strongly", "cancelled the talks"], 0],
      ["(Module 8) 체면이 깎이다 means…", "(8-р модуль) 체면이 깎이다 гэдэг нь…", ["to lose face", "to get a haircut", "to grow attached", "to read the room"], 0],
      ["(Module 9) Which sentence is wrong?", "(9-р модуль) Аль өгүүлбэр буруу вэ?", ["주문하신 커피 나오셨습니다", "선생님께서 교실에 계십니다", "늦어서 죄송합니다", "비가 오니까 우산 가져가세요"], 0],
      ["(Module 10) 1억 in Mongolian is…", "(10-р модуль) 1억 монголоор…", ["100 сая", "1 сая", "10 сая", "1 тэрбум"], 0],
    ],
  ),
];

export const koreanC2Part5: Module[] = [
  mod(9, "fine-distinctions", bi("Fine distinctions", "Нарийн ялгаа"), bi("은/는 vs 이/가, cause connectors, -더니/-았더니, -다가/-았다가, honorific pitfalls, spelling and spacing.", "은/는 ба 이/가, шалтгааны холбоос, -더니/-았더니, -다가/-았다가, хүндэтгэлийн алдаа, зөв бичих ба зай авах."), m9),
  mod(10, "translation-and-assessment", bi("Translation, interpreting and the final assessment", "Орчуулга, хэлмэрчлэл ба эцсийн үнэлгээ"), bi("Mongolian–Korean translation in both directions, consecutive interpreting, summary writing and the C2 final assessment.", "Монгол–солонгос хоёр чиглэлийн орчуулга, дараалсан орчуулга, хураангуй бичих, C2-ийн эцсийн үнэлгээ."), m10),
];

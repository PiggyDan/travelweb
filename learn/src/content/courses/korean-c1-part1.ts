import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Korean — C1 (Advanced, about TOPIK II level 5), modules 1–5, for Mongolian speakers. DRAFT, unpublished until reviewed by a Korean teacher. Reading = Mongolian Cyrillic guide. */

const m = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });
/** A Korean answer option, identical in both languages. */
const k = (s: string): Bi => bi(s, s);

/* ───────────── Module 1: Language and communication ───────────── */

const c1Deut = lesson(
  "c1-speculation-deut-hada",
  bi("Soft speculation: -(으)ㄴ/는 듯하다", "Зөөлөн таамаг: -(으)ㄴ/는 듯하다"),
  bi("Express a careful, written-register guess based on what you observe.", "Ажиглалтад тулгуурласан болгоомжтой, бичгийн хэлний таамаглал илэрхийлэх."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Form and meaning", "Хэлбэр ба утга"),
        bi(
          "-(으)ㄴ/는 듯하다 means “it seems that…”, “it appears…”. It is the written and formal cousin of -것 같다 and is very common in news, reports and polite speeches.\n• Present verb: -는 듯하다 → 그는 일이 바쁜 듯하다 (adjective) / 비가 오는 듯하다 (verb).\n• Present adjective and 이다: -(으)ㄴ 듯하다 → 분위기가 좋은 듯하다, 학생인 듯하다.\n• Past: -(으)ㄴ 듯하다 on verbs, -았/었던 듯하다 for an earlier state: 그는 이미 떠난 듯하다.\n• Future / probable: -(으)ㄹ 듯하다 → 내일은 비가 올 듯하다.\nThe speaker bases the guess on evidence they see or hear: a face, a sound, a document. It is softer and more literary than -ㄹ 것 같다.",
          "-(으)ㄴ/는 듯하다 нь “…юм шиг байна”, “…бололтой” гэсэн утгатай. Энэ нь -것 같다-ийн бичгийн, албан ёсны хувилбар бөгөөд мэдээ, тайлан, ёслолын үгэнд их тохиолдоно.\n• Одоо цагийн үйл үг: -는 듯하다 → 비가 오는 듯하다 (бороо орж байгаа бололтой).\n• Одоо цагийн тэмдэг нэр, 이다: -(으)ㄴ 듯하다 → 분위기가 좋은 듯하다, 학생인 듯하다.\n• Өнгөрсөн: үйл үгэнд -(으)ㄴ 듯하다, өмнөх төлөвт -았/었던 듯하다: 그는 이미 떠난 듯하다 (тэр аль хэдийн явсан бололтой).\n• Ирээдүй, магадлал: -(으)ㄹ 듯하다 → 내일은 비가 올 듯하다.\nЯригч нүдэнд харсан, чихэнд сонссон нотолгоонд (царай, дуу, баримт бичиг) тулгуурлан таамагладаг. -ㄹ 것 같다-аас илүү зөөлөн, бичгийн өнгөтэй.",
        ),
      ),
      text(
        bi("Related forms and nuance", "Холбоотой хэлбэр ба өнгө аяс"),
        bi(
          "• -(으)ㄴ/는 듯이 = “as if”: 그는 아무 일도 없었던 듯이 웃었다 (He smiled as if nothing had happened).\n• Shortened -(으)ㄴ/는 듯 appears in written style: 놀란 듯 눈을 크게 떴다.\n• -(으)ㄴ/는 듯 만 듯 하다 = “half-doing”: 먹는 듯 마는 듯 했다 (He barely ate).\n• 듯하다 is a descriptive verb, so it conjugates as 듯합니다, 듯했다, 듯한 표정.\n• Do not use it for your own feelings or certain facts: 저는 배가 고픈 듯합니다 sounds odd unless you are unsure of yourself.\nIn spoken Korean 듯하다 sounds slightly formal or distant, so people often choose -것 같아요 among friends.",
          "• -(으)ㄴ/는 듯이 = “мэт”, “юм шиг”: 그는 아무 일도 없었던 듯이 웃었다 (Тэр юу ч болоогүй юм шиг инээмсэглэв).\n• Бичигт -(으)ㄴ/는 듯 гэж товчилдог: 놀란 듯 눈을 크게 떴다 (Гайхсан мэт том нүд ирмэв).\n• -(으)ㄴ/는 듯 만 듯 하다 = “хагас дутуу”: 먹는 듯 마는 듯 했다 (Тэр юм тэр бүр идсэнгүй).\n• 듯하다 нь тодорхойлох үйл үг тул 듯합니다, 듯했다, 듯한 표정 гэж хувирна.\n• Өөрийн мэдрэмж, тодорхой баримтад хэрэглэхгүй: 저는 배가 고픈 듯합니다 нь өөртөө эргэлзэж байвал л зохино.\nЯрианд 듯하다 арай албан, холхон сонсогддог тул найзуудын дунд -것 같아요-г илүүд үздэг.",
        ),
      ),
      note(bi("Mongolian uses “…юм шиг”, “…бололтой”, “…мэт” for the same idea. Korean 듯하다 is closest to “…бололтой”, a careful guess, not a firm statement.", "Монгол хэлний “…юм шиг”, “…бололтой”, “…мэт” нь адил санааг илэрхийлнэ. Солонгос 듯하다 нь “…бололтой”-д хамгийн ойр, баттай мэдэгдэл бус болгоомжтой таамаг юм.")),
    ],
    vocabulary: [
      w("추측", "чхүчүк", "guess, speculation", "таамаглал"),
      w("짐작", "чимчак", "conjecture", "тааж мэдэх"),
      w("눈치", "нунчхи", "tact, reading the mood", "нүд тайлах, сэтгэл мэдрэх"),
      w("표정", "пхёчжон", "facial expression", "царай байдал"),
      w("분위기", "пунвиги", "atmosphere", "уур амьсгал"),
      w("어쩌면", "оччомён", "perhaps", "магадгүй"),
      w("확신", "хвакшин", "conviction", "итгэл, баттай байх"),
      w("근거", "кынго", "basis, grounds", "үндэслэл"),
      w("낌새", "ккимсэ", "sign, hint", "шинж тэмдэг"),
    ],
    examples: [
      ex("회의 분위기를 보니 협상이 잘 풀리지 않는 듯하다.", "хвеый пунвигирыл понни хёпсани чаль пхуллиджи анын тыттхада", "Хурлын уур амьсгалаас харахад хэлэлцээр бүтэхгүй байгаа бололтой."),
      ex("그는 이미 이 소식을 알고 있었던 듯하다.", "кыну иги и сосигыль альго иссоттон тыттхада", "Тэр энэ мэдээг аль хэдийн мэдэж байсан бололтой."),
      ex("내일은 전국적으로 흐리고 비가 올 듯합니다.", "нээирын чонгуккчогыро хыри го пига оль тыххамнида", "Маргааш улсын хэмжээнд үүлэрхэг, бороо орох бололтой."),
      ex("그녀는 아무 일도 없었던 듯이 환하게 웃었다.", "кынёнын аму ильдо опсоттон тыси хвана ге уссотта", "Тэр юу ч болоогүй юм шиг гэрэлтэн инээмсэглэв."),
      ex("아이는 놀란 듯 눈을 동그랗게 떴다.", "аинын нолан тыт нуныль тонгыраххэ ттотта", "Хүүхэд гайхсан мэт нүдээ бөрөнхийлөн томруулав."),
    ],
    quiz: quiz([
      q("q1", bi("Which form is correct for a present-tense VERB?", "Одоо цагийн ҮЙЛ ҮГэнд аль хэлбэр зөв вэ?"), [k("비가 온 듯하다 (now)"), k("비가 오는 듯하다"), k("비가 올는 듯하다"), k("비가 오은 듯하다")], 1),
      q("q2", bi("How does 듯하다 differ from -ㄹ 것 같다?", "듯하다 нь -ㄹ 것 같다-аас юугаараа ялгаатай вэ?"), [bi("It is more written and formal.", "Илүү бичгийн, албан ёсны."), bi("It expresses certainty.", "Баттай байдлыг илэрхийлнэ."), bi("It is only used for the past.", "Зөвхөн өнгөрсөнд хэрэглэнэ."), bi("It is only for commands.", "Зөвхөн тушаалд хэрэглэнэ.")], 0),
      q("q3", bi("놀란 듯 눈을 떴다 means…", "놀란 듯 눈을 떴다 гэж…"), [bi("He opened his eyes to be surprised.", "Гайхахын тулд нүд нээв."), bi("He opened his eyes wide as if startled.", "Цочсон мэт нүдээ томоор нээв."), bi("He did not open his eyes.", "Нүдээ нээсэнгүй."), bi("He was sure he was surprised.", "Гайхсанаа баттай мэдсэн.")], 1),
      q("q4", bi("Which sentence sounds unnatural?", "Аль өгүүлбэр байгалийн бус сонсогдох вэ?"), [k("그는 피곤한 듯하다."), k("내일은 눈이 올 듯하다."), k("분위기가 어색한 듯하다."), k("저는 제 이름이 김민수인 듯합니다.")], 3, bi("You know your own name, so a guess is odd.", "Өөрийн нэрээ мэддэг тул таамаглал хэлэх нь хачин.")),
    ]),
  },
);

const c1Beop = lesson(
  "c1-natural-expectation-beop-hada",
  bi("It would be natural: -(으)ㄹ 법하다", "Байж болох нь зүйн хэрэг: -(으)ㄹ 법하다"),
  bi("Say that something is quite likely or understandable, often with a contrast.", "Ямар нэг зүйл магадлалтай, ойлгомжтой гэж хэлэх, ихэвчлэн эсрэгцүүлэлтэй."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Meaning and form", "Утга ба хэлбэр"),
        bi(
          "-(으)ㄹ 법하다 (also -(으)ㄹ 법도 하다) means “it is natural/quite possible that…” or “you would expect that…”. It is attached to a verb or adjective stem (and 이다 as -ㄹ 법하다 with (이)ㄹ):\n• 그 정도 일을 겪었으면 화낼 법하다. (After such an experience, it would be natural to get angry.)\n• 그렇게 큰 회사라면 인재가 많을 법하다.\nIt does not rest on direct evidence like 듯하다. It rests on common sense, logic or normal expectation. The core idea: “it is reasonable that”.",
          "-(으)ㄹ 법하다 (мөн -(으)ㄹ 법도 하다) нь “…байх нь зүйн хэрэг”, “…гэж найдаж болно” гэсэн утгатай. Үйл үг, тэмдэг нэрийн язгуурт залгана:\n• 그 정도 일을 겪었으면 화낼 법하다. (Ийм зүйл туулсан бол уурлах нь аргагүй.)\n• 그렇게 큰 회사라면 인재가 많을 법하다. (Тийм том компанид авьяастан олон байх нь зүйн хэрэг.)\n듯하다 шиг шууд нотолгоонд биш, ухаалаг бодол, логик, ердийн хүлээлтэд тулгуурлана. Гол санаа нь “үндэслэлтэй, ойлгомжтой”.",
        ),
      ),
      text(
        bi("The typical contrast", "Хэвийн эсрэгцүүлэл"),
        bi(
          "The pattern is often followed by a contrast: -(으)ㄹ 법도 한데 / -(으)ㄹ 법하지만 + something unexpected.\n• 힘들 법도 한데 그는 한 번도 불평하지 않았다. (He could well have found it hard, yet he never complained.)\n• 알 법한 사실인데도 아무도 대답하지 못했다.\nAlso common: 있을 법한 이야기 (a plausible story), 있을 법하지 않은 일 (an improbable event), 그럴 법하다 (that sounds plausible). It cannot be used with first-person intentions and does not normally take a past form, except 그럴 법했다 in narration.",
          "Энэ хэлбэрийн дараа ихэвчлэн эсрэгцүүлэл ордог: -(으)ㄹ 법도 한데 / -(으)ㄹ 법하지만 + санаанд оромгүй зүйл.\n• 힘들 법도 한데 그는 한 번도 불평하지 않았다. (Хэцүү байж болох ч тэр нэг ч удаа гомдоллосонгүй.)\n• 알 법한 사실인데도 아무도 대답하지 못했다. (Мэдэх ёстой баримт ч гэсэн хэн ч хариулж чадсангүй.)\nМөн түгээмэл: 있을 법한 이야기 (үнэмшилтэй түүх), 있을 법하지 않은 일 (үнэмшилгүй явдал), 그럴 법하다 (үнэхээр тэгж магадгүй). Өөрийн хүсэл зоригтой хэрэглэхгүй, өнгөрсөн цагт ховор, зөвхөн өгүүлэмжид 그럴 법했다 тохиолдоно.",
        ),
      ),
      note(bi("Mongolian “…байж таарна”, “…нь аргагүй” and “…гэж бодогдохоор” are close to 법하다. It always carries a sense of reasonableness.", "Монгол “…байж таарна”, “…нь аргагүй”, “…гэж бодогдохоор” нь 법하다-тай ойролцоо. Энэ нь үргэлж үндэслэлтэй байдлын өнгө агуулна.")),
    ],
    vocabulary: [
      w("불평", "пулпхён", "complaint", "гомдол"),
      w("인재", "инчжэ", "talented person", "авьяастан, чадварлаг хүн"),
      w("겪다", "кёкта", "to go through", "туулах, амсах"),
      w("당연하다", "тануёнхада", "to be natural", "мэдээжийн хэрэг байх"),
      w("그럴듯하다", "кыроль туттхада", "to be plausible", "үнэмшилтэй байх"),
      w("이해하다", "ихэхада", "to understand", "ойлгох"),
      w("의외", "ыйвэ", "unexpectedness", "санаанд оромгүй байдал"),
      w("태도", "тхэдо", "attitude", "хандлага, биеэ авч явдал"),
      w("예상", "есан", "expectation", "хүлээлт, таамаг"),
    ],
    examples: [
      ex("그렇게 오래 기다렸으면 화를 낼 법도 하다.", "кыроххэ оллэ кидарёссымён хваръль нэль попто хада", "Тийм удаан хүлээсэн бол уурлах ч байж таарна."),
      ex("힘들 법도 한데 그는 한마디 불평도 하지 않았다.", "химдыль попто хандэ кынын хан мади пулпхёндо хаджи анатта", "Хэцүү байж болох ч тэр нэг ч үг гомдоллосонгүй."),
      ex("이 정도 규모의 회사라면 인재가 많을 법하다.", "и чонго кюмоый хвесараміён инчжэга манъль попхада", "Ийм хэмжээний компани бол авьяастан олон байх нь зүйн хэрэг."),
      ex("그의 설명이 꽤 그럴 법해서 모두 고개를 끄덕였다.", "кыый солмёнъи ккве кыроль пөпхэсо моду когэръль ккыдогёттта", "Түүний тайлбар нэлээд үнэмшилтэй сонсогдсон тул бүгд толгой дохив."),
      ex("알 법한 사실인데도 아무도 대답하지 못했다.", "аль попхан сашириндедо амудо тэдаптхаджи мотхэтта", "Мэдэх ёстой баримт ч гэсэн хэн ч хариулж чадсангүй."),
    ],
    quiz: quiz([
      q("q1", bi("힘들 법도 한데 불평하지 않았다 implies…", "힘들 법도 한데 불평하지 않았다 нь…"), [bi("He was not tired at all.", "Огт ядраагүй."), bi("It is understandable to be tired, but he did not complain.", "Ядрах нь ойлгомжтой ч гомдоллосонгүй."), bi("He complained because he was tired.", "Ядраад гомдолловол."), bi("He wanted to rest.", "Амрахыг хүссэн.")], 1),
      q("q2", bi("법하다 rests mainly on…", "법하다 голчлон юунд тулгуурладаг вэ?"), [bi("direct observation", "шууд ажиглалт"), bi("a promise", "амлалт"), bi("a command", "тушаал"), bi("reasonable expectation", "үндэслэлтэй хүлээлт")], 3),
      q("q3", bi("있을 법한 이야기 means…", "있을 법한 이야기 гэж…"), [bi("a plausible story", "үнэмшилтэй түүх"), bi("a secret story", "нууц түүх"), bi("a sad story", "гунигтай түүх"), bi("a long story", "урт түүх")], 0),
      q("q4", bi("Which use is NOT natural?", "Аль хэрэглээ БАЙГАЛИЙН БУС вэ?"), [k("그렇게 말할 법하다."), k("그가 화낼 법도 하다."), k("저는 내일 갈 법합니다. (my plan)"), k("믿을 법한 설명이다.")], 2),
    ]),
  },
);

const c1Moyang = lesson(
  "c1-moyang-and-inference",
  bi("Inference from signs: -는 모양이다", "Тэмдгээс дүгнэх: -는 모양이다"),
  bi("Use -는 모양이다 and compare it with 듯하다, 것 같다, -나 보다.", "-는 모양이다-ийг хэрэглэж, 듯하다, 것 같다, -나 보다-тай харьцуулах."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("-는 모양이다", "-는 모양이다"),
        bi(
          "모양 means “shape, appearance”, so -(으)ㄴ/는 모양이다 literally says “the appearance is that…”. You infer a fact from clear external signs: someone's behaviour, a scene, a trace.\n• 불이 켜져 있는 걸 보니 아직 안 자는 모양이다.\n• 길이 막히는 모양이니 일찍 출발합시다.\n• Past: -(으)ㄴ 모양이다 → 어제 밤새 비가 온 모양이다 (road is wet).\n• Adjectives: -(으)ㄴ 모양이다 → 많이 피곤한 모양이다.\nStrong feature: the speaker has seen concrete evidence. You cannot use it for pure opinion or a distant forecast like 내일 비가 올 모양이다 (odd).",
          "모양 нь “дүр, төрх” тул -(으)ㄴ/는 모양이다 шууд утгаараа “…гэсэн төрхтэй” гэсэн үг. Гаднаас харагдах тодорхой шинж (хүний үйлдэл, дүр зураг, ором) дээр тулгуурлан дүгнэнэ.\n• 불이 켜져 있는 걸 보니 아직 안 자는 모양이다. (Гэрэл асаалттай байгаагаас харвал одоо болтол унтаагүй бололтой.)\n• 길이 막히는 모양이니 일찍 출발합시다.\n• Өнгөрсөн: -(으)ㄴ 모양이다 → 어제 밤새 비가 온 모양이다 (зам нойтон байна).\n• Тэмдэг нэр: -(으)ㄴ 모양이다 → 많이 피곤한 모양이다.\nОнцлог нь яригч бодит нотолгоо харсан байх. Цэвэр үзэл бодол эсвэл холын таамагт тохиромжгүй: 내일 비가 올 모양이다 гэвэл хачин.",
        ),
      ),
      text(
        bi("Comparing the family of guesses", "Таамаглалын хэлбэрүүдийг харьцуулах"),
        bi(
          "• -것 같다: general, neutral, spoken; can express opinion (제 생각에는 맛있을 것 같아요).\n• -(으)ㄴ/는 듯하다: written, formal, softer; evidence is seen or heard.\n• -는 모양이다: inference from external signs; you speak as an observer.\n• -나 보다 / -(으)ㄴ가 보다: spoken, from the speaker's own observation: 비가 오나 보다.\n• -(으)ㄹ 텐데: strong expectation that leads to a following concern: 지금쯤 도착했을 텐데.\n• -는 눈치다 / -는 기색이다: signs on a person's face or attitude (싫은 기색이다).\nNote: in questions you can ask 그는 어디 갔나 보다? no; instead use 어디 갔을까요?. The guesses are for statements.",
          "• -것 같다: ерөнхий, төвийг сахисан, ярианы; үзэл бодлыг ч хэлнэ (제 생각에는 맛있을 것 같아요).\n• -(으)ㄴ/는 듯하다: бичгийн, албан ёсны, зөөлөн; харсан, сонссон нотолгоо.\n• -는 모양이다: гадаад шинжээс дүгнэх; хажуугаас ажиглагчийн байр суурь.\n• -나 보다 / -(으)ㄴ가 보다: ярианы, өөрийн ажиглалтаас: 비가 오나 보다.\n• -(으)ㄹ 텐데: хүчтэй хүлээлт, дараа нь санаа зоволт дагана: 지금쯤 도착했을 텐데.\n• -는 눈치다 / -는 기색이다: хүний царай, хандлагаас илрэх шинж (싫은 기색이다).\nАнхаар: эдгээр нь өгүүлбэрт ашиглагдах бөгөөд асуултад 어디 갔을까요? гэж ярьдаг.",
        ),
      ),
    ],
    vocabulary: [
      w("모양", "моян", "shape, appearance", "дүр, төрх"),
      w("기색", "кисэк", "sign, look", "шинж, төрх"),
      w("징후", "чинху", "symptom, sign", "шинж тэмдэг"),
      w("흔적", "хынчжок", "trace", "ором, мөр"),
      w("밤새", "памсэ", "all night", "шөнөжин"),
      w("막히다", "макхида", "to be blocked", "түгжрэх"),
      w("피곤하다", "пхигонхада", "to be tired", "ядрах"),
      w("출발하다", "чхульбалхада", "to depart", "хөдлөх, явах"),
      w("관찰", "кванчхаль", "observation", "ажиглалт"),
    ],
    examples: [
      ex("불이 켜져 있는 걸 보니 아직 안 자는 모양이다.", "пури кхёчжо иннын голь пони ачик ан чанын моянида", "Гэрэл асаалттай байгаагаас харвал одоо болтол унтаагүй бололтой."),
      ex("길이 젖은 걸 보니 어젯밤에 비가 온 모양이다.", "кири чжочхын голь пони оджетпаме пига он моянида", "Зам нойтон байгаагаас харвал өнгөрсөн шөнө бороо орсон бололтой."),
      ex("그는 시험 결과가 마음에 안 드는 모양이다.", "кынын шхом кёлькваго маыме ан дынын моянида", "Тэр шалгалтын дүнд сэтгэл ханаагүй бололтой."),
      ex("손님이 많은 걸 보면 이 식당이 꽤 유명한 모양이다.", "сонними манын голь помён и сиктаниг ккве юмёнхан моянида", "Үйлчлүүлэгч олныг харахад энэ ресторан нэлээд алдартай бололтой."),
      ex("그녀는 아직 소식을 듣지 못한 모양이다.", "кынёнын ачик сосигыль тытчи мотхан моянида", "Тэр одоохондоо мэдээ сонсоогүй бололтой."),
    ],
    quiz: quiz([
      q("q1", bi("-는 모양이다 is best used when…", "-는 모양이다-ийг хэзээ хэрэглэх вэ?"), [bi("you see external signs", "гаднаас шинж харсан үед"), bi("you give a command", "тушаал өгөх үед"), bi("you state your plan", "төлөвлөгөөгөө хэлэх үед"), bi("you thank someone", "талархал илэрхийлэх үед")], 0),
      q("q2", bi("Which is the past form?", "Өнгөрсөн хэлбэр аль нь вэ?"), [k("비가 오는 모양이다"), k("비가 올 모양이다"), k("비가 온 모양이다"), k("비가 오나 모양이다")], 2),
      q("q3", bi("A written, formal and softer guess is…", "Бичгийн, албан, зөөлөн таамаг нь…"), [k("-나 보다"), k("-(으)ㄴ/는 듯하다"), k("-는 눈치다"), k("-ㄹ 텐데")], 1),
      q("q4", bi("Which sentence is odd?", "Аль өгүүлбэр хачин вэ?"), [k("피곤한 모양이다."), k("길이 막히는 모양이다."), k("먹은 모양이다."), k("내년에 경기가 좋아질 모양이다.")], 3, bi("A distant forecast has no visible signs.", "Холын таамагт харагдах шинж байхгүй.")),
    ]),
  },
);

const c1Politeness = lesson(
  "c1-politeness-and-indirectness",
  bi("Politeness, hedging and indirect speech", "Ёс зүй, зөөлрүүлэх ба шууд бусаар хэлэх"),
  bi("Choose the right register and soften requests, refusals and criticism like an educated speaker.", "Зөв хэв маяг сонгож, хүсэлт, татгалзал, шүүмжийг боловсролтой хүн шиг зөөлрүүлэх."),
  {
    minutes: 28,
    blocks: [
      text(
        bi("Layers of politeness", "Ёс зүйн давхарга"),
        bi(
          "Korean politeness has three layers that work together:\n1. Speech level: 합쇼체 (-ㅂ니다) for formal and business; 해요체 (-아요) for polite everyday; 해체 for close friends.\n2. Honorifics: -(으)시-, special verbs (드시다, 계시다, 말씀하시다) and nouns (성함, 연세, 댁).\n3. Humility: 저, 드리다, 모시다, 여쭙다 lower the speaker to raise the listener.\nIn business writing and meetings use 합쇼체 plus 습니다. Do not mix, for example 사장님이 오셨어요 to a client may be fine, but 사장님께서 오셨다 is wrong. Toward a superior never say 수고하셨습니다 for something they asked of you in a hierarchy sense; prefer 고생 많으셨습니다 / 감사합니다.",
          "Солонгос хэлний ёс зүй хамт ажилладаг гурван давхаргатай:\n1. Яриан түвшин: 합쇼체 (-ㅂ니다) албан, бизнес; 해요체 (-아요) өдөр тутмын эелдэг; 해체 дотны найзуудад.\n2. Хүндэтгэл: -(으)시-, тусгай үйл үг (드시다, 계시다, 말씀하시다) ба нэр үг (성함, 연세, 댁).\n3. Даруу байдал: 저, 드리다, 모시다, 여쭙다 нь яригчийг буулгаж сонсогчийг дээшлүүлнэ.\nБизнесийн бичиг, хурал дээр 합쇼체 хэрэглэнэ. Хэв маягийг бүү хольж бич. Дээд хүнд 수고하셨습니다 гэхээс илүү 고생 많으셨습니다 / 감사합니다 гэх нь зохистой.",
        ),
      ),
      text(
        bi("Softening: how Koreans say “no”", "Зөөлрүүлэх: “үгүй” гэж хэрхэн хэлдэг вэ"),
        bi(
          "Direct refusal is face-threatening, so educated speakers soften:\n• Cushion words: 죄송하지만, 실례지만, 혹시, 괜찮으시다면, 바쁘신 중에 죄송합니다만.\n• Hesitation: 글쎄요…, 좀…, 그게 말이죠…\n• Indirect request: -아/어 주시겠어요?, -아/어 주실 수 있을까요?, -았/었으면 좋겠습니다.\n• Refusal: 어려울 것 같습니다 (It seems difficult) instead of 안 됩니다; 생각해 보겠습니다 often means “probably no”.\n• Criticism: 아쉬운 점이 있습니다 (there is a point of regret), 보완이 필요해 보입니다.\nThe listener is expected to read the meaning (눈치) without the speaker saying it directly.",
          "Шууд татгалзах нь нүүр тактай зөрчилддөг тул боловсролтой яригчид зөөлрүүлдэг:\n• Зөөлрүүлэх үг: 죄송하지만, 실례지만, 혹시, 괜찮으시다면, 바쁘신 중에 죄송합니다만.\n• Эргэлзэх: 글쎄요…, 좀…, 그게 말이죠…\n• Шууд бус хүсэлт: -아/어 주시겠어요?, -아/어 주실 수 있을까요?, -았/었으면 좋겠습니다.\n• Татгалзал: 안 됩니다-ийн оронд 어려울 것 같습니다 (хэцүү байх шиг байна); 생각해 보겠습니다 ихэвчлэн “тийм биш байх” гэсэн утгатай.\n• Шүүмжлэл: 아쉬운 점이 있습니다 (харамсалтай зүйл бий), 보완이 필요해 보입니다.\nСонсогч яригчийн хэлээгүй санааг 눈치-ээр ойлгоно гэж хүлээгддэг.",
        ),
      ),
      note(bi("Mongolian also softens with “…байх шиг байна”, “ёстой юм биш ч”, and respectful 'та'. Korean adds a grammatical honorific system, so a missing -(으)시- is heard as rude, not just plain.", "Монгол хэл ч “…байх шиг байна” гэх мэтээр зөөлрүүлж, “та” гэж хүндэлдэг. Солонгост хүндэтгэлийн дүрэм нэмэгддэг тул -(으)시- дутвал зүгээр энгийн бус, бүдүүлэг сонсогдоно.")),
    ],
    vocabulary: [
      w("존댓말", "чондэнмаль", "honorific speech", "хүндэтгэлийн хэл"),
      w("완곡하다", "волгокхада", "to be roundabout, euphemistic", "эргэлдэн, зөөлөн хэлэх"),
      w("거절하다", "кочжольхада", "to refuse", "татгалзах"),
      w("부탁", "путхак", "request, favour", "хүсэлт"),
      w("실례", "силлье", "discourtesy, excuse me", "эелдэг бус, уучлаарай"),
      w("배려", "пэрё", "consideration", "хайрлан анхаарах"),
      w("체면", "чхэмён", "face, honour", "нүүр, нэр хүнд"),
      w("격식", "кёксик", "formality", "албан журам"),
      w("보완", "повван", "supplement, improvement", "нөхөх, сайжруулах"),
    ],
    examples: [
      ex("바쁘신 중에 죄송합니다만, 잠깐 시간을 내 주실 수 있을까요?", "пабыщин чунге чесоннхамнидаман, чамкан шиганыль нэ чусил су иссыльккаё", "Завгүй байхад тань уучлаарай, ганц хором цаг гаргаж өгч болох уу?"),
      ex("그 일정은 조금 어려울 것 같습니다.", "кы ильчжонын чогым орёуль коккатсымнида", "Тэр хуваарь бага зэрэг хэцүү байх шиг байна."),
      ex("계획서에 보완이 필요한 부분이 몇 군데 보입니다.", "кехвексое повваниы пхирёхан пубуни мёт кунде погимнида", "Төлөвлөгөөнд нөхөх шаардлагатай хэсэг хэд хэд харагдаж байна."),
      ex("괜찮으시다면 제가 먼저 말씀드리겠습니다.", "квенчханысидамён чега монджо мальссымдырикетсымнида", "Таны зөвшөөрвөл би эхлээд хэлье."),
      ex("교수님께서는 지금 연구실에 계십니다.", "кёсунимккесононын чигым ёнгусире кесимнида", "Профессор одоо судалгааны өрөөндөө байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which refusal is the most indirect and polite?", "Аль татгалзал хамгийн шууд бус, эелдэг вэ?"), [k("안 됩니다."), k("싫습니다."), k("불가능합니다."), k("어려울 것 같습니다.")], 3),
      q("q2", bi("-(으)시- is…", "-(으)시- нь…"), [bi("an honorific marker for the subject", "өгүүлэгдэхүүнийг хүндэтгэх нөхцөл"), bi("a past tense marker", "өнгөрсөн цагийн нөхцөл"), bi("a negative marker", "үгүйсгэлийн нөхцөл"), bi("a question marker", "асуух нөхцөл")], 0),
      q("q3", bi("생각해 보겠습니다 often means…", "생각해 보겠습니다 ихэвчлэн…"), [bi("Yes, immediately", "Тэр даруй зөвшөөрнө"), bi("Probably no / not now", "Ихэнхдээ үгүй, одоохондоо"), bi("I am angry", "Би уурласан"), bi("I do not understand", "Ойлгоогүй")], 1),
      q("q4", bi("Honorific verb for 먹다 is…", "먹다-ийн хүндэтгэлийн үйл үг нь…"), [k("먹으시다 only"), k("자시다"), k("주무시다"), k("드시다")], 3),
    ]),
  },
);

const c1ReadComm = lesson(
  "c1-reading-weight-of-words",
  bi("Reading: The weight of words", "Унших: Үгийн жин"),
  bi("Read an essay on communication, with notes on style and vocabulary.", "Харилцааны тухай эсээг уншиж, хэв маяг, үгсийг тайлбарлах."),
  {
    minutes: 30,
    blocks: [
      text(
        bi("Essay text (written 한다체)", "Эсээний эх (бичгийн 한다체)"),
        bi(
          "말의 무게\n\n우리는 하루에도 수없이 많은 말을 주고받는다. 그러나 그중에서 오래 기억에 남는 말은 의외로 많지 않다. 말은 입 밖으로 나오는 순간 더 이상 말하는 사람의 것이 아니다. 듣는 사람의 해석을 거치면서 전혀 다른 뜻으로 바뀌기도 하기 때문이다.\n\n특히 한국어에서는 같은 내용이라도 어떻게 말하느냐에 따라 상대방이 받는 인상이 크게 달라진다. 손윗사람에게 거절의 뜻을 전할 때 “안 됩니다”라고 단정하기보다 “어려울 듯합니다”라고 돌려 말하는 것은 상대를 존중하려는 배려의 표현이다. 하지만 이런 완곡한 표현이 지나치면 오히려 소통을 방해할 수 있다. 말하는 사람은 충분히 분명하게 말했다고 생각하는데, 듣는 사람은 아직 가능성이 남아 있다고 받아들이는 경우가 그렇다.\n\n결국 좋은 소통은 상대의 처지를 헤아리는 마음과 자신의 뜻을 정확하게 전하려는 노력이 균형을 이룰 때 가능하다. 말을 줄이는 것이 미덕인 때도 있지만, 필요한 말을 하지 않는 것은 침묵이 아니라 회피일 수 있다. 말의 무게를 안다는 것은 말을 아끼는 법과 말해야 할 때 말하는 법을 함께 안다는 뜻이다.",
          "Үгийн жин\n\nБид өдөрт тоолшгүй олон үг солилцдог. Гэвч тэдгээрээс удаан санаанд үлдэх үг санаанд оромгүй цөөхөн. Үг ам дороос гарсан агшнаас яригчийнх байхаа болино. Сонсогчийн тайлбараар дамжиж огт өөр утгатай болох нь бий.\n\nАялдаа солонгос хэлэнд ижил агуулга ч яаж хэлснээс хамаарч сонсогчийн авах сэтгэгдэл ихээхэн өөрчлөгддөг. Ахмад хүнд татгалзал дамжуулахдаа “안 됩니다” гэж хатуу хэлэхээс илүү “어려울 듯합니다” гэж тойруулж хэлэх нь нөгөө хүнийг хүндэтгэх халамжийн илэрхийлэл. Гэвч ийм зөөлөн хэллэг хэтрэх юм бол харилцаанд бүр саад болж магадгүй. Яригч хангалттай тодорхой хэлсэн гэж бодож байхад сонсогч боломж үлдсэн гэж ойлгох тохиолдол үүнтэй адил.\n\nЭцэст нь сайн харилцаа нь нөгөөгийн байдлыг тусган бодох сэтгэл, өөрийн санааг үнэн зөв дамжуулах хүчин чармайлт хоёр тэнцвэртэй байж л боломжтой. Үгээ цөөлөх нь буян болох үе ч бий ч хэлэх ёстой үгээ хэлэхгүй байх нь чимээгүй байдал биш, зайлсхийх байдал байж болно. Үгийн жинг мэдэх гэдэг нь үгээ хэмнэх арга ба хэлэх ёстой үедээ хэлэх аргыг хамт мэдэх гэсэн үг.",
        ),
      ),
      text(
        bi("Study notes", "Судлах тэмдэглэл"),
        bi(
          "• 수없이 many: -없이 forms adverbs (끊임없이 ceaselessly,틀림없이 surely).\n• -기도 하다 “also does”: 바뀌기도 한다 (it may even change).\n• -(으)ㄹ 때 / -는 경우가 그렇다 ends with an example: “this is the case where…”.\n• -(으)ㄹ 수 있다 → -ㄹ 수도 있다 shows possibility in essays.\n• Sentence-ending 때문이다 gives reason: -기 때문이다.\n• Contrast pair: A보다 B (B rather than A): 단정하기보다 돌려 말하는 것.\n• Abstract nouns: 미덕 (virtue), 회피 (evasion), 균형 (balance), 처지 (situation).\nTask: summarise the three paragraphs in one sentence each in written style (한다체).",
          "• 수없이 тоолшгүй: -없이 нь дайвар үг бүтээнэ (끊임없이 тасралтгүй, 틀림없이 мэдээж).\n• -기도 하다 “бас …ч болно”: 바뀌기도 한다 (өөрчлөгдөх нь ч бий).\n• -는 경우가 그렇다 нь жишээгээр төгсгөнө: “энэ нь …тохиолдол”.\n• -ㄹ 수 있다 → -ㄹ 수도 있다 нь эсээнд боломжийг илэрхийлнэ.\n• Өгүүлбэрийн төгсгөлд -기 때문이다 шалтгааныг заана.\n• Эсрэгцүүлэлт: A보다 B (A-аас илүү B): 단정하기보다 돌려 말하는 것.\n• Хийсвэр нэр: 미덕 (буян), 회피 (зайлсхийх), 균형 (тэнцвэр), 처지 (байдал).\nДасгал: гурван догол мөр бүрийг 한다체-ээр нэг өгүүлбэрт хураангуйл.",
        ),
      ),
    ],
    vocabulary: [
      w("무게", "муге", "weight", "жин"),
      w("해석", "хэсок", "interpretation", "тайлбар"),
      w("단정하다", "танчжонхада", "to assert flatly", "хатуу дүгнэх"),
      w("배려", "пэрё", "consideration", "халамж, анхаарал"),
      w("방해하다", "панхэхада", "to hinder", "саад болох"),
      w("처지", "чхочжи", "situation, plight", "байдал, хувь тавилан"),
      w("미덕", "мидок", "virtue", "буян, сайн чанар"),
      w("회피", "хвепхи", "evasion", "зайлсхийх"),
      w("균형", "кюнхён", "balance", "тэнцвэр"),
    ],
    examples: [
      ex("말은 입 밖으로 나오는 순간 더 이상 말하는 사람의 것이 아니다.", "маръын иб пакыро наонын сунган то исан маръханын сарамъе косини ада", "Үг ам дороос гарсан агшнаас яригчийнх байхаа болино."),
      ex("거절할 때 단정하기보다 돌려 말하는 것은 배려의 표현이다.", "кочжольхаль ттэ танчжонхагиболь тоню маръхананын кошын пэрёые пхёхёнида", "Татгалзахдаа хатуу хэлэхээс илүү тойруулж хэлэх нь халамжийн илэрхийлэл."),
      ex("완곡한 표현이 지나치면 오히려 소통을 방해할 수 있다.", "волгокхан пхёхёни чинача мён охирё сотхоныль панхэхаль су итта", "Зөөлөн хэллэг хэтэрвэл харин ч харилцаанд саад болж болно."),
      ex("필요한 말을 하지 않는 것은 침묵이 아니라 회피일 수 있다.", "пхирёхан марыль хаджи аннын когын чхимъмуги анира хвепхиль су итта", "Хэрэгтэй үгээ хэлэхгүй байх нь чимээгүй байдал биш зайлсхийх байж болно."),
    ],
    quiz: quiz([
      q("q1", bi("What is the main claim of the essay?", "Эсээний гол санаа юу вэ?"), [bi("Silence is always best.", "Чимээгүй байх нь үргэлж дээр."), bi("Good communication needs both consideration and clarity.", "Сайн харилцаанд халамж ба тодорхой байдал хоёулаа хэрэгтэй."), bi("Indirect speech should be abolished.", "Шууд бус яриаг устгах хэрэгтэй."), bi("Koreans never refuse.", "Солонгосчууд хэзээ ч татгалздаггүй.")], 1),
      q("q2", bi("단정하기보다 돌려 말하는 means…", "단정하기보다 돌려 말하는 гэж…"), [bi("speaking in a roundabout way rather than flatly", "хатуу хэлэхээс илүү тойруулж хэлэх"), bi("speaking louder", "чанга хэлэх"), bi("not speaking", "огт ярихгүй"), bi("changing the topic", "сэдвээ солих")], 0),
      q("q3", bi("The danger of excessive indirectness is…", "Хэт шууд бус байхын аюул нь…"), [bi("The listener may think there is still a chance.", "Сонсогч боломж үлдсэн гэж ойлгож магадгүй."), bi("The speaker becomes rude.", "Яригч бүдүүлэг болдог."), bi("The listener cannot hear.", "Сонсогч сонсож чадахгүй."), bi("Nothing happens.", "Юу ч болохгүй.")], 0),
      q("q4", bi("회피 in the last paragraph means…", "Сүүлийн догол мөрийн 회피 гэдэг нь…"), [k("virtue (미덕)"), k("balance (균형)"), bi("evading something", "ямар нэг зүйлээс зайлсхийх"), k("translation")], 2),
    ]),
  },
);

const module1 = m(
  1,
  "language-and-communication",
  bi("Language and communication", "Хэл ба харилцаа"),
  bi("Speculation with 듯하다, 법하다 and 모양이다; politeness, hedging and a reading on communication.", "듯하다, 법하다, 모양이다-аар таамаглах; ёс зүй, зөөлрүүлэх, харилцааны тухай уншлага."),
  [c1Deut, c1Beop, c1Moyang, c1Politeness, c1ReadComm],
);

export const koreanC1Part1: Module[] = [module1];

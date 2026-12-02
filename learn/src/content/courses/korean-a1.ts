import type { Course, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/*
 * Korean for Beginners — A1. Written for Mongolian speakers starting from zero.
 * DRAFT CONTENT, not yet reviewed by a qualified Korean teacher. The reading column is a rough guide
 * in Mongolian Cyrillic (not an official romanisation); "Listen" uses the device's Korean voice.
 * Uses the polite -요 style throughout, the safest form for a learner.
 */

const whyKorean: Lesson = lesson(
  "why-learn-korean",
  bi("Why learn Korean?", "Яагаад солонгос хэл сурах вэ?"),
  bi("Korea, Mongolians in Korea, and a language that works like ours.", "Солонгос, Солонгос дахь монголчууд, манайхтай төстэй хэл."),
  {
    minutes: 8,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "About 80 million people speak Korean, in South Korea, North Korea and communities around the world. South Korea is one of the most popular destinations for Mongolians to study and work, and Korean films, dramas and music are loved everywhere.\n\nKorean is surprisingly friendly for Mongolian speakers: the verb comes at the end of the sentence, and small endings mark the role of each word, just like our case endings. Learn the alphabet (Hangul) and you can read Korean in a few days.",
          "Өмнөд Солонгос, Хойд Солонгос болон дэлхийн өнцөг булан бүрийн нийгэмлэгт 80 орчим сая хүн солонгосоор ярьдаг. Өмнөд Солонгос бол монголчуудын хамгийн их очиж суралцаж, ажилладаг орны нэг бөгөөд солонгос кино, драм, дуу хөгжмийг хаа сайгүй хайрладаг.\n\nСолонгос хэл монгол хэлтэй хүнд гайхалтай ээлтэй: үйл үг өгүүлбэрийн төгсгөлд ирж, үг бүрийн үүргийг жижиг нөхцөлөөр заадаг нь яг манай тийн ялгалтай адил. Цагаан толгой (хангыл)-ыг сураад хэдхэн хоногт солонгосоор уншиж чадна.",
        ),
      ),
      note(bi("The reading guide under each word is in Mongolian letters: a rough aid only. Always press the speaker to hear the real sound.", "Үг бүрийн доорх дуудлагыг монгол үсгээр бичсэн: ойролцоо заавар төдий. Жинхэнэ авиаг сонсохын тулд чанга яригчийг заавал дараарай.")),
    ],
    vocabulary: [w("한국어", "хангүго", "Korean (language)", "солонгос хэл"), w("한국", "хангүг", "Korea", "Солонгос"), w("몽골", "монгол", "Mongolia", "Монгол")],
    quiz: quiz([
      q("wk1", bi("Where does the verb go in a Korean sentence?", "Солонгос өгүүлбэрт үйл үг хаана ирдэг вэ?"), [bi("At the end, like Mongolian", "Төгсгөлд, монгол хэл шиг"), bi("At the start", "Эхэнд"), bi("After the subject, like English", "Эзэн биеийн дараа, англи хэл шиг")], 0),
      q("wk2", bi("The Korean alphabet is called…", "Солонгос цагаан толгойг… гэдэг"), [bi("Hangul", "Хангыл"), bi("Pinyin", "Пиньинь"), bi("Kanji", "Канжи")], 0),
    ]),
  },
);

const hangulVowels: Lesson = lesson(
  "hangul-vowels",
  bi("Hangul: the vowels", "Хангыл: эгшиг"),
  bi("King Sejong's alphabet, and how letters stack into syllables.", "Сэжун хааны цагаан толгой, үсгүүд үе болж хэрхэн нийлдэг вэ."),
  {
    minutes: 14,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "Hangul (한글) was created in 1443 by King Sejong so that everyone, not only scholars, could read and write. Its letters are grouped into syllable blocks: 한 = ㅎ (h) + ㅏ (a) + ㄴ (n). Every block starts with a consonant; if a syllable begins with a vowel, a silent ㅇ fills the first place: 아 (a), 오 (o).\n\nVowels are built from a long line and short strokes. Adding a second stroke adds a “y” sound: ㅏ a → ㅑ ya.",
          "Хангыл (한글)-ийг 1443 онд Сэжун хаан эрдэмтэд төдийгүй хүн бүр уншиж, бичиж чаддаг болгох зорилгоор зохиосон. Үсгүүд үе болж блок үүсгэнэ: 한 = ㅎ (х) + ㅏ (а) + ㄴ (н). Блок бүр гийгүүлэгчээр эхэлдэг; үе эгшгээр эхэлбэл эхний байрыг дуугүй ㅇ эзэлнэ: 아 (а), 오 (о).\n\nЭгшиг нь урт зураас, богино зураасаас бүтдэг. Хоёр дахь богино зураас нэмбэл «й» авиа нэмэгдэнэ: ㅏ а → ㅑ я.",
        ),
      ),
      {
        type: "letters",
        title: bi("The basic vowels", "Үндсэн эгшгүүд"),
        items: [
          { letter: "ㅏ 아", latin: "а" },
          { letter: "ㅑ 야", latin: "я" },
          { letter: "ㅓ 어", latin: "о", hint: bi("open о, close to Mongolian о", "задгай о, монгол о-той ойролцоо") },
          { letter: "ㅕ 여", latin: "ё" },
          { letter: "ㅗ 오", latin: "о", hint: bi("rounded, close to Mongolian ө/о", "дугуй уруултай, монгол ө/о-той ойролцоо") },
          { letter: "ㅛ 요", latin: "ё" },
          { letter: "ㅜ 우", latin: "у" },
          { letter: "ㅠ 유", latin: "ю" },
          { letter: "ㅡ 으", latin: "ы", hint: bi("lips flat, like ы", "уруул тэгш, ы шиг") },
          { letter: "ㅣ 이", latin: "и" },
          { letter: "ㅐ 애", latin: "э" },
          { letter: "ㅔ 에", latin: "э" },
        ],
      },
    ],
    vocabulary: [w("아이", "аи", "child", "хүүхэд"), w("오이", "ои", "cucumber", "өргөст хэмх"), w("우유", "ую", "milk", "сүү"), w("이", "и", "two; tooth", "хоёр; шүд")],
    quiz: quiz([
      q("hv1", bi("Who created Hangul?", "Хангылыг хэн зохиосон бэ?"), [bi("King Sejong", "Сэжун хаан"), bi("Chinggis Khaan", "Чингис хаан"), bi("Confucius", "Күнз")], 0),
      q("hv2", bi("In 아, what does ㅇ do?", "아-д ㅇ ямар үүрэгтэй вэ?"), [bi("It's silent, filling the first place", "Дуугүй, эхний байрыг эзэлнэ"), bi("It sounds like “ng” here", "Энд «нг» гэж дуудагдана"), bi("It means “not”", "«Үгүй» гэсэн утгатай")], 0),
      q("hv3", bi("ㅑ is read…", "ㅑ-г… гэж уншина"), [bi("я", "я"), bi("а", "а"), bi("ю", "ю")], 0),
    ]),
  },
);

const hangulConsonants: Lesson = lesson(
  "hangul-consonants",
  bi("Hangul: the consonants", "Хангыл: гийгүүлэгч"),
  bi("Fourteen basic consonants, and reading your first words.", "Арван дөрвөн үндсэн гийгүүлэгч, анхны үгсээ унших."),
  {
    minutes: 15,
    free: true,
    blocks: [
      text(
        null,
        bi(
          "The consonant shapes show the mouth: ㄱ (g/k) is the tongue touching the back of the mouth, ㄴ (n) the tongue behind the teeth, ㅁ (m) the closed lips. Some sound softer at the start of a word and stronger in the middle: ㄱ is between к and г, ㄷ between т and д, ㅂ between п and б.\n\nNow try reading: 나무 (na-mu, tree), 바다 (ba-da, sea), 사랑 (sa-rang, love), 김치 (kim-chi).",
          "Гийгүүлэгчийн хэлбэр нь амны байрлалыг харуулна: ㄱ (г/к) хэл тагнайн арын хэсэгт хүрсэн, ㄴ (н) хэл шүдний ард, ㅁ (м) аньсан уруул. Зарим нь үгийн эхэнд зөөлөн, дунд нь чанга сонсогдоно: ㄱ нь к, г хоёрын дунд, ㄷ нь т, д хоёрын дунд, ㅂ нь п, б хоёрын дунд.\n\nОдоо уншаад үзээрэй: 나무 (на-му, мод), 바다 (ба-да, тэнгис), 사랑 (са-ран, хайр), 김치 (ким-чи).",
        ),
      ),
      {
        type: "letters",
        title: bi("The basic consonants", "Үндсэн гийгүүлэгч"),
        items: [
          { letter: "ㄱ", latin: "г / к" },
          { letter: "ㄴ", latin: "н" },
          { letter: "ㄷ", latin: "д / т" },
          { letter: "ㄹ", latin: "р / л" },
          { letter: "ㅁ", latin: "м" },
          { letter: "ㅂ", latin: "б / п" },
          { letter: "ㅅ", latin: "с" },
          { letter: "ㅇ", latin: "— / н(г)", hint: bi("silent at the start, “ng” at the end", "эхэнд дуугүй, төгсгөлд «нг»") },
          { letter: "ㅈ", latin: "ж / ч" },
          { letter: "ㅊ", latin: "ч", hint: bi("with a puff of air", "амьсгалтай") },
          { letter: "ㅋ", latin: "х(к)", hint: bi("strong к with air", "амьсгалтай чанга к") },
          { letter: "ㅌ", latin: "т", hint: bi("with a puff of air", "амьсгалтай") },
          { letter: "ㅍ", latin: "п", hint: bi("with a puff of air", "амьсгалтай") },
          { letter: "ㅎ", latin: "х" },
        ],
      },
    ],
    vocabulary: [w("나무", "наму", "tree", "мод"), w("바다", "бада", "sea", "тэнгис"), w("사랑", "саран", "love", "хайр"), w("김치", "кимчи", "kimchi", "кимчи")],
    quiz: quiz([
      q("hc1", bi("ㅁ sounds like…", "ㅁ ямар авиа вэ?"), [bi("м", "м"), bi("н", "н"), bi("б", "б")], 0),
      q("hc2", bi("Read: 바다", "Уншаарай: 바다"), [bi("бада (sea)", "бада (тэнгис)"), bi("наму (tree)", "наму (мод)"), bi("саран (love)", "саран (хайр)")], 0),
    ]),
  },
);

const annyeong: Lesson = lesson(
  "annyeonghaseyo",
  bi("Hello and goodbye", "Мэндлэх, салах"),
  bi("안녕하세요, and the two ways to say goodbye.", "안녕하세요 ба баяртай гэх хоёр арга."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "안녕하세요 (annyeonghaseyo, “are you at peace?”) is hello at any time of day, usually with a small bow. Between close friends of the same age: 안녕 (annyeong).\n\nKorean has two goodbyes, depending on who is leaving. If the other person leaves: 안녕히 가세요 (go in peace). If you leave and they stay: 안녕히 계세요 (stay in peace).",
          "안녕하세요 (аннёнхасэё, «амар байна уу?») бол өдрийн аль ч цагт хэлэх мэндчилгээ, ихэвчлэн бага зэрэг бөхийнө. Үе тэнгийн дотны найзуудын хооронд: 안녕 (аннён).\n\nСолонгос хэлэнд хэн явж байгаагаас хамаарч хоёр өөр «баяртай» бий. Нөгөө хүн явж байвал: 안녕히 가세요 (амар сайн яваарай). Та явж, нөгөө хүн үлдэж байвал: 안녕히 계세요 (амар сайн сууж байгаарай).",
        ),
      ),
      note(bi("Mongolian has the same idea: сайн яваарай for the one leaving, сайн сууж байгаарай for the one staying.", "Монгол хэлэнд ч ийм санаа бий: явж буй хүнд «сайн яваарай», үлдэж буй хүнд «сайн сууж байгаарай».")),
    ],
    vocabulary: [w("안녕하세요", "аннёнхасэё", "hello", "сайн байна уу"), w("안녕", "аннён", "hi / bye (friends)", "сайн уу / баяртай (найзууд)"), w("안녕히 가세요", "аннёнхи гасэё", "goodbye (to the one leaving)", "сайн яваарай"), w("안녕히 계세요", "аннёнхи гесэё", "goodbye (to the one staying)", "сайн сууж байгаарай")],
    examples: [ex("선생님, 안녕하세요!", "сонсэнним, аннёнхасэё!", "Багшаа, сайн байна уу!")],
    quiz: quiz([
      q("ak1", bi("You leave a shop; the shopkeeper stays. You say…", "Та дэлгүүрээс гарч байна, худалдагч үлдэнэ. Та…"), [bi("안녕히 계세요", "안녕히 계세요"), bi("안녕히 가세요", "안녕히 가세요")], 0),
      q("ak2", bi("The safe “hello” for anyone is…", "Хэнд ч хэлж болох «сайн байна уу» нь…"), [bi("안녕하세요", "안녕하세요"), bi("안녕", "안녕")], 0),
    ]),
  },
);

const introduceKo: Lesson = lesson(
  "introducing-yourself-in-korean",
  bi("Introducing yourself", "Өөрийгөө танилцуулах"),
  bi("저는 … 입니다, and the topic marker 은/는.", "저는 … 입니다, сэдвийн нөхцөл 은/는."),
  {
    minutes: 14,
    blocks: [
      text(
        null,
        bi(
          "저는 바트입니다 (jeoneun Bat-imnida): I am Bat. 저 is a polite “I”; the ending 는 marks the topic (“as for me”); 입니다 is a formal “am/is”. In daily speech, 이에요/예요 is softer: 저는 학생이에요 (I'm a student), 저는 의사예요 (I'm a doctor) — 예요 after a vowel.\n\nNationality: 몽골 사람 (Mongolian person). Ask: 이름이 뭐예요? (what is your name?). When you meet: 만나서 반갑습니다 (nice to meet you).",
          "저는 바트입니다 (жонын Бат-имнида): би Бат. 저 бол хүндэтгэлийн «би»; 는 нөхцөл сэдвийг заана («миний хувьд»); 입니다 бол албан ёсны «мөн, байна». Өдөр тутмын ярианд 이에요/예요 илүү зөөлөн: 저는 학생이에요 (би оюутан), 저는 의사예요 (би эмч) — эгшгийн дараа 예요.\n\nҮндэс угсаа: 몽골 사람 (монгол хүн). Асуухдаа: 이름이 뭐예요? (таны нэр хэн бэ?). Танилцахдаа: 만나서 반갑습니다 (танилцсандаа баяртай байна).",
        ),
      ),
    ],
    vocabulary: [w("저", "жо", "I (polite)", "би (хүндэтгэлтэй)"), w("이름", "ирым", "name", "нэр"), w("사람", "сарам", "person", "хүн"), w("학생", "хагсэн", "student", "оюутан"), w("선생님", "сонсэнним", "teacher", "багш"), w("회사원", "хвэсавон", "office worker", "компанийн ажилтан"), w("만나서 반갑습니다", "маннасо бангабсымнида", "nice to meet you", "танилцсандаа баяртай байна")],
    examples: [ex("저는 몽골 사람이에요.", "жонын монгол сарамиэё.", "Би монгол хүн."), ex("이름이 뭐예요? — 아누예요.", "ирыми мвоэё? — Ануэё.", "Таны нэр хэн бэ? — Ану.")],
    quiz: quiz([
      q("ik1", bi("“I am a student.”", "«Би оюутан.»"), [bi("저는 학생이에요.", "저는 학생이에요."), bi("학생 저는 이에요.", "학생 저는 이에요."), bi("저는 이에요 학생.", "저는 이에요 학생.")], 0),
      q("ik2", bi("만나서 반갑습니다 means…", "만나서 반갑습니다 гэдэг нь…"), [bi("nice to meet you", "танилцсандаа баяртай байна"), bi("goodbye", "баяртай"), bi("thank you", "баярлалаа")], 0),
    ]),
  },
);

const thanksKo: Lesson = lesson(
  "thank-you-and-sorry-in-korean",
  bi("Thank you, sorry, yes and no", "Баярлалаа, уучлаарай, тийм, үгүй"),
  bi("감사합니다, 죄송합니다, 네 and 아니요.", "감사합니다, 죄송합니다, 네, 아니요."),
  {
    minutes: 11,
    blocks: [
      text(
        null,
        bi(
          "Thank you: 감사합니다 (formal) or 고맙습니다; with friends 고마워. Sorry: 죄송합니다 (formal) or 미안해요. The answer to both is often 괜찮아요 (it's okay).\n\nYes is 네 (ne) and no is 아니요 (aniyo). Be careful: 네 sounds like “no” to some foreigners, but it means yes!",
          "Баярлалаа: 감사합니다 (албан ёсны) эсвэл 고맙습니다; найзуудтай 고마워. Уучлаарай: 죄송합니다 (албан ёсны) эсвэл 미안해요. Хоёулангийнх нь хариу ихэвчлэн 괜찮아요 (зүгээр ээ).\n\nТийм нь 네 (нэ), үгүй нь 아니요 (анио). Анхаараарай: 네 зарим гадаад хүнд «no» шиг сонсогдох ч «тийм» гэсэн утгатай!",
        ),
      ),
    ],
    vocabulary: [w("감사합니다", "гамсахамнида", "thank you (formal)", "баярлалаа (албан)"), w("고맙습니다", "гомабсымнида", "thank you", "баярлалаа"), w("죄송합니다", "жвэсонхамнида", "I'm sorry (formal)", "уучлаарай (албан)"), w("괜찮아요", "гвэнчанаё", "it's okay", "зүгээр ээ"), w("네", "нэ", "yes", "тийм"), w("아니요", "анио", "no", "үгүй")],
    quiz: quiz([
      q("tk1", bi("네 means…", "네 гэдэг нь…"), [bi("yes", "тийм"), bi("no", "үгүй"), bi("sorry", "уучлаарай")], 0),
      q("tk2", bi("Someone says 죄송합니다. You can answer…", "Хэн нэгэн 죄송합니다 гэвэл…"), [bi("괜찮아요", "괜찮아요"), bi("안녕하세요", "안녕하세요"), bi("네", "네")], 0),
    ]),
  },
);

const numbersKo: Lesson = lesson(
  "two-number-systems",
  bi("Two number systems", "Хоёр төрлийн тоо"),
  bi("Sino-Korean 일, 이, 삼 and native 하나, 둘, 셋.", "Хятад гаралтай 일, 이, 삼, уугуул 하나, 둘, 셋."),
  {
    minutes: 15,
    blocks: [
      text(
        null,
        bi(
          "Korean has two sets of numbers. Sino-Korean numbers (from Chinese) are used for money, dates, phone numbers and minutes: 일 1, 이 2, 삼 3, 사 4, 오 5, 육 6, 칠 7, 팔 8, 구 9, 십 10, 백 100, 천 1,000, 만 10,000. They build like Mongolian: 이십오 (two-ten-five) = 25.\n\nNative Korean numbers are used for counting things, age and hours: 하나 1, 둘 2, 셋 3, 넷 4, 다섯 5, 여섯 6, 일곱 7, 여덟 8, 아홉 9, 열 10.\n\nMoney: 만 원 is 10,000 won. Age: 스무 살 (20 years old).",
          "Солонгос хэлэнд хоёр төрлийн тоо бий. Хятад гаралтай тоог мөнгө, огноо, утасны дугаар, минутад хэрэглэнэ: 일 1, 이 2, 삼 3, 사 4, 오 5, 육 6, 칠 7, 팔 8, 구 9, 십 10, 백 100, 천 1000, 만 10000. Монгол хэл шиг бүтнэ: 이십오 (хоёр-арав-тав) = 25.\n\nУугуул солонгос тоог зүйл тоолох, нас, цагт хэрэглэнэ: 하나 1, 둘 2, 셋 3, 넷 4, 다섯 5, 여섯 6, 일곱 7, 여덟 8, 아홉 9, 열 10.\n\nМөнгө: 만 원 нь 10000 вон. Нас: 스무 살 (20 настай).",
        ),
      ),
      note(bi("Korean has a word for 10,000 (만), like Mongolian түм. So 50,000 is 오만 (five 만).", "Солонгос хэлэнд монгол «түм» шиг 10000-ийг илэрхийлэх 만 гэдэг үг бий. Тиймээс 50000 нь 오만 (таван түм).")),
    ],
    vocabulary: [w("일, 이, 삼", "ил, и, сам", "1, 2, 3 (Sino-Korean)", "1, 2, 3 (хятад гаралтай)"), w("하나, 둘, 셋", "хана, дул, сэт", "1, 2, 3 (native)", "1, 2, 3 (уугуул)"), w("원", "вон", "won (currency)", "вон (мөнгөн тэмдэгт)"), w("만", "ман", "ten thousand", "арван мянга, түм"), w("살", "сал", "years old", "нас")],
    examples: [ex("몇 살이에요? — 스물다섯 살이에요.", "мёт сариэё? — сымулдасот сариэё.", "Хэдэн настай вэ? — Хорин таван настай.")],
    quiz: quiz([
      q("nk1", bi("Which system is used for money?", "Мөнгөнд аль тоог хэрэглэдэг вэ?"), [bi("Sino-Korean (일, 이, 삼)", "Хятад гаралтай (일, 이, 삼)"), bi("Native (하나, 둘, 셋)", "Уугуул (하나, 둘, 셋)")], 0),
      q("nk2", bi("만 is…", "만 бол…"), [bi("10,000", "10000"), bi("1,000", "1000"), bi("100", "100")], 0),
    ]),
  },
);

const timeKo: Lesson = lesson(
  "time-and-days-in-korean",
  bi("Time, days and months", "Цаг, гараг, сар"),
  bi("Hours with native numbers, minutes with Sino-Korean.", "Цагийг уугуул, минутыг хятад гаралтай тоогоор."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Time mixes both systems: hours use native numbers + 시, minutes use Sino-Korean + 분. 세 시 십 분 = 3:10, 두 시 반 = 2:30 (반 = half). 오전 is am, 오후 pm. Ask: 지금 몇 시예요? (what time is it now?).\n\nMonths are numbered, like Mongolian: 일월 (January), 이월… 십이월. Two are irregular: June is 유월, October 시월. Days: 월요일 Monday, 화요일 Tuesday, 수요일 Wednesday, 목요일 Thursday, 금요일 Friday, 토요일 Saturday, 일요일 Sunday.",
          "Цагт хоёр төрлийн тоог хольж хэрэглэнэ: цаг нь уугуул тоо + 시, минут нь хятад гаралтай тоо + 분. 세 시 십 분 = 3:10, 두 시 반 = 2:30 (반 = хагас). 오전 үдээс өмнө, 오후 үдээс хойш. Асуухдаа: 지금 몇 시예요? (одоо хэдэн цаг болж байна?).\n\nСарыг монгол хэлтэй адил дугаарлана: 일월 (1-р сар), 이월… 십이월. Хоёр нь өөр: 6-р сар 유월, 10-р сар 시월. Гарагууд: 월요일 Даваа, 화요일 Мягмар, 수요일 Лхагва, 목요일 Пүрэв, 금요일 Баасан, 토요일 Бямба, 일요일 Ням.",
        ),
      ),
    ],
    vocabulary: [w("시", "ши", "o'clock", "цаг"), w("분", "бун", "minute", "минут"), w("지금", "жигым", "now", "одоо"), w("오늘", "онул", "today", "өнөөдөр"), w("내일", "нэил", "tomorrow", "маргааш"), w("월요일", "воръёил", "Monday", "Даваа"), w("주말", "жумал", "weekend", "амралтын өдөр")],
    examples: [ex("지금 몇 시예요? — 세 시 반이에요.", "жигым мёт шиэё? — сэ ши банийэё.", "Одоо хэдэн цаг болж байна? — Гурван цаг хагас."), ex("오늘은 금요일이에요.", "онырын гымёилиэё.", "Өнөөдөр Баасан гараг.")],
    quiz: quiz([
      q("tk3", bi("Hours use which numbers?", "Цагт ямар тоо хэрэглэдэг вэ?"), [bi("Native (하나, 둘…)", "Уугуул (하나, 둘…)"), bi("Sino-Korean (일, 이…)", "Хятад гаралтай (일, 이…)")], 0),
      q("tk4", bi("일요일 is…", "일요일 бол…"), [bi("Sunday", "Ням"), bi("Monday", "Даваа"), bi("January", "1-р сар")], 0),
    ]),
  },
);

const particles: Lesson = lesson(
  "particles-and-verbs",
  bi("Particles and polite verbs", "Нөхцөл ба хүндэтгэлийн үйл үг"),
  bi("은/는, 이/가, 을/를, and the -요 ending: grammar that feels like Mongolian.", "은/는, 이/가, 을/를, -요 нөхцөл: монгол хэлтэй төстэй дүрэм."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Word order and particles", "Үгийн дараалал ба нөхцөл"),
        bi(
          "Korean order is subject → object → verb, exactly like Mongolian: 저는 밥을 먹어요 = Би будаа иднэ.\n\nSmall particles after a word show its role, like our case endings. Each has two forms, after a consonant or a vowel:\n은/는 topic (“as for…”): 저는\n이/가 subject: 비가 와요 (rain comes = it's raining)\n을/를 object (like -ыг/-ийг): 밥을, 커피를\n에 place or time (like -д/-т): 학교에 가요 (I go to school)",
          "Солонгос хэлний дараалал эзэн → тусагдахуун → үйл үг, яг монгол хэл шиг: 저는 밥을 먹어요 = Би будаа иднэ.\n\nҮгийн араас ирэх жижиг нөхцөл тухайн үгийн үүргийг заана, манай тийн ялгал шиг. Тус бүр гийгүүлэгч эсвэл эгшгийн дараах хоёр хэлбэртэй:\n은/는 сэдэв («…-ын хувьд»): 저는\n이/가 эзэн: 비가 와요 (бороо орж байна)\n을/를 тусагдахуун (-ыг/-ийг шиг): 밥을, 커피를\n에 байр, цаг (-д/-т шиг): 학교에 가요 (би сургууль руу явна)",
        ),
      ),
      text(
        bi("The polite -요 form", "Хүндэтгэлийн -요 хэлбэр"),
        bi(
          "Verbs end in -다 in the dictionary: 가다 (to go), 먹다 (to eat). For polite speech, drop -다 and add -아요/-어요: 가다 → 가요, 먹다 → 먹어요, 하다 → 해요. The same form is a question with rising voice: 가요? (are you going?). Negative: put 안 before the verb: 안 가요 (I'm not going).",
          "Толь бичигт үйл үг -다-гаар төгсдөг: 가다 (явах), 먹다 (идэх). Хүндэтгэлтэй ярихдаа -다-г хасаж -아요/-어요 нэмнэ: 가다 → 가요, 먹다 → 먹어요, 하다 → 해요. Дуу хоолойгоо өргөвөл асуулт болно: 가요? (явах уу?). Үгүйсгэхдээ үйл үгийн өмнө 안 тавина: 안 가요 (явахгүй).",
        ),
      ),
    ],
    vocabulary: [w("먹다 → 먹어요", "могда → могоё", "to eat → eat (polite)", "идэх → иднэ"), w("가다 → 가요", "гада → гаё", "to go → go (polite)", "явах → явна"), w("하다 → 해요", "хада → хэё", "to do → do (polite)", "хийх → хийнэ"), w("마시다 → 마셔요", "машида → машёё", "to drink → drink", "уух → ууна"), w("학교", "хагё", "school", "сургууль"), w("안", "ан", "not", "үгүй, -гүй")],
    examples: [ex("저는 커피를 마셔요.", "жонын копирыл машёё.", "Би кофе уудаг."), ex("오늘 학교에 안 가요.", "онул хагёэ ан гаё.", "Өнөөдөр би сургууль руугаа явахгүй.")],
    quiz: quiz([
      q("pk1", bi("Korean word order is like…", "Солонгос хэлний үгийн дараалал… шиг"), [bi("Mongolian: verb at the end", "монгол хэл: үйл үг төгсгөлд"), bi("English: verb in the middle", "англи хэл: үйл үг дунд")], 0),
      q("pk2", bi("Which particle marks the object (like -ыг)?", "Аль нөхцөл тусагдахууныг заадаг вэ (-ыг шиг)?"), [bi("을/를", "을/를"), bi("에", "에"), bi("은/는", "은/는")], 0),
      q("pk3", bi("The polite form of 먹다 is…", "먹다-ийн хүндэтгэлийн хэлбэр…"), [bi("먹어요", "먹어요"), bi("먹다요", "먹다요"), bi("먹요", "먹요")], 0),
    ]),
  },
);

const familyKo: Lesson = lesson(
  "family-in-korean",
  bi("Family", "Гэр бүл"),
  bi("Older brother and sister depend on who is speaking.", "Ах, эгч гэх үг ярьж буй хүнээс хамаарна."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Korean, like Mongolian, separates older and younger siblings, but the word for “older” depends on whether you are a man or a woman. A man calls his older brother 형 (hyeong) and older sister 누나 (nuna); a woman calls her older brother 오빠 (oppa) and older sister 언니 (eonni). Younger siblings are 동생 (dongsaeng) for everyone.\n\nKoreans also use these words for friends a little older than them, as Mongolians say ах and эгч.",
          "Солонгос хэлэнд монгол хэлтэй адил ах, дүүг ялгадаг боловч «ах, эгч» гэх үг нь та эрэгтэй эсвэл эмэгтэй эсэхээс хамаарна. Эрэгтэй хүн ахаа 형 (хён), эгчээ 누나 (нуна) гэнэ; эмэгтэй хүн ахаа 오빠 (оппа), эгчээ 언니 (онни) гэнэ. Дүүг бүгд 동생 (дунсэн) гэдэг.\n\nМонголчууд ах, эгч гэдэгтэй адил солонгосчууд өөрөөсөө арай ах найзуудаа ч ингэж дууддаг.",
        ),
      ),
    ],
    vocabulary: [w("아버지 / 아빠", "абожи / аппа", "father / dad", "аав"), w("어머니 / 엄마", "омони / омма", "mother / mum", "ээж"), w("형", "хён", "older brother (said by a man)", "ах (эрэгтэй хүний)"), w("오빠", "оппа", "older brother (said by a woman)", "ах (эмэгтэй хүний)"), w("누나", "нуна", "older sister (said by a man)", "эгч (эрэгтэй хүний)"), w("언니", "онни", "older sister (said by a woman)", "эгч (эмэгтэй хүний)"), w("동생", "дунсэн", "younger sibling", "дүү"), w("가족", "гажог", "family", "гэр бүл")],
    examples: [ex("우리 가족은 다섯 명이에요.", "ури гажогын дасот мёнъиэё.", "Манай гэр бүл таван хүнтэй.")],
    quiz: quiz([
      q("fk1", bi("A woman calls her older brother…", "Эмэгтэй хүн ахаа… гэнэ"), [bi("오빠", "오빠"), bi("형", "형"), bi("누나", "누나")], 0),
      q("fk2", bi("동생 means…", "동생 гэдэг нь…"), [bi("younger sibling", "дүү"), bi("mother", "ээж"), bi("family", "гэр бүл")], 0),
    ]),
  },
);

const foodKo: Lesson = lesson(
  "food-and-restaurants-in-korean",
  bi("Food and restaurants", "Хоол ба зоогийн газар"),
  bi("여기요!, 주세요 and paying.", "여기요!, 주세요, төлбөр."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "주세요 (juseyo, please give) is the key word: 물 주세요 (water, please), 이거 주세요 (this one, please), 비빔밥 하나 주세요 (one bibimbap, please).\n\nTo call staff, say 여기요! (over here!) or press the bell on the table. At the end: 계산해 주세요 (the bill, please); in many places you pay at the counter by the door. Tipping is not expected in Korea.\n\nBefore eating, Koreans say 잘 먹겠습니다 (I will eat well); after, 잘 먹었습니다.",
          "주세요 (жусэё, өгөөч) бол гол үг: 물 주세요 (ус өгөөч), 이거 주세요 (үүнийг өгөөч), 비빔밥 하나 주세요 (нэг бибимбап өгөөч).\n\nАжилтан дуудахдаа 여기요! (энд!) гэх эсвэл ширээн дээрх хонхыг дарна. Төгсгөлд нь: 계산해 주세요 (тооцоо хийж өгөөч); олон газар хаалганы дэргэдэх кассанд төлдөг. Солонгост цайны мөнгө өгдөггүй.\n\nХоол идэхийн өмнө солонгосчууд 잘 먹겠습니다 (сайхан идье), идсэний дараа 잘 먹었습니다 гэдэг.",
        ),
      ),
    ],
    vocabulary: [w("밥", "бап", "rice; a meal", "будаа; хоол"), w("물", "мул", "water", "ус"), w("김치", "кимчи", "kimchi", "кимчи"), w("비빔밥", "бибимбап", "bibimbap (mixed rice)", "бибимбап (холимог будаа)"), w("주세요", "жусэё", "please give me", "өгөөч"), w("여기요", "ёгиё", "excuse me! (to staff)", "энд! (ажилтан дуудах)"), w("맛있어요", "машиссоё", "it's delicious", "амттай байна"), w("계산", "гесан", "bill, payment", "тооцоо")],
    examples: [ex("여기요! 물 좀 주세요.", "ёгиё! мул жом жусэё.", "Уучлаарай! Ус өгөөч."), ex("정말 맛있어요!", "жонмал машиссоё!", "Үнэхээр амттай байна!")],
    quiz: quiz([
      q("fo3", bi("To ask for something, add…", "Ямар нэг юм гуйхдаа… нэмнэ"), [bi("주세요", "주세요"), bi("안녕", "안녕"), bi("네", "네")], 0),
      q("fo4", bi("Is tipping expected in Korea?", "Солонгост цайны мөнгө өгөх үү?"), [bi("No", "Үгүй"), bi("Yes, 20%", "Тийм, 20%")], 0),
    ]),
  },
);

const shoppingKo: Lesson = lesson(
  "shopping-in-korean",
  bi("Shopping", "Дэлгүүр хэсэх"),
  bi("얼마예요?, won, and sizes.", "얼마예요?, вон, хэмжээ."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Ask the price: 이거 얼마예요? (how much is this?). Prices are in won (원): 만 오천 원 = 15,000 won. Too expensive: 너무 비싸요. A bit cheaper, please: 좀 깎아 주세요 (in markets only).\n\nTo try clothes on: 입어 봐도 돼요? (may I try it on?). Bigger size: 더 큰 거 있어요?",
          "Үнэ асуухдаа: 이거 얼마예요? (энэ хэд вэ?). Үнэ вон (원)-оор: 만 오천 원 = 15000 вон. Хэтэрхий үнэтэй: 너무 비싸요. Арай хямдруулаач: 좀 깎아 주세요 (зөвхөн зах дээр).\n\nХувцас өмсөж үзэх: 입어 봐도 돼요? (өмсөж үзэж болох уу?). Арай том нь: 더 큰 거 있어요?",
        ),
      ),
    ],
    vocabulary: [w("얼마예요", "олмаэё", "how much is it?", "хэд вэ?"), w("비싸요", "биссаё", "it's expensive", "үнэтэй"), w("싸요", "ссаё", "it's cheap", "хямд"), w("이거", "иго", "this (thing)", "энэ"), w("옷", "от", "clothes", "хувцас"), w("사다 → 사요", "сада → саё", "to buy", "худалдаж авах")],
    examples: [ex("이거 얼마예요? — 이만 원이에요.", "иго олмаэё? — иман вониэё.", "Энэ хэд вэ? — Хорин мянган вон.")],
    quiz: quiz([
      q("sk1", bi("이만 원 is…", "이만 원 бол…"), [bi("20,000 won", "20000 вон"), bi("2,000 won", "2000 вон"), bi("200 won", "200 вон")], 0),
      q("sk2", bi("너무 비싸요 means…", "너무 비싸요 гэдэг нь…"), [bi("too expensive", "хэтэрхий үнэтэй"), bi("very delicious", "маш амттай"), bi("I'll buy it", "авъя")], 0),
    ]),
  },
);

const dailyKo: Lesson = lesson(
  "daily-life-and-weather-in-korean",
  bi("Daily life and weather", "Өдөр тутам, цаг агаар"),
  bi("Routine verbs and 추워요, 더워요.", "Өдрийн хэвшлийн үйл үг ба 추워요, 더워요."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Routine: 일곱 시에 일어나요 (I get up at seven), 회사에 가요 (I go to the office), 공부해요 (I study), 열한 시에 자요 (I sleep at eleven). Note 에 after a time: at seven.\n\nWeather: 추워요 (it's cold), 더워요 (it's hot), 비가 와요 (it's raining), 눈이 와요 (it's snowing). Korea has four clear seasons: 봄 spring, 여름 summer, 가을 autumn, 겨울 winter.",
          "Өдрийн хэвшил: 일곱 시에 일어나요 (би долоон цагт босдог), 회사에 가요 (би компани руугаа явдаг), 공부해요 (би хичээллэдэг), 열한 시에 자요 (би арван нэгэн цагт унтдаг). Цагийн араас 에 нэмэгдэхийг анзаараарай: долоон цагт.\n\nЦаг агаар: 추워요 (хүйтэн байна), 더워요 (халуун байна), 비가 와요 (бороо орж байна), 눈이 와요 (цас орж байна). Солонгос тодорхой дөрвөн улиралтай: 봄 хавар, 여름 зун, 가을 намар, 겨울 өвөл.",
        ),
      ),
    ],
    vocabulary: [w("일어나요", "ироннаё", "get up", "босох"), w("자요", "жаё", "sleep", "унтах"), w("공부해요", "гунбухэё", "study", "хичээллэх"), w("일해요", "ирхэё", "work", "ажиллах"), w("추워요", "чувоё", "it's cold", "хүйтэн байна"), w("더워요", "довоё", "it's hot", "халуун байна"), w("날씨", "налсси", "weather", "цаг агаар")],
    examples: [ex("오늘 날씨가 추워요.", "онул налссига чувоё.", "Өнөөдөр хүйтэн байна.")],
    quiz: quiz([
      q("dk1", bi("눈이 와요 means…", "눈이 와요 гэдэг нь…"), [bi("it's snowing", "цас орж байна"), bi("it's raining", "бороо орж байна"), bi("it's hot", "халуун байна")], 0),
      q("dk2", bi("겨울 is…", "겨울 бол…"), [bi("winter", "өвөл"), bi("summer", "зун"), bi("spring", "хавар")], 0),
    ]),
  },
);

const travelKo: Lesson = lesson(
  "directions-and-transport-in-korean",
  bi("Directions and transport", "Зам, тээвэр"),
  bi("어디예요?, the subway and the airport.", "어디예요?, метро, нисэх буудал."),
  {
    minutes: 13,
    blocks: [
      text(
        null,
        bi(
          "Where is…? → … 어디예요?: 화장실 어디예요? (where is the toilet?), 지하철역 어디예요? (where is the subway station?).\n\nYou'll hear: 쭉 가세요 (go straight), 왼쪽 (left), 오른쪽 (right), 여기 (here), 저기 (over there).\n\nSeoul's subway is fast and has signs in English. Buy a T-money card at a convenience store and tap it on buses and trains. To a taxi driver: 인천공항으로 가 주세요 (to Incheon Airport, please).",
          "…хаана байдаг вэ? → … 어디예요?: 화장실 어디예요? (бие засах газар хаана байдаг вэ?), 지하철역 어디예요? (метроны буудал хаана байдаг вэ?).\n\nИйм хариулт сонсоно: 쭉 가세요 (чигээрээ яв), 왼쪽 (зүүн), 오른쪽 (баруун), 여기 (энд), 저기 (тэнд).\n\nСөүлийн метро хурдан бөгөөд англи тэмдэглэгээтэй. Дэлгүүрээс T-money карт авч, автобус, метронд уншуулна. Таксины жолоочид: 인천공항으로 가 주세요 (Инчоны нисэх буудал руу хүргэж өгөөч).",
        ),
      ),
    ],
    vocabulary: [w("어디예요", "одиэё", "where is it?", "хаана байдаг вэ?"), w("지하철", "жихачол", "subway", "метро"), w("역", "ёг", "station", "буудал"), w("공항", "гунхан", "airport", "нисэх буудал"), w("왼쪽", "вэнжог", "left", "зүүн"), w("오른쪽", "орынжог", "right", "баруун"), w("화장실", "хважаншил", "toilet", "бие засах газар")],
    examples: [ex("실례합니다, 지하철역 어디예요?", "шилехамнида, жихачолёг одиэё?", "Уучлаарай, метроны буудал хаана байдаг вэ?"), ex("쭉 가세요. 오른쪽에 있어요.", "жуг гасэё. орынжогэ иссоё.", "Чигээрээ яв. Баруун талд байгаа.")],
    quiz: quiz([
      q("tr1", bi("왼쪽 is…", "왼쪽 бол…"), [bi("left", "зүүн"), bi("right", "баруун"), bi("straight", "чигээрээ")], 0),
      q("tr2", bi("“Where is the airport?”", "«Нисэх буудал хаана байдаг вэ?»"), [bi("공항 어디예요?", "공항 어디예요?"), bi("공항 얼마예요?", "공항 얼마예요?"), bi("공항 주세요?", "공항 주세요?")], 0),
    ]),
  },
);

const reviewKo: Lesson = lesson(
  "korean-a1-review",
  bi("Course review", "Сургалтын давтлага"),
  bi("Everything from the course in one page.", "Сургалтын бүх зүйлийг нэг хуудсанд."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("The five rules to remember", "Санах ёстой таван дүрэм"),
        bi(
          "1. Hangul syllables are blocks: consonant + vowel (+ consonant).\n2. Word order is like Mongolian: the verb comes last.\n3. Particles mark roles: 은/는 topic, 이/가 subject, 을/를 object, 에 place/time.\n4. Speak politely with -요: 가요, 먹어요, 해요.\n5. Two number systems: Sino-Korean for money and dates, native for counting, age and hours.",
          "1. Хангылын үе нь блок: гийгүүлэгч + эгшиг (+ гийгүүлэгч).\n2. Үгийн дараалал монгол хэл шиг: үйл үг төгсгөлд.\n3. Нөхцөл үүргийг заана: 은/는 сэдэв, 이/가 эзэн, 을/를 тусагдахуун, 에 байр/цаг.\n4. -요-гоор хүндэтгэлтэй ярь: 가요, 먹어요, 해요.\n5. Хоёр төрлийн тоо: мөнгө, огноонд хятад гаралтай, тоолох, нас, цагт уугуул.",
        ),
      ),
      note(bi("Next step: the TOPIK exam's first level (TOPIK I) is the official proof of beginner Korean.", "Дараагийн алхам: TOPIK шалгалтын эхний түвшин (TOPIK I) бол анхан шатны солонгос хэлний албан ёсны баталгаа.")),
    ],
  },
);

const assessmentKo: Lesson = lesson(
  "korean-a1-assessment",
  bi("A1 assessment", "A1 шалгалт"),
  bi("Twelve questions across the whole course. Pass mark 70%.", "Бүх сургалтыг хамарсан арван хоёр асуулт. Тэнцэх оноо 70%."),
  {
    minutes: 20,
    blocks: [text(null, bi("Answer the twelve questions below. You need 70% to pass, and you can try as many times as you like.", "Доорх арван хоёр асуултад хариулна уу. Тэнцэхийн тулд 70% авах шаардлагатай, хэдэн ч удаа оролдож болно."))],
    quiz: {
      title: bi("A1 assessment", "A1 шалгалт"),
      passPercent: 70,
      questions: [
        q("ka1", bi("Read: 나무", "Уншаарай: 나무"), [bi("наму (tree)", "наму (мод)"), bi("бада (sea)", "бада (тэнгис)"), bi("ую (milk)", "ую (сүү)")], 0),
        q("ka2", bi("You leave a friend's home. You say…", "Найзынхаа гэрээс гарахдаа…"), [bi("안녕히 계세요", "안녕히 계세요"), bi("안녕히 가세요", "안녕히 가세요")], 0),
        q("ka3", bi("“I'm Mongolian.”", "«Би монгол хүн.»"), [bi("저는 몽골 사람이에요.", "저는 몽골 사람이에요."), bi("몽골 사람 저는.", "몽골 사람 저는."), bi("저는 이에요 몽골.", "저는 이에요 몽골.")], 0),
        q("ka4", bi("네 means…", "네 гэдэг нь…"), [bi("yes", "тийм"), bi("no", "үгүй")], 0),
        q("ka5", bi("오만 원 is…", "오만 원 бол…"), [bi("50,000 won", "50000 вон"), bi("5,000 won", "5000 вон"), bi("500 won", "500 вон")], 0),
        q("ka6", bi("Hours are counted with…", "Цагийг… тоогоор хэлнэ"), [bi("native numbers", "уугуул"), bi("Sino-Korean numbers", "хятад гаралтай")], 0),
        q("ka7", bi("“I eat rice.”", "«Би будаа иднэ.»"), [bi("저는 밥을 먹어요.", "저는 밥을 먹어요."), bi("저는 먹어요 밥을.", "저는 먹어요 밥을."), bi("밥 저 먹다.", "밥 저 먹다.")], 0),
        q("ka8", bi("“I'm not going.”", "«Би явахгүй.»"), [bi("안 가요.", "안 가요."), bi("가요 안.", "가요 안."), bi("가 안요.", "가 안요.")], 0),
        q("ka9", bi("A man calls his older sister…", "Эрэгтэй хүн эгчээ… гэнэ"), [bi("누나", "누나"), bi("언니", "언니"), bi("오빠", "오빠")], 0),
        q("ka10", bi("“Water, please.”", "«Ус өгөөч.»"), [bi("물 주세요.", "물 주세요."), bi("물 얼마예요?", "물 얼마예요?"), bi("물 어디예요?", "물 어디예요?")], 0),
        q("ka11", bi("추워요 means…", "추워요 гэдэг нь…"), [bi("it's cold", "хүйтэн байна"), bi("it's hot", "халуун байна"), bi("it's delicious", "амттай байна")], 0),
        q("ka12", bi("지하철 is…", "지하철 бол…"), [bi("the subway", "метро"), bi("the airport", "нисэх буудал"), bi("the toilet", "бие засах газар")], 0),
      ],
    },
  },
);

const modules: Module[] = [
  { slug: "welcome", number: 1, title: bi("Welcome to Korean", "Солонгос хэлэнд тавтай морил"), summary: bi("Why Korean, and how the course works.", "Яагаад солонгос хэл, сургалт хэрхэн явагдах вэ."), lessons: [whyKorean] },
  { slug: "hangul", number: 2, title: bi("Hangul", "Хангыл"), summary: bi("Read the Korean alphabet.", "Солонгос цагаан толгой унших."), lessons: [hangulVowels, hangulConsonants] },
  { slug: "greetings", number: 3, title: bi("Greetings", "Мэндчилгээ"), summary: bi("Hello, introductions and polite words.", "Мэндчилгээ, танилцах, эелдэг үгс."), lessons: [annyeong, introduceKo, thanksKo] },
  { slug: "numbers-and-time", number: 4, title: bi("Numbers and Time", "Тоо ба цаг"), summary: bi("Two number systems, time and dates.", "Хоёр төрлийн тоо, цаг, огноо."), lessons: [numbersKo, timeKo] },
  { slug: "grammar-foundations", number: 5, title: bi("Grammar Foundations", "Дүрмийн үндэс"), summary: bi("Particles and polite verbs.", "Нөхцөл ба хүндэтгэлийн үйл үг."), lessons: [particles] },
  { slug: "people-and-family", number: 6, title: bi("People and Family", "Хүмүүс ба гэр бүл"), summary: bi("Family words.", "Гэр бүлийн үгс."), lessons: [familyKo] },
  { slug: "food-and-shopping", number: 7, title: bi("Food and Shopping", "Хоол ба дэлгүүр"), summary: bi("Restaurants, prices and won.", "Зоогийн газар, үнэ, вон."), lessons: [foodKo, shoppingKo] },
  { slug: "daily-life", number: 8, title: bi("Daily Life", "Өдөр тутмын амьдрал"), summary: bi("Routine and weather.", "Хэвшил ба цаг агаар."), lessons: [dailyKo] },
  { slug: "travel", number: 9, title: bi("Travel", "Аялал"), summary: bi("Directions, subway and airport.", "Зам, метро, нисэх буудал."), lessons: [travelKo] },
  { slug: "final-assessment", number: 10, title: bi("Final Assessment", "Төгсөлтийн шалгалт"), summary: bi("Review and the A1 assessment.", "Давтлага ба A1 шалгалт."), lessons: [reviewKo, assessmentKo] },
];

export const koreanA1: Course = {
  slug: "korean-for-beginners-a1",
  category: "korean",
  subject: "ko",
  level: "A1",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Korean for Beginners — A1", "Солонгос хэлний анхан шат — A1"),
  subtitle: bi("Read Hangul, speak politely and get by in everyday Korea.", "Хангыл уншиж, хүндэтгэлтэй ярьж, Солонгост өдөр тутам харилцах."),
  description: bi(
    "A first course in Korean for Mongolian speakers, who have a head start: Korean grammar works much like Mongolian. Learn to read Hangul, greet and introduce yourself politely, use both number systems, and handle food, shopping, daily life and travel, finishing with an A1 assessment. Every word has a reading guide and you can listen to each one.",
    "Монгол хэлтэй хүмүүст зориулсан солонгос хэлний анхан шатны сургалт: солонгос хэлний дүрэм монгол хэлтэй их төстэй тул та давуу талтай эхэлнэ. Хангыл уншиж, хүндэтгэлтэйгээр мэндэлж, өөрийгөө танилцуулж, хоёр төрлийн тоог хэрэглэж, хоол, дэлгүүр, өдөр тутам, аялалд харилцаж сураад A1 шалгалтаар төгсөнө. Үг бүр дуудлагын заавартай бөгөөд бүгдийг нь сонсож болно.",
  ),
  image: "/images/korean/seoul-han-river.jpg",
  imageAlt: bi("Seoul and the Han River", "Сөүл ба Хан мөрөн"),
  teachingLanguages: ["mn", "en"],
  instructor: null,
  outcomes: [
    bi("Read and write Hangul", "Хангыл уншиж, бичих"),
    bi("Greet people and introduce yourself politely", "Хүндэтгэлтэйгээр мэндэлж, өөрийгөө танилцуулах"),
    bi("Use particles and the polite -요 form", "Нөхцөл болон хүндэтгэлийн -요 хэлбэрийг хэрэглэх"),
    bi("Order food, shop and get around Seoul", "Хоол захиалах, дэлгүүр хэсэх, Сөүлд зорчих"),
  ],
  // Owner's choice (2026-12-02): same price as the other beginner courses.
  price: { usd: 39, mnt: 135000 },
  modules,
};

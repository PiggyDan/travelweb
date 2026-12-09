import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Korean — C2 (Mastery), modules 5–6, for Mongolian speakers. DRAFT until reviewed by a Korean teacher. Reading = Mongolian Cyrillic guide.
   Dialect forms are simplified for learners; real usage varies by town and generation. */

/* ───────────── Module 5: Regional varieties ───────────── */

const m5 = [
  L(
    "kc2-standard-and-dialects",
    ["Standard Korean and the dialect map", "Стандарт солонгос хэл ба аялгууны газрын зураг"],
    ["Know what 표준어 is and the main dialect regions.", "표준어 гэж юу болох, аялгууны гол бүсүүдийг мэдэх."],
    25,
    [
      T(
        "What counts as standard",
        "Юуг стандарт гэж үздэг вэ",
        "표준어 is officially defined as “the modern speech that educated people in Seoul generally use” (교양 있는 사람들이 두루 쓰는 현대 서울말). It is the language of schools, news and this course.\n\nMain dialect (방언, 사투리) regions in South Korea:\n• 경기 / 서울 (central) — the base of the standard\n• 강원도 — mountains in the east\n• 충청도 — south of Seoul, known for a slow, gentle tone\n• 전라도 — south-west, rich in expressive words\n• 경상도 — south-east (Busan, Daegu), with pitch accent\n• 제주도 — so different that UNESCO lists 제주어 as a critically endangered language.\nNorth Korea's standard (문화어) is based on Pyongyang speech.",
        "표준어 нь албан ёсоор «боловсролтой хүмүүсийн өргөн хэрэглэдэг өнөөгийн Сөүлийн яриа» (교양 있는 사람들이 두루 쓰는 현대 서울말) гэж тодорхойлогддог. Энэ бол сургууль, мэдээ, энэ курсийн хэл.\n\nӨмнөд Солонгосын аялгууны (방언, 사투리) гол бүсүүд:\n• 경기 / 서울 (төв) — стандартын суурь\n• 강원도 — зүүн хэсгийн уулс\n• 충청도 — Сөүлээс урагш, удаан, зөөлөн өнгөөрөө алдартай\n• 전라도 — баруун өмнөд, уран илэрхийлэлтэй үгсээр баялаг\n• 경상도 — зүүн өмнөд (Пусан, Тэгү), өнгө аясны өргөлттэй\n• 제주도 — маш их ялгаатай тул ЮНЕСКО 제주어-г устаж үгүй болох аюулд орсон хэл гэж бүртгэсэн.\nХойд Солонгосын стандарт (문화어) Пхеньяны ярианд суурилдаг.",
      ),
      T(
        "Attitudes to dialects",
        "Аялгууны тухай хандлага",
        "Dialects were once seen as “uneducated”, and many people from the provinces switched to Seoul speech at work. Today attitudes have changed: dramas and films (응답하라 1994, 동백꽃 필 무렵) made dialects charming, and regions promote them as cultural heritage.\nUseful verbs: 사투리를 쓰다 (to speak in dialect), 억양이 강하다 (to have a strong accent), 표준어를 구사하다 (to speak standard Korean fluently).\nAs a learner, aim to understand dialects; speak standard Korean unless you live in the region and people enjoy hearing you try.",
        "Нэгэн цагт аялгууг «боловсролгүй» гэж үздэг байсан тул хөдөөнөөс ирсэн олон хүн ажил дээрээ Сөүлийн ярианд шилждэг байв. Өнөөдөр хандлага өөрчлөгдсөн: драм, кино (응답하라 1994, 동백꽃 필 무렵) аялгууг сэтгэл татам болгож, бүс нутгууд соёлын өв болгон сурталчилдаг.\nХэрэгтэй үйл үг: 사투리를 쓰다 (аялгуугаар ярих), 억양이 강하다 (аялга хүчтэй), 표준어를 구사하다 (стандарт хэлээр чөлөөтэй ярих).\nСуралцагч та аялгууг ойлгохыг зорь; тухайн бүсэд амьдардаг, хүмүүс таны оролдлогод баярладаг бол л аялгуугаар ярь.",
      ),
      N("Mongolia also has regional speech: Khalkha (the standard), Oirat in the west, Buryat in the north, and Inner Mongolian varieties. The social attitudes are often similar.", "Монголд ч бүс нутгийн аялгуу бий: Халх (стандарт), баруунд Ойрад, хойд зүгт Буриад, Өвөр Монголын аялгуунууд. Нийгмийн хандлага ихэвчлэн ижил."),
    ],
    [
      ["표준어", "пхёджуно", "standard language", "стандарт хэл"],
      ["사투리", "сатхури", "dialect (everyday word)", "аялгуу"],
      ["방언", "панон", "dialect (academic word)", "нутгийн аялгуу"],
      ["억양", "огян", "intonation, accent", "аялга, өнгө"],
      ["구사하다", "кусахада", "to command (a language)", "чөлөөтэй эзэмших"],
      ["소멸 위기", "сомёль виги", "danger of extinction", "устах аюул"],
    ],
    [
      ["그는 부산 출신이라 경상도 억양이 강하다.", "кынын пусан чхульщинира кёнсандо огяни канхада", "Тэр Пусанаас гаралтай тул Кёнсандогийн аялга нь хүчтэй."],
      ["회사에서는 표준어를 쓰지만 집에서는 사투리를 쓴다.", "хвесаесонын пхёджунорыль ссыджиман чибесонын сатхурирыль ссында", "Ажил дээрээ стандарт хэлээр, гэртээ аялгуугаар ярьдаг."],
      ["제주어는 소멸 위기에 처한 언어로 지정되었다.", "чеджуонын сомёль вигие чхохан оноро чиджондвеотта", "Жэжү хэл устах аюулд орсон хэл гэж бүртгэгдсэн."],
    ],
    [
      ["표준어 is based on…", "표준어 юунд суурилдаг вэ?", ["the speech of educated people in Seoul", "Busan speech", "Pyongyang speech", "Jeju speech"], 0],
      ["Which variety does UNESCO list as critically endangered?", "ЮНЕСКО аль аялгууг устах аюулд орсон гэж бүртгэсэн бэ?", ["제주어", "서울말", "경상도 사투리", "문화어"], 0],
      ["억양이 강하다 means…", "억양이 강하다 гэдэг нь…", ["to have a strong accent", "to be strong", "to speak loudly", "to be angry"], 0],
      ["North Korea's standard is called…", "Хойд Солонгосын стандартыг юу гэдэг вэ?", ["문화어", "표준어", "방언", "제주어"], 0],
    ],
  ),
  L(
    "kc2-gyeongsang",
    ["Gyeongsang dialect (Busan, Daegu)", "Кёнсан аялгуу (Пусан, Тэгү)"],
    ["Understand the sounds, questions and key words of south-eastern Korean.", "Зүүн өмнөд солонгосын авиа, асуулт, гол үгсийг ойлгох."],
    25,
    [
      T(
        "Sounds and questions",
        "Авиа ба асуулт",
        "Gyeongsang speech has pitch accent: the same syllables can differ by high and low tone, and it sounds strong and fast to outsiders. Typical features:\n• ㅓ and ㅡ often merge, and ㅆ and ㅅ are not always distinguished (쌀 → 살).\n• Two question endings: -나 for yes/no questions, -노 for wh-questions.\n  밥 뭇나? (밥 먹었니? — Did you eat?)\n  뭐 하노? (뭐 하니? — What are you doing?)\n  어디 가노? (Where are you going?)\n• -예 is the polite ending: 아니라예, 맞습니더 (맞습니다).\n• 와? = 왜? (why?), 머라카노? = 뭐라고 하니? (what are you saying?).",
        "Кёнсан яриа өнгө аясны өргөлттэй: ижил үеүд өндөр, нам аялгаар ялгагдаж, гадны хүнд хүчтэй, хурдан сонсогдоно. Онцлог:\n• ㅓ, ㅡ ихэвчлэн нийлж, ㅆ, ㅅ-ийг үргэлж ялгадаггүй (쌀 → 살).\n• Хоёр асуултын төгсгөл: тийм/үгүй асуултад -나, асуух үгтэй асуултад -노.\n  밥 뭇나? (밥 먹었니? — Хоол идсэн үү?)\n  뭐 하노? (뭐 하니? — Юу хийж байна?)\n  어디 가노? (Хаашаа явж байна?)\n• -예 нь эелдэг төгсгөл: 아니라예, 맞습니더 (맞습니다).\n• 와? = 왜? (яагаад?), 머라카노? = 뭐라고 하니? (юу гэж байна?).",
      ),
      T(
        "Key words",
        "Гол үгс",
        "• 단디 = 단단히 (properly, carefully): 단디 해라!\n• 억수로 = 매우 (very): 억수로 덥다.\n• 아이다 = 아니다: 그거 아이다.\n• 마 = an interjection like “hey” or “just”: 마, 됐다 (Just forget it).\n• 가가 가가? = 그 아이가 그 아이니? (Is that kid that kid?) — a famous example of how much one syllable can do.\n• 내 = 나 (I), 니 = 너 (you).\nBusan speech is often described as 무뚝뚝하다 (blunt, unexpressive) but warm underneath, a stereotype used in many dramas.",
        "• 단디 = 단단히 (сайн, нямбай): 단디 해라!\n• 억수로 = 매우 (маш): 억수로 덥다.\n• 아이다 = 아니다: 그거 아이다.\n• 마 = «хөөе», «зүгээр» гэх мэт аялга үг: 마, 됐다 (Зүгээр, болиод бай).\n• 가가 가가? = 그 아이가 그 아이니? (Тэр хүүхэд тэр хүүхэд мөн үү?) — нэг үе хэр их зүйл хийж чаддагийн алдартай жишээ.\n• 내 = 나 (би), 니 = 너 (чи).\nПусаны яриаг ихэвчлэн 무뚝뚝하다 (хуурай, сэтгэлээ илэрхийлдэггүй) ч дотроо дулаан гэж дүрсэлдэг нь олон драмд хэрэглэгддэг хэвшмэл дүр.",
      ),
      N("Busan has a large community of Mongolian workers and students — you are likely to hear Gyeongsang speech there every day.", "Пусанд монгол ажилчид, оюутнуудын том нийгэмлэг бий — тэнд Кёнсан аялгууг өдөр бүр сонсох магадлалтай."),
    ],
    [
      ["단디", "танди", "properly, carefully (dialect)", "нямбай (аялгуу)"],
      ["억수로", "оксуро", "very (dialect)", "маш (аялгуу)"],
      ["아이다", "аида", "it isn't (dialect)", "биш (аялгуу)"],
      ["무뚝뚝하다", "мутуктукхада", "to be blunt, curt", "хуурай, ширүүн"],
      ["성조", "сонджо", "tone, pitch accent", "өнгө аяс"],
      ["머라카노", "моракхано", "what are you saying? (dialect)", "юу гэж байна? (аялгуу)"],
    ],
    [
      ["밥 뭇나? — 어, 뭇다.", "пап мунна? — о, мутта", "Хоол идсэн үү? — Тийм, идсэн."],
      ["니 지금 뭐 하노?", "ни чигым мо хано", "Чи одоо юу хийж байна?"],
      ["오늘 억수로 덥다. 물 단디 챙기래이.", "оныль оксуро топта. муль танди чхэнгирэи", "Өнөөдөр их халуун байна. Усаа сайн аваарай."],
    ],
    [
      ["In Gyeongsang dialect, 뭐 하노? uses -노 because…", "Кёнсан аялгуунд 뭐 하노? яагаад -노 хэрэглэдэг вэ?", ["it is a wh-question", "it is a yes/no question", "it is past tense", "it is polite"], 0],
      ["밥 뭇나? means…", "밥 뭇나? гэдэг нь…", ["Did you eat?", "What did you eat?", "Don't eat!", "Rice is expensive."], 0],
      ["억수로 means…", "억수로 гэдэг нь…", ["very", "rain", "angry", "slowly"], 0],
      ["가가 가가? means…", "가가 가가? гэдэг нь…", ["Is that kid that kid?", "Go, go!", "Is it expensive?", "Where is the shop?"], 0],
    ],
  ),
  L(
    "kc2-jeolla-chungcheong",
    ["Jeolla and Chungcheong dialects", "Жолла ба Чхунчхон аялгуу"],
    ["Recognise the endings and famous words of the south-west and centre.", "Баруун өмнөд ба төвийн төгсгөл, алдартай үгсийг таних."],
    25,
    [
      T(
        "Jeolla (전라도)",
        "Жолла (전라도)",
        "Jeolla speech is famous for being expressive and musical, and it is linked to 판소리.\n• -잉 at the end softens or asks for agreement: 밥 먹었어잉?\n• -당께 / -랑께 = I'm telling you: 내가 했당께!\n• -지라 / -지라우 = polite ending: 그렇지라.\n• 허벌나게 = very: 허벌나게 맛있네.\n• 거시기 = “thingy, whatsit” — a famous all-purpose word for anything you can't name: 거시기 좀 갖다 줘.\n• 겁나게 = very (lit. scarily): 겁나게 좋아부러.\n• -부러 / -버려 = completion with feeling: 다 먹어부렀어.",
        "Жолла яриа уран илэрхийлэлтэй, хөгжимлөг гэдгээрээ алдартай бөгөөд 판소리-той холбоотой.\n• Төгсгөлийн -잉 зөөлрүүлэх эсвэл зөвшөөрөл хүсэх: 밥 먹었어잉?\n• -당께 / -랑께 = гэж би хэлж байна: 내가 했당께! (Би хийсэн гэж байна!)\n• -지라 / -지라우 = эелдэг төгсгөл: 그렇지라.\n• 허벌나게 = маш: 허벌나게 맛있네.\n• 거시기 = «тэр юмаа, нөгөө» — нэрлэж чадахгүй бүх зүйлд хэрэглэдэг алдартай үг: 거시기 좀 갖다 줘.\n• 겁나게 = маш (шууд утга нь аймаар): 겁나게 좋아부러.\n• -부러 / -버려 = сэтгэл хөдлөлтэй дуусгасан үйл: 다 먹어부렀어.",
      ),
      T(
        "Chungcheong (충청도)",
        "Чхунчхон (충청도)",
        "Chungcheong speech is known for being slow, gentle and indirect.\n• -유 replaces -요: 괜찮아유, 그려유, 몰러유.\n• 그려 = 그래 (yes, right).\n• -슈 = -세요: 어서 오슈.\n• 개갈 안 나다 = it's no good, it doesn't work out.\n• Indirectness is legendary: instead of “move your car”, a Chungcheong speaker might say 차 좀 빼면 좋겠는디유… or even talk about the weather first. Jokes say that 됐슈 can mean yes, no, or “please go away”, depending on the tone.",
        "Чхунчхон яриа удаан, зөөлөн, шууд бус гэдгээрээ алдартай.\n• -요-ийн оронд -유: 괜찮아유, 그려유, 몰러유.\n• 그려 = 그래 (тийм, зөв).\n• -슈 = -세요: 어서 오슈.\n• 개갈 안 나다 = болохгүй байна, бүтэхгүй.\n• Шууд бус байдал нь домогт хүрсэн: «машинаа зайлуул» гэхийн оронд Чхунчхоны хүн 차 좀 빼면 좋겠는디유… гэж хэлэх, бүр эхлээд цаг агаарын тухай ярьж магадгүй. Онигоогоор 됐슈 нь өнгө аяснаас хамаарч «тийм», «үгүй», эсвэл «яв даа» ч гэсэн утгатай байж болдог.",
      ),
      N("Stereotypes about regions are used in comedy but can be offensive. Use dialect words with friends who enjoy them, not to mock someone's hometown.", "Бүс нутгийн хэвшмэл дүрийг инээдмийн жүжигт хэрэглэдэг ч гомдоож болно. Аялгууны үгийг дуртай найзуудтайгаа хэрэглэ, хэн нэгний нутгийг шоолоход бүү хэрэглэ."),
    ],
    [
      ["거시기", "кощиги", "thingy, whatsit (Jeolla)", "нөгөө юм (Жолла)"],
      ["허벌나게", "хобольнаге", "very (Jeolla)", "маш (Жолла)"],
      ["겁나게", "коннаге", "very (Jeolla, lit. scarily)", "маш (Жолла)"],
      ["그려", "кырё", "yes, right (Chungcheong)", "тийм (Чхунчхон)"],
      ["몰러유", "моллоё", "I don't know (Chungcheong)", "мэдэхгүй (Чхунчхон)"],
      ["판소리", "пхансори", "pansori (narrative song)", "пансори (туульч дуу)"],
    ],
    [
      ["거시기 좀 갖다 줘잉.", "кощиги чом катта чвоин", "Нөгөө юмаа авчраад өгөөч."],
      ["이 집 김치찌개 허벌나게 맛있당께!", "и чип кимчхиччигэ хобольнаге машиттанкке", "Энэ газрын кимчи шөл үнэхээр амттай гэж байна!"],
      ["괜찮아유, 천천히 해유.", "кэнчханаё, чхончхонхи хэё", "Зүгээр ээ, аажуухан хий."],
    ],
    [
      ["거시기 is used for…", "거시기-г юунд хэрэглэдэг вэ?", ["anything you can't or don't want to name", "only food", "only people", "numbers"], 0],
      ["Which ending is typical of Chungcheong?", "Аль төгсгөл Чхунчхонд онцлог вэ?", ["-유", "-노", "-당께", "-예"], 0],
      ["허벌나게 맛있다 means…", "허벌나게 맛있다 гэдэг нь…", ["very delicious", "a little salty", "not tasty", "too expensive"], 0],
      ["Chungcheong speech is stereotyped as…", "Чхунчхоны яриаг ямар хэвшмэл дүрээр дүрсэлдэг вэ?", ["slow, gentle and indirect", "fast and blunt", "very loud", "full of English"], 0],
    ],
  ),
  L(
    "kc2-jeju",
    ["Jeju language (제주어)", "Жэжү хэл (제주어)"],
    ["Meet the endangered language of Jeju Island and its greetings.", "Жэжү арлын устах аюулд орсон хэл, мэндчилгээтэй танилцах."],
    25,
    [
      T(
        "A language, not just a dialect",
        "Зүгээр аялгуу биш, хэл",
        "제주어 kept many features of Middle Korean, including the old vowel ᆞ (pronounced like a rounded o). Mainland Koreans often cannot understand older Jeju speakers. In 2010 UNESCO listed it as critically endangered; today mostly people over 70 speak it fluently.\nFamous phrases:\n• 혼저 옵서예 = 어서 오세요 (Welcome!) — on signs all over the island.\n• 고맙수다 = 고맙습니다.\n• 무사? = 왜? (Why?)\n• 하영 = 많이 (a lot): 하영 드십서 (Eat a lot).\n• 폭싹 속았수다 = 수고 많으셨습니다 (You worked so hard) — made famous by a 2025 drama title.\n• 하르방 = grandfather (돌하르방 = the stone grandfather statues), 할망 = grandmother.",
        "제주어 нь дундад үеийн солонгос хэлний олон онцлог, тэр дундаа хуучин ᆞ эгшгийг (уруулжсан о шиг) хадгалсан. Эх газрын солонгосчууд Жэжүгийн ахмад хүмүүсийн яриаг ихэвчлэн ойлгодоггүй. 2010 онд ЮНЕСКО үүнийг устах аюулд орсон хэл гэж бүртгэсэн; өнөөдөр голдуу 70-аас дээш насныхан чөлөөтэй ярьдаг.\nАлдартай хэллэг:\n• 혼저 옵서예 = 어서 오세요 (Тавтай морил!) — арал даяар самбар дээр.\n• 고맙수다 = 고맙습니다.\n• 무사? = 왜? (Яагаад?)\n• 하영 = 많이 (их): 하영 드십서 (Их идээрэй).\n• 폭싹 속았수다 = 수고 많으셨습니다 (Маш их зүтгэлээ) — 2025 оны драмын нэрээр алдаршсан.\n• 하르방 = өвөө (돌하르방 = чулуун өвөөгийн хөшөө), 할망 = эмээ.",
      ),
      T(
        "Jeju and the Mongols",
        "Жэжү ба монголчууд",
        "After the Sambyeolcho rebellion was crushed in 1273, the Yuan dynasty ran Jeju directly for about a hundred years and set up horse ranches (목장) there. Mongol horses became the ancestors of the 제주마 (Jeju horse, a natural monument). Some Jeju words for horses and their colours are often said to come from Mongolian, for example 가라말 (black horse; compare Mongolian хар морь) and 적다말 (reddish horse; compare зээрд). Linguists still discuss the exact origins, so present them as 몽골어에서 왔다는 설이 있다 (there is a theory that…).",
        "1273 онд Самбёлчхо бослогыг дарсны дараа Юань улс Жэжүг зуу орчим жил шууд захирч, тэнд адууны фермүүд (목장) байгуулжээ. Монгол адуу 제주마 (Жэжүгийн морь, байгалийн дурсгал)-ын өвөг болсон. Морь, түүний зүсний зарим Жэжү үгийг монгол хэлнээс гаралтай гэж ярьдаг, тухайлбал 가라말 (хар морь; монголын «хар морь»-той харьцуул), 적다말 (улаан зүсмийн морь; «зээрд»-тэй харьцуул). Хэл шинжээчид гарлыг нь одоо ч хэлэлцсээр байгаа тул 몽골어에서 왔다는 설이 있다 (…гэсэн таамаглал бий) гэж хэлээрэй.",
      ),
      N("When you visit Jeju, greet older people with 고맙수다 — it always gets a smile.", "Жэжүд очихдоо ахмад хүмүүст 고맙수다 гэж мэндлээрэй — үргэлж инээмсэглэл хүлээж авна."),
    ],
    [
      ["혼저 옵서예", "хонджо опсоё", "welcome (Jeju)", "тавтай морил (Жэжү)"],
      ["하영", "хаён", "a lot (Jeju)", "их (Жэжү)"],
      ["무사", "муса", "why (Jeju)", "яагаад (Жэжү)"],
      ["하르방", "харыбан", "grandfather (Jeju)", "өвөө (Жэжү)"],
      ["목장", "мокчжан", "ranch", "аж ахуй, фермер"],
      ["설", "соль", "theory, hypothesis", "таамаглал, онол"],
    ],
    [
      ["혼저 옵서예! 제주에 잘 오셨수다.", "хонджо опсоё! чеджуе чаль ошёссуда", "Тавтай морил! Жэжүд сайн ирлээ."],
      ["무사 경 햄수과?", "муса кён хэмсугва", "Яагаад тэгж байгаа юм бэ? (= 왜 그렇게 하세요?)"],
      ["가라말이라는 말은 몽골어에서 왔다는 설이 있다.", "карамариранын марын монголоесо ваттанын сори итта", "«Карамаль» гэдэг үг монгол хэлнээс гаралтай гэсэн таамаглал бий."],
    ],
    [
      ["혼저 옵서예 means…", "혼저 옵서예 гэдэг нь…", ["Welcome!", "Goodbye!", "Hurry up!", "Be quiet!"], 0],
      ["Why is 제주어 so different?", "제주어 яагаад их ялгаатай вэ?", ["it kept many Middle Korean features", "it is based on English", "it is a new invention", "it is written in Hanja only"], 0],
      ["Who ruled Jeju directly for about a century after 1273?", "1273 оноос хойш зуу орчим жил Жэжүг хэн шууд захирсан бэ?", ["the Yuan dynasty", "Japan", "the Ming dynasty", "Portugal"], 0],
      ["How should you present word origins that are debated?", "Маргаантай үгийн гарлыг хэрхэн илэрхийлэх вэ?", ["…에서 왔다는 설이 있다", "…에서 왔음이 확실하다", "…은 거짓말이다", "…일 리가 없다"], 0],
    ],
  ),
  L(
    "kc2-north-korean",
    ["North Korean Korean (문화어)", "Хойд Солонгосын солонгос хэл (문화어)"],
    ["Understand the main differences in spelling, words and loanwords.", "Бичлэг, үг, харь үгийн гол ялгааг ойлгох."],
    30,
    [
      T(
        "Spelling and sound",
        "Бичлэг ба авиа",
        "Since division in 1945, the two Koreas have developed separate standards. They are still the same language, but the differences are noticeable:\n• No initial-sound rule: 력사 (역사), 로동 (노동), 녀자 (여자), 리용 (이용).\n• Less 사이시옷: 나무잎 (나뭇잎), 바다가 (바닷가).\n• Spacing and alphabet order differ in dictionaries.\n• Intonation: the Pyongyang accent rises at the end of sentences and is familiar to South Koreans from news clips and dramas.",
        "1945 онд хуваагдснаас хойш хоёр Солонгос тус тусдаа стандарт хөгжүүлсэн. Нэг хэл хэвээр ч ялгаа нь мэдэгдэхүйц:\n• Эхний авианы дүрэмгүй: 력사 (역사), 로동 (노동), 녀자 (여자), 리용 (이용).\n• 사이시옷 бага: 나무잎 (나뭇잎), 바다가 (바닷가).\n• Толь бичгийн зай авалт, цагаан толгойн дараалал өөр.\n• Аялга: Пхеньяны аялга өгүүлбэрийн төгсгөлд өгсдөг бөгөөд Өмнөд Солонгосчууд мэдээ, драмаас танил.",
      ),
      T(
        "Vocabulary",
        "Үгсийн сан",
        "North Korea replaced many Sino-Korean words and Western loanwords with native coinages (말다듬기):\n• 손전화 = 휴대폰 (mobile phone)\n• 가락지빵 = 도넛 (doughnut, lit. ring bread)\n• 얼음보숭이 = 아이스크림 (often quoted, though 에스키모 is also used)\n• 단물 = 주스 (juice)\n• 동무 = comrade (in the South, the old word for “friend” fell out of use)\n• 일없다 = 괜찮다 (it's fine) — in the South 일없다 sounds rude (“none of your business”)\n• 인민 = 국민 (the people)\n• 조선 = 한국 (Korea): 조선말 = 한국어.\nLoanwords that remain often come from Russian: 뜨락또르 (tractor), 깜빠니야 (campaign). A joint North–South dictionary project, 겨레말큰사전, has worked since 2005 to record both standards.",
        "Хойд Солонгос олон ханз гаралтай үг, барууны харь үгийг уугуул шинэ үгээр солисон (말다듬기):\n• 손전화 = 휴대폰 (гар утас)\n• 가락지빵 = 도넛 (гурилан цагираг, шууд утга нь бөгжин талх)\n• 얼음보숭이 = 아이스크림 (байнга иш татагддаг ч 에스키모 ч хэрэглэгддэг)\n• 단물 = 주스 (жүүс)\n• 동무 = нөхөр (Өмнөд Солонгост «найз» гэсэн хуучин үг хэрэглээнээс гарсан)\n• 일없다 = 괜찮다 (зүгээр) — Өмнөд Солонгост 일없다 бүдүүлэг сонсогдоно («чамд хамаагүй»)\n• 인민 = 국민 (ард түмэн)\n• 조선 = 한국 (Солонгос): 조선말 = 한국어.\nҮлдсэн харь үгс ихэвчлэн орос хэлнээс: 뜨락또르 (трактор), 깜빠니야 (кампанит ажил). Хойд-Өмнөдийн хамтарсан 겨레말큰사전 төсөл 2005 оноос хоёр стандартыг бүртгэхээр ажиллаж байна.",
      ),
      N("Mongolia has diplomatic relations with both Koreas and many Mongolians have met North Korean workers or students. Like Mongolian, North Korean kept Russian loanwords (трактор, кампани).", "Монгол хоёр Солонгостой дипломат харилцаатай бөгөөд олон монгол хүн Хойд Солонгосын ажилчид, оюутнуудтай таарч байсан. Монгол хэлний адил Хойд Солонгосын хэл орос харь үгийг (трактор, кампани) хадгалсан."),
    ],
    [
      ["문화어", "мунхвао", "North Korean standard language", "Хойд Солонгосын стандарт хэл"],
      ["손전화", "сонджонхва", "mobile phone (North)", "гар утас (Хойд)"],
      ["동무", "тонму", "comrade (North)", "нөхөр (Хойд)"],
      ["일없다", "ироптта", "it's fine (North) / none of your business (South)", "зүгээр (Хойд) / хамаагүй (Өмнөд)"],
      ["분단", "пундан", "division (of the country)", "хуваагдал"],
      ["겨레", "кёре", "nation, people (native word)", "үндэстэн"],
    ],
    [
      ["북한에서는 휴대폰을 손전화라고 한다.", "пукханесонын хюдэпхоныль сонджонхварадо ханда", "Хойд Солонгост гар утсыг «сонжонхва» гэдэг."],
      ["남한의 ‘역사’는 북한에서 ‘력사’로 쓴다.", "намхане ёксанын пукханесо рёксаро ссында", "Өмнөдийн «ёкса»-г Хойдод «рёкса» гэж бичдэг."],
      ["분단 이후 남북의 언어 차이가 커졌다.", "пундан иху намбуге оно чхаига кходжётта", "Хуваагдлаас хойш Өмнөд, Хойдын хэлний ялгаа томорсон."],
    ],
    [
      ["North 로동 = South…", "Хойд 로동 = Өмнөд…", ["노동", "로둥", "누동", "로동"], 0],
      ["In the South, 일없다 can sound…", "Өмнөд Солонгост 일없다 ямар сонсогдож болох вэ?", ["rude (none of your business)", "very polite", "like a greeting", "like a question"], 0],
      ["손전화 means…", "손전화 гэдэг нь…", ["mobile phone", "hand cream", "a glove", "a landline"], 0],
      ["What is the 겨레말큰사전?", "겨레말큰사전 гэж юу вэ?", ["a joint North–South dictionary project", "a K-pop album", "a Seoul subway line", "a Jeju festival"], 0],
    ],
  ),
];

/* ───────────── Module 6: Persuasion and debate ───────────── */

const m6 = [
  L(
    "kc2-geonman-ryeonman",
    ["Disappointed expectations: -건만 and -(으)련만", "Биелээгүй хүлээлт: -건만, -(으)련만"],
    ["Contrast what should have happened with what did.", "Болох ёстой байсан ба болсон зүйлийг эсрэгцүүлэх."],
    25,
    [
      T(
        "-건만",
        "-건만",
        "-건만 = “although…, (unexpectedly / sadly)…”. It is a literary -지만 with a tone of regret or criticism.\n• 그렇게 경고했건만 아무도 귀를 기울이지 않았다 (Although we warned them so often, nobody listened).\n• 봄은 왔건만 마음은 여전히 겨울이다.\n• 정부는 대책을 약속했건만 달라진 것은 없다.\nThe first clause is a fact that should have led somewhere; the second shows it did not.",
        "-건만 = «…боловч (харамсалтай нь, санаандгүй)…». Харамсал, шүүмжлэлийн өнгөтэй, уран зохиолын -지만.\n• 그렇게 경고했건만 아무도 귀를 기울이지 않았다 (Тэгтлээ анхааруулсан боловч хэн ч чих тавьсангүй).\n• 봄은 왔건만 마음은 여전히 겨울이다 (Хавар ирсэн боловч сэтгэл өвөл хэвээр).\n• 정부는 대책을 약속했건만 달라진 것은 없다.\nЭхний хэсэг нь ямар нэг үр дүнд хүргэх ёстой баримт; хоёр дахь нь хүргээгүйг харуулна.",
      ),
      T(
        "-(으)련만",
        "-(으)련만",
        "-(으)련만 = “(it) would… but…”. It states an expected or hoped-for result that does not come true.\n• 조금만 일찍 출발했으면 좋으련만 (It would have been nice to leave a little earlier — but we didn't).\n• 비가 오면 좋으련만 하늘은 맑기만 하다 (It would be good if it rained, but the sky stays clear).\n• 말 한마디면 해결될 일이련만 그는 끝내 입을 다물었다.\nCompare with -았/었더라면 (B2): -(으)련만 is more literary and often expresses a sigh or longing.",
        "-(으)련만 = «…байсан бол сайн байх байсан, гэвч…». Хүлээсэн, хүссэн үр дүн биелээгүйг илэрхийлнэ.\n• 조금만 일찍 출발했으면 좋으련만 (Арай эрт гарсан бол сайн байх байсан даа).\n• 비가 오면 좋으련만 하늘은 맑기만 하다 (Бороо орвол сайн байх байсан ч тэнгэр цэлмэг л байна).\n• 말 한마디면 해결될 일이련만 그는 끝내 입을 다물었다 (Нэг үгээр шийдэгдэх асуудал байсан ч тэр эцэст нь амаа хамхив).\nB2-ийн -았/었더라면-тай харьцуул: -(으)련만 нь илүү уран, ихэвчлэн санаа алдалт, хүсэл тэмүүллийг илэрхийлнэ.",
      ),
      N("Mongolian «…боловч», «…байсан бол … байх байсан даа» carry the same sigh. Both forms are excellent in essays that criticise inaction.", "Монгол «…боловч», «…байсан бол … байх байсан даа» ижил санаа алдалтыг илэрхийлнэ. Хоёр хэлбэр хоёулаа идэвхгүй байдлыг шүүмжилсэн эсээнд маш тохиромжтой."),
    ],
    [
      ["경고하다", "кёнгохада", "to warn", "анхааруулах"],
      ["귀를 기울이다", "квирыль кириуда", "to listen carefully", "чих тавих"],
      ["여전히", "ёджонхи", "still, as before", "хэвээр"],
      ["끝내", "ккыннэ", "in the end, ultimately", "эцэст нь"],
      ["입을 다물다", "ибыль тамульда", "to keep one's mouth shut", "амаа хамхих"],
      ["한숨", "хансум", "sigh", "санаа алдалт"],
    ],
    [
      ["그렇게 경고했건만 아무도 귀를 기울이지 않았다.", "кырокхе кёнгохэкконман амудо квирыль кириуджи анатта", "Тэгтлээ анхааруулсан боловч хэн ч чих тавьсангүй."],
      ["비가 오면 좋으련만 하늘은 맑기만 하다.", "пига омён чоырёнман ханырын малькиман хада", "Бороо орвол сайн байх байсан ч тэнгэр цэлмэг л байна."],
      ["말 한마디면 해결될 일이련만 그는 끝내 침묵했다.", "маль ханмадимён хэгёльдвель ирирёнман кынын ккыннэ чхиммукхэтта", "Нэг үгээр шийдэгдэх асуудал байсан ч тэр эцэст нь чимээгүй өнгөрөв."],
    ],
    [
      ["-건만 is a literary form of…", "-건만 нь юуны уран хэлбэр вэ?", ["-지만 with regret or criticism", "-니까", "-면", "-고"], 0],
      ["좋으련만 implies…", "좋으련만 юуг илэрхийлдэг вэ?", ["it would be good, but it does not happen", "it is good now", "it will surely happen", "it was bad"], 0],
      ["Complete: 약속은 했___ 지키지 않았다.", "Нөх: 약속은 했___ 지키지 않았다.", ["건만", "련만", "는 한", "기에"], 0],
      ["Which tone do both forms share?", "Хоёр хэлбэр ямар өнгө аястай вэ?", ["disappointment or longing", "joy", "a command", "neutral description"], 0],
    ],
  ),
  L(
    "kc2-concession-situation",
    ["Granting a point: -다손 치더라도, -는 마당에", "Санааг хүлээн зөвшөөрөх: -다손 치더라도, -는 마당에"],
    ["Concede an opponent's point and stress the situation you are in.", "Өрсөлдөгчийн санааг хүлээн зөвшөөрч, одоогийн нөхцөлийг онцлох."],
    25,
    [
      T(
        "-다손 치더라도 / -(ㄴ/는)다고 치다",
        "-다손 치더라도 / -(ㄴ/는)다고 치다",
        "-다손 치더라도 = “even granting that…, still…”. You accept a point for argument's sake and show it doesn't change your conclusion.\n• 그 말이 사실이라손 치더라도 폭력은 정당화될 수 없다 (Even if that were true, violence cannot be justified).\n• 비용이 든다손 치더라도 안전을 포기할 수는 없다.\nSpoken variant: -다고 치자 / -다고 쳐도: 네 말이 맞다고 치자. 그럼 이건 어떻게 설명할래?\nIn debate, this is the classic move: concede the small point, win the big one.",
        "-다손 치더라도 = «…гэж үзсэн ч, …». Маргааны үүднээс нэг санааг хүлээн авч, таны дүгнэлтийг өөрчлөхгүйг харуулна.\n• 그 말이 사실이라손 치더라도 폭력은 정당화될 수 없다 (Тэр үг үнэн гэж үзсэн ч хүчирхийллийг зөвтгөх аргагүй).\n• 비용이 든다손 치더라도 안전을 포기할 수는 없다.\nЯрианы хувилбар: -다고 치자 / -다고 쳐도: 네 말이 맞다고 치자. 그럼 이건 어떻게 설명할래? (Чиний зөв гэж үзье. Тэгвэл үүнийг яаж тайлбарлах вэ?)\nМэтгэлцээнд энэ бол сонгодог алхам: жижиг санааг хүлээн зөвшөөрч, том санаагаа ялуулах.",
      ),
      T(
        "-(으)ㄴ/는 마당에",
        "-(으)ㄴ/는 마당에",
        "-는 마당에 = “in a situation where… (how can…?)”. 마당 (yard) becomes “the situation one is in”, usually a difficult one, followed by a criticism or rhetorical question.\n• 회사가 어려운 마당에 보너스를 바라다니 (Expecting a bonus when the company is struggling!).\n• 이미 계약을 한 마당에 이제 와서 취소할 수는 없다 (Now that we've already signed, we can't cancel).\n• 다들 고생하는 마당에 혼자만 쉴 수 있겠어?\nUse it to remind listeners of the context that makes a proposal unreasonable.",
        "-는 마당에 = «…байгаа энэ үед (яаж …?)». 마당 (хашаа) нь ихэвчлэн хүнд «нөхцөл байдал» болж, шүүмжлэл эсвэл уран асуултаар үргэлжилнэ.\n• 회사가 어려운 마당에 보너스를 바라다니 (Компани хүндрэлтэй байгаа энэ үед урамшуулал хүсэх гэж!).\n• 이미 계약을 한 마당에 이제 와서 취소할 수는 없다 (Аль хэдийн гэрээ хийчихсэн байхад одоо цуцлах аргагүй).\n• 다들 고생하는 마당에 혼자만 쉴 수 있겠어?\nСаналыг үндэслэлгүй болгодог нөхцөлийг сонсогчдод сануулахад хэрэглэ.",
      ),
      N("Mongolian: «…гэж үзсэн ч», «…байгаа энэ үед». A debater who can concede gracefully always sounds more credible.", "Монголоор: «…гэж үзсэн ч», «…байгаа энэ үед». Эелдгээр буулт хийж чаддаг мэтгэлцэгч үргэлж илүү итгэл төрүүлдэг."),
    ],
    [
      ["정당화하다", "чондданхвахада", "to justify", "зөвтгөх"],
      ["포기하다", "пхогихада", "to give up", "орхих, татгалзах"],
      ["마당", "маданг", "yard; situation", "хашаа; нөхцөл байдал"],
      ["취소하다", "чхвисохада", "to cancel", "цуцлах"],
      ["양보", "янбо", "concession", "буулт"],
      ["설득력", "сольттыннёк", "persuasiveness", "үнэмшил, итгүүлэх чадвар"],
    ],
    [
      ["그 말이 사실이라손 치더라도 폭력은 정당화될 수 없다.", "кы мари сащирасон чхидорадо пхонёгын чондданхвадвель су опта", "Тэр үг үнэн гэж үзсэн ч хүчирхийллийг зөвтгөх аргагүй."],
      ["이미 계약을 한 마당에 이제 와서 취소할 수는 없다.", "ими кеягыль хан маданъе иджэ васо чхвисохаль сунын опта", "Аль хэдийн гэрээ хийчихсэн байхад одоо цуцлах аргагүй."],
      ["네 말이 맞다고 치자. 그럼 이건 어떻게 설명할래?", "не мари матдаго чхиджа. кыром игон оттокхе сольмёнхальлэ", "Чиний зөв гэж үзье. Тэгвэл үүнийг яаж тайлбарлах вэ?"],
    ],
    [
      ["-다손 치더라도 is used to…", "-다손 치더라도-г юунд хэрэглэдэг вэ?", ["concede a point but keep your conclusion", "agree completely", "ask permission", "describe the past"], 0],
      ["회사가 어려운 마당에 implies…", "회사가 어려운 마당에 юуг илэрхийлэх вэ?", ["given that the company is struggling (so it's unreasonable)", "the company yard", "the company is rich", "after work"], 0],
      ["Spoken equivalent of -다손 치더라도:", "-다손 치더라도-гийн ярианы дүйцэл:", ["-다고 쳐도", "-다니까", "-더라고", "-대요"], 0],
      ["설득력 means…", "설득력 гэдэг нь…", ["persuasiveness", "explanation", "a meeting", "a candle"], 0],
    ],
  ),
  L(
    "kc2-emphasis-preference",
    ["Emphasis and preference: -(이)야말로, -(으)ㄹ 바에야, -느니 차라리", "Онцлох ба илүүд үзэх: -(이)야말로, -(으)ㄹ 바에야, -느니 차라리"],
    ["Highlight the key point and reject a bad option forcefully.", "Гол санааг тодруулж, муу сонголтыг хүчтэй үгүйсгэх."],
    25,
    [
      T(
        "Highlighting",
        "Тодруулах",
        "• N(이)야말로 = precisely N, N above all: 교육이야말로 국가의 미래다 (Education, above all, is the nation's future).\n• N(이)나마 = even if only N (modest acceptance): 적은 돈이나마 보태고 싶다 (I want to contribute, even if it's only a little).\n• N에 불과하다 = no more than: 그것은 변명에 불과하다 (That is nothing but an excuse).\n• 다름 아닌 N = none other than: 문제의 원인은 다름 아닌 우리 자신이다.",
        "• N(이)야말로 = яг л N, юуны өмнө N: 교육이야말로 국가의 미래다 (Боловсрол бол юуны өмнө улсын ирээдүй).\n• N(이)나마 = бага ч болов N (даруу хүлээн авах): 적은 돈이나마 보태고 싶다 (Бага ч болов мөнгө нэмэрлэмээр байна).\n• N에 불과하다 = ердөө …л: 그것은 변명에 불과하다 (Энэ бол ердөө л шалтаг).\n• 다름 아닌 N = өөр хэн ч биш N: 문제의 원인은 다름 아닌 우리 자신이다.",
      ),
      T(
        "Rejecting an option",
        "Сонголтыг үгүйсгэх",
        "• -(으)ㄹ 바에야 / -(으)ㄹ 바에는 = rather than… (if it comes to that), I'd rather…: 이렇게 대충 할 바에야 안 하는 게 낫다 (If we're going to do it this carelessly, it's better not to do it).\n• -느니 (차라리) = rather than…: 거짓말을 하느니 차라리 침묵하겠다 (I'd rather stay silent than lie).\n• 차라리 = rather, preferably.\nThe first clause is the option you reject; the second is the lesser evil. These are powerful in debate closings.",
        "• -(으)ㄹ 바에야 / -(으)ㄹ 바에는 = …хаар (тийм болох юм бол) …нь дээр: 이렇게 대충 할 바에야 안 하는 게 낫다 (Ингэж хайхрамжгүй хийх юм бол хийхгүй нь дээр).\n• -느니 (차라리) = …хаар: 거짓말을 하느니 차라리 침묵하겠다 (Худал хэлэхээр чимээгүй байсан нь дээр).\n• 차라리 = харин, илүү дээр.\nЭхний хэсэг нь таны үгүйсгэж буй сонголт; хоёр дахь нь бага муу. Мэтгэлцээний төгсгөлд хүчтэй.",
      ),
      N("Mongolian: «…юм бол …нь дээр», «…хаар …сан нь дээр», «Яг л …».", "Монголоор: «…юм бол …нь дээр», «…хаар …сан нь дээр», «Яг л …»."),
    ],
    [
      ["보태다", "потхэда", "to add, to contribute", "нэмэрлэх"],
      ["변명", "пёнмён", "excuse", "шалтаг"],
      ["불과하다", "пульгвахада", "to be no more than", "ердөө … л байх"],
      ["대충", "тэчхун", "roughly, carelessly", "хайхрамжгүй, ойролцоогоор"],
      ["차라리", "чхарари", "rather", "харин, илүү дээр"],
      ["침묵하다", "чхиммукхада", "to remain silent", "чимээгүй байх"],
    ],
    [
      ["교육이야말로 국가의 미래다.", "кёюгиямалло кукгае мирэда", "Боловсрол бол юуны өмнө улсын ирээдүй."],
      ["이렇게 대충 할 바에야 안 하는 게 낫다.", "ирокхе тэчхун халь паеяа ан ханын ке натта", "Ингэж хайхрамжгүй хийх юм бол хийхгүй нь дээр."],
      ["거짓말을 하느니 차라리 침묵하겠다.", "коджинмарыль ханыни чхарари чхиммукхагетта", "Худал хэлэхээр чимээгүй байсан нь дээр."],
      ["그것은 변명에 불과하다.", "кыгосын пёнмёне пульгвахада", "Энэ бол ердөө л шалтаг."],
    ],
    [
      ["교육이야말로 국가의 미래다 emphasises…", "교육이야말로 국가의 미래다 юуг онцолж байна вэ?", ["education above all", "only the future", "education is not important", "the nation's past"], 0],
      ["In -느니 차라리, the first clause is…", "-느니 차라리-д эхний хэсэг нь…", ["the option you reject", "the option you choose", "a reason", "a time"], 0],
      ["적은 돈이나마 means…", "적은 돈이나마 гэдэг нь…", ["even if only a little money", "a lot of money", "no money", "stolen money"], 0],
      ["변명에 불과하다 means…", "변명에 불과하다 гэдэг нь…", ["it's nothing but an excuse", "it's a great reason", "it's a law", "it's a lie detector"], 0],
    ],
  ),
  L(
    "kc2-debate-rebuttal",
    ["Formal debate: constructive speech and rebuttal", "Албан мэтгэлцээн: үндэслэл ба няцаалт"],
    ["Use the language of Korean debate formats to argue and refute.", "Солонгос мэтгэлцээний хэлбэрийн хэлээр маргаж, няцаах."],
    30,
    [
      T(
        "The format",
        "Хэлбэр",
        "Korean school and TV debates (토론) usually have: 찬성 측 (affirmative) and 반대 측 (negative); 입론 (constructive speech), 반론 / 반박 (rebuttal), 교차 질의 (cross-examination), 최종 변론 (closing statement). A moderator (사회자) keeps time.\n\nOpening a 입론: 저희 찬성 측은 ‘주 4일 근무제를 도입해야 한다’는 논제에 대해 다음 세 가지 근거를 들어 찬성합니다.\nDefining terms: 먼저 용어를 정의하겠습니다. 여기서 말하는 주 4일제란 …을/를 의미합니다.",
        "Солонгос сургууль, ТВ-ийн мэтгэлцээн (토론) ихэвчлэн: 찬성 측 (дэмжигч тал), 반대 측 (эсэргүүцэгч тал); 입론 (үндэслэлийн илтгэл), 반론 / 반박 (няцаалт), 교차 질의 (харилцан асуулт), 최종 변론 (эцсийн үг). Хөтлөгч (사회자) цаг баримтална.\n\n입론-ийг нээх: 저희 찬성 측은 ‘주 4일 근무제를 도입해야 한다’는 논제에 대해 다음 세 가지 근거를 들어 찬성합니다 (Манай дэмжигч тал «долоо хоногт 4 өдөр ажиллах журам нэвтрүүлэх ёстой» сэдвийг дараах гурван үндэслэлээр дэмжиж байна).\nНэр томьёо тодорхойлох: 먼저 용어를 정의하겠습니다. 여기서 말하는 주 4일제란 …을/를 의미합니다.",
      ),
      T(
        "Rebuttal phrases",
        "Няцаалтын хэллэг",
        "• 상대측의 주장은 …라는 점에서 설득력이 떨어집니다 (The opponents' claim is unconvincing in that…).\n• 방금 제시하신 통계는 …을/를 고려하지 않았습니다.\n• 그것은 논점에서 벗어난 이야기입니다 (That is beside the point).\n• 지나친 일반화입니다 (That is an over-generalisation).\n• 인과 관계가 입증되지 않았습니다 (Causality has not been proven).\n• 질문드리겠습니다. …라고 하셨는데, 그렇다면 …은/는 어떻게 설명하시겠습니까?\nClosing: 이상의 이유로 저희는 …을/를 강력히 주장하는 바입니다.\nAlways attack the argument, never the person (인신공격 is a foul).",
        "• 상대측의 주장은 …라는 점에서 설득력이 떨어집니다 (Эсрэг талын санаа …гэдгээрээ үнэмшил муутай).\n• 방금 제시하신 통계는 …을/를 고려하지 않았습니다.\n• 그것은 논점에서 벗어난 이야기입니다 (Энэ сэдвээс гажсан яриа).\n• 지나친 일반화입니다 (Хэт ерөнхийлөл).\n• 인과 관계가 입증되지 않았습니다 (Шалтгаант холбоо нотлогдоогүй).\n• 질문드리겠습니다. …라고 하셨는데, 그렇다면 …은/는 어떻게 설명하시겠습니까?\nТөгсгөл: 이상의 이유로 저희는 …을/를 강력히 주장하는 바입니다.\nСанааг нь довтол, хүнийг нь хэзээ ч битгий (인신공격 бол дүрэм зөрчил).",
      ),
      N("The same formats are used in Mongolian university debate clubs. Practise one topic in both languages — it doubles your vocabulary.", "Монголын их сургуулийн мэтгэлцээний клубт ижил хэлбэр хэрэглэдэг. Нэг сэдвийг хоёр хэлээр дасгалжуул — үгсийн сан хоёр дахин өснө."),
    ],
    [
      ["토론", "тхорон", "debate", "мэтгэлцээн"],
      ["찬성 측", "чхансон чхык", "affirmative side", "дэмжигч тал"],
      ["반대 측", "пандэ чхык", "negative side", "эсэргүүцэгч тал"],
      ["논제", "нонджэ", "motion, debate topic", "мэтгэлцээний сэдэв"],
      ["반박하다", "панбакхада", "to rebut", "няцаах"],
      ["일반화", "ильбанхва", "generalisation", "ерөнхийлөл"],
      ["인과 관계", "инква кванге", "causal relationship", "шалтгаант холбоо"],
    ],
    [
      ["상대측의 주장은 근거가 부족하다는 점에서 설득력이 떨어집니다.", "сандэчхыге чуджанын кынгога пуджокхаданын чоме сольттыннёги тторёджимнида", "Эсрэг талын санаа үндэслэл дутмаг гэдгээрээ үнэмшил муутай."],
      ["그것은 논점에서 벗어난 이야기입니다.", "кыгосын нончжомесо посонан ияги имнида", "Энэ сэдвээс гажсан яриа."],
      ["이상의 이유로 저희는 주 4일제 도입을 강력히 주장하는 바입니다.", "исанъе июро чохинын чу саильчже доибыль канънёкхи чуджанханын паимнида", "Дээрх шалтгаанаар бид 4 өдрийн ажлын долоо хоногийг нэвтрүүлэхийг хүчтэй шаардаж байна."],
    ],
    [
      ["입론 is…", "입론 бол…", ["the constructive speech", "the closing statement", "the moderator", "the audience"], 0],
      ["논점에서 벗어난 이야기 means…", "논점에서 벗어난 이야기 гэдэг нь…", ["a point beside the topic", "the main point", "a strong argument", "a statistic"], 0],
      ["Which is a foul in debate?", "Мэтгэлцээнд аль нь дүрэм зөрчил вэ?", ["인신공격 (personal attack)", "asking a question", "defining terms", "citing data"], 0],
      ["지나친 일반화 is…", "지나친 일반화 бол…", ["an over-generalisation", "a generous offer", "a general manager", "a summary"], 0],
    ],
  ),
  L(
    "kc2-reading-four-day-week",
    ["Reading: a debate transcript on the four-day week", "Уншлага: 4 өдрийн ажлын долоо хоногийн мэтгэлцээний тэмдэглэл"],
    ["Read both sides and judge which arguments are stronger.", "Хоёр талыг уншиж, аль үндэслэл илүү хүчтэйг дүгнэх."],
    30,
    [
      T(
        "Text",
        "Бичвэр",
        "사회자: 오늘의 논제는 ‘주 4일 근무제를 전면 도입해야 한다’입니다. 찬성 측부터 입론해 주십시오.\n\n찬성 측: 저희는 생산성과 삶의 질이라는 두 가지 근거를 들어 찬성합니다. 해외 시범 사업에서 근무일을 줄인 기업의 상당수가 생산성을 유지하거나 오히려 높인 것으로 나타났습니다. 장시간 노동이야말로 번아웃과 저출산의 원인 중 하나입니다. 일하는 시간을 줄이는 것은 비용이 아니라 투자입니다.\n\n반대 측: 취지에는 공감합니다. 그러나 해외 사례가 사실이라손 치더라도 그것을 한국의 모든 산업에 적용하기는 어렵습니다. 시범 사업에 참여한 기업은 대부분 사무직 중심이었습니다. 제조업과 중소기업은 인력이 부족한 마당에 근무일을 줄이면 인건비 부담이 커질 수밖에 없습니다. 준비 없이 전면 도입할 바에야 업종별로 단계적으로 시행하는 것이 바람직합니다.\n\n찬성 측: 방금 말씀하신 우려는 이해합니다. 하지만 ‘전면 도입’이 모든 기업이 내일 당장 바꾸라는 뜻은 아닙니다. 법으로 방향을 정하고 지원책을 함께 마련하자는 것입니다.\n\n사회자: 양측 모두 단계적 접근의 필요성에는 의견이 모이는 것 같습니다. 이제 최종 변론을 듣겠습니다.",
        "Орчуулга:\nХөтлөгч: Өнөөдрийн сэдэв бол «Долоо хоногт 4 өдөр ажиллах журмыг бүрэн нэвтрүүлэх ёстой». Дэмжигч талаас үндэслэлээ илтгэнэ үү.\n\nДэмжигч тал: Бид бүтээмж, амьдралын чанар гэсэн хоёр үндэслэлээр дэмжиж байна. Гадаадын туршилтын төслүүдэд ажлын өдрөө цөөлсөн компаниудын нэлээд хэсэг бүтээмжээ хадгалсан эсвэл харин ч нэмэгдүүлсэн нь тогтоогдсон. Урт цагийн хөдөлмөр бол яг л ядрал, бага төрөлтийн шалтгаануудын нэг. Ажлын цагийг цөөлөх нь зардал биш, хөрөнгө оруулалт юм.\n\nЭсэргүүцэгч тал: Санаатай нь санал нэг байна. Гэвч гадаадын жишээ үнэн гэж үзсэн ч үүнийг Солонгосын бүх салбарт хэрэгжүүлэхэд хэцүү. Туршилтад оролцсон компаниуд ихэнхдээ оффисын ажилд төвлөрсөн байсан. Үйлдвэрлэл, жижиг дунд компаниуд ажиллах хүч дутагдаж байгаа энэ үед ажлын өдрийг цөөлвөл цалингийн зардлын дарамт нэмэгдэхээс өөр аргагүй. Бэлтгэлгүйгээр бүрэн нэвтрүүлэх юм бол салбар тус бүрээр үе шаттай хэрэгжүүлэх нь зүйтэй.\n\nДэмжигч тал: Таны саяын санаа зовнилыг ойлгож байна. Гэхдээ «бүрэн нэвтрүүлэх» нь бүх компанийг маргаашнаас өөрчлөгд гэсэн үг биш. Хуулиар чиглэлийг тогтоож, дэмжлэгийн арга хэмжээг хамт бэлтгэе гэсэн санаа.\n\nХөтлөгч: Хоёр тал үе шаттай хандлага хэрэгтэй гэдэгт санал нэгдэж байгаа бололтой. Одоо эцсийн үгийг сонсъё.",
      ),
      N("Find this module's grammar: -(이)야말로, -다손 치더라도, -는 마당에, -(으)ㄹ 수밖에 없다, -(으)ㄹ 바에야. Then write your own 최종 변론 for one side (5–6 sentences).", "Энэ модулийн дүрмийг ол: -(이)야말로, -다손 치더라도, -는 마당에, -(으)ㄹ 수밖에 없다, -(으)ㄹ 바에야. Дараа нь нэг талын 최종 변론-г (5–6 өгүүлбэр) өөрөө бич."),
    ],
    [
      ["전면", "чонмён", "full-scale, across the board", "бүрэн, бүх талаар"],
      ["시범 사업", "щибом саоп", "pilot project", "туршилтын төсөл"],
      ["생산성", "сэнсансон", "productivity", "бүтээмж"],
      ["인건비", "инконби", "labour costs", "цалингийн зардал"],
      ["업종별", "опчжонбёль", "by industry", "салбар тус бүрээр"],
      ["단계적", "тангечжок", "step-by-step, phased", "үе шаттай"],
    ],
    [
      ["장시간 노동이야말로 번아웃의 원인 중 하나입니다.", "чанщиган нодонъиямалло понаусе вонин чун ханаимнида", "Урт цагийн хөдөлмөр бол яг л ядралын шалтгаануудын нэг."],
      ["인력이 부족한 마당에 인건비 부담이 커질 수밖에 없습니다.", "иннёги пуджокхан маданъе инконби пудами кходжиль супакке опсымнида", "Ажиллах хүч дутагдаж байгаа энэ үед цалингийн зардлын дарамт нэмэгдэхээс өөр аргагүй."],
      ["업종별로 단계적으로 시행하는 것이 바람직합니다.", "опчжонбёльло тангечжогыро щихэнханын коши парамджикхамнида", "Салбар тус бүрээр үе шаттай хэрэгжүүлэх нь зүйтэй."],
    ],
    [
      ["What are the affirmative side's two grounds?", "Дэмжигч талын хоёр үндэслэл юу вэ?", ["productivity and quality of life", "tax and tourism", "sports and health", "technology and art"], 0],
      ["What weakness does the negative side find in the foreign examples?", "Эсэргүүцэгч тал гадаадын жишээнээс ямар сул тал олсон бэ?", ["most firms were office-based", "they were fake", "they were too old", "they were in Korea"], 0],
      ["How does the affirmative side answer?", "Дэмжигч тал хэрхэн хариулсан бэ?", ["Full adoption means setting a legal direction with support, not changing overnight.", "They give up.", "They attack the speaker.", "They change the topic."], 0],
      ["What do both sides agree on, according to the moderator?", "Хөтлөгчийн хэлснээр хоёр тал юунд санал нэгдсэн бэ?", ["the need for a phased approach", "abolishing work", "a five-day weekend", "nothing at all"], 0],
    ],
  ),
];

export const koreanC2Part3: Module[] = [
  mod(5, "regional-varieties", bi("Regional varieties", "Бүс нутгийн аялгуу"), bi("Standard Korean, Gyeongsang, Jeolla and Chungcheong dialects, the Jeju language and North Korean Korean.", "Стандарт солонгос хэл, Кёнсан, Жолла, Чхунчхон аялгуу, Жэжү хэл, Хойд Солонгосын хэл."), m5),
  mod(6, "persuasion-and-debate", bi("Persuasion and debate", "Ятгалга ба мэтгэлцээн"), bi("-건만, -(으)련만, -다손 치더라도, -는 마당에, -(이)야말로, -느니 차라리, debate formats and a debate transcript.", "-건만, -(으)련만, -다손 치더라도, -는 마당에, -(이)야말로, -느니 차라리, мэтгэлцээний хэлбэр, мэтгэлцээний тэмдэглэл."), m6),
];

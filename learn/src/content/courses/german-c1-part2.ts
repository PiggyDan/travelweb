import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * German — C1 (Advanced, Goethe-Zertifikat C1 level), modules 3–4, for Mongolian speakers. To be checked by a German teacher.
 * The reading column gives an approximate pronunciation in Mongolian Cyrillic.
 */

/* ───────────── Module 3: Modal particles and conversation ───────────── */

const m3 = [
  L(
    "gc1-modalpartikeln-1",
    ["Modal particles: doch, ja, mal", "Сул үг: doch, ja, mal"],
    ["Small words that make German sound friendly, surprised or impatient.", "Герман хэлийг найрсаг, гайхсан, тэвчээргүй сонсогдуулдаг жижиг үгс."],
    25,
    [
      T(
        "Why particles matter",
        "Сул үг яагаад чухал вэ",
        "Modal particles (Modalpartikeln, Abtönungspartikeln) do not change the facts of a sentence; they change its tone. Without them, German can sound cold or like a textbook. Mongolian has similar words: шүү дээ, л, даа, биз.\n\n• ja = as we both know: „Das ist ja interessant!“ (surprise) / „Du weißt ja, wie er ist.“ (shared knowledge, like шүү дээ)\n• doch = contradiction or reminder: „Komm doch mit!“ (friendly push) / „Das habe ich dir doch gesagt!“ (I did tell you!) / „Das ist doch nicht wahr!“\n• mal = softens a request: „Kannst du mal kommen?“ „Schau mal!“\n\nParticles stand in the middle of the sentence and are never stressed (except stressed DOCH as an answer).",
        "Сул үг (Modalpartikeln, Abtönungspartikeln) өгүүлбэрийн баримтыг өөрчлөхгүй; өнгө аясыг өөрчилнө. Тэдгээргүйгээр герман хэл хүйтэн эсвэл сурах бичиг шиг сонсогдоно. Монгол хэлэнд ч ижил үг бий: шүү дээ, л, даа, биз.\n\n• ja = бид хоёулаа мэдэж байгаа: „Das ist ja interessant!“ (гайхал) / „Du weißt ja, wie er ist.“ (Чи мэдэж байгаа шүү дээ, тэр ямар хүн бэ гэдгийг.)\n• doch = эсэргүүцэл, сануулга: „Komm doch mit!“ (найрсаг ятгалга: хамт яв л даа!) / „Das habe ich dir doch gesagt!“ (Би чамд хэлсэн шүү дээ!) / „Das ist doch nicht wahr!“\n• mal = хүсэлтийг зөөлрүүлнэ: „Kannst du mal kommen?“ „Schau mal!“\n\nСул үг өгүүлбэрийн дунд байрлах ба хэзээ ч өргөлт авдаггүй (хариулт болсон өргөлттэй DOCH-оос бусад).",
      ),
      T(
        "Answering with doch",
        "doch-оор хариулах",
        "As an answer word, DOCH contradicts a negative question or statement:\n— Kommst du nicht mit? — Doch! (Yes, I am coming.)\n— Du hast keine Zeit, oder? — Doch, ich habe Zeit.\n\nja would be wrong here. Mongolians often answer „Ja“ to a negative question, which confuses Germans. Remember: negative question + you agree with the positive → DOCH.",
        "Хариултын үг болох DOCH нь үгүйсгэсэн асуулт, өгүүлбэрийг няцаана:\n— Kommst du nicht mit? (Чи хамт явахгүй юу?) — Doch! (Явна аа!)\n— Du hast keine Zeit, oder? — Doch, ich habe Zeit.\n\nЭнд ja гэвэл буруу. Монголчууд үгүйсгэсэн асуултад ихэвчлэн „Ja“ гэж хариулж, германчуудыг төөрөгдүүлдэг. Санаарай: үгүйсгэсэн асуулт + та эерэг талыг зөвшөөрч байвал → DOCH.",
      ),
      N("Combinations are common: „Komm doch mal vorbei!“ (Do drop by some time!) — doch before mal.", "Хослол түгээмэл: „Komm doch mal vorbei!“ (Нэг орж ирээрэй л дээ!) — doch нь mal-ын өмнө."),
    ],
    [
      ["die Modalpartikel", "ди модаальпартикэль", "modal particle", "сул үг"],
      ["doch", "дох", "but, yes (contradicting)", "шүү дээ; үгүй ээ, тийм"],
      ["ja", "яа", "as you know (particle)", "шүү дээ, л (сул үг)"],
      ["mal", "маал", "just (softening)", "түр, нэг (зөөлрүүлэх)"],
      ["vorbeikommen", "форбайкоммэн", "to drop by", "дайраад орох"],
      ["betonen", "бэтоонэн", "to stress", "өргөлт тавих, онцлох"],
    ],
    [
      ["Komm doch mal vorbei!", "ком дох маал форбай", "Нэг орж ирээрэй л дээ!"],
      ["Das ist ja eine Überraschung!", "дас ист яа айнэ үүбэррашунг", "Ёстой гэнэтийн бэлэг вэ!"],
      ["— Hast du keinen Hunger? — Doch!", "хаст ду кайнэн хунгэр — дох", "— Чи өлсөөгүй юу? — Өлссөн шүү!"],
      ["Du weißt ja, wie das ist.", "ду вайст яа вии дас ист", "Ямар байдгийг чи мэдэж байгаа шүү дээ."],
    ],
    [
      ["— Gehst du nicht zur Party? (You are going.) — …", "— Gehst du nicht zur Party? (Та явна.) — …", ["Ja!", "Doch!", "Nein!", "Mal!"], 1],
      ["„Kannst du mal das Fenster öffnen?“ — mal makes it…", "„Kannst du mal das Fenster öffnen?“ — mal нь үүнийг…", ["more polite and casual", "an order", "past tense", "negative"], 0],
      ["„Das habe ich dir doch gesagt!“ expresses…", "„Das habe ich dir doch gesagt!“ юуг илэрхийлж байна вэ?", ["a reproach: I did tell you", "a question", "a wish", "a polite request"], 0],
      ["Modal particles are usually…", "Сул үг ихэвчлэн…", ["stressed", "unstressed", "at the start", "at the end"], 1],
    ],
  ),
  L(
    "gc1-modalpartikeln-2",
    ["Modal particles: eben, halt, wohl, denn, eigentlich", "Сул үг: eben, halt, wohl, denn, eigentlich"],
    ["Resignation, guesses, interest and surprise in one small word.", "Бууж өгөх, таамаг, сонирхол, гайхлыг нэг жижиг үгээр."],
    25,
    [
      T(
        "More particles",
        "Бусад сул үг",
        "• eben / halt = it is like that, nothing can be done (halt is more southern and colloquial): „Das ist eben so.“ „Dann musst du halt warten.“\n• wohl = probably, I suppose: „Er hat wohl keine Lust.“ „Das wird wohl stimmen.“\n• denn = in questions, shows interest or surprise: „Was machst du denn hier?“ „Wie heißt du denn?“ It makes a question warmer and less direct.\n• eigentlich = by the way / actually, introduces a new topic softly: „Wie alt bist du eigentlich?“ „Was machst du eigentlich beruflich?“\n• schon = reassurance: „Das wird schon klappen.“ (It'll be fine.)\n• bloß / nur = warning: „Mach das bloß nicht!“ (Don't you dare do that!)",
        "• eben / halt = ийм л байна, юу ч хийх аргагүй (halt нь өмнөд нутгийнх, илүү ярианых): „Das ist eben so.“ (Ийм л юм даа.) „Dann musst du halt warten.“ (Тэгвэл хүлээх л хэрэгтэй.)\n• wohl = магадгүй, байх: „Er hat wohl keine Lust.“ (Түүнд хүсэл алга бололтой.) „Das wird wohl stimmen.“\n• denn = асуултад сонирхол, гайхлыг харуулна: „Was machst du denn hier?“ (Чи энд юу хийж байгаа юм бэ?) „Wie heißt du denn?“ Асуултыг илүү дулаан, шууд бус болгоно.\n• eigentlich = дашрамд / угтаа, шинэ сэдвийг зөөлөн эхлүүлнэ: „Wie alt bist du eigentlich?“ (Дашрамд, чи хэдэн настай вэ?) „Was machst du eigentlich beruflich?“\n• schon = тайвшруулах: „Das wird schon klappen.“ (Болно оо, санаа зоволтгүй.)\n• bloß / nur = сэрэмжлүүлэг: „Mach das bloß nicht!“ (Битгий тэгээрэй шүү!)",
      ),
      T(
        "Particles in the exam and in life",
        "Шалгалт ба амьдрал дахь сул үг",
        "In the Goethe C1 listening test, particles reveal attitudes: is the speaker annoyed, resigned, surprised? „Das ist halt so“ (resignation) is different from „Das ist ja toll“ (enthusiasm or irony, depending on intonation).\n\nIn your own speech use one or two particles per sentence at most. Typical friendly combinations:\n„Na, wie geht's dir denn so?“\n„Ruf mich doch einfach mal an!“\n„Das ist ja wohl nicht dein Ernst!“ (You can't be serious! — indignation)",
        "Goethe C1-ийн сонсголын шалгалтад сул үг хандлагыг илчилдэг: ярьж буй хүн бухимдаж байна уу, бууж өгсөн үү, гайхаж байна уу? „Das ist halt so“ (бууж өгсөн) нь „Das ist ja toll“ (урам, эсвэл аялгаас хамааран ёгт)-оос өөр.\n\nӨөрийн ярианд нэг өгүүлбэрт хамгийн ихдээ нэг хоёр сул үг хэрэглэ. Түгээмэл найрсаг хослол:\n„Na, wie geht's dir denn so?“ (За, чи ер нь яаж байна даа?)\n„Ruf mich doch einfach mal an!“ (Надад нэг залгаарай л даа!)\n„Das ist ja wohl nicht dein Ernst!“ (Чи наргиж байгаа биз дээ! — уур)",
      ),
      N("denn is only a particle in questions. In statements, denn is the conjunction „because“: Ich bleibe, denn es regnet.", "denn зөвхөн асуултад сул үг байна. Өгүүлбэрт denn нь „учир нь“ гэсэн холбоос: Ich bleibe, denn es regnet."),
    ],
    [
      ["halt", "хальт", "just (resignation)", "л даа (бууж өгөх)"],
      ["eben", "ээбэн", "just, simply", "л, ийм л"],
      ["wohl", "воол", "probably", "байх, бололтой"],
      ["eigentlich", "айгэнтлих", "actually, by the way", "угтаа, дашрамд"],
      ["bloß", "блоос", "(warning) just don't", "битгий ... шүү"],
      ["der Ernst", "дэр эрнст", "seriousness", "ноцтой байдал"],
    ],
    [
      ["Was machst du denn hier?", "вас махст ду дэн хиир", "Чи энд юу хийж байгаа юм бэ?"],
      ["Das ist halt so, da kann man nichts machen.", "дас ист хальт зоо да кан ман нихтс махэн", "Ийм л юм даа, юу ч хийж чадахгүй."],
      ["Keine Sorge, das wird schon klappen.", "кайнэ зоргэ дас вирт шоон клаппэн", "Санаа зоволтгүй, болно оо."],
      ["Wo wohnst du eigentlich?", "воо воонст ду айгэнтлих", "Дашрамд, чи хаана амьдардаг вэ?"],
    ],
    [
      ["„Er ist wohl krank.“ means…", "„Er ist wohl krank.“ гэдэг нь…", ["He is certainly ill.", "He is probably ill.", "He is not ill.", "He was ill."], 1],
      ["Which particle expresses resignation?", "Аль сул үг бууж өгөхийг илэрхийлэх вэ?", ["denn", "halt", "doch", "mal"], 1],
      ["„Mach das bloß nicht!“ is…", "„Mach das bloß nicht!“ бол…", ["a warning", "praise", "a question", "a compliment"], 0],
      ["„eigentlich“ in a question often…", "Асуулт дахь „eigentlich“ ихэвчлэн…", ["starts a new topic softly", "makes it rude", "makes it past tense", "means 'never'"], 0],
    ],
  ),
  L(
    "gc1-diskussion",
    ["Discussion strategies", "Хэлэлцүүлгийн арга барил"],
    ["Interrupt politely, keep the floor, disagree diplomatically and find a compromise.", "Эелдгээр яриа таслах, үгээ хадгалах, дипломат байдлаар эсэргүүцэх, буулт хайх."],
    25,
    [
      T(
        "Taking and keeping the floor",
        "Үг авах ба хадгалах",
        "• Interrupting: Entschuldigung, wenn ich Sie kurz unterbreche, … / Darf ich da kurz einhaken?\n• Keeping the floor: Lassen Sie mich bitte ausreden. / Ich bin gleich fertig. / Einen Moment noch, …\n• Coming back: Um auf das Thema zurückzukommen, … / Wie ich vorhin schon sagte, …\n• Clarifying: Habe ich Sie richtig verstanden, dass …? / Was genau meinen Sie mit …?\n\nIn German discussions, direct disagreement is normal and not rude, but personal attacks are. Criticise the argument, not the person.",
        "• Яриа таслах: Entschuldigung, wenn ich Sie kurz unterbreche, … (Түр яриаг тань тасалсанд уучлаарай, …) / Darf ich da kurz einhaken? (Энд нэг юм нэмж болох уу?)\n• Үгээ хадгалах: Lassen Sie mich bitte ausreden. (Үгээ дуусгая.) / Ich bin gleich fertig. / Einen Moment noch, …\n• Буцаж ирэх: Um auf das Thema zurückzukommen, … (Сэдэв рүүгээ буцаж ирвэл, …) / Wie ich vorhin schon sagte, …\n• Тодруулах: Habe ich Sie richtig verstanden, dass …? / Was genau meinen Sie mit …?\n\nГерман хэлэлцүүлэгт шууд эсэргүүцэх нь хэвийн, бүдүүлэг биш, харин хувь хүн рүү дайрах нь бүдүүлэг. Хүнийг биш, үндэслэлийг шүүмжил.",
      ),
      T(
        "Disagreeing and compromising",
        "Эсэргүүцэх ба буулт хийх",
        "Diplomatic disagreement:\n• Da bin ich anderer Meinung.\n• Das sehe ich etwas anders.\n• Da muss ich Ihnen widersprechen.\n• Im Prinzip haben Sie recht, aber …\n• Das mag sein, allerdings sollte man bedenken, dass …\n\nFinding a compromise:\n• Wie wäre es, wenn wir …?\n• Könnten wir uns darauf einigen, dass …?\n• Ich könnte mir vorstellen, dass …\n• Ein Kompromiss wäre, …\n• Dann halten wir fest: …",
        "Дипломат эсэргүүцэл:\n• Da bin ich anderer Meinung. (Үүнд би өөр бодолтой байна.)\n• Das sehe ich etwas anders. (Би үүнийг арай өөрөөр харж байна.)\n• Da muss ich Ihnen widersprechen. (Энд би танд эсэргүүцэх ёстой.)\n• Im Prinzip haben Sie recht, aber … (Зарчмын хувьд та зөв, гэхдээ …)\n• Das mag sein, allerdings sollte man bedenken, dass … (Тийм байж магадгүй, гэхдээ … гэдгийг бодолцох хэрэгтэй.)\n\nБуулт хайх:\n• Wie wäre es, wenn wir …? (Хэрэв бид … бол ямар вэ?)\n• Könnten wir uns darauf einigen, dass …? (… гэж тохиролцож болох уу?)\n• Ich könnte mir vorstellen, dass …\n• Ein Kompromiss wäre, …\n• Dann halten wir fest: … (Тэгвэл бид ингэж тэмдэглэе: …)",
      ),
      N("In the Goethe C1 speaking test (Teil 2) you discuss with a partner and must reach a decision. Use these phrases actively.", "Goethe C1 ярианы шалгалтад (2-р хэсэг) хамтрагчтайгаа ярилцаж шийдвэрт хүрэх ёстой. Эдгээр хэллэгийг идэвхтэй хэрэглэ."),
    ],
    [
      ["unterbrechen", "унтэрбрэхэн", "to interrupt", "яриа таслах"],
      ["ausreden lassen", "аусрээдэн лассэн", "to let someone finish", "үгээ дуусгуулах"],
      ["widersprechen", "видэршпрэхэн", "to contradict", "эсэргүүцэх"],
      ["sich einigen", "зих айнигэн", "to agree", "тохиролцох"],
      ["der Kompromiss", "дэр компромис", "compromise", "буулт"],
      ["bedenken", "бэдэнкэн", "to consider", "бодолцох"],
    ],
    [
      ["Darf ich da kurz einhaken?", "дарф их да курц айнхаакэн", "Энд нэг юм нэмж болох уу?"],
      ["Lassen Sie mich bitte ausreden.", "лассэн зи мих биттэ аусрээдэн", "Үгээ дуусгая."],
      ["Das sehe ich etwas anders.", "дас зээ их этвас андэрс", "Би үүнийг арай өөрөөр харж байна."],
      ["Könnten wir uns auf einen Kompromiss einigen?", "кёнтэн вир унс ауф айнэн компромис айнигэн", "Бид буулт хийж тохиролцож болох уу?"],
    ],
    [
      ["Polite way to interrupt:", "Яриа таслах эелдэг арга:", ["Seien Sie still!", "Entschuldigung, wenn ich kurz unterbreche …", "Das ist falsch!", "Hören Sie auf!"], 1],
      ["„Lassen Sie mich ausreden“ means…", "„Lassen Sie mich ausreden“ гэдэг нь…", ["Let me finish.", "Let me leave.", "Let me read.", "Let me think."], 0],
      ["Diplomatic disagreement:", "Дипломат эсэргүүцэл:", ["Sie haben keine Ahnung.", "Das sehe ich etwas anders.", "Unsinn!", "Quatsch!"], 1],
      ["„Dann halten wir fest …“ is used to…", "„Dann halten wir fest …“-ийг … хэрэглэдэг", ["summarise an agreement", "start a fight", "greet someone", "ask the time"], 0],
    ],
  ),
  L(
    "gc1-ironie-hoeflichkeit",
    ["Politeness, indirectness and irony", "Эелдэг байдал, шууд бус байдал, ёгт"],
    ["Konjunktiv II for politeness, Germans' directness, and how to spot irony.", "Эелдэг байдлын Konjunktiv II, германчуудын шууд байдал, ёгтыг хэрхэн таних."],
    25,
    [
      T(
        "Direct but polite",
        "Шууд боловч эелдэг",
        "Germans are often described as direct: „Das gefällt mir nicht.“ „Das ist falsch.“ This is not rudeness; it is valued as honesty (Ehrlichkeit) and clarity (Klarheit). Mongolians, who are often more indirect with older people or superiors, may find it harsh.\n\nPoliteness is expressed through grammar, not through vagueness:\n• Konjunktiv II: Könnten Sie …? Würden Sie …? Ich hätte gern … Wäre es möglich, …?\n• Softeners: vielleicht, eventuell, etwas, ein bisschen: „Das ist vielleicht etwas zu teuer.“\n• Questions instead of orders: „Würde es Ihnen etwas ausmachen, das Fenster zu schließen?“",
        "Германчуудыг ихэвчлэн шулуун шударга гэж тодорхойлдог: „Das gefällt mir nicht.“ (Энэ надад таалагдахгүй байна.) „Das ist falsch.“ (Энэ буруу.) Энэ бол бүдүүлэг байдал биш; үнэнч байдал (Ehrlichkeit), тодорхой байдал (Klarheit) гэж үнэлэгддэг. Ахмад хүн, дарга нартайгаа ихэвчлэн шууд бусаар харьцдаг монголчуудад энэ нь хатуу санагдаж магадгүй.\n\nЭелдэг байдлыг тодорхой бус байдлаар биш, хэл зүйгээр илэрхийлнэ:\n• Konjunktiv II: Könnten Sie …? Würden Sie …? Ich hätte gern … Wäre es möglich, …?\n• Зөөлрүүлэгч: vielleicht, eventuell, etwas, ein bisschen: „Das ist vielleicht etwas zu teuer.“\n• Тушаалын оронд асуулт: „Würde es Ihnen etwas ausmachen, das Fenster zu schließen?“ (Цонхоо хаавал танд төвөг болох уу?)",
      ),
      T(
        "Recognising irony",
        "Ёгтыг таних",
        "Irony says the opposite of what is meant. Signals: exaggerated praise, particles like ja and wirklich, a flat or stretched intonation, and a situation that clearly contradicts the words.\n\n• It is raining on your holiday: „Na toll! Super Wetter!“ = terrible weather.\n• Someone arrives an hour late: „Du bist ja pünktlich wie immer.“\n• „Das hast du ja wieder prima hingekriegt.“ = you messed it up again.\n\nGerman humour also loves understatement: „nicht ganz unproblematisch“ (= very problematic), „nicht gerade billig“ (= expensive).",
        "Ёгт нь бодож байгаагийн эсрэгийг хэлдэг. Шинж тэмдэг: хэт магтаал, ja, wirklich зэрэг сул үг, хавтгай эсвэл сунжирсан аялга, үгтэй илт зөрчилдөх нөхцөл байдал.\n\n• Амралтаар бороо орж байна: „Na toll! Super Wetter!“ = муу цаг агаар.\n• Хэн нэгэн цагаар хоцорч ирэв: „Du bist ja pünktlich wie immer.“ (Чи урьдын адил цагтаа ирлээ дээ.)\n• „Das hast du ja wieder prima hingekriegt.“ = чи дахиад л бүтэлгүйтүүллээ.\n\nГерман хошигнол бас дутуу хэлэх (understatement)-д дуртай: „nicht ganz unproblematisch“ (= маш асуудалтай), „nicht gerade billig“ (= үнэтэй).",
      ),
      N("If you are unsure whether someone is ironic, you can ask: „Meinst du das ernst?“ (Are you serious?)", "Хэн нэгэн ёгтолж байгаа эсэхэд эргэлзвэл асууж болно: „Meinst du das ernst?“ (Чи ноцтой хэлж байна уу?)"),
    ],
    [
      ["die Ehrlichkeit", "ди ээрлихкайт", "honesty", "үнэнч байдал"],
      ["direkt", "дирэкт", "direct", "шууд"],
      ["höflich", "хёофлих", "polite", "эелдэг"],
      ["die Ironie", "ди ирони", "irony", "ёгт"],
      ["ausmachen", "аусмахэн", "to bother, to matter", "төвөг болох"],
      ["eventuell", "эвэнтуэль", "possibly (false friend!)", "магадгүй (eventually биш!)"],
    ],
    [
      ["Würde es Ihnen etwas ausmachen, leiser zu sprechen?", "вүрдэ эс иинэн этвас аусмахэн лайзэр цу шпрэхэн", "Арай намуухан ярьвал танд төвөг болох уу?"],
      ["Das ist vielleicht etwas zu optimistisch.", "дас ист филлайхт этвас цу оптимистиш", "Энэ магадгүй арай хэт өөдрөг байна."],
      ["Na toll, jetzt regnet es auch noch!", "на толь етцт рээгнэт эс аух нох", "Ёстой гоё, одоо бас бороо орж байна!"],
      ["Das Hotel war nicht gerade billig.", "дас хотэль ваар нихт гэраадэ биллих", "Зочид буудал тийм ч хямд биш байсан."],
    ],
    [
      ["„eventuell“ means…", "„eventuell“ гэдэг нь…", ["eventually", "possibly", "finally", "never"], 1],
      ["„Na super!“ when your train is cancelled is…", "Галт тэрэг цуцлагдахад „Na super!“ гэвэл…", ["sincere praise", "irony", "a question", "a greeting"], 1],
      ["„nicht ganz billig“ usually means…", "„nicht ganz billig“ ихэвчлэн…", ["cheap", "expensive", "free", "on sale"], 1],
      ["Polite request form:", "Эелдэг хүсэлтийн хэлбэр:", ["Mach das!", "Könnten Sie das bitte machen?", "Du machst das.", "Das machen!"], 1],
    ],
  ),
  L(
    "gc1-telefon-small-talk",
    ["Small talk, phone calls and networking", "Жижиг яриа, утсаар ярих, танилын хүрээ"],
    ["Start conversations, handle difficult calls and build professional contacts.", "Яриа эхлүүлэх, хүнд дуудлагыг шийдэх, мэргэжлийн харилцаа холбоо тогтоох."],
    25,
    [
      T(
        "Small talk the German way",
        "Герман маягийн жижиг яриа",
        "Germans do small talk less than Americans, but at conferences, parties and work it matters. Safe topics: the weather, the journey (Hatten Sie eine gute Anreise?), the event, food, travel, hobbies. Avoid at first: salary, age, weight, religion, politics in detail.\n\nOpeners:\n• Sind Sie auch zum ersten Mal hier?\n• Woher kennen Sie den Gastgeber?\n• Ein toller Vortrag, oder?\n\nTalking about Mongolia gives you an easy topic: most Germans are curious. Prepare a two-minute answer to „Wie ist das Leben in der Mongolei?“",
        "Германчууд америкчуудаас бага жижиг яриа хийдэг ч хурал, үдэшлэг, ажил дээр чухал. Аюулгүй сэдэв: цаг агаар, аялал (Hatten Sie eine gute Anreise? Сайн ирэв үү?), арга хэмжээ, хоол, аялал, хобби. Эхэндээ зайлсхий: цалин, нас, жин, шашин, улс төрийн дэлгэрэнгүй.\n\nЭхлэх хэллэг:\n• Sind Sie auch zum ersten Mal hier? (Та ч бас анх удаа ирж байна уу?)\n• Woher kennen Sie den Gastgeber? (Та гэрийн эзнийг хаанаас таних вэ?)\n• Ein toller Vortrag, oder? (Гоё илтгэл байлаа, тийм үү?)\n\nМонголын тухай ярих нь танд амархан сэдэв өгнө: ихэнх германчууд сонирхдог. „Wie ist das Leben in der Mongolei?“ гэсэн асуултад хоёр минутын хариулт бэлд.",
      ),
      T(
        "Difficult phone calls",
        "Хүнд утасны яриа",
        "Phone calls are hard because you cannot see the speaker. Useful phrases:\n• Könnten Sie das bitte buchstabieren?\n• Entschuldigung, die Verbindung ist schlecht. Könnten Sie das wiederholen?\n• Ich verbinde Sie. / Bleiben Sie bitte dran.\n• Darf ich ihm etwas ausrichten? (Can I give him a message?)\n• Ich rufe wegen … an. / Es geht um Folgendes: …\n• Ich fasse kurz zusammen: Wir treffen uns am Dienstag um zehn.\n\nNetworking: Darf ich Ihnen meine Karte geben? / Wollen wir uns auf LinkedIn vernetzen? / Ich melde mich nächste Woche bei Ihnen.",
        "Утсаар ярих нь ярьж буй хүнээ харахгүй тул хэцүү. Хэрэгтэй хэллэг:\n• Könnten Sie das bitte buchstabieren? (Үүнийг үсэглэж хэлж өгнө үү?)\n• Entschuldigung, die Verbindung ist schlecht. Könnten Sie das wiederholen? (Холболт муу байна, давтаж хэлнэ үү?)\n• Ich verbinde Sie. (Би таныг холбож өгье.) / Bleiben Sie bitte dran. (Утсаа бүү салга.)\n• Darf ich ihm etwas ausrichten? (Түүнд юу дамжуулах вэ?)\n• Ich rufe wegen … an. / Es geht um Folgendes: … (Асуудал ийм байна: …)\n• Ich fasse kurz zusammen: Wir treffen uns am Dienstag um zehn. (Товч дүгнэе: бид мягмар гарагт 10 цагт уулзана.)\n\nХарилцааны хүрээ: Darf ich Ihnen meine Karte geben? / Wollen wir uns auf LinkedIn vernetzen? / Ich melde mich nächste Woche bei Ihnen. (Ирэх долоо хоногт тантай холбогдоё.)",
      ),
      N("Germans answer the phone with their surname: „Müller.“ or „Firma Schmidt, Sie sprechen mit Anna Weber.“", "Германчууд утсаа овгоороо авдаг: „Müller.“ эсвэл „Firma Schmidt, Sie sprechen mit Anna Weber.“"),
    ],
    [
      ["die Anreise", "ди анрайзэ", "journey (to a place)", "ирэх аялал"],
      ["der Gastgeber", "дэр гастгээбэр", "host", "гэрийн эзэн, зохион байгуулагч"],
      ["buchstabieren", "буухштабиирэн", "to spell", "үсэглэх"],
      ["ausrichten", "аусрихтэн", "to pass on (a message)", "дамжуулах"],
      ["sich vernetzen", "зих фэрнэцэн", "to connect, to network", "холбоо тогтоох"],
      ["sich melden", "зих мэльдэн", "to get in touch", "холбогдох"],
    ],
    [
      ["Hatten Sie eine gute Anreise?", "хаттэн зи айнэ гуутэ анрайзэ", "Сайн ирэв үү?"],
      ["Könnten Sie Ihren Namen bitte buchstabieren?", "кёнтэн зи иирэн наамэн биттэ буухштабиирэн", "Нэрээ үсэглэж хэлж өгнө үү?"],
      ["Darf ich ihr etwas ausrichten?", "дарф их иир этвас аусрихтэн", "Түүнд юу дамжуулах вэ?"],
      ["Ich melde mich morgen bei Ihnen.", "их мэльдэ мих моргэн бай иинэн", "Маргааш тантай холбогдоё."],
    ],
    [
      ["Safe small-talk topic in Germany:", "Германд аюулгүй жижиг ярианы сэдэв:", ["your salary", "the journey here", "someone's weight", "religion"], 1],
      ["„Bleiben Sie bitte dran“ on the phone means…", "Утсаар „Bleiben Sie bitte dran“ гэдэг нь…", ["Please hang up.", "Please hold the line.", "Please call later.", "Please speak louder."], 1],
      ["„Darf ich etwas ausrichten?“ offers to…", "„Darf ich etwas ausrichten?“ нь … санал болгож байна", ["take a message", "fix something", "cook something", "send money"], 0],
      ["How do Germans often answer the phone?", "Германчууд ихэвчлэн утсаа хэрхэн авдаг вэ?", ["with their surname", "with 'Hello?' only", "with their age", "silently"], 0],
    ],
  ),
];

/* ───────────── Module 4: Academic German ───────────── */

const m4 = [
  L(
    "gc1-studium",
    ["Studying in Germany", "Германд суралцах"],
    ["Universities, Studiengänge, Semester, Seminare and the language of campus life.", "Их сургууль, мэргэжлийн хөтөлбөр, семестр, семинар, оюутны амьдралын хэл."],
    25,
    [
      T(
        "The German university system",
        "Германы их сургуулийн тогтолцоо",
        "Germany is popular with Mongolian students: most public universities charge no tuition fees (only a Semesterbeitrag of about 150–400 euros), though some states charge fees for non-EU students (for example Baden-Württemberg).\n\n• Universität: research-oriented; Fachhochschule / Hochschule für angewandte Wissenschaften: practical, with internships.\n• Bachelor (6–8 semesters), Master (2–4 semesters), Promotion (doctorate).\n• Wintersemester (October–March) and Sommersemester (April–September).\n• Vorlesung (lecture), Seminar (small class with discussion and presentations), Übung (exercise class), Tutorium (led by a student).\n• Hausarbeit (term paper), Klausur (written exam), Referat (presentation), Credits = ECTS-Punkte.\n\nFor admission, many programmes require DSH-2, TestDaF 4×4 or Goethe C1/C2: that is why this course matters.",
        "Герман нь монгол оюутнуудын дунд алдартай: ихэнх улсын их сургууль сургалтын төлбөр авдаггүй (зөвхөн 150–400 евро орчим семестрийн хураамж), гэхдээ зарим муж ЕХ-ны бус оюутнаас төлбөр авдаг (жишээ нь Баден-Вюртемберг).\n\n• Universität: судалгаанд чиглэсэн; Fachhochschule / Hochschule für angewandte Wissenschaften: практик, дадлагатай.\n• Бакалавр (6–8 семестр), магистр (2–4 семестр), Promotion (доктор).\n• Өвлийн семестр (10-р сараас 3-р сар), зуны семестр (4-р сараас 9-р сар).\n• Vorlesung (лекц), Seminar (хэлэлцүүлэг, илтгэлтэй жижиг анги), Übung (дасгалын хичээл), Tutorium (оюутан удирддаг).\n• Hausarbeit (курсын ажил), Klausur (бичгийн шалгалт), Referat (илтгэл), кредит = ECTS-Punkte.\n\nОлон хөтөлбөр элсэлтэд DSH-2, TestDaF 4×4 эсвэл Goethe C1/C2 шаарддаг: тиймээс энэ сургалт чухал.",
      ),
      T(
        "Language of campus life",
        "Оюутны амьдралын хэл",
        "• sich einschreiben / immatrikulieren: to enrol; die Exmatrikulation: leaving university\n• das Studentenwerk: student services (Mensa = canteen, dorms, BAföG advice)\n• das Wohnheim: student residence; die WG (Wohngemeinschaft): shared flat\n• die Sprechstunde: a professor's office hours\n• das Prüfungsamt: examination office\n• der Studienberater: academic adviser\n• die Regelstudienzeit: standard length of a programme\n\nIn seminars, students often call each other du, but professors are addressed as Herr / Frau Professor(in) + surname, or simply Herr / Frau + surname, with Sie.",
        "• sich einschreiben / immatrikulieren: элсэн бүртгүүлэх; die Exmatrikulation: их сургуулиас гарах\n• das Studentenwerk: оюутны үйлчилгээ (Mensa = гуанз, дотуур байр, BAföG тэтгэлгийн зөвлөгөө)\n• das Wohnheim: оюутны байр; die WG (Wohngemeinschaft): хамтран амьдардаг байр\n• die Sprechstunde: профессорын уулзах цаг\n• das Prüfungsamt: шалгалтын алба\n• der Studienberater: сургалтын зөвлөх\n• die Regelstudienzeit: хөтөлбөрийн стандарт хугацаа\n\nСеминарт оюутнууд бие биедээ ихэвчлэн du гэдэг ч профессорыг Herr / Frau Professor(in) + овог, эсвэл зүгээр Herr / Frau + овгоор, Sie-гээр хандана.",
      ),
      N("Check current fees and admission rules on the university's own site and on uni-assist.de: they change between states and years.", "Одоогийн төлбөр, элсэлтийн дүрмийг их сургуулийн өөрийн сайт болон uni-assist.de-ээс шалга: муж, жилээс хамаарч өөрчлөгддөг."),
    ],
    [
      ["die Vorlesung", "ди форлээзунг", "lecture", "лекц"],
      ["die Hausarbeit", "ди хаусарбайт", "term paper", "курсын ажил"],
      ["die Klausur", "ди клаузуур", "written exam", "бичгийн шалгалт"],
      ["sich einschreiben", "зих айншрайбэн", "to enrol", "элсэн бүртгүүлэх"],
      ["die Sprechstunde", "ди шпрэхштундэ", "office hours", "уулзах цаг"],
      ["das Wohnheim", "дас воонхайм", "student residence", "оюутны байр"],
      ["die Studiengebühr", "ди штудиэнгэбүүр", "tuition fee", "сургалтын төлбөр"],
    ],
    [
      ["Ich habe mich für Maschinenbau eingeschrieben.", "их хаабэ мих фүр машиинэнбау айнгэшриибэн", "Би машин үйлдвэрлэлийн мэргэжлээр элссэн."],
      ["Die Klausur findet am Ende des Semesters statt.", "ди клаузуур финдэт ам эндэ дэс зэмэстэрс штат", "Бичгийн шалгалт семестрийн төгсгөлд болно."],
      ["Kann ich in Ihre Sprechstunde kommen?", "кан их ин иирэ шпрэхштундэ коммэн", "Таны уулзах цагаар очиж болох уу?"],
      ["Für das Studium brauche ich die DSH-2.", "фүр дас штудиум браухэ их ди дэ-эс-хаа цвай", "Сурахын тулд надад DSH-2 хэрэгтэй."],
    ],
    [
      ["A small class with discussion and presentations is a…", "Хэлэлцүүлэг, илтгэлтэй жижиг анги бол…", ["Vorlesung", "Seminar", "Mensa", "Klausur"], 1],
      ["„die Sprechstunde“ is…", "„die Sprechstunde“ бол…", ["a speaking exam", "a professor's office hours", "a language course", "a phone call"], 1],
      ["Fachhochschulen are known for being…", "Fachhochschule-ууд … гэдгээрээ алдартай", ["purely theoretical", "practical, with internships", "only for doctors", "private only"], 1],
      ["„die Mensa“ is the university…", "„die Mensa“ бол их сургуулийн…", ["library", "canteen", "dorm", "office"], 1],
    ],
  ),
  L(
    "gc1-wissenschaftssprache",
    ["The language of science", "Шинжлэх ухааны хэл"],
    ["Impersonal style, hedging and the typical verbs of academic German.", "Хүний биегүй хэв, болгоомжтой илэрхийлэл, эрдэм шинжилгээний герман хэлний түгээмэл үйл үг."],
    30,
    [
      T(
        "Features of academic German",
        "Эрдэм шинжилгээний герман хэлний онцлог",
        "Academic German (Wissenschaftssprache) avoids ich and emotion. It uses:\n• Passive and man: Es wurde untersucht, ob … / Man kann davon ausgehen, dass …\n• Impersonal constructions: Es zeigt sich, dass … / Es ist anzunehmen, dass …\n• Nominal style and Funktionsverbgefüge: eine Analyse durchführen, zu dem Ergebnis kommen.\n• Hedging (careful claims): Es scheint, dass … / Dies deutet darauf hin, dass … / vermutlich, weitgehend, tendenziell.\n\nTypical verbs: untersuchen (to examine), analysieren, belegen (to prove with evidence), feststellen (to find), ableiten (to derive), aufzeigen (to show), erörtern (to discuss), sich befassen mit (to deal with).",
        "Эрдэм шинжилгээний герман хэл (Wissenschaftssprache) ich болон сэтгэл хөдлөлөөс зайлсхийдэг. Хэрэглэдэг нь:\n• Үйлдэгдэх хэв, man: Es wurde untersucht, ob … (… эсэхийг судалсан.) / Man kann davon ausgehen, dass … (… гэж үзэж болно.)\n• Хүний биегүй бүтэц: Es zeigt sich, dass … (… нь харагдаж байна.) / Es ist anzunehmen, dass … (… гэж таамаглах үндэстэй.)\n• Нэрийн хэв, Funktionsverbgefüge: eine Analyse durchführen, zu dem Ergebnis kommen.\n• Болгоомжтой илэрхийлэл: Es scheint, dass … / Dies deutet darauf hin, dass … (Энэ нь … гэдгийг илтгэж байна.) / vermutlich, weitgehend, tendenziell.\n\nТүгээмэл үйл үг: untersuchen (судлах), analysieren (шинжлэх), belegen (нотлох), feststellen (тогтоох), ableiten (гаргах), aufzeigen (харуулах), erörtern (хэлэлцэх), sich befassen mit (авч үзэх).",
      ),
      T(
        "Structuring an academic text",
        "Эрдэм шинжилгээний бичвэрийн бүтэц",
        "• Introduction: Die vorliegende Arbeit befasst sich mit … / Ziel dieser Arbeit ist es, … zu untersuchen.\n• Research question: Im Mittelpunkt steht die Frage, inwiefern …\n• Method: Zu diesem Zweck wurden 200 Personen befragt.\n• Results: Die Ergebnisse zeigen, dass … / Es lässt sich feststellen, dass …\n• Discussion: Dies lässt sich unter anderem dadurch erklären, dass …\n• Conclusion: Zusammenfassend lässt sich sagen, dass … / Abschließend bleibt festzuhalten, dass …\n\n„Die vorliegende Arbeit“ (this paper) is a classic academic phrase.",
        "• Оршил: Die vorliegende Arbeit befasst sich mit … (Энэхүү ажил … -ыг авч үзнэ.) / Ziel dieser Arbeit ist es, … zu untersuchen.\n• Судалгааны асуулт: Im Mittelpunkt steht die Frage, inwiefern … (Гол асуулт нь … хэр зэрэг вэ гэдэг.)\n• Арга зүй: Zu diesem Zweck wurden 200 Personen befragt. (Үүний тулд 200 хүнээс асуулга авсан.)\n• Үр дүн: Die Ergebnisse zeigen, dass … / Es lässt sich feststellen, dass …\n• Хэлэлцүүлэг: Dies lässt sich unter anderem dadurch erklären, dass …\n• Дүгнэлт: Zusammenfassend lässt sich sagen, dass … / Abschließend bleibt festzuhalten, dass …\n\n„Die vorliegende Arbeit“ (энэхүү ажил) бол сонгодог эрдэм шинжилгээний хэллэг.",
      ),
      N("In German academic writing, avoid absolute words like immer, nie, alle, beweisen unless you really have proof. Prefer meist, selten, viele, belegen.", "Герман эрдэм шинжилгээний бичгэд баттай нотолгоогүй бол immer, nie, alle, beweisen зэрэг туйлын үгээс зайлсхий. meist, selten, viele, belegen-ийг илүүд үз."),
    ],
    [
      ["untersuchen", "унтэрзуухэн", "to examine, to investigate", "судлах"],
      ["belegen", "бэлээгэн", "to prove with evidence", "нотлох, баримтаар батлах"],
      ["feststellen", "фэстштэллэн", "to find, to establish", "тогтоох"],
      ["vorliegend", "форлийгэнт", "present, this (paper)", "энэхүү"],
      ["die Fragestellung", "ди фраагэштэллунг", "research question", "судалгааны асуулт"],
      ["tendenziell", "тэндэнциэль", "tending to, generally", "чиг хандлагын хувьд"],
    ],
    [
      ["Die vorliegende Arbeit befasst sich mit der Migration nach Ulaanbaatar.", "ди форлийгэндэ арбайт бэфаст зих мит дэр миграциоон наах улаанбаатар", "Энэхүү ажил Улаанбаатар руу чиглэсэн шилжилт хөдөлгөөнийг авч үзнэ."],
      ["Die Ergebnisse deuten darauf hin, dass das Einkommen steigt.", "ди эргээпнисэ дойтэн дараухин дас дас айнкоммэн штайкт", "Үр дүн орлого өсөж байгааг илтгэж байна."],
      ["Es ist anzunehmen, dass sich dieser Trend fortsetzt.", "эс ист анцунээмэн дас зих диизэр трэнд фортзэцт", "Энэ чиг хандлага үргэлжилнэ гэж таамаглах үндэстэй."],
      ["Zusammenfassend lässt sich sagen, dass die Hypothese bestätigt wurde.", "цузаммэнфассэнт лэст зих заагэн дас ди хюпотээзэ бэштээтигт вурдэ", "Дүгнэж хэлэхэд таамаглал батлагдсан."],
    ],
    [
      ["Typical hedging phrase:", "Болгоомжтой илэрхийллийн түгээмэл хэллэг:", ["Das ist absolut sicher.", "Dies deutet darauf hin, dass …", "Ich glaube das nicht.", "Das ist Quatsch."], 1],
      ["„die vorliegende Arbeit“ means…", "„die vorliegende Arbeit“ гэдэг нь…", ["the previous work", "this paper", "the lying work", "the next chapter"], 1],
      ["Academic German avoids…", "Эрдэм шинжилгээний герман хэл … -аас зайлсхийдэг", ["the passive", "emotion and 'ich'", "nouns", "long sentences"], 1],
      ["„belegen“ in science means…", "Шинжлэх ухаанд „belegen“ гэдэг нь…", ["to cover with butter", "to support with evidence", "to book a course only", "to lie"], 1],
    ],
  ),
  L(
    "gc1-zitieren-paraphrasieren",
    ["Quoting, paraphrasing and reporting sources", "Иш татах, өөрийн үгээр хэлэх, эх сурвалжийг дамжуулах"],
    ["laut, zufolge, Konjunktiv I and avoiding plagiarism.", "laut, zufolge, Konjunktiv I болон хулгайн бүтээлээс зайлсхийх."],
    30,
    [
      T(
        "Reporting what others wrote",
        "Бусдын бичсэнийг дамжуулах",
        "In academic and journalistic writing, you must show clearly whose idea it is:\n• laut + Dat / Gen: Laut einer Studie der OECD …\n• zufolge (after the noun, + Dat): Einer Umfrage zufolge …\n• nach + Dat: Nach Ansicht von Experten …\n• wie X betont / feststellt / hervorhebt, …\n• X vertritt die These / die Auffassung, dass …\n\nIndirect speech uses Konjunktiv I: Der Autor behauptet, die Ergebnisse seien eindeutig. Er weist darauf hin, dass weitere Studien nötig seien.\n\nVerbs of reporting show the writer's attitude: betonen (stress), einräumen (concede), bezweifeln (doubt), kritisieren, behaupten (claim — slightly sceptical).",
        "Эрдэм шинжилгээ, сэтгүүл зүйн бичгэд хэний санаа болохыг тодорхой харуулах ёстой:\n• laut + Dat / Gen: Laut einer Studie der OECD … (OECD-ийн судалгаагаар …)\n• zufolge (нэр үгийн дараа, + Dat): Einer Umfrage zufolge … (Нэгэн санал асуулгын дагуу …)\n• nach + Dat: Nach Ansicht von Experten … (Мэргэжилтнүүдийн үзэж буйгаар …)\n• wie X betont / feststellt / hervorhebt, … (X-ийн онцолсончлон …)\n• X vertritt die These / die Auffassung, dass … (X … гэсэн байр суурьтай.)\n\nШууд бус ярианд Konjunktiv I хэрэглэнэ: Der Autor behauptet, die Ergebnisse seien eindeutig. (Зохиогч үр дүн тодорхой гэж батлав.) Er weist darauf hin, dass weitere Studien nötig seien.\n\nДамжуулах үйл үг зохиогчийн хандлагыг харуулна: betonen (онцлох), einräumen (хүлээн зөвшөөрөх), bezweifeln (эргэлзэх), kritisieren, behaupten (батлах — бага зэрэг эргэлзээтэй).",
      ),
      T(
        "Quotation and plagiarism",
        "Ишлэл ба хулгайн бүтээл",
        "Direct quotation: in German quotation marks „…“ with the source: „Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt“ (Wittgenstein 1921: 5.6).\n\nParaphrase: say the idea in your own words and still give the source: Wittgenstein zufolge bestimmt die Sprache, wie weit unser Denken reicht.\n\nPlagiarism (das Plagiat) is taken very seriously in Germany: several well-known politicians have lost their doctoral titles because of copied passages in their theses (for example a former defence minister in 2011). Always cite, even when you paraphrase.",
        "Шууд ишлэл: германы хашилт „…“ ба эх сурвалжтай: „Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt“ (Миний хэлний хязгаар бол миний ертөнцийн хязгаар; Wittgenstein 1921: 5.6).\n\nӨөрийн үгээр хэлэх: санааг өөрийн үгээр илэрхийлээд эх сурвалжийг заавал заа: Wittgenstein zufolge bestimmt die Sprache, wie weit unser Denken reicht.\n\nХулгайн бүтээл (das Plagiat)-ийг Германд маш ноцтой авч үздэг: хэд хэдэн алдартай улс төрч диссертацидаа хуулсан хэсгийн улмаас докторын зэргээ хасуулсан (жишээ нь 2011 онд батлан хамгаалахын асан сайд). Өөрийн үгээр хэлсэн ч гэсэн үргэлж эх сурвалжаа заа.",
      ),
      N("Use „behaupten“ carefully: it suggests you doubt the author. For neutral reporting prefer „schreibt“, „stellt fest“, „argumentiert“.", "„behaupten“-ийг болгоомжтой хэрэглэ: та зохиогчид эргэлзэж байгааг илтгэнэ. Төвийг сахисан дамжуулалтад „schreibt“, „stellt fest“, „argumentiert“-ийг илүүд үз."),
    ],
    [
      ["laut", "лаут", "according to", "-ын дагуу, -аар"],
      ["zufolge", "цуфольгэ", "according to (after the noun)", "-ын дагуу (нэрийн дараа)"],
      ["einräumen", "айнроймэн", "to concede", "хүлээн зөвшөөрөх"],
      ["die Auffassung", "ди ауффассунг", "view, opinion", "үзэл бодол"],
      ["das Plagiat", "дас плагиаат", "plagiarism", "хулгайн бүтээл"],
      ["die Quelle", "ди квэллэ", "source", "эх сурвалж"],
    ],
    [
      ["Laut einer aktuellen Studie lernen immer mehr Mongolen Deutsch.", "лаут айнэр актуэллэн штудиэ лэрнэн иммэр мээр монгоолэн дойч", "Сүүлийн үеийн судалгаагаар улам олон монгол хүн герман хэл сурч байна."],
      ["Einer Umfrage zufolge ist die Mehrheit dafür.", "айнэр умфраагэ цуфольгэ ист ди мээрхайт дафүүр", "Санал асуулгын дагуу олонх нь дэмжиж байна."],
      ["Die Autorin räumt ein, dass die Datenlage dünn sei.", "ди аутоорин роймт айн дас ди даатэнлаагэ дүн зай", "Зохиогч өгөгдөл хангалтгүй гэдгийг хүлээн зөвшөөрч байна."],
      ["Bitte geben Sie alle Quellen an.", "биттэ гээбэн зи аллэ квэллэн ан", "Бүх эх сурвалжаа заана уу."],
    ],
    [
      ["„Einer Studie … ist das Risiko gering.“", "„Einer Studie … ist das Risiko gering.“", ["zufolge", "laut", "nach", "wegen"], 0],
      ["Which verb suggests the writer doubts the source?", "Аль үйл үг зохиогч эх сурвалжид эргэлзэж байгааг илтгэх вэ?", ["feststellen", "behaupten", "zeigen", "schreiben"], 1],
      ["Indirect speech in academic texts uses…", "Эрдэм шинжилгээний бичвэрийн шууд бус яриа … хэрэглэдэг", ["Imperativ", "Konjunktiv I", "Futur II", "Partizip I"], 1],
      ["„einräumen“ means…", "„einräumen“ гэдэг нь…", ["to tidy up", "to concede", "to deny", "to quote"], 1],
    ],
  ),
  L(
    "gc1-grafik-beschreiben",
    ["Describing graphs and statistics", "График, статистикийг тайлбарлах"],
    ["Rise, fall, share and comparison: the language of numbers.", "Өсөлт, бууралт, эзлэх хувь, харьцуулалт: тоон хэл."],
    25,
    [
      T(
        "Introducing and describing a graph",
        "Графикийг танилцуулж, тайлбарлах",
        "Introduction: Die Grafik / Das Schaubild / Das Diagramm zeigt / stellt dar / gibt Auskunft über … Die Daten stammen vom Statistischen Bundesamt aus dem Jahr 2025.\n\nChange:\n• steigen, ansteigen, zunehmen, wachsen (rise) — sinken, fallen, abnehmen, zurückgehen (fall)\n• sich verdoppeln / halbieren (double / halve)\n• gleich bleiben, stagnieren (stay the same)\n• leicht, deutlich, stark, sprunghaft (slightly, clearly, sharply, suddenly)\n• um (by) vs. auf (to): Der Anteil stieg um 5 Prozent auf 30 Prozent.\n\nShares: Der Anteil der … liegt bei 40 Prozent. / Fast die Hälfte, knapp ein Drittel, mehr als drei Viertel …",
        "Оршил: Die Grafik / Das Schaubild / Das Diagramm zeigt / stellt dar / gibt Auskunft über … (График … -ын талаар мэдээлэл өгч байна.) Die Daten stammen vom Statistischen Bundesamt aus dem Jahr 2025. (Өгөгдөл 2025 оны Холбооны статистикийн газраас авсан.)\n\nӨөрчлөлт:\n• steigen, ansteigen, zunehmen, wachsen (өсөх) — sinken, fallen, abnehmen, zurückgehen (буурах)\n• sich verdoppeln / halbieren (хоёр дахин өсөх / хагасаар буурах)\n• gleich bleiben, stagnieren (хэвээр байх)\n• leicht, deutlich, stark, sprunghaft (бага зэрэг, тодорхой, огцом, гэнэт)\n• um (-аар) ба auf (хүртэл): Der Anteil stieg um 5 Prozent auf 30 Prozent. (Эзлэх хувь 5%-иар өсөж 30%-д хүрэв.)\n\nЭзлэх хувь: Der Anteil der … liegt bei 40 Prozent. / Fast die Hälfte (бараг тал), knapp ein Drittel (гуравны нэгээс арай бага), mehr als drei Viertel (дөрөвний гураваас илүү) …",
      ),
      T(
        "Comparing and interpreting",
        "Харьцуулж, тайлбарлах",
        "Comparison: Im Vergleich zu 2015 … / Während in Deutschland …, ist es in der Mongolei … / Den höchsten Wert erreicht … / An letzter Stelle steht …\n\nInterpretation: Auffällig ist, dass … (It is striking that…) / Dies könnte darauf zurückzuführen sein, dass … (This could be due to…) / Eine mögliche Erklärung wäre …\n\nIn the Goethe C1 writing and speaking tests you often have to describe a chart and then give your opinion. Keep description and opinion separate: first the facts, then „Meiner Einschätzung nach …“.",
        "Харьцуулалт: Im Vergleich zu 2015 … (2015 онтой харьцуулахад …) / Während in Deutschland …, ist es in der Mongolei … / Den höchsten Wert erreicht … (Хамгийн өндөр үзүүлэлтэд … хүрсэн) / An letzter Stelle steht … (Сүүлийн байранд …)\n\nТайлбар: Auffällig ist, dass … (… нь анхаарал татаж байна) / Dies könnte darauf zurückzuführen sein, dass … (Энэ нь … -тай холбоотой байж болох юм) / Eine mögliche Erklärung wäre … (Боломжит тайлбар нь …)\n\nGoethe C1-ийн бичих, ярих шалгалтад ихэвчлэн графикийг тайлбарлаад дараа нь өөрийн санаагаа хэлэх ёстой. Тайлбар, санал бодлоо тусад нь байлга: эхлээд баримт, дараа нь „Meiner Einschätzung nach …“ (Миний үнэлгээгээр …).",
      ),
      N("German uses a comma for decimals and a point for thousands: 3,5 Prozent; 1.200 Personen. This is the opposite of English.", "Герман хэлэнд аравтын бутархайд таслал, мянгатад цэг хэрэглэнэ: 3,5 Prozent; 1.200 Personen. Энэ нь англи хэлнээс эсрэг."),
    ],
    [
      ["der Anteil", "дэр антайль", "share, proportion", "эзлэх хувь"],
      ["zunehmen", "цунээмэн", "to increase", "нэмэгдэх"],
      ["zurückgehen", "цурүкгээн", "to decrease", "буурах"],
      ["sich verdoppeln", "зих фэрдоппэльн", "to double", "хоёр дахин өсөх"],
      ["auffällig", "ауффэллих", "striking", "анхаарал татсан"],
      ["das Schaubild", "дас шаубильт", "chart, diagram", "график, схем"],
    ],
    [
      ["Die Grafik zeigt die Entwicklung der Touristenzahlen in der Mongolei.", "ди граафик цайгт ди энтвиклунг дэр туристэнцаалэн ин дэр монголай", "График Монгол дахь жуулчдын тооны өөрчлөлтийг харуулж байна."],
      ["Die Zahl ist um 20 Prozent auf 1,2 Millionen gestiegen.", "ди цааль ист ум цванциг процэнт ауф айнс комма цвай миллиоонэн гэштиигэн", "Тоо 20%-иар өсөж 1,2 саяд хүрсэн."],
      ["Auffällig ist der starke Rückgang im Jahr 2020.", "ауффэллих ист дэр штаркэ рүкганг им яар цванциг цванциг", "2020 оны огцом бууралт анхаарал татаж байна."],
      ["Dies könnte auf die Pandemie zurückzuführen sein.", "диис кёнтэ ауф ди пандэмии цурүкцуфүүрэн зайн", "Энэ нь цар тахалтай холбоотой байж болох юм."],
    ],
    [
      ["„Der Preis stieg … 10 Euro“ (by 10 euros):", "„Der Preis stieg … 10 Euro“ (10 евроор):", ["um", "auf", "bei", "zu"], 0],
      ["„knapp die Hälfte“ means…", "„knapp die Hälfte“ гэдэг нь…", ["a bit more than half", "just under half", "exactly half", "a quarter"], 1],
      ["How is 3.5% written in German?", "3.5%-ийг германаар хэрхэн бичих вэ?", ["3.5 Prozent", "3,5 Prozent", "3'5 Prozent", "3-5 Prozent"], 1],
      ["„Dies ist auf … zurückzuführen“ gives…", "„Dies ist auf … zurückzuführen“ нь … өгдөг", ["a cause", "a date", "a number", "a quote"], 0],
    ],
  ),
  L(
    "gc1-referat",
    ["Giving a presentation (Referat)", "Илтгэл тавих (Referat)"],
    ["Structure, signposting and handling questions in German.", "Бүтэц, чиглүүлэх хэллэг, асуултад хариулах."],
    30,
    [
      T(
        "Signposting your talk",
        "Илтгэлийнхээ чиглэлийг заах",
        "Opening: Ich möchte heute über … sprechen. / Das Thema meines Vortrags lautet …\nOverview: Mein Vortrag gliedert sich in drei Teile. Zunächst …, anschließend …, zum Schluss …\nTransitions: Damit komme ich zum zweiten Punkt. / Lassen Sie mich nun auf … eingehen.\nReferring to slides: Wie Sie auf dieser Folie sehen, … / Hier sehen Sie …\nEmphasis: Besonders wichtig ist mir … / Ich möchte betonen, dass …\nClosing: Abschließend möchte ich festhalten, … / Vielen Dank für Ihre Aufmerksamkeit. Ich freue mich auf Ihre Fragen.",
        "Нээлт: Ich möchte heute über … sprechen. (Өнөөдөр би … -ийн талаар ярихыг хүсэж байна.) / Das Thema meines Vortrags lautet … (Миний илтгэлийн сэдэв …)\nТойм: Mein Vortrag gliedert sich in drei Teile. Zunächst …, anschließend …, zum Schluss … (Илтгэл маань гурван хэсэгтэй. Эхлээд …, дараа нь …, эцэст нь …)\nШилжилт: Damit komme ich zum zweiten Punkt. (Ингээд хоёрдугаар зүйл рүү орлоо.) / Lassen Sie mich nun auf … eingehen.\nСлайд руу заах: Wie Sie auf dieser Folie sehen, … / Hier sehen Sie …\nОнцлох: Besonders wichtig ist mir … / Ich möchte betonen, dass …\nТөгсгөл: Abschließend möchte ich festhalten, … / Vielen Dank für Ihre Aufmerksamkeit. Ich freue mich auf Ihre Fragen. (Анхаарал хандуулсанд баярлалаа. Асуултаа хүлээж байна.)",
      ),
      T(
        "Handling questions",
        "Асуултад хариулах",
        "• Thanking: Vielen Dank für diese Frage. / Das ist ein interessanter Punkt.\n• Gaining time: Lassen Sie mich kurz überlegen. / Wenn ich Sie richtig verstehe, fragen Sie, ob …\n• Not knowing: Das kann ich Ihnen leider nicht mit Sicherheit sagen, ich recherchiere das aber gern nach.\n• Off topic: Das ist ein spannender Aspekt, würde aber den Rahmen dieses Vortrags sprengen.\n• Checking: Ist Ihre Frage damit beantwortet?\n\nIn the Goethe C1 speaking test (Teil 1) you give a short presentation of about 3–4 minutes and then answer questions.",
        "• Талархах: Vielen Dank für diese Frage. / Das ist ein interessanter Punkt.\n• Хугацаа авах: Lassen Sie mich kurz überlegen. (Түр бодъё.) / Wenn ich Sie richtig verstehe, fragen Sie, ob …\n• Мэдэхгүй бол: Das kann ich Ihnen leider nicht mit Sicherheit sagen, ich recherchiere das aber gern nach. (Харамсалтай нь баттай хэлж чадахгүй ч дараа нь судалж өгье.)\n• Сэдвээс гадуур: Das ist ein spannender Aspekt, würde aber den Rahmen dieses Vortrags sprengen. (Сонирхолтой тал ч энэ илтгэлийн хүрээнээс хальна.)\n• Шалгах: Ist Ihre Frage damit beantwortet? (Асуултад тань хариулсан уу?)\n\nGoethe C1 ярианы шалгалтад (1-р хэсэг) 3–4 минут орчим богино илтгэл тавьж, дараа нь асуултад хариулна.",
      ),
      N("„den Rahmen sprengen“ (to go beyond the scope) is a very useful polite phrase for questions you do not want to answer in detail.", "„den Rahmen sprengen“ (хүрээнээс хальж гарах) нь дэлгэрэнгүй хариулахыг хүсэхгүй асуултад хэрэглэх маш хэрэгтэй эелдэг хэллэг."),
    ],
    [
      ["der Vortrag", "дэр фортраак", "talk, presentation", "илтгэл"],
      ["sich gliedern in", "зих глиидэрн ин", "to be divided into", "хуваагдах"],
      ["die Folie", "ди фоолиэ", "slide", "слайд"],
      ["eingehen auf", "айнгээн ауф", "to go into, to address", "авч үзэх"],
      ["die Aufmerksamkeit", "ди ауфмэркзаамкайт", "attention", "анхаарал"],
      ["den Rahmen sprengen", "дээн раамэн шпрэнгэн", "to go beyond the scope", "хүрээнээс хальж гарах"],
    ],
    [
      ["Mein Vortrag gliedert sich in drei Teile.", "майн фортраак глиидэрт зих ин драй тайлэ", "Миний илтгэл гурван хэсэгтэй."],
      ["Damit komme ich zum letzten Punkt.", "дамит коммэ их цум лэцтэн пункт", "Ингээд сүүлийн зүйл рүү орлоо."],
      ["Wie Sie auf dieser Folie sehen, ist die Zahl gestiegen.", "вии зи ауф диизэр фоолиэ зээн ист ди цааль гэштиигэн", "Энэ слайд дээр харж байгаачлан тоо өссөн."],
      ["Vielen Dank für Ihre Aufmerksamkeit.", "фиилэн данк фүр иирэ ауфмэркзаамкайт", "Анхаарал хандуулсанд баярлалаа."],
    ],
    [
      ["A phrase to move to the next point:", "Дараагийн зүйл рүү шилжих хэллэг:", ["Damit komme ich zum nächsten Punkt.", "Ich habe keine Ahnung.", "Das war's.", "Tschüss!"], 0],
      ["„die Folie“ in a presentation is a…", "Илтгэл дэх „die Folie“ бол…", ["slide", "question", "handout only", "microphone"], 0],
      ["Polite answer when you don't know:", "Мэдэхгүй үед эелдэг хариулт:", ["Keine Ahnung.", "Das kann ich leider nicht mit Sicherheit sagen.", "Falsche Frage.", "Egal."], 1],
      ["„den Rahmen sprengen“ means…", "„den Rahmen sprengen“ гэдэг нь…", ["to break a picture frame", "to go beyond the scope", "to start a talk", "to agree"], 1],
    ],
  ),
];

export const germanC1Part2: Module[] = [
  mod(3, "modalpartikeln-und-gespraech", bi("Modal particles and conversation", "Сул үг ба яриа"), bi("doch, ja, mal, halt, wohl, denn; discussion strategies, politeness, irony and small talk.", "doch, ja, mal, halt, wohl, denn; хэлэлцүүлгийн арга, эелдэг байдал, ёгт, жижиг яриа."), m3),
  mod(4, "wissenschaftssprache", bi("Academic German", "Эрдэм шинжилгээний герман хэл"), bi("Studying in Germany, the language of science, quoting sources, describing graphs and giving a Referat.", "Германд суралцах, шинжлэх ухааны хэл, эх сурвалжаас иш татах, график тайлбарлах, илтгэл тавих."), m4),
];

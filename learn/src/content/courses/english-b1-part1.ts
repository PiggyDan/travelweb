import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* English — B1 (Intermediate), for Mongolian speakers. Modules 1–5. DRAFT, unpublished until reviewed by an English teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/* ───────────── Module 1: Life stories and experiences ───────────── */

const pastContinuous = lesson(
  "past-continuous",
  bi("Past continuous: I was doing", "Past continuous: өнгөрсөн үргэлжилсэн цаг"),
  bi("Say what was happening at a moment in the past, and what interrupted it.", "Өнгөрсөн тодорхой мөчид юу болж байсныг, түүнийг юу тасалсныг хэлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("was / were + verb-ing", "was / were + үйл үг-ing"),
        bi(
          "The past continuous describes an action that was in progress at a time in the past: At 8 o'clock last night I was cooking. They were watching TV when I called.\n\nForm: I / he / she / it was + -ing; you / we / they were + -ing. Negative: wasn't / weren't + -ing. Question: Were you sleeping? What was she doing?",
          "Past continuous нь өнгөрсөн тодорхой мөчид үргэлжилж байсан үйлийг илэрхийлнэ. Монгол хэлний “-ж байсан” гэдэгтэй ойролцоо: At 8 o'clock last night I was cooking. (Өчигдөр оройн 8 цагт би хоол хийж байсан.)\n\nХэлбэр: I/he/she/it was + -ing; you/we/they were + -ing. Үгүйсгэл: wasn't/weren't + -ing. Асуулт: Were you sleeping? (Чи унтаж байсан уу?) What was she doing? (Тэр юу хийж байсан бэ?)",
        ),
      ),
      text(
        bi("A long action and a short action", "Урт үйл ба богино үйл"),
        bi(
          "We often use the past continuous for the longer background action and the past simple for the short action that interrupts it: I was walking home when it started to rain. While we were having dinner, the lights went out.\n\nwhen + past simple (the short action); while + past continuous (the long action).",
          "Ихэвчлэн урт, үргэлжилж байсан үйлд past continuous, түүнийг тасалсан богино үйлд past simple хэрэглэнэ: I was walking home when it started to rain. (Намайг гэр лүүгээ алхаж явахад бороо орж эхэлсэн.) While we were having dinner, the lights went out. (Биднийг оройн хоол идэж байхад гэрэл унтарсан.)\n\nwhen + past simple (богино үйл); while + past continuous (урт үйл).",
        ),
      ),
      note(bi("Verbs like know, like, want, believe are not normally used in the continuous: I knew the answer (not “I was knowing”).", "know, like, want, believe зэрэг үйл үгийг ихэвчлэн үргэлжлэх хэлбэрээр хэрэглэдэггүй: I knew the answer (“I was knowing” биш).")),
    ],
    vocabulary: [
      w("while", "уайл", "while (during the time that)", "…-ж байх үед"),
      w("suddenly", "садэнли", "suddenly", "гэнэт"),
      w("interrupt", "интэрапт", "to interrupt", "таслах, саад болох"),
      w("happen", "хэпэн", "to happen", "болох, тохиолдох"),
      w("the lights went out", "зэ лайтс вэнт аут", "the electricity stopped", "гэрэл унтарсан"),
      w("ring (rang)", "ринг (рэнг)", "to ring (of a phone)", "дуугарах (утас)"),
      w("fall asleep", "фол эслийп", "to start sleeping", "унтаад өгөх"),
      w("at that moment", "эт зэт моумэнт", "at that moment", "яг тэр үед"),
    ],
    examples: [
      ex("I was reading when the phone rang.", "ай воз рийдинг уэн зэ фоун рэнг", "Утас дуугарахад би ном уншиж байсан."),
      ex("What were you doing at ten last night?", "вот вөр ю дуинг эт тэн ласт найт?", "Өчигдөр оройн арван цагт чи юу хийж байсан бэ?"),
      ex("While she was driving, she saw an accident.", "уайл ши воз драйвинг, ши со эн эксидэнт", "Тэр машин барьж явахдаа осол харсан."),
      ex("We weren't listening, so we missed the news.", "уи вөрнт лисэнинг, соу уи мист зэ ньюз", "Бид сонсохгүй байсан болохоор мэдээг алгассан."),
    ],
    quiz: quiz([
      q("q1", bi("I ___ TV when you called.", "I ___ TV when you called."), [bi("watched", "watched"), bi("was watching", "was watching"), bi("am watching", "am watching")], 1, bi("A longer action in progress, interrupted by the call.", "Үргэлжилж байсан үйлийг дуудлага тасалсан.")),
      q("q2", bi("While they ___ football, it started to snow.", "While they ___ football, it started to snow."), [bi("were playing", "were playing"), bi("was playing", "was playing"), bi("played", "played")], 0),
      q("q3", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("I was knowing her name.", "I was knowing her name."), bi("I was know her name.", "I was know her name."), bi("I knew her name.", "I knew her name.")], 2),
      q("q4", bi("“When” is usually followed by…", "“When”-ий дараа ихэвчлэн…"), [bi("the short action in the past simple", "past simple дахь богино үйл"), bi("the long action in the past continuous", "past continuous дахь урт үйл"), bi("the future", "ирээдүй цаг")], 0),
    ]),
  },
);

const usedTo = lesson(
  "used-to",
  bi("Used to: how things were", "Used to: урьд нь ямар байсан"),
  bi("Talk about past habits and states that are no longer true.", "Одоо үнэн биш болсон өнгөрсөн зуршил, байдлын тухай ярих."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("used to + verb", "used to + үйл үг"),
        bi(
          "We use used to + base verb for things that happened regularly in the past, or were true for a long time, but are not true now: I used to live in Darkhan (now I live in Ulaanbaatar). She used to play the piano every day.\n\nNegative: didn't use to (no -d): I didn't use to like coffee. Question: Did you use to walk to school?",
          "used to + үйл үгийн үндэс нь өнгөрсөн хугацаанд байнга болдог байсан, эсвэл удаан хугацаанд үнэн байсан боловч одоо үгүй болсон зүйлийг илэрхийлнэ. Монгол хэлний “-дог байсан” гэдэгтэй ойролцоо: I used to live in Darkhan. (Би Дарханд амьдардаг байсан — одоо үгүй.) She used to play the piano every day. (Тэр өдөр бүр төгөлдөр хуур тоглодог байсан.)\n\nҮгүйсгэл: didn't use to (-d үгүй): I didn't use to like coffee. Асуулт: Did you use to walk to school?",
        ),
      ),
      text(
        bi("used to or past simple?", "used to уу, past simple үү?"),
        bi(
          "For one action at a specific time, use the past simple, not used to: I went to Paris in 2019 (not “I used to go to Paris in 2019”). Used to is for repeated actions or long states. You can also say would for repeated past actions in stories: Every summer we would stay with our grandparents in the countryside.",
          "Тодорхой нэг удаа болсон үйлд used to биш, past simple хэрэглэнэ: I went to Paris in 2019. Used to нь давтагддаг байсан үйл, эсвэл удаан үргэлжилсэн байдалд зориулагдсан. Дурсамж ярихдаа давтагддаг байсан үйлд would ч хэрэглэж болно: Every summer we would stay with our grandparents in the countryside. (Зун бүр бид хөдөө өвөө эмээ дээрээ очиж байдаг байсан.)",
        ),
      ),
      note(bi("“used to” is said “юзд ту” — like “юсту”, with an s sound.", "“used to”-г “юст ту” буюу “юсту” гэж, “с” авиатай дуудна.")),
    ],
    vocabulary: [
      w("used to", "юсту", "did regularly in the past (not now)", "…-дог байсан"),
      w("childhood", "чайлдхүд", "the time when you were a child", "бага нас"),
      w("countryside", "кантрисайд", "land outside towns", "хөдөө"),
      w("grow up (grew up)", "гроу ап (грү ап)", "to become an adult", "өсөж том болох"),
      w("move (to)", "мүв (ту)", "to go to live somewhere else", "нүүх"),
      w("nowadays", "наудэйз", "these days, now", "өнөө үед"),
      w("anymore", "энимор", "no longer", "одоо болтол … үгүй"),
      w("change", "чэйнж", "to become different", "өөрчлөгдөх"),
    ],
    examples: [
      ex("I used to herd sheep with my grandfather.", "ай юсту хөрд шийп уиз май грэндфазэр", "Би өвөөтэйгээ хонь хариулдаг байсан."),
      ex("We didn't use to have a car.", "уи диднт юс ту хэв э кар", "Манайх машингүй байсан."),
      ex("Did you use to wear a uniform at school?", "дид ю юс ту уэр э юниформ эт скүл?", "Чи сургуульдаа дүрэмт хувцас өмсдөг байсан уу?"),
      ex("This street used to be very quiet, but it isn't anymore.", "зис стрийт юсту би вэри куайэт, бат ит изнт энимор", "Энэ гудамж урьд их нам гүм байсан, одоо тийм биш болсон."),
    ],
    quiz: quiz([
      q("q1", bi("I ___ in a ger when I was a child.", "I ___ in a ger when I was a child."), [bi("use to live", "use to live"), bi("used to living", "used to living"), bi("used to live", "used to live")], 2),
      q("q2", bi("The negative form is…", "Үгүйсгэл хэлбэр нь…"), [bi("I didn't use to smoke.", "I didn't use to smoke."), bi("I didn't used to smoking.", "I didn't used to smoking."), bi("I usedn't smoke.", "I usedn't smoke.")], 0),
      q("q3", bi("Which needs the past simple, not “used to”?", "Аль нь “used to” биш past simple шаарддаг вэ?"), [bi("I ___ a lot of sweets as a child.", "I ___ a lot of sweets as a child."), bi("I ___ to Japan in 2022.", "I ___ to Japan in 2022."), bi("She ___ have long hair.", "She ___ have long hair.")], 1, bi("One trip at a specific time = past simple: I went to Japan in 2022.", "Тодорхой цагт нэг удаа болсон = past simple.")),
    ]),
  },
);

const ppExperience = lesson(
  "have-you-ever",
  bi("Have you ever…? Experiences", "Have you ever…? Туршлагын тухай"),
  bi("Use the present perfect for life experiences, with ever, never, before and times.", "Present perfect-ээр амьдралын туршлагаа ярих: ever, never, before, … times."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("have / has + past participle", "have / has + үйл үгийн 3-р хэлбэр"),
        bi(
          "When we talk about experiences in our life up to now, without saying when, we use the present perfect: I have been to Japan. She has never eaten sushi. Have you ever ridden a camel?\n\nThe past participle of regular verbs ends in -ed (visited). Many common verbs are irregular: be → been, see → seen, eat → eaten, go → been/gone, ride → ridden, meet → met, fly → flown, win → won.",
          "Амьдралдаа өнөөг хүртэл хийж үзсэн зүйлээ, хэзээ гэдгийг хэлэлгүйгээр ярихдаа present perfect хэрэглэнэ: I have been to Japan. (Би Японд очиж үзсэн.) She has never eaten sushi. (Тэр суши огт идэж үзээгүй.) Have you ever ridden a camel? (Чи хэзээ нэгэн цагт тэмээ унаж үзсэн үү?)\n\nДүрмийн үйл үгийн 3-р хэлбэр -ed-ээр төгсөнө (visited). Олон түгээмэл үйл үг дүрмийн бус: be → been, see → seen, eat → eaten, ride → ridden, meet → met, fly → flown, win → won.",
        ),
      ),
      text(
        bi("ever, never, before, … times", "ever, never, before, … times"),
        bi(
          "ever (in questions) = at any time in your life. never = not at any time. before = before now. Count experiences with once, twice, three times: I've climbed Otgontenger twice.\n\nbeen or gone? He has been to Paris = he went and came back. He has gone to Paris = he is there now.",
          "ever (асуултад) = амьдралынхаа аль нэг үед. never = хэзээ ч … үгүй. before = өмнө нь. Хэдэн удаа гэдгийг once (нэг удаа), twice (хоёр удаа), three times (гурван удаа) гэж хэлнэ: I've climbed Otgontenger twice.\n\nbeen уу, gone уу? He has been to Paris = очоод буцаж ирсэн. He has gone to Paris = одоо тэнд байгаа.",
        ),
      ),
    ],
    vocabulary: [
      w("ever", "эвэр", "at any time", "хэзээ нэгэн цагт"),
      w("never", "нэвэр", "not at any time", "хэзээ ч … үгүй"),
      w("once", "уанс", "one time", "нэг удаа"),
      w("twice", "твайс", "two times", "хоёр удаа"),
      w("been", "бийн", "past participle of be / go", "очиж үзсэн, байсан"),
      w("ridden", "ридэн", "past participle of ride", "унаж үзсэн"),
      w("experience", "икспириэнс", "something that happened to you", "туршлага"),
      w("abroad", "эброд", "in or to another country", "гадаадад"),
      w("try (tried)", "трай (трайд)", "to do something to see what it is like", "оролдох, амсаж үзэх"),
    ],
    examples: [
      ex("Have you ever been abroad?", "хэв ю эвэр бийн эброд?", "Чи гадаадад гарч үзсэн үү?"),
      ex("I've never seen the sea.", "айв нэвэр сийн зэ сий", "Би далай огт харж үзээгүй."),
      ex("She has visited Korea three times.", "ши хэз визитид кориа срий таймз", "Тэр Солонгост гурван удаа очсон."),
      ex("My brother has gone to Erdenet. He'll be back on Friday.", "май бразэр хэз гон ту эрдэнэт. хийл би бэк он фрайдэй", "Ах маань Эрдэнэт явчихсан. Баасан гаригт ирнэ."),
    ],
    quiz: quiz([
      q("q1", bi("Have you ever ___ horse milk?", "Have you ever ___ horse milk?"), [bi("drink", "drink"), bi("drank", "drank"), bi("drunk", "drunk")], 2, bi("drink – drank – drunk. After have, use the third form.", "have-ийн дараа 3-р хэлбэр: drunk.")),
      q("q2", bi("“She has gone to Tokyo” means…", "“She has gone to Tokyo” гэдэг нь…"), [bi("she is in Tokyo now", "тэр одоо Токиод байгаа"), bi("she visited Tokyo and came back", "Токиод очоод буцаж ирсэн"), bi("she never went to Tokyo", "Токиод огт очоогүй")], 0),
      q("q3", bi("I've been to Japan ___.", "I've been to Japan ___."), [bi("two times ago", "two times ago"), bi("twice", "twice"), bi("ever", "ever")], 1),
      q("q4", bi("Choose the correct question.", "Зөв асуултыг сонго."), [bi("Did you ever have been to Paris?", "Did you ever have been to Paris?"), bi("Have you ever went to Paris?", "Have you ever went to Paris?"), bi("Have you ever been to Paris?", "Have you ever been to Paris?")], 2),
    ]),
  },
);

const ppOrPast = lesson(
  "present-perfect-or-past-simple",
  bi("Present perfect or past simple?", "Present perfect үү, past simple үү?"),
  bi("Finished time or up to now: choose the right tense.", "Дууссан хугацаа уу, өнөөг хүртэл үү: зөв цагаа сонгох."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The key question: when?", "Гол асуулт: хэзээ?"),
        bi(
          "Past simple = a finished time that we say or know: yesterday, last year, in 2015, when I was ten. I saw that film last week.\n\nPresent perfect = time up to now, no specific past time: I've seen that film (some time in my life). Typical words: ever, never, already, yet, just, so far, recently, today / this week (if it is not finished).\n\nSo we say: I've been to Khövsgöl. — Oh, when did you go? — I went there last summer. The first sentence gives the experience (present perfect); the details come in the past simple.",
          "Past simple = хэлсэн эсвэл мэдэгдэж буй, дууссан хугацаа: yesterday, last year, in 2015, when I was ten. I saw that film last week. (Тэр киног өнгөрсөн долоо хоногт үзсэн.)\n\nPresent perfect = өнөөг хүртэлх хугацаа, тодорхой цаг хэлэхгүй: I've seen that film. (Тэр киног үзэж байсан.) Түгээмэл үгс: ever, never, already (аль хэдийн), yet (одоо болтол), just (дөнгөж сая), so far (одоог хүртэл), recently (саяхан), today / this week (дуусаагүй бол).\n\nЖишээ: I've been to Khövsgöl. — Oh, when did you go? — I went there last summer. Эхний өгүүлбэр туршлагыг хэлнэ (present perfect), дараагийн дэлгэрэнгүй нь past simple-ээр.",
        ),
      ),
      text(
        bi("for and since", "for ба since"),
        bi(
          "For a situation that started in the past and continues now, use the present perfect with for (a period) or since (a starting point): I have lived here for five years. I have lived here since 2020. (Not “I live here since 2020”.) If the situation is finished, use the past simple: I lived in Darkhan for five years (I don't live there now).",
          "Өнгөрсөнд эхэлж одоо ч үргэлжилж байгаа байдалд present perfect + for (хугацааны урт) эсвэл since (эхэлсэн цэг) хэрэглэнэ: I have lived here for five years. (Энд таван жил амьдарч байна.) I have lived here since 2020. (2020 оноос хойш.) “I live here since 2020” гэж хэлэхгүй. Хэрэв дууссан бол past simple: I lived in Darkhan for five years. (Дарханд таван жил амьдарсан — одоо тэнд биш.)",
        ),
      ),
      note(bi("Mongolian uses “-сан” for both meanings, so this choice is one of the hardest for Mongolian speakers. Ask: is a finished time mentioned or clear?", "Монгол хэлэнд хоёуланд нь “-сан” гэдэг тул энэ сонголт монголчуудад хамгийн хэцүүгийн нэг. Өөрөөсөө асуу: дууссан тодорхой хугацаа дурдагдсан уу?")),
    ],
    vocabulary: [
      w("already", "олрэди", "before now, sooner than expected", "аль хэдийн"),
      w("yet", "ет", "up to now (questions, negatives)", "одоо болтол"),
      w("just", "жаст", "a very short time ago", "дөнгөж сая"),
      w("so far", "соу фар", "up to now", "одоог хүртэл"),
      w("recently", "рийсэнтли", "not long ago", "саяхан"),
      w("since", "синс", "from a point in time until now", "…-аас хойш"),
      w("for", "фор", "during a period of time", "…-ын турш"),
      w("finish (finished)", "финиш (финишт)", "to end", "дуусгах"),
    ],
    examples: [
      ex("I've already finished my homework.", "айв олрэди финишт май хоумвөрк", "Би гэрийн даалгавраа аль хэдийн хийчихсэн."),
      ex("Have you had lunch yet?", "хэв ю хэд ланч ет?", "Чи өдрийн хоолоо идчихсэн үү?"),
      ex("We met in 2018 and got married two years later.", "уи мэт ин твэнти эйтийн энд гот мэрид тү йиэрз лэйтэр", "Бид 2018 онд танилцаж, хоёр жилийн дараа гэрлэсэн."),
      ex("She has worked at the bank since March.", "ши хэз вөркт эт зэ бэнк синс марч", "Тэр гуравдугаар сараас хойш банкинд ажиллаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("I ___ him yesterday.", "I ___ him yesterday."), [bi("have seen", "have seen"), bi("saw", "saw"), bi("have saw", "have saw")], 1, bi("“Yesterday” is a finished time.", "“Yesterday” бол дууссан хугацаа.")),
      q("q2", bi("We ___ here since 2019.", "We ___ here since 2019."), [bi("have lived", "have lived"), bi("live", "live"), bi("lived", "lived")], 0),
      q("q3", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("I have visited Paris in 2021.", "I have visited Paris in 2021."), bi("Did you finish yet?", "Did you finish yet?"), bi("She has just left.", "She has just left.")], 2),
      q("q4", bi("My grandfather ___ in Bayankhongor for 40 years. He moved to the city in 2010.", "My grandfather ___ in Bayankhongor for 40 years. He moved to the city in 2010."), [bi("has lived", "has lived"), bi("lived", "lived"), bi("lives", "lives")], 1, bi("He doesn't live there now — the period is finished.", "Одоо тэнд амьдардаггүй — хугацаа дууссан.")),
    ]),
  },
);

const catchingUp = lesson(
  "conversation-catching-up",
  bi("Conversation: catching up with an old friend", "Яриа: хуучин найзтайгаа уулзаж сонин сайхнаа солилцох"),
  bi("Two friends who haven't met for years talk about what has changed.", "Олон жил уулзаагүй хоёр найз юу өөрчлөгдсөн тухай ярилцана."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Яриа"),
        bi(
          "Tuya: Saraa? Is that you? I haven't seen you for ages!\nSaraa: Tuya! Wow, it's been about ten years, hasn't it?\nTuya: At least. What have you been up to?\nSaraa: Well, I moved to Germany after university. I was studying engineering there, and then I got a job in Munich.\nTuya: Really? Do you still live there?\nSaraa: No, I came back last year. I've just started a new job in Ulaanbaatar. What about you? You used to want to be a doctor.\nTuya: I know! But I changed my mind. I've been a teacher for six years now, and I love it.\nSaraa: That's great. Have you ever thought about working abroad?\nTuya: Yes, but I've never actually done it. Let's have coffee and you can tell me everything.",
          "Tuya: Saraa? Is that you? I haven't seen you for ages! (Сараа юу? Чамайг уулзахгүй удаж байна шүү!)\nSaraa: Tuya! Wow, it's been about ten years, hasn't it? (Туяа! Арав орчим жил болж байгаа биз дээ?)\nTuya: At least. What have you been up to? (Багадаа л. Юу хийгээд явж байна?)\nSaraa: Well, I moved to Germany after university. I was studying engineering there, and then I got a job in Munich. (Их сургуулиа төгсөөд Герман руу явсан. Тэнд инженерээр сурч байгаад дараа нь Мюнхенд ажилд орсон.)\nTuya: Really? Do you still live there? (Тийм үү? Одоо ч тэнд амьдардаг уу?)\nSaraa: No, I came back last year. I've just started a new job in Ulaanbaatar. What about you? You used to want to be a doctor. (Үгүй, өнгөрсөн жил буцаж ирсэн. Улаанбаатарт шинэ ажил дөнгөж эхэлсэн. Чи яаж байна? Чи эмч болохыг хүсдэг байсан шүү дээ.)\nTuya: I know! But I changed my mind. I've been a teacher for six years now, and I love it. (Тийм ээ! Гэхдээ бодлоо өөрчилсөн. Багшаар ажиллаад зургаан жил болж байна, их дуртай.)\nSaraa: That's great. Have you ever thought about working abroad? (Гоё байна. Гадаадад ажиллах тухай бодож үзсэн үү?)\nTuya: Yes, but I've never actually done it. Let's have coffee and you can tell me everything. (Тийм, гэхдээ хэзээ ч хийж үзээгүй. Кофе ууцгаая, чи надад бүгдийг ярь.)",
        ),
      ),
      note(bi("Notice the mix of tenses: used to (past habit), was studying (background), moved / came back (finished events), have been / have just started (up to now).", "Цагуудын холилдсоныг анзаар: used to (өнгөрсөн зуршил), was studying (үргэлжилж байсан), moved / came back (дууссан үйл), have been / have just started (өнөөг хүртэл).")),
    ],
    vocabulary: [
      w("for ages", "фор эйжиз", "for a very long time", "их удаан"),
      w("What have you been up to?", "вот хэв ю бийн ап ту?", "What have you been doing recently?", "Юу хийгээд явж байна?"),
      w("at least", "эт лийст", "not less than", "багадаа"),
      w("still", "стил", "continuing until now", "одоо ч гэсэн"),
      w("change your mind", "чэйнж ёр майнд", "to decide something different", "бодлоо өөрчлөх"),
      w("get a job (got)", "гэт э жоб (гот)", "to find work", "ажилд орох"),
      w("actually", "экчуэли", "in fact, really", "үнэндээ"),
      w("tell me everything", "тэл ми эврисинг", "tell me all the news", "надад бүгдийг ярь"),
    ],
    examples: [
      ex("I haven't seen you for ages!", "ай хэвэнт сийн ю фор эйжиз!", "Чамайг уулзахгүй удаж байна!"),
      ex("I was studying engineering in Germany.", "ай воз стадиинг энжиниэринг ин жөрмэни", "Би Германд инженерээр сурч байсан."),
      ex("I've been a teacher for six years.", "айв бийн э тийчэр фор сикс йиэрз", "Би багшаар ажиллаад зургаан жил болж байна."),
      ex("You used to want to be a doctor.", "ю юсту вонт ту би э доктор", "Чи эмч болохыг хүсдэг байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Where did Saraa work?", "Сараа хаана ажиллаж байсан бэ?"), [bi("In Ulaanbaatar only", "Зөвхөн Улаанбаатарт"), bi("In Tokyo", "Токиод"), bi("In Munich", "Мюнхенд")], 2),
      q("q2", bi("What is Tuya's job now?", "Туяа одоо ямар ажилтай вэ?"), [bi("A teacher", "Багш"), bi("A doctor", "Эмч"), bi("An engineer", "Инженер")], 0),
      q("q3", bi("“I've been a teacher for six years” means she…", "“I've been a teacher for six years” гэдэг нь тэр…"), [bi("stopped teaching six years ago", "зургаан жилийн өмнө багшлахаа больсон"), bi("started six years ago and is still a teacher", "зургаан жилийн өмнө эхэлж, одоо ч багш"), bi("will be a teacher in six years", "зургаан жилийн дараа багш болно")], 1),
    ]),
  },
);

/* ───────────── Module 2: Travel and travel problems ───────────── */

const ppContinuous = lesson(
  "present-perfect-continuous",
  bi("Present perfect continuous: I've been waiting", "Present perfect continuous: би хүлээгээд байна"),
  bi("Talk about actions that started in the past and are still going on, or have just stopped.", "Өнгөрсөнд эхэлж одоо ч үргэлжилж буй, эсвэл дөнгөж зогссон үйлийг хэлэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("have / has been + verb-ing", "have / has been + үйл үг-ing"),
        bi(
          "We use the present perfect continuous for an activity that started in the past and is still continuing, often with for, since or How long…?: I've been waiting for two hours! How long have you been learning English? She has been working here since January.\n\nWe also use it for a recent activity that explains a present result: I'm tired because I've been running. Your eyes are red — have you been crying?",
          "Present perfect continuous нь өнгөрсөнд эхэлж одоо ч үргэлжилж буй үйлд хэрэглэгдэнэ, ихэвчлэн for, since, How long…? -тай хамт: I've been waiting for two hours! (Би хоёр цаг хүлээгээд байна!) How long have you been learning English? (Чи англи хэл хэр удаан сурч байна вэ?) She has been working here since January.\n\nМөн одоогийн үр дүнг тайлбарлах саяхны үйлд: I'm tired because I've been running. (Гүйгээд ядарч байна.) Your eyes are red — have you been crying? (Нүд чинь улайжээ — уйлаад байсан уу?)",
        ),
      ),
      text(
        bi("Continuous or simple?", "Үргэлжлэх үү, энгийн үү?"),
        bi(
          "The continuous form focuses on the activity and how long; the simple form focuses on the result or how many: I've been writing emails all morning (the activity). I've written ten emails (the result, a number).\n\nVerbs like know, have (= own), like, be are not used in the continuous: I've known him for years (not “I've been knowing”).",
          "Үргэлжлэх хэлбэр нь үйл өөрөө болон хугацаанд, энгийн хэлбэр нь үр дүн эсвэл тоонд анхаарна: I've been writing emails all morning. (Өглөөжин имэйл бичлээ — үйл.) I've written ten emails. (Арван имэйл бичсэн — үр дүн, тоо.)\n\nknow, have (эзэмших), like, be зэргийг үргэлжлэх хэлбэрээр хэрэглэхгүй: I've known him for years. (Түүнийг олон жил мэднэ.)",
        ),
      ),
    ],
    vocabulary: [
      w("How long…?", "хау лонг…?", "for what period of time?", "Хэр удаан…?"),
      w("wait (for)", "уэйт (фор)", "to stay until something happens", "хүлээх"),
      w("all morning", "ол морнинг", "the whole morning", "өглөөжин"),
      w("queue", "кью", "a line of people waiting", "дараалал"),
      w("tired", "тайэрд", "needing rest", "ядарсан"),
      w("lately", "лэйтли", "recently", "сүүлийн үед"),
      w("rain (rained)", "рэйн (рэйнд)", "water falling from clouds", "бороо орох"),
      w("travel (travelled)", "трэвэл (трэвэлд)", "to go from place to place", "аялах"),
    ],
    examples: [
      ex("We've been waiting at the station for an hour.", "уив бийн уэйтинг эт зэ стэйшн фор эн ауэр", "Бид буудал дээр нэг цаг хүлээгээд байна."),
      ex("How long have you been travelling?", "хау лонг хэв ю бийн трэвэлинг?", "Чи хэр удаан аялж байна вэ?"),
      ex("It's been raining since this morning.", "итс бийн рэйнинг синс зис морнинг", "Өнөө өглөөнөөс хойш бороо орж байна."),
      ex("I've been feeling tired lately.", "айв бийн фийлинг тайэрд лэйтли", "Сүүлийн үед би ядраад байна."),
    ],
    quiz: quiz([
      q("q1", bi("She ___ English for three years.", "She ___ English for three years."), [bi("is learning", "is learning"), bi("has been learning", "has been learning"), bi("learns", "learns")], 1),
      q("q2", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("I've known her since school.", "I've known her since school."), bi("I've been knowing her since school.", "I've been knowing her since school."), bi("I know her since school.", "I know her since school.")], 0),
      q("q3", bi("“I've read three books this week” focuses on…", "“I've read three books this week” нь юунд анхаарч байна вэ?"), [bi("how long I was reading", "хэр удаан уншсанд"), bi("the future", "ирээдүйд"), bi("the result (how many)", "үр дүн (хэд)")], 2),
      q("q4", bi("Your hands are dirty. ___ in the garden?", "Your hands are dirty. ___ in the garden?"), [bi("Have you been working", "Have you been working"), bi("Did you work", "Did you work"), bi("Are you working", "Are you working")], 0),
    ]),
  },
);

const travelProblems = lesson(
  "when-things-go-wrong",
  bi("When things go wrong on a trip", "Аялалд асуудал гарахад"),
  bi("Words for delays, cancellations, lost luggage and other travel problems.", "Хойшлол, цуцлалт, алдагдсан ачаа зэрэг аяллын асуудлын үгс."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Common problems", "Түгээмэл асуудлууд"),
        bi(
          "Flights and trains can be delayed (late) or cancelled (not happening at all). If your first flight is late, you might miss your connection. Your luggage can be lost or damaged. A hotel can be overbooked, so there is no room for you. A car or bus can break down on the road.\n\nMany of these words are used in the passive: My flight has been cancelled. Our bags were lost.",
          "Нислэг, галт тэрэг delayed (хойшлогдсон) эсвэл cancelled (цуцлагдсан) байж болно. Эхний нислэг хоцорвол дараагийн нислэгээ (connection) алдаж болно. Ачаа тээш lost (алдагдсан) эсвэл damaged (гэмтсэн) байж болно. Зочид буудал overbooked (хэт олон захиалга авсан) байж, танд өрөө үлдээгүй байж болно. Машин, автобус замдаа break down (эвдрэх) болно.\n\nЭдгээр үгийг ихэвчлэн идэвхгүй хэвээр хэрэглэнэ: My flight has been cancelled. (Миний нислэг цуцлагдсан.) Our bags were lost. (Манай цүнх алдагдсан.)",
        ),
      ),
      text(
        bi("What can you ask for?", "Юу хүсэж болох вэ?"),
        bi(
          "You can ask for a refund (your money back), compensation (money for your trouble), another room, or the next available flight. You can fill in a form at the lost luggage desk and get a reference number.",
          "Refund (мөнгөө буцааж авах), compensation (нөхөн олговор), өөр өрөө, эсвэл дараагийн боломжит нислэг хүсэж болно. Алдагдсан ачааны цонхонд маягт бөглөж, лавлах дугаар (reference number) авна.",
        ),
      ),
      note(bi("In the airport you will hear: “We apologise for the delay.” = We are sorry that it is late.", "Нисэх буудалд: “We apologise for the delay.” = Хойшилсонд уучлалт гуйж байна.")),
    ],
    vocabulary: [
      w("delayed", "дилэйд", "late", "хойшлогдсон"),
      w("cancelled", "кэнсэлд", "not happening", "цуцлагдсан"),
      w("miss a connection", "мис э конэкшн", "be too late for the next flight or train", "дараагийн нислэгээ алдах"),
      w("luggage", "лагиж", "bags and suitcases", "ачаа тээш"),
      w("damaged", "дэмижд", "broken, harmed", "гэмтсэн"),
      w("overbooked", "оувэрбүкт", "with more bookings than places", "хэт их захиалгатай"),
      w("break down", "брэйк даун", "to stop working (a vehicle)", "эвдрэх (машин)"),
      w("refund", "рийфанд", "money given back", "буцаан олголт"),
      w("compensation", "компэнсэйшн", "money for a loss or problem", "нөхөн олговор"),
    ],
    examples: [
      ex("Our flight to Seoul was delayed by three hours.", "ауэр флайт ту соул воз дилэйд бай срий ауэрз", "Манай Сөүл рүү нисэх нислэг гурван цаг хойшилсон."),
      ex("The bus broke down in the middle of the steppe.", "зэ бас броук даун ин зэ мидл ов зэ стэп", "Автобус тал нутгийн дунд эвдэрсэн."),
      ex("My suitcase hasn't arrived. I think it's been lost.", "май сүткэйс хэзэнт эрайвд. ай синк итс бийн лост", "Миний чемодан ирээгүй. Алдагдсан бололтой."),
      ex("Can I get a refund for the cancelled train?", "кэн ай гэт э рийфанд фор зэ кэнсэлд трэйн?", "Цуцлагдсан галт тэрэгний мөнгөө буцааж авч болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("The train is not coming at all today. It is…", "Галт тэрэг өнөөдөр огт ирэхгүй. Энэ нь…"), [bi("delayed", "delayed"), bi("cancelled", "cancelled"), bi("overbooked", "overbooked")], 1),
      q("q2", bi("“Refund” means…", "“Refund” гэдэг нь…"), [bi("your money back", "мөнгөө буцааж авах"), bi("a new ticket", "шинэ тасалбар"), bi("a delay", "хойшлол")], 0),
      q("q3", bi("Our car ___ on the way to Kharkhorin.", "Our car ___ on the way to Kharkhorin."), [bi("broke up", "broke up"), bi("broke out", "broke out"), bi("broke down", "broke down")], 2),
    ]),
  },
);

const travelPhrasal = lesson(
  "travel-phrasal-verbs",
  bi("Phrasal verbs for travel", "Аяллын phrasal verb-үүд"),
  bi("Check in, set off, get on, pick up and other verbs with particles.", "Check in, set off, get on, pick up зэрэг угтвар дагавар үгтэй үйл үгс."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("What is a phrasal verb?", "Phrasal verb гэж юу вэ?"),
        bi(
          "A phrasal verb is a verb + a small word (in, off, on, up, out…). Together they have a new meaning: set off = start a journey; check in = register at a hotel or airport; check out = pay and leave a hotel; get on / get off = enter / leave a bus, train or plane; pick someone up = collect them in a car; drop someone off = take them somewhere in a car and leave them; look forward to = feel happy about something in the future.",
          "Phrasal verb бол үйл үг + жижиг үг (in, off, on, up, out…). Хамтдаа шинэ утгатай болно: set off = аялалд гарах; check in = зочид буудал, нисэх буудалд бүртгүүлэх; check out = зочид буудлаас төлбөрөө хийгээд гарах; get on / get off = автобус, галт тэрэг, онгоцонд суух / буух; pick someone up = хэн нэгнийг машинаар очиж авах; drop someone off = хэн нэгнийг хүргэж буулгах; look forward to = ирээдүйн зүйлийг тэсэн ядан хүлээх.",
        ),
      ),
      text(
        bi("Where does the object go?", "Тусагдахуун хаана орох вэ?"),
        bi(
          "With many phrasal verbs, a noun can go before or after the small word: I'll pick up my sister / I'll pick my sister up. But a pronoun (me, her, it, them) must go in the middle: I'll pick her up (not “pick up her”).\n\nlook forward to is followed by a noun or -ing: I'm looking forward to the trip / to seeing you.",
          "Олон phrasal verb-д нэр үг жижиг үгийн өмнө ч, хойно ч орж болно: I'll pick up my sister / I'll pick my sister up. Харин төлөөний үг (me, her, it, them) заавал дунд нь орно: I'll pick her up (“pick up her” биш).\n\nlook forward to-ийн дараа нэр үг эсвэл -ing: I'm looking forward to the trip / to seeing you. (Аялал / чамтай уулзахыг тэсэн ядан хүлээж байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("set off", "сэт оф", "to start a journey", "замд гарах"),
      w("check in", "чэк ин", "to register at a hotel or airport", "бүртгүүлэх"),
      w("check out", "чэк аут", "to pay and leave a hotel", "буудлаас гарах"),
      w("get on / get off", "гэт он / гэт оф", "to enter / leave a bus, train, plane", "суух / буух"),
      w("pick up", "пик ап", "to collect someone by car", "очиж авах"),
      w("drop off", "дроп оф", "to take someone somewhere and leave them", "хүргэж буулгах"),
      w("look forward to", "лүк форвэрд ту", "to be excited about a future event", "тэсэн ядан хүлээх"),
      w("get back", "гэт бэк", "to return", "буцаж ирэх"),
    ],
    examples: [
      ex("We set off for Khövsgöl at six in the morning.", "уи сэт оф фор хөвсгөл эт сикс ин зэ морнинг", "Бид өглөөний зургаан цагт Хөвсгөл рүү гарсан."),
      ex("You have to check out of the hotel by noon.", "ю хэв ту чэк аут ов зэ хоутэл бай нүүн", "Үд дунд гэхэд зочид буудлаас гарах ёстой."),
      ex("Can you pick me up from the airport?", "кэн ю пик ми ап фром зи эрпорт?", "Намайг онгоцны буудлаас авч чадах уу?"),
      ex("I'm really looking forward to seeing you.", "айм риэли лүкинг форвэрд ту сийинг ю", "Чамтай уулзахыг үнэхээр тэсэн ядан хүлээж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("I'll pick up her at six.", "I'll pick up her at six."), bi("I'll pick her up at six.", "I'll pick her up at six."), bi("I'll up pick her at six.", "I'll up pick her at six.")], 1),
      q("q2", bi("You arrive at the airport and give your bags. You…", "Нисэх буудалд ирээд цүнхээ өгнө. Та…"), [bi("check in", "check in"), bi("check out", "check out"), bi("get off", "get off")], 0),
      q("q3", bi("I'm looking forward ___ you.", "I'm looking forward ___ you."), [bi("to see", "to see"), bi("see", "see"), bi("to seeing", "to seeing")], 2),
      q("q4", bi("“Set off” means…", "“Set off” гэдэг нь…"), [bi("to arrive", "ирэх"), bi("to start a journey", "замд гарах"), bi("to cancel a trip", "аялал цуцлах")], 1),
    ]),
  },
);

const complaining = lesson(
  "complaining-politely",
  bi("Complaining politely", "Эелдгээр гомдол гаргах"),
  bi("Explain a problem, ask for help and use indirect questions.", "Асуудлаа тайлбарлаж, тусламж хүсэж, шууд бус асуулт хэрэглэх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Soft language", "Зөөлөн хэллэг"),
        bi(
          "In English, a polite complaint is usually soft and indirect. Start with: Excuse me, I'm afraid there's a problem with… / I'm sorry to bother you, but… Then ask for action: Could you…? / Would it be possible to…? / I'd like to…\n\nCompare: “The shower is broken. Fix it.” (rude) and “I'm afraid the shower in my room isn't working. Could you send someone to look at it, please?” (polite).",
          "Англи хэлэнд эелдэг гомдол ихэвчлэн зөөлөн, шууд бус байдаг. Ингэж эхэл: Excuse me, I'm afraid there's a problem with… (Уучлаарай, … -д асуудал гарчихлаа.) / I'm sorry to bother you, but… (Төвөг удсанд уучлаарай, гэхдээ…). Дараа нь хүсэлтээ хэл: Could you…? / Would it be possible to…? (… боломжтой юу?) / I'd like to…\n\nХарьцуул: “The shower is broken. Fix it.” (бүдүүлэг) ба “I'm afraid the shower in my room isn't working. Could you send someone to look at it, please?” (эелдэг).",
        ),
      ),
      text(
        bi("Indirect questions", "Шууд бус асуулт"),
        bi(
          "To sound more polite, put a question inside Could you tell me… / Do you know…? Then the word order becomes like a normal sentence (no do / does / did, subject before verb):\nWhere is the lost luggage desk? → Could you tell me where the lost luggage desk is?\nWhen does the next bus leave? → Do you know when the next bus leaves?\nIs there a later flight? → Could you tell me if there is a later flight?",
          "Илүү эелдэг сонсогдохын тулд асуултаа Could you tell me… / Do you know…? дотор хийнэ. Тэгэхэд үгийн дараалал энгийн өгүүлбэр шиг болно (do/does/did байхгүй, өгүүлэгдэхүүн үйл үгийн өмнө):\nWhere is the lost luggage desk? → Could you tell me where the lost luggage desk is?\nWhen does the next bus leave? → Do you know when the next bus leaves?\nIs there a later flight? → Could you tell me if there is a later flight? (Тийм/үгүй асуултад if нэмнэ.)",
        ),
      ),
    ],
    vocabulary: [
      w("I'm afraid…", "айм эфрэйд", "polite way to give bad news", "Харамсалтай нь…"),
      w("bother", "бозэр", "to disturb", "төвөг удах"),
      w("complain (complaint)", "кэмплэйн (кэмплэйнт)", "to say you are not happy (n.)", "гомдол гаргах (гомдол)"),
      w("Would it be possible to…?", "вүд ит би посибл ту…?", "polite request", "…боломжтой юу?"),
      w("work (not working)", "вөрк (нот вөркинг)", "to function", "ажиллах (ажиллахгүй байна)"),
      w("noisy", "нойзи", "loud", "чимээ ихтэй"),
      w("manager", "мэнэжэр", "the person in charge", "менежер"),
      w("sort out", "сорт аут", "to solve a problem", "асуудлыг шийдэх"),
    ],
    examples: [
      ex("I'm afraid the air conditioning isn't working.", "айм эфрэйд зи эр кондишнинг изнт вөркинг", "Харамсалтай нь агааржуулагч ажиллахгүй байна."),
      ex("Would it be possible to change rooms? This one is very noisy.", "вүд ит би посибл ту чэйнж рүүмз? зис уан из вэри нойзи", "Өрөө солих боломжтой юу? Энэ өрөө их чимээтэй байна."),
      ex("Could you tell me where the lost luggage desk is?", "күд ю тэл ми уэр зэ лост лагиж дэск из?", "Алдагдсан ачааны цонх хаана байдгийг хэлж өгөөч?"),
      ex("Thank you for sorting it out so quickly.", "сэнк ю фор сортинг ит аут соу куикли", "Ийм хурдан шийдсэнд баярлалаа."),
    ],
    quiz: quiz([
      q("q1", bi("Make it indirect: “Where is the bank?” → Could you tell me…", "Шууд бус болго: “Where is the bank?” → Could you tell me…"), [bi("where is the bank?", "where is the bank?"), bi("where does the bank is?", "where does the bank is?"), bi("where the bank is?", "where the bank is?")], 2),
      q("q2", bi("Which is the most polite?", "Аль нь хамгийн эелдэг вэ?"), [bi("Would it be possible to have another towel?", "Would it be possible to have another towel?"), bi("Give me another towel.", "Give me another towel."), bi("I want towel.", "I want towel.")], 0),
      q("q3", bi("Do you know what time the museum ___?", "Do you know what time the museum ___?"), [bi("does open", "does open"), bi("opens", "opens"), bi("open does", "open does")], 1),
    ]),
  },
);

const atTheAirport = lesson(
  "conversation-at-the-airport",
  bi("Conversation: a missed connection", "Яриа: дараагийн нислэгээ алдах нь"),
  bi("A traveller solves a problem at the airline desk.", "Зорчигч агаарын тээврийн компанийн цонхон дээр асуудлаа шийднэ."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Dialogue", "Яриа"),
        bi(
          "Agent: Good afternoon. How can I help you?\nBold: Hello. I'm afraid I've missed my connection to Ulaanbaatar. My flight from Frankfurt was delayed by two hours.\nAgent: I'm sorry to hear that. Could I see your passport and boarding pass, please?\nBold: Here you are. Could you tell me when the next flight leaves?\nAgent: Let me check… The next flight is tomorrow morning at 9:40. I've put you on it.\nBold: Tomorrow? I've been travelling for fifteen hours. Where am I supposed to stay tonight?\nAgent: Don't worry. Because the delay was our fault, we'll give you a hotel room and a meal voucher.\nBold: Oh, that's good. And my suitcase — will it go on the same flight?\nAgent: Yes, it will be transferred automatically. Here's the hotel address. The shuttle bus leaves from Exit 4.\nBold: Thank you very much for your help.",
          "Agent: Good afternoon. How can I help you? (Өдрийн мэнд. Танд юугаар туслах вэ?)\nBold: Hello. I'm afraid I've missed my connection to Ulaanbaatar. My flight from Frankfurt was delayed by two hours. (Сайн байна уу. Харамсалтай нь Улаанбаатар руу нисэх дараагийн нислэгээ алдчихлаа. Франкфуртаас ирэх нислэг маань хоёр цаг хойшилсон.)\nAgent: I'm sorry to hear that. Could I see your passport and boarding pass, please? (Харамсалтай байна. Паспорт, суух тасалбараа үзүүлнэ үү?)\nBold: Here you are. Could you tell me when the next flight leaves? (Энэ байна. Дараагийн нислэг хэзээ гарахыг хэлж өгөөч?)\nAgent: Let me check… The next flight is tomorrow morning at 9:40. I've put you on it. (Шалгая… Дараагийн нислэг маргааш өглөө 9:40-д. Таныг түүнд бүртгэчихлээ.)\nBold: Tomorrow? I've been travelling for fifteen hours. Where am I supposed to stay tonight? (Маргааш уу? Би арван таван цаг замд яваад байна. Өнөө шөнө хаана хоноё гэж?)\nAgent: Don't worry. Because the delay was our fault, we'll give you a hotel room and a meal voucher. (Бүү санаа зов. Хойшлол манай буруугаас болсон тул танд зочид буудлын өрөө, хоолны эрхийн бичиг өгнө.)\nBold: Oh, that's good. And my suitcase — will it go on the same flight? (Сайн байна. Харин чемодан маань мөн адил нислэгээр явах уу?)\nAgent: Yes, it will be transferred automatically. Here's the hotel address. The shuttle bus leaves from Exit 4. (Тийм, автоматаар шилжинэ. Зочид буудлын хаяг энэ байна. Үйлчилгээний автобус 4-р гарцаас хөдөлнө.)\nBold: Thank you very much for your help. (Тусалсанд маш их баярлалаа.)",
        ),
      ),
      note(bi("Find the grammar: I've missed (present perfect, result now), was delayed (past passive), I've been travelling (present perfect continuous), Could you tell me when the next flight leaves? (indirect question).", "Дүрмийг ол: I've missed (present perfect, одоогийн үр дүн), was delayed (өнгөрсөн цагийн идэвхгүй хэв), I've been travelling (present perfect continuous), Could you tell me when the next flight leaves? (шууд бус асуулт).")),
    ],
    vocabulary: [
      w("boarding pass", "бординг пас", "the card that lets you get on a plane", "суух тасалбар"),
      w("Here you are.", "хиэр ю ар", "said when giving something", "Энэ байна."),
      w("be supposed to", "би сэпоузд ту", "be expected to", "…ёстой (гэж бодогдох)"),
      w("fault", "фолт", "responsibility for a mistake", "буруу"),
      w("voucher", "ваучэр", "a paper you can use instead of money", "эрхийн бичиг"),
      w("transfer", "трэнсфөр", "to move from one place to another", "шилжүүлэх"),
      w("shuttle bus", "шатл бас", "a bus going between two places", "үйлчилгээний автобус"),
      w("exit", "эксит", "a way out", "гарц"),
    ],
    examples: [
      ex("I've missed my connection.", "айв мист май конэкшн", "Би дараагийн нислэгээ алдчихлаа."),
      ex("The delay was the airline's fault.", "зэ дилэй воз зи эрлайнз фолт", "Хойшлол агаарын тээврийн компанийн буруугаас болсон."),
      ex("Where am I supposed to stay tonight?", "уэр эм ай сэпоузд ту стэй тунайт?", "Өнөө шөнө би хаана хонох ёстой юм бэ?"),
      ex("Your bag will be transferred automatically.", "ёр бэг уил би трэнсфөрд отомэтикли", "Таны цүнх автоматаар шилжинэ."),
    ],
    quiz: quiz([
      q("q1", bi("Why did Bold miss his connection?", "Болд яагаад дараагийн нислэгээ алдсан бэ?"), [bi("He was late to the airport", "Онгоцны буудалд хоцорсон"), bi("He lost his passport", "Паспортоо гээсэн"), bi("His first flight was delayed", "Эхний нислэг нь хойшилсон")], 2),
      q("q2", bi("What will the airline give him?", "Агаарын тээврийн компани түүнд юу өгөх вэ?"), [bi("A hotel room and a meal voucher", "Зочид буудлын өрөө, хоолны эрхийн бичиг"), bi("A refund only", "Зөвхөн мөнгө буцаалт"), bi("Nothing", "Юу ч үгүй")], 0),
      q("q3", bi("When is the next flight?", "Дараагийн нислэг хэзээ вэ?"), [bi("Tonight", "Өнөө орой"), bi("Tomorrow morning", "Маргааш өглөө"), bi("In fifteen hours", "Арван таван цагийн дараа")], 1),
    ]),
  },
);

/* ───────────── Module 3: Work and careers ───────────── */

const jobsVocab = lesson(
  "jobs-and-careers",
  bi("Jobs and careers", "Ажил ба мэргэжлийн карьер"),
  bi("Words for looking for work, conditions and progress at work.", "Ажил хайх, ажлын нөхцөл, ахиц дэвшлийн тухай үгс."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Finding a job", "Ажил олох"),
        bi(
          "When you look for a job, you read job adverts, then apply for a position. You send your CV (a list of your education and experience; in the US it is called a résumé) and a cover letter. If they like your application, they invite you to an interview. If it goes well, you get an offer.",
          "Ажил хайхдаа ажлын зар уншиж, ажлын байранд apply for (өргөдөл гаргах). Өөрийн CV (боловсрол, туршлагын жагсаалт; Америкт résumé гэдэг) болон cover letter (дагалдах захидал) илгээнэ. Өргөдөл чинь таалагдвал ярилцлагад (interview) урина. Сайн болвол ажлын санал (offer) авна.",
        ),
      ),
      text(
        bi("At work", "Ажил дээр"),
        bi(
          "A job can be full-time or part-time, permanent or temporary. You earn a salary (monthly) or wages (often hourly). You work with colleagues and report to a manager. If you do well, you may get a promotion (a higher position) or a pay rise. Work has deadlines — the date when something must be finished.",
          "Ажил full-time (бүтэн цагийн) эсвэл part-time (цагийн), permanent (байнгын) эсвэл temporary (түр) байж болно. Salary (сарын цалин) эсвэл wages (ихэвчлэн цагаар бодсон цалин) авна. Colleagues (хамт ажиллагсад)-тай хамт ажиллаж, manager (менежер)-тээ тайлагнана. Сайн ажиллавал promotion (албан тушаал дэвших) эсвэл pay rise (цалингийн нэмэгдэл) авч болно. Ажилд deadline — заавал дуусгах ёстой огноо байдаг.",
        ),
      ),
    ],
    vocabulary: [
      w("apply for", "эплай фор", "to formally ask for a job", "өргөдөл гаргах"),
      w("CV", "сий вий", "document listing your education and experience", "намтар, CV"),
      w("interview", "интэрвью", "a formal meeting to choose a worker", "ярилцлага"),
      w("salary", "сэлэри", "money paid for work each month", "цалин"),
      w("colleague", "колийг", "a person you work with", "хамт ажиллагч"),
      w("full-time / part-time", "фул тайм / парт тайм", "working all / some of the week", "бүтэн цагийн / цагийн"),
      w("promotion", "промоушн", "a move to a higher position", "албан тушаал дэвших"),
      w("deadline", "дэдлайн", "the last date to finish something", "эцсийн хугацаа"),
      w("experience", "икспириэнс", "knowledge from doing a job", "ажлын туршлага"),
    ],
    examples: [
      ex("I've applied for a job at a tourism company.", "айв эплайд фор э жоб эт э түризм кампэни", "Би аялал жуулчлалын компанид ажилд орох өргөдөл гаргасан."),
      ex("She works part-time while she is studying.", "ши вөркс парт тайм уайл ши из стадиинг", "Тэр сурч байхдаа цагийн ажил хийдэг."),
      ex("He got a promotion after two years.", "хи гот э промоушн афтэр тү йиэрз", "Тэр хоёр жилийн дараа албан тушаал дэвшсэн."),
      ex("The deadline for this report is Friday.", "зэ дэдлайн фор зис рипорт из фрайдэй", "Энэ тайлангийн эцсийн хугацаа Баасан гараг."),
    ],
    quiz: quiz([
      q("q1", bi("The people you work with are your…", "Хамт ажилладаг хүмүүс бол таны…"), [bi("managers", "managers"), bi("colleagues", "colleagues"), bi("customers", "customers")], 1),
      q("q2", bi("A move to a higher position is a…", "Өндөр албан тушаалд шилжих нь…"), [bi("promotion", "promotion"), bi("deadline", "deadline"), bi("salary", "salary")], 0),
      q("q3", bi("I'd like to apply ___ the position of receptionist.", "I'd like to apply ___ the position of receptionist."), [bi("to", "to"), bi("on", "on"), bi("for", "for")], 2),
    ]),
  },
);

const gerundInfinitive = lesson(
  "gerund-or-infinitive",
  bi("Doing or to do? Gerunds and infinitives", "Doing уу, to do уу? Герунди ба инфинитив"),
  bi("Which verbs are followed by -ing and which by to + verb.", "Аль үйл үгийн дараа -ing, алиных нь дараа to + үйл үг орох вэ."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Verb + -ing", "Үйл үг + -ing"),
        bi(
          "Some verbs are followed by the -ing form (the gerund): enjoy, finish, avoid, mind, suggest, practise, keep, imagine, can't stand. I enjoy working with people. Do you mind waiting? He suggested taking a taxi.\n\nWe also use -ing after prepositions (about, at, of, in, for, without…): I'm good at solving problems. She left without saying goodbye. And as the subject of a sentence: Learning English takes time.",
          "Зарим үйл үгийн дараа -ing хэлбэр (gerund) орно: enjoy (дуртай), finish (дуусгах), avoid (зайлсхийх), mind (дургүйцэх), suggest (санал болгох), practise (дадлага хийх), keep (үргэлжлүүлэх), imagine (төсөөлөх), can't stand (тэвчихгүй). I enjoy working with people. (Хүмүүстэй ажиллах дуртай.) Do you mind waiting? (Хүлээхэд дургүйцэхгүй биз?)\n\nМөн угтвар үгийн (about, at, of, in, for, without…) дараа -ing: I'm good at solving problems. (Асуудал шийдэхдээ сайн.) She left without saying goodbye. Өгүүлбэрийн өгүүлэгдэхүүн болоход: Learning English takes time. (Англи хэл сурахад цаг хугацаа шаардана.)",
        ),
      ),
      text(
        bi("Verb + to + verb", "Үйл үг + to + үйл үг"),
        bi(
          "Other verbs are followed by to + verb (the infinitive): want, need, decide, hope, plan, agree, refuse, promise, offer, learn, manage, would like. I decided to change jobs. They agreed to help. She managed to finish on time.\n\nWe also use the infinitive to say why (purpose): I went to the bank to get some money. And after many adjectives: It's easy to use. I'm happy to help.",
          "Бусад үйл үгийн дараа to + үйл үг (infinitive) орно: want, need, decide (шийдэх), hope (найдах), plan, agree (зөвшөөрөх), refuse (татгалзах), promise (амлах), offer (санал болгох), learn, manage (амжих), would like. I decided to change jobs. (Ажлаа солихоор шийдсэн.) She managed to finish on time. (Тэр цагтаа дуусгаж амжсан.)\n\nЗорилго хэлэхэд ч infinitive: I went to the bank to get some money. (Мөнгө авахаар банк руу явсан.) Олон тэмдэг нэрийн дараа: It's easy to use. I'm happy to help.",
        ),
      ),
      note(bi("There is no simple rule — learn each verb with its pattern: enjoy doing, want to do.", "Энгийн дүрэм байхгүй — үйл үг бүрийг хэв загвартай нь цээжил: enjoy doing, want to do.")),
    ],
    vocabulary: [
      w("enjoy + -ing", "инжой", "to like doing", "дуртай байх"),
      w("avoid + -ing", "эвойд", "to try not to do", "зайлсхийх"),
      w("mind + -ing", "майнд", "to be unhappy about doing", "дургүйцэх"),
      w("suggest + -ing", "сэжэст", "to propose", "санал болгох"),
      w("decide + to", "дисайд ту", "to choose to do", "шийдэх"),
      w("refuse + to", "рифьюз ту", "to say no to doing", "татгалзах"),
      w("manage + to", "мэнэж ту", "to succeed in doing something difficult", "амжих, чадах"),
      w("can't stand + -ing", "кант стэнд", "to hate", "огт тэвчихгүй"),
    ],
    examples: [
      ex("I've finished writing my CV.", "айв финишт райтинг май сий вий", "Би CV-гээ бичиж дуусгасан."),
      ex("She refused to work at weekends.", "ши рифьюзд ту вөрк эт уикэндз", "Тэр амралтын өдрүүдэд ажиллахаас татгалзсан."),
      ex("I'm interested in learning about marketing.", "айм интрэстид ин лөрнинг эбаут маркэтинг", "Би маркетингийн талаар суралцах сонирхолтой."),
      ex("We stopped at a café to have lunch.", "уи стопт эт э кэфэй ту хэв ланч", "Бид өдрийн хоол идэхээр кафед зогссон."),
    ],
    quiz: quiz([
      q("q1", bi("I enjoy ___ new people.", "I enjoy ___ new people."), [bi("to meet", "to meet"), bi("meet", "meet"), bi("meeting", "meeting")], 2),
      q("q2", bi("They decided ___ a new office.", "They decided ___ a new office."), [bi("to open", "to open"), bi("opening", "opening"), bi("open", "open")], 0),
      q("q3", bi("She's good at ___ presentations.", "She's good at ___ presentations."), [bi("give", "give"), bi("giving", "giving"), bi("to give", "to give")], 1, bi("After a preposition (at), use -ing.", "Угтвар үгийн (at) дараа -ing.")),
      q("q4", bi("Which sentence is wrong?", "Аль өгүүлбэр буруу вэ?"), [bi("Would you mind closing the door?", "Would you mind closing the door?"), bi("I hope to see you soon.", "I hope to see you soon."), bi("He avoided to answer the question.", "He avoided to answer the question.")], 2, bi("avoid + -ing: He avoided answering.", "avoid + -ing: He avoided answering.")),
    ]),
  },
);

const bothForms = lesson(
  "stop-remember-try",
  bi("Stop, remember, try: two forms, two meanings", "Stop, remember, try: хоёр хэлбэр, хоёр утга"),
  bi("Some verbs change their meaning with -ing or to + verb.", "Зарим үйл үг -ing эсвэл to + үйл үгтэй бол утга нь өөрчлөгддөг."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The meaning changes", "Утга өөрчлөгдөнө"),
        bi(
          "stop + -ing = not do something anymore: I stopped smoking last year.\nstop + to = stop one activity in order to do another: On the way, we stopped to buy water.\n\nremember + -ing = have a memory of something you did: I remember meeting her at university.\nremember + to = not forget a task: Remember to send the email!\n\nforget works the same way: I'll never forget seeing the Gobi for the first time. Don't forget to lock the door.\n\ntry + to = make an effort (it's difficult): I tried to open the window, but it was stuck.\ntry + -ing = do something as an experiment: If you can't sleep, try drinking warm milk.",
          "stop + -ing = ямар нэг зүйлийг хийхээ болих: I stopped smoking last year. (Өнгөрсөн жил тамхиа хаясан.)\nstop + to = өөр зүйл хийхийн тулд зогсох: On the way, we stopped to buy water. (Замдаа ус авахаар зогссон.)\n\nremember + -ing = хийсэн зүйлээ санаж байх: I remember meeting her at university. (Түүнтэй их сургуульд танилцсанаа санаж байна.)\nremember + to = хийх ёстой зүйлээ мартахгүй байх: Remember to send the email! (Имэйлээ илгээхээ бүү мартаарай!)\n\nforget ч мөн адил: I'll never forget seeing the Gobi for the first time. (Говийг анх харснаа хэзээ ч мартахгүй.) Don't forget to lock the door.\n\ntry + to = хичээх (хэцүү): I tried to open the window, but it was stuck. (Цонх онгойлгох гэж оролдсон ч гацчихсан байсан.)\ntry + -ing = туршиж үзэх: If you can't sleep, try drinking warm milk. (Унтаж чадахгүй бол бүлээн сүү ууж үз.)",
        ),
      ),
      note(bi("like, love, hate, start, begin, continue can take both forms with almost no difference: It started to rain / It started raining.", "like, love, hate, start, begin, continue хоёр хэлбэрийг хоёуланг нь бараг ялгаагүй авна: It started to rain / It started raining.")),
    ],
    vocabulary: [
      w("stop + -ing", "стоп", "to quit an activity", "болих"),
      w("stop + to", "стоп ту", "to pause in order to do", "…хийхээр зогсох"),
      w("remember + -ing", "римэмбэр", "to recall a past action", "хийснээ санах"),
      w("remember + to", "римэмбэр ту", "not to forget a task", "хийхээ мартахгүй байх"),
      w("forget", "форгэт", "not remember", "мартах"),
      w("try + to", "трай ту", "to make an effort", "хичээх, оролдох"),
      w("try + -ing", "трай", "to experiment", "туршиж үзэх"),
      w("stuck", "стак", "unable to move", "гацсан"),
    ],
    examples: [
      ex("He stopped working at 6 and went home.", "хи стопт вөркинг эт сикс энд вэнт хоум", "Тэр 6 цагт ажлаа болиод гэр лүүгээ явсан."),
      ex("We stopped to take photos of the lake.", "уи стопт ту тэйк фоутоуз ов зэ лэйк", "Бид нуурын зураг авахаар зогссон."),
      ex("Did you remember to buy bread?", "дид ю римэмбэр ту бай брэд?", "Талх авахаа санасан уу?"),
      ex("I tried to call you, but your phone was off.", "ай трайд ту кол ю, бат ёр фоун воз оф", "Чам руу залгах гэсэн ч утас чинь унтраастай байсан."),
    ],
    quiz: quiz([
      q("q1", bi("“I stopped to drink coffee” means…", "“I stopped to drink coffee” гэдэг нь…"), [bi("I don't drink coffee anymore", "Би кофе уухаа больсон"), bi("I paused my activity and drank coffee", "Хийж байсан зүйлээ түр зогсоож кофе уусан"), bi("I hate coffee", "Кофенд дургүй")], 1),
      q("q2", bi("Please remember ___ the windows before you leave.", "Please remember ___ the windows before you leave."), [bi("to close", "to close"), bi("closing", "closing"), bi("close", "close")], 0),
      q("q3", bi("I remember ___ on a camel when I was five.", "I remember ___ on a camel when I was five."), [bi("to ride", "to ride"), bi("ride", "ride"), bi("riding", "riding")], 2),
      q("q4", bi("The laptop won't start. — Try ___ it off and on again.", "The laptop won't start. — Try ___ it off and on again."), [bi("turning", "turning"), bi("to turn", "to turn"), bi("turned", "turned")], 0, bi("An experiment: try + -ing.", "Туршилт: try + -ing.")),
    ]),
  },
);

const jobApplication = lesson(
  "writing-a-job-application",
  bi("Writing a job application email", "Ажлын өргөдлийн имэйл бичих"),
  bi("Structure and polite phrases for a short formal email.", "Богино албан имэйлийн бүтэц ба эелдэг хэллэгүүд."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("The structure", "Бүтэц"),
        bi(
          "A formal email usually has: a greeting (Dear Ms Smith, / Dear Sir or Madam,), a reason for writing (I am writing to apply for the position of…, which I saw advertised on…), your experience and skills (I have three years' experience in… / I am good at…), a request (I would be grateful if you could… / I have attached my CV.), and a polite ending (I look forward to hearing from you. Yours sincerely, / Kind regards,).",
          "Албан имэйл ихэвчлэн ийм бүтэцтэй: мэндчилгээ (Dear Ms Smith, / Dear Sir or Madam, — Эрхэм хүндэт…), бичих болсон шалтгаан (I am writing to apply for the position of…, which I saw advertised on… — … зар харж … ажлын байранд өргөдөл гаргах гэж бичиж байна), туршлага ба чадвар (I have three years' experience in… / I am good at…), хүсэлт (I would be grateful if you could… — …өгвөл талархах болно / I have attached my CV. — CV-гээ хавсаргав), эелдэг төгсгөл (I look forward to hearing from you. — Хариуг тань хүлээж байна. Yours sincerely, / Kind regards, — Хүндэтгэсэн,).",
        ),
      ),
      text(
        bi("Formal style", "Албан хэв маяг"),
        bi(
          "In formal writing, avoid short forms: write I am, not I'm; I would, not I'd. Use polite, full sentences and do not use slang. Keep paragraphs short. Writing a formal or semi-formal letter is a typical task in the IELTS General Training writing test, so this skill is useful if you plan to take that exam.",
          "Албан бичгэнд товчилсон хэлбэрээс зайлсхий: I'm биш I am, I'd биш I would гэж бич. Эелдэг, бүтэн өгүүлбэр хэрэглэж, ярианы хэллэг (slang) бүү хэрэглэ. Догол мөрүүдээ богино байлга. Албан болон хагас албан захидал бичих нь IELTS General Training шалгалтын бичгийн хэсгийн түгээмэл даалгавар тул энэ чадвар уг шалгалт өгөх гэж буй хүнд хэрэгтэй.",
        ),
      ),
      note(bi("Dear Sir or Madam → Yours faithfully. Dear Ms Smith (you know the name) → Yours sincerely. Kind regards works in most emails.", "Dear Sir or Madam → Yours faithfully. Dear Ms Smith (нэрийг нь мэдвэл) → Yours sincerely. Kind regards нь ихэнх имэйлд тохирно.")),
    ],
    vocabulary: [
      w("Dear Sir or Madam", "диэр сөр ор мэдэм", "formal greeting (name unknown)", "Эрхэм хүндэт ноён/хатагтай"),
      w("I am writing to…", "ай эм райтинг ту", "I am writing because I want to…", "…зорилгоор бичиж байна"),
      w("position", "пэзишн", "a job", "ажлын байр"),
      w("advertised", "эдвэртайзд", "shown in an advert", "зарлагдсан"),
      w("attach (attached)", "этэч (этэчт)", "to add a file to an email", "хавсаргах"),
      w("I would be grateful if…", "ай вүд би грэйтфул иф", "polite request", "…бол талархах болно"),
      w("skills", "скилз", "abilities", "ур чадвар"),
      w("I look forward to hearing from you.", "ай лүк форвэрд ту хиэринг фром ю", "I hope you will reply.", "Хариуг тань хүлээж байна."),
      w("Yours sincerely", "ёрз синсиэли", "formal ending", "Хүндэтгэсэн"),
    ],
    examples: [
      ex("I am writing to apply for the position of tour guide.", "ай эм райтинг ту эплай фор зэ пэзишн ов түр гайд", "Аялал хөтлөгчийн ажлын байранд өргөдөл гаргах гэж бичиж байна."),
      ex("I have two years' experience in customer service.", "ай хэв тү йиэрз икспириэнс ин кастомэр сөрвис", "Би үйлчлүүлэгчийн үйлчилгээнд хоёр жилийн туршлагатай."),
      ex("I have attached my CV for your consideration.", "ай хэв этэчт май сий вий фор ёр кэнсидэрэйшн", "Танд танилцуулахаар CV-гээ хавсаргав."),
      ex("I look forward to hearing from you.", "ай лүк форвэрд ту хиэринг фром ю", "Хариуг тань хүлээж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which opening is best for a formal email?", "Албан имэйлийн эхлэлд аль нь хамгийн тохиромжтой вэ?"), [bi("Hey!", "Hey!"), bi("Dear Sir or Madam,", "Dear Sir or Madam,"), bi("Hi guys,", "Hi guys,")], 1),
      q("q2", bi("Which is more formal?", "Аль нь илүү албан вэ?"), [bi("I would be grateful if you could reply.", "I would be grateful if you could reply."), bi("Reply soon, OK?", "Reply soon, OK?"), bi("I'd love a reply!", "I'd love a reply!")], 0),
      q("q3", bi("I look forward to ___ from you.", "I look forward to ___ from you."), [bi("hear", "hear"), bi("heard", "heard"), bi("hearing", "hearing")], 2),
    ]),
  },
);

const jobInterview = lesson(
  "conversation-job-interview",
  bi("Conversation: a job interview", "Яриа: ажлын ярилцлага"),
  bi("Answer common interview questions about experience, strengths and plans.", "Туршлага, давуу тал, төлөвлөгөөний тухай ярилцлагын түгээмэл асуултад хариулах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Dialogue", "Яриа"),
        bi(
          "Interviewer: Thank you for coming, Enkhjin. Could you tell me a little about yourself?\nEnkhjin: Of course. I graduated in tourism management three years ago. Since then I've been working as an assistant at a travel agency in Ulaanbaatar.\nInterviewer: Why do you want to leave your current job?\nEnkhjin: I enjoy working there, but I'd like to take on more responsibility. I'm interested in organising tours for international groups.\nInterviewer: What would you say are your strengths?\nEnkhjin: I'm good at solving problems quickly, and I speak English and some Korean. Last summer a bus broke down during a tour, and I managed to find another one within an hour.\nInterviewer: Impressive. And your weaknesses?\nEnkhjin: I sometimes find it hard to say no, so I take on too much work. I've been learning to plan my time better.\nInterviewer: Where do you see yourself in five years?\nEnkhjin: I hope to be leading my own team of guides.\nInterviewer: Thank you. We'll let you know by the end of next week.",
          "Interviewer: Thank you for coming, Enkhjin. Could you tell me a little about yourself? (Ирсэнд баярлалаа, Энхжин. Өөрийнхөө тухай товч ярина уу?)\nEnkhjin: Of course. I graduated in tourism management three years ago. Since then I've been working as an assistant at a travel agency in Ulaanbaatar. (Мэдээж. Би гурван жилийн өмнө аялал жуулчлалын менежментээр төгссөн. Түүнээс хойш Улаанбаатар дахь аялал жуулчлалын агентлагт туслахаар ажиллаж байна.)\nInterviewer: Why do you want to leave your current job? (Одоогийн ажлаасаа яагаад гарах гэж байгаа вэ?)\nEnkhjin: I enjoy working there, but I'd like to take on more responsibility. I'm interested in organising tours for international groups. (Тэнд ажиллах дуртай ч илүү их хариуцлага хүлээхийг хүсч байна. Гадаадын бүлгүүдэд аялал зохион байгуулах сонирхолтой.)\nInterviewer: What would you say are your strengths? (Таны давуу тал юу вэ?)\nEnkhjin: I'm good at solving problems quickly, and I speak English and some Korean. Last summer a bus broke down during a tour, and I managed to find another one within an hour. (Асуудлыг хурдан шийддэг, англи хэлтэй, бас бага зэрэг солонгос хэлтэй. Өнгөрсөн зун аяллын үеэр автобус эвдэрхэд нэг цагийн дотор өөр автобус олж амжсан.)\nInterviewer: Impressive. And your weaknesses? (Гайхалтай. Сул тал тань?)\nEnkhjin: I sometimes find it hard to say no, so I take on too much work. I've been learning to plan my time better. (Заримдаа “үгүй” гэж хэлж чаддаггүй болохоор хэт их ажил авдаг. Цагаа илүү сайн төлөвлөж сурч байгаа.)\nInterviewer: Where do you see yourself in five years? (Таван жилийн дараа өөрийгөө хаана байна гэж төсөөлж байна?)\nEnkhjin: I hope to be leading my own team of guides. (Өөрийн хөтөч нарын багийг удирдаж байгаа гэж найдаж байна.)\nInterviewer: Thank you. We'll let you know by the end of next week. (Баярлалаа. Ирэх долоо хоногийн эцэс гэхэд мэдэгдэнэ.)",
        ),
      ),
      note(bi("A good answer gives a short example from real life (the broken-down bus). Interviewers — and speaking examiners — like specific examples.", "Сайн хариулт бодит амьдралаас богино жишээ өгдөг (эвдэрсэн автобус). Ярилцлага авагч, ярианы шалгагчид тодорхой жишээнд дуртай.")),
    ],
    vocabulary: [
      w("graduate (in)", "грэжуэйт (ин)", "to finish university", "төгсөх"),
      w("current", "карэнт", "happening now", "одоогийн"),
      w("take on", "тэйк он", "to accept work or responsibility", "хүлээж авах"),
      w("responsibility", "риспонсибилити", "a duty to take care of something", "хариуцлага"),
      w("strengths", "стрэнгсс", "good qualities", "давуу тал"),
      w("weaknesses", "уийкнэсиз", "things you are not good at", "сул тал"),
      w("impressive", "импрэсив", "very good, admirable", "гайхалтай, сэтгэл хөдөлгөм"),
      w("let someone know", "лэт самуан ноу", "to tell someone", "мэдэгдэх"),
    ],
    examples: [
      ex("Could you tell me a little about yourself?", "күд ю тэл ми э литл эбаут ёрсэлф?", "Өөрийнхөө тухай товч ярина уу?"),
      ex("Since then I've been working at a travel agency.", "синс зэн айв бийн вөркинг эт э трэвэл эйжэнси", "Түүнээс хойш би аялал жуулчлалын агентлагт ажиллаж байна."),
      ex("I'd like to take on more responsibility.", "айд лайк ту тэйк он мор риспонсибилити", "Би илүү их хариуцлага хүлээмээр байна."),
      ex("We'll let you know by Friday.", "уийл лэт ю ноу бай фрайдэй", "Баасан гараг гэхэд бид танд мэдэгдэнэ."),
    ],
    quiz: quiz([
      q("q1", bi("What does Enkhjin do now?", "Энхжин одоо юу хийдэг вэ?"), [bi("She's a student", "Оюутан"), bi("She's an assistant at a travel agency", "Аялал жуулчлалын агентлагт туслах"), bi("She's a bus driver", "Автобусны жолооч")], 1),
      q("q2", bi("Why does she want a new job?", "Тэр яагаад шинэ ажил хайж байгаа вэ?"), [bi("She wants more responsibility", "Илүү их хариуцлага хүсч байна"), bi("She hates her colleagues", "Хамт ажиллагсаддаа дургүй"), bi("The salary is too low", "Цалин хэт бага")], 0),
      q("q3", bi("Her example of a strength was about…", "Түүний давуу талын жишээ нь…"), [bi("learning Korean", "солонгос хэл сурах"), bi("planning her time", "цагаа төлөвлөх"), bi("a bus that broke down", "эвдэрсэн автобус")], 2),
    ]),
  },
);

/* ───────────── Module 4: Health and lifestyle ───────────── */

const symptoms = lesson(
  "health-problems",
  bi("Health problems and symptoms", "Эрүүл мэндийн асуудал ба шинж тэмдэг"),
  bi("Describe how you feel and how long you've had a problem.", "Биеийн байдал болон асуудал хэр удаж байгааг тайлбарлах."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Describing symptoms", "Шинж тэмдэг тайлбарлах"),
        bi(
          "With some problems we use have got / have: I've got a headache / a sore throat / a cough / a temperature (fever). With others we use feel: I feel sick (I want to vomit) / dizzy / weak. For pain, use hurt: My back hurts. My knee hurts when I walk.\n\nAt B1 you can add how long, with the present perfect: I've had this cough for a week. I've been feeling dizzy since Monday.",
          "Зарим асуудалд have got / have хэрэглэнэ: I've got a headache (толгой өвдөж байна) / a sore throat (хоолой өвдөж байна) / a cough (ханиалгаж байна) / a temperature (халуурч байна). Заримд feel: I feel sick (бөөлжис хүрч байна) / dizzy (толгой эргэж байна) / weak (тамиргүй). Өвдөлтөд hurt: My back hurts. (Нуруу өвдөж байна.) My knee hurts when I walk.\n\nB1 түвшинд хэр удсаныг present perfect-ээр нэмж хэлж чадна: I've had this cough for a week. (Долоо хоног ханиалгаж байна.) I've been feeling dizzy since Monday.",
        ),
      ),
      text(
        bi("Injuries", "Гэмтэл"),
        bi(
          "For accidents: I've cut my finger. I've burnt my hand. She has twisted her ankle. He fell off his horse and broke his arm. A doctor might give you a prescription for medicine, or tell you to rest.",
          "Осол гэмтэлд: I've cut my finger. (Хуруугаа зүсчихлээ.) I've burnt my hand. (Гараа түлчихлээ.) She has twisted her ankle. (Шагайгаа булгалчихсан.) He fell off his horse and broke his arm. (Мориноосоо унаж гараа хугалсан.) Эмч эмийн жор (prescription) бичиж өгөх, эсвэл амрахыг зөвлөж болно.",
        ),
      ),
    ],
    vocabulary: [
      w("headache", "хэдэйк", "pain in the head", "толгойн өвдөлт"),
      w("sore throat", "сор сроут", "pain in the throat", "хоолой өвдөх"),
      w("cough", "коф", "to push air out of the lungs noisily", "ханиалга"),
      w("temperature / fever", "тэмпрэчэр / фийвэр", "high body heat", "халуурах"),
      w("dizzy", "дизи", "feeling that things are turning", "толгой эргэх"),
      w("hurt", "хөрт", "to give pain", "өвдөх"),
      w("twist your ankle", "твист ёр энкл", "to injure your ankle", "шагай булгалах"),
      w("prescription", "прискрипшн", "a doctor's paper for medicine", "эмийн жор"),
      w("rest", "рэст", "to relax and not work", "амрах"),
    ],
    examples: [
      ex("I've had a sore throat for three days.", "айв хэд э сор сроут фор срий дэйз", "Гурван өдөр хоолой өвдөж байна."),
      ex("My back hurts when I sit for a long time.", "май бэк хөртс уэн ай сит фор э лонг тайм", "Удаан суухаар нуруу өвддөг."),
      ex("She felt dizzy and had to sit down.", "ши фэлт дизи энд хэд ту сит даун", "Тэр толгой нь эргээд суухаас өөр аргагүй болсон."),
      ex("The doctor gave me a prescription and told me to rest.", "зэ доктор гэйв ми э прискрипшн энд тоулд ми ту рэст", "Эмч надад жор бичиж өгөөд амрахыг хэлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("My head is in pain. I've got a…", "Толгой өвдөж байна. I've got a…"), [bi("headache", "headache"), bi("sore head", "sore head"), bi("head hurt", "head hurt")], 0),
      q("q2", bi("I ___ this cough for two weeks.", "I ___ this cough for two weeks."), [bi("have", "have"), bi("had", "had"), bi("'ve had", "'ve had")], 2),
      q("q3", bi("“Dizzy” means…", "“Dizzy” гэдэг нь…"), [bi("very hot", "их халуун"), bi("feeling that the room is turning", "өрөө эргэлдэж байгаа мэт санагдах"), bi("very hungry", "их өлсөх")], 1),
    ]),
  },
);

const advice = lesson(
  "giving-advice",
  bi("Giving advice: should, ought to, had better", "Зөвлөгөө өгөх: should, ought to, had better"),
  bi("Different ways to give and ask for advice, from soft to strong.", "Зөөлнөөс хатуу хүртэл зөвлөгөө өгөх, асуух янз бүрийн арга."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("should and ought to", "should ба ought to"),
        bi(
          "should + verb is the most common way to give advice: You should see a doctor. You shouldn't eat so much sugar. Should I take this medicine with food?\n\nought to means the same but is a little more formal and is rarely used in questions or negatives: You ought to get more sleep.",
          "should + үйл үг нь зөвлөгөө өгөх хамгийн түгээмэл арга: You should see a doctor. (Эмчид үзүүлэх хэрэгтэй.) You shouldn't eat so much sugar. (Ийм их чихэр идэх хэрэггүй.) Should I take this medicine with food? (Энэ эмийг хоолтой уух уу?)\n\nought to ижил утгатай ч арай албан, асуулт ба үгүйсгэлд ховор хэрэглэгддэг: You ought to get more sleep. (Илүү их унтах хэрэгтэй.)",
        ),
      ),
      text(
        bi("Stronger and softer advice", "Хатуу ба зөөлөн зөвлөгөө"),
        bi(
          "had better ('d better) + verb is strong — it suggests something bad will happen if you don't: You'd better go to the hospital now. You'd better not drive — you're too tired.\n\nSofter ways: If I were you, I'd… (If I were you, I'd stay at home today.) / Why don't you…? (Why don't you try yoga?) / It might be a good idea to… ",
          "had better ('d better) + үйл үг нь хатуу — хийхгүй бол муу зүйл болно гэсэн санаатай: You'd better go to the hospital now. (Одоо эмнэлэг рүү явсан нь дээр.) You'd better not drive — you're too tired. (Машин барихгүй байсан нь дээр — хэт ядарсан байна.)\n\nЗөөлөн хэлбэрүүд: If I were you, I'd… (Би чиний оронд байсан бол… : If I were you, I'd stay at home today.) / Why don't you…? (… яасан юм бэ? : Why don't you try yoga?) / It might be a good idea to… (…бол сайн санаа байж магадгүй).",
        ),
      ),
      note(bi("After should, ought to, had better: no “to” after should / had better — You should go (not “should to go”).", "should, had better-ийн дараа “to” орохгүй — You should go (“should to go” биш). ought-ийн дараа л to орно.")),
    ],
    vocabulary: [
      w("should", "шүд", "it is a good idea to", "…хэрэгтэй, …ёстой"),
      w("ought to", "от ту", "should (more formal)", "…ёстой"),
      w("had better", "хэд бэтэр", "strong advice", "…нь дээр"),
      w("If I were you, I'd…", "иф ай вөр ю, айд", "my advice is…", "Би чиний оронд байсан бол…"),
      w("Why don't you…?", "уай доунт ю…?", "a suggestion", "…яасан юм бэ?"),
      w("cut down on", "кат даун он", "to eat or do less of", "багасгах"),
      w("give up", "гив ап", "to stop doing (a habit)", "хаях, болих"),
      w("get enough sleep", "гэт инаф слийп", "to sleep as much as you need", "хангалттай унтах"),
    ],
    examples: [
      ex("You should drink more water.", "ю шүд дринк мор уотэр", "Илүү их ус уух хэрэгтэй."),
      ex("You'd better see a dentist before it gets worse.", "юд бэтэр сий э дэнтист бифор ит гэтс вөрс", "Улам дордохоос өмнө шүдний эмчид үзүүлсэн нь дээр."),
      ex("If I were you, I'd cut down on salt.", "иф ай вөр ю, айд кат даун он солт", "Би чиний оронд байсан бол давсаа багасгана."),
      ex("Why don't you give up smoking?", "уай доунт ю гив ап смоукинг?", "Тамхиа хаячихвал яасан юм бэ?"),
    ],
    quiz: quiz([
      q("q1", bi("You ___ go to bed earlier.", "You ___ go to bed earlier."), [bi("should to", "should to"), bi("ought", "ought"), bi("should", "should")], 2),
      q("q2", bi("Which is the strongest advice?", "Аль нь хамгийн хатуу зөвлөгөө вэ?"), [bi("Why don't you rest?", "Why don't you rest?"), bi("You'd better call an ambulance now.", "You'd better call an ambulance now."), bi("It might be a good idea to rest.", "It might be a good idea to rest.")], 1),
      q("q3", bi("If I ___ you, I'd see a doctor.", "If I ___ you, I'd see a doctor."), [bi("were", "were"), bi("am", "am"), bi("will be", "will be")], 0),
      q("q4", bi("“Cut down on sugar” means…", "“Cut down on sugar” гэдэг нь…"), [bi("eat more sugar", "чихэр их идэх"), bi("stop eating sugar completely", "чихэр идэхээ бүр болих"), bi("eat less sugar", "чихрээ багасгах")], 2),
    ]),
  },
);

const firstConditional = lesson(
  "first-conditional",
  bi("The first conditional: if + present, will", "Нэгдүгээр нөхцөл: if + одоо цаг, will"),
  bi("Talk about real possibilities in the future and their results.", "Ирээдүйд бодитоор болж болох зүйл ба түүний үр дүнгийн тухай ярих."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Form and meaning", "Хэлбэр ба утга"),
        bi(
          "The first conditional talks about a real, possible situation in the future and its result:\nIf + present simple, will + verb.\nIf you exercise regularly, you'll feel better. If it rains tomorrow, we won't go hiking.\n\nThe if-part can come second (no comma): You'll feel better if you exercise regularly.\n\nImportant: do not use will in the if-part. Say If it rains (not “If it will rain”).",
          "Нэгдүгээр нөхцөл нь ирээдүйд бодитоор болж болох нөхцөл ба түүний үр дүнг илэрхийлнэ:\nIf + present simple, will + үйл үг.\nIf you exercise regularly, you'll feel better. (Тогтмол дасгал хийвэл биеэ илүү сайн мэдрэх болно.) If it rains tomorrow, we won't go hiking. (Маргааш бороо орвол бид явган аялалд явахгүй.)\n\nif-хэсэг хойно нь ч орж болно (таслалгүй): You'll feel better if you exercise regularly.\n\nЧухал: if-хэсэгт will хэрэглэхгүй. If it rains гэнэ (“If it will rain” биш). Монгол хэлний “-вал/-бол” нь if-хэсэгтэй тохирно.",
        ),
      ),
      text(
        bi("Other forms in the result", "Үр дүнгийн хэсэгт бусад хэлбэр"),
        bi(
          "Instead of will, the result can use might / may (less sure), can, or an imperative: If you don't sleep enough, you might get ill. If you feel worse, call me. If you finish early, you can go home.",
          "will-ийн оронд үр дүнгийн хэсэгт might / may (итгэл бага), can, эсвэл тушаах хэлбэр орж болно: If you don't sleep enough, you might get ill. (Хангалттай унтахгүй бол өвдөж магадгүй.) If you feel worse, call me. (Бие чинь муудвал над руу залга.) If you finish early, you can go home.",
        ),
      ),
    ],
    vocabulary: [
      w("if", "иф", "on condition that", "хэрэв, …вал/…бол"),
      w("exercise", "эксэрсайз", "physical activity to stay healthy", "дасгал хийх"),
      w("regularly", "рэгюлэрли", "often, at regular times", "тогтмол"),
      w("get ill", "гэт ил", "to become sick", "өвдөх"),
      w("lose weight", "лүз уэйт", "to become lighter", "жин хасах"),
      w("put on weight", "пут он уэйт", "to become heavier", "жин нэмэх"),
      w("feel better", "фийл бэтэр", "to be healthier than before", "бие сайжрах"),
      w("healthy", "хэлси", "good for your body / in good health", "эрүүл"),
    ],
    examples: [
      ex("If you walk to work, you'll get more exercise.", "иф ю уок ту вөрк, юл гэт мор эксэрсайз", "Ажилдаа алхаж явбал илүү их хөдөлгөөн хийнэ."),
      ex("If I eat too late, I won't sleep well.", "иф ай ийт тү лэйт, ай воунт слийп уэл", "Хэт орой хоол идвэл сайн унтахгүй."),
      ex("You might put on weight if you eat fast food every day.", "ю майт пут он уэйт иф ю ийт фаст фүүд эври дэй", "Өдөр бүр түргэн хоол идвэл жин нэмэгдэж магадгүй."),
      ex("If the pain gets worse, go to the hospital.", "иф зэ пэйн гэтс вөрс, гоу ту зэ хоспитл", "Өвдөлт улам ихэсвэл эмнэлэгт оч."),
    ],
    quiz: quiz([
      q("q1", bi("If it ___ sunny tomorrow, we'll go to the park.", "If it ___ sunny tomorrow, we'll go to the park."), [bi("is", "is"), bi("will be", "will be"), bi("would be", "would be")], 0, bi("No will in the if-part.", "if-хэсэгт will орохгүй.")),
      q("q2", bi("If you don't hurry, you ___ the bus.", "If you don't hurry, you ___ the bus."), [bi("miss", "miss"), bi("will miss", "will miss"), bi("missed", "missed")], 1),
      q("q3", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("If I will see him, I tell him.", "If I will see him, I tell him."), bi("If I see him, I told him.", "If I see him, I told him."), bi("I'll tell him if I see him.", "I'll tell him if I see him.")], 2),
    ]),
  },
);

const timeClauses = lesson(
  "when-unless-as-soon-as",
  bi("When, as soon as, unless, until", "When, as soon as, unless, until"),
  bi("Future time clauses and “unless” = if not.", "Ирээдүйн цагийн дагавар өгүүлбэр ба “unless” = if not."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Present tense for the future", "Ирээдүйд одоо цаг"),
        bi(
          "After when, as soon as, before, after and until, we use the present simple to talk about the future — just like after if:\nI'll call you when I get home (not “when I will get home”).\nAs soon as the results arrive, the doctor will phone you.\nDon't eat anything until the nurse tells you.\n\nif or when? if = maybe it will happen; when = it will certainly happen. If I see Bat, I'll tell him (maybe I won't). When I see Bat, I'll tell him (I'm sure I will).",
          "when, as soon as (…мөчөөс л), before, after, until (…хүртэл)-ийн дараа ирээдүйн тухай ярихдаа present simple хэрэглэнэ — яг if-ийн дараах шиг:\nI'll call you when I get home. (Гэртээ ирэхээрээ залгана.)\nAs soon as the results arrive, the doctor will phone you. (Шинжилгээний хариу ирмэгц эмч тань руу утасдана.)\nDon't eat anything until the nurse tells you. (Сувилагч хэлэх хүртэл юу ч бүү ид.)\n\nif уу, when үү? if = болж ч магадгүй, болохгүй ч магадгүй; when = заавал болно. If I see Bat, I'll tell him. When I see Bat, I'll tell him. (Батыг харахаараа хэлнэ — заавал уулзана.)",
        ),
      ),
      text(
        bi("unless = if … not", "unless = if … not"),
        bi(
          "unless means except if / if … not: You won't get better unless you rest. = You won't get better if you don't rest. Don't take antibiotics unless a doctor tells you to. The verb after unless is positive.",
          "unless нь “…хэрэв … -гүй бол” гэсэн утгатай: You won't get better unless you rest. = You won't get better if you don't rest. (Амрахгүй бол эдгэрэхгүй.) Don't take antibiotics unless a doctor tells you to. (Эмч хэлээгүй л бол антибиотик бүү уу.) unless-ийн дараах үйл үг эерэг хэлбэртэй байна.",
        ),
      ),
    ],
    vocabulary: [
      w("as soon as", "эз сүүн эз", "immediately when", "…мөчөөс л, …-магц"),
      w("unless", "анлэс", "if not", "…-гүй л бол"),
      w("until", "антил", "up to the time when", "…хүртэл"),
      w("results", "ризалтс", "the information from a medical test", "шинжилгээний хариу"),
      w("antibiotics", "энтибайотикс", "medicine against bacteria", "антибиотик"),
      w("get better", "гэт бэтэр", "to recover", "эдгэрэх"),
      w("appointment", "эпойнтмэнт", "a fixed time to see someone", "цаг товлох"),
      w("nurse", "нөрс", "a person who cares for sick people", "сувилагч"),
    ],
    examples: [
      ex("I'll text you as soon as I arrive.", "айл тэкст ю эз сүүн эз ай эрайв", "Ирмэгцээ чам руу мессеж бичнэ."),
      ex("We can't help you unless you tell us the problem.", "уи кант хэлп ю анлэс ю тэл эс зэ проблэм", "Асуудлаа хэлэхгүй л бол бид тусалж чадахгүй."),
      ex("Stay in bed until your temperature goes down.", "стэй ин бэд антил ёр тэмпрэчэр гоуз даун", "Халуун чинь буух хүртэл орондоо хэвт."),
      ex("When you see the doctor, ask about the results.", "уэн ю сий зэ доктор, аск эбаут зэ ризалтс", "Эмчтэй уулзахдаа шинжилгээний хариуг асуугаарай."),
    ],
    quiz: quiz([
      q("q1", bi("I'll phone you when I ___ the results.", "I'll phone you when I ___ the results."), [bi("will get", "will get"), bi("get", "get"), bi("got", "got")], 1),
      q("q2", bi("“Unless you hurry” means…", "“Unless you hurry” гэдэг нь…"), [bi("if you don't hurry", "хэрэв яарахгүй бол"), bi("if you hurry", "хэрэв яарвал"), bi("because you hurry", "яарсан учраас")], 0),
      q("q3", bi("Wait here ___ I come back.", "Wait here ___ I come back."), [bi("unless", "unless"), bi("if", "if"), bi("until", "until")], 2),
    ]),
  },
);

const readingSleep = lesson(
  "reading-sleep-and-health",
  bi("Reading: why sleep matters", "Уншлага: нойр яагаад чухал вэ"),
  bi("A short article about sleep, screens and health, with advice.", "Нойр, дэлгэц, эрүүл мэндийн тухай зөвлөгөө бүхий богино нийтлэл."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "Most adults need seven to nine hours of sleep a night, but many people get much less. Some of us used to sleep well as children, but now we go to bed late because we are working, studying or looking at our phones.\n\nWhen you don't sleep enough, your body and brain can't recover. You might find it hard to concentrate, and you will probably feel more stressed. Over a long time, poor sleep is linked to health problems such as weight gain and high blood pressure.\n\nSo what can you do? Experts suggest going to bed and getting up at the same time every day, even at weekends. Try to avoid using screens for an hour before bed, because the light from phones can keep your brain awake. If you can't sleep, don't stay in bed for hours — get up, read something relaxing and go back when you feel tired. And if you drink coffee or strong tea in the afternoon, you may find it harder to fall asleep at night.",
          "Ихэнх насанд хүрэгчдэд шөнөдөө долоогоос ес цагийн нойр хэрэгтэй ч олон хүн үүнээс хамаагүй бага унтдаг. Бидний зарим нь бага байхдаа сайн унтдаг байсан ч одоо ажил, хичээл, эсвэл утсаа үзсээр орой унтдаг болсон.\n\nХангалттай унтахгүй бол бие, тархи тань сэргэж чадахгүй. Анхаарлаа төвлөрүүлэхэд хэцүү болж, илүү стресстэх магадлалтай. Удаан хугацаанд муу унтах нь жин нэмэгдэх, цусны даралт ихсэх зэрэг эрүүл мэндийн асуудалтай холбоотой.\n\nТэгэхээр юу хийж болох вэ? Мэргэжилтнүүд өдөр бүр, бүр амралтын өдрүүдэд ч ижил цагт унтаж, ижил цагт босохыг зөвлөдөг. Унтахаас нэг цагийн өмнө дэлгэц ашиглахаас зайлсхийхийг хичээ, учир нь утасны гэрэл тархийг сэргэг байлгадаг. Унтаж чадахгүй бол олон цаг орондоо бүү хэвт — босоод тайвшруулах зүйл уншаад, ядарсан үедээ буцаж хэвт. Мөн үдээс хойш кофе эсвэл хүчтэй цай уувал шөнө унтахад хэцүү болж магадгүй.",
        ),
      ),
      note(bi("Find the grammar from this module: used to, the first conditional (If you can't sleep, …), unless/when, and gerunds (suggest going, avoid using).", "Энэ бүлгийн дүрмийг эхээс ол: used to, нэгдүгээр нөхцөл (If you can't sleep, …), герунди (suggest going, avoid using).")),
    ],
    vocabulary: [
      w("recover", "рикавэр", "to become well again", "сэргэх"),
      w("concentrate", "консэнтрэйт", "to focus your attention", "анхаарлаа төвлөрүүлэх"),
      w("stressed", "стрэст", "worried and tense", "стресстэй"),
      w("be linked to", "би линкт ту", "to be connected with", "…-тай холбоотой байх"),
      w("blood pressure", "блад прэшэр", "the force of blood in the body", "цусны даралт"),
      w("expert", "экспөрт", "a person with special knowledge", "мэргэжилтэн"),
      w("awake", "эуэйк", "not sleeping", "сэрүүн"),
      w("relaxing", "рилэксинг", "making you calm", "тайвшруулах"),
    ],
    examples: [
      ex("Most adults need seven to nine hours of sleep.", "моуст эдалтс нийд сэвэн ту найн ауэрз ов слийп", "Ихэнх насанд хүрэгчдэд долоогоос ес цагийн нойр хэрэгтэй."),
      ex("Poor sleep is linked to high blood pressure.", "пүр слийп из линкт ту хай блад прэшэр", "Муу нойр цусны даралт ихсэхтэй холбоотой."),
      ex("Experts suggest going to bed at the same time every day.", "экспөртс сэжэст гоуинг ту бэд эт зэ сэйм тайм эври дэй", "Мэргэжилтнүүд өдөр бүр ижил цагт унтахыг зөвлөдөг."),
      ex("The light from phones can keep your brain awake.", "зэ лайт фром фоунз кэн кийп ёр брэйн эуэйк", "Утасны гэрэл тархийг сэргэг байлгаж чадна."),
    ],
    quiz: quiz([
      q("q1", bi("How much sleep do most adults need?", "Ихэнх насанд хүрэгчдэд хэр их нойр хэрэгтэй вэ?"), [bi("Five to six hours", "Таваас зургаан цаг"), bi("Ten to twelve hours", "Арваас арван хоёр цаг"), bi("Seven to nine hours", "Долоогоос ес цаг")], 2),
      q("q2", bi("Why should you avoid screens before bed?", "Унтахын өмнө яагаад дэлгэцээс зайлсхийх ёстой вэ?"), [bi("The light keeps your brain awake", "Гэрэл нь тархийг сэргэг байлгадаг"), bi("Phones are expensive", "Утас үнэтэй"), bi("You might break them", "Эвдэж магадгүй")], 0),
      q("q3", bi("If you can't sleep, the text says you should…", "Унтаж чадахгүй бол эхэд юу хийхийг зөвлөсөн бэ?"), [bi("drink coffee", "кофе уух"), bi("get up and read something relaxing", "босоод тайвшруулах зүйл унших"), bi("stay in bed for hours", "олон цаг орондоо хэвтэх")], 1),
      q("q4", bi("“Be linked to” means…", "“Be linked to” гэдэг нь…"), [bi("be connected with", "…-тай холбоотой байх"), bi("be far from", "…-аас хол байх"), bi("be cured by", "…-аар эдгэрэх")], 0),
    ]),
  },
);

/* ───────────── Module 5: The environment ───────────── */

const envVocab = lesson(
  "environment-words",
  bi("The environment: key words", "Байгаль орчин: гол үгс"),
  bi("Talk about pollution, climate change, waste and energy.", "Бохирдол, уур амьсгалын өөрчлөлт, хог хаягдал, эрчим хүчний тухай ярих."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Problems", "Асуудлууд"),
        bi(
          "Air pollution comes from cars, factories and burning coal. Climate change (global warming) means the planet is getting warmer, which brings droughts, floods and extreme weather. When land becomes dry and turns into desert, we call it desertification. Plastic waste ends up in rivers and the sea. When forests are cut down, animals lose their habitat, and some species become endangered.",
          "Агаарын бохирдол (air pollution) машин, үйлдвэр, нүүрс түлэхээс үүсдэг. Уур амьсгалын өөрчлөлт (climate change, global warming) нь дэлхий дулаарч, ган (drought), үер (flood), эрс тэс цаг агаар авчирч байгааг хэлнэ. Газар хуурайшиж цөл болохыг цөлжилт (desertification) гэдэг. Хуванцар хог (plastic waste) гол мөрөн, далайд хүрдэг. Ой мод огтлогдоход амьтад амьдрах орчноо (habitat) алдаж, зарим зүйл ховордсон (endangered) болдог.",
        ),
      ),
      text(
        bi("Solutions", "Шийдлүүд"),
        bi(
          "We can recycle paper, glass and plastic, reduce the amount of waste we produce and reuse bags and bottles. Renewable energy (solar power, wind power) is cleaner than coal. We can save energy by turning off lights and using public transport. Protecting nature is everyone's responsibility.",
          "Бид цаас, шил, хуванцрыг дахин боловсруулах (recycle), хаягдлаа багасгах (reduce), уут, савыг дахин ашиглах (reuse) боломжтой. Сэргээгдэх эрчим хүч (renewable energy — нарны, салхины) нүүрснээс цэвэр. Гэрлээ унтрааж, нийтийн тээвэр ашиглан эрчим хүч хэмнэж (save energy) болно. Байгаль хамгаалах нь хүн бүрийн үүрэг.",
        ),
      ),
      note(bi("Describing environmental problems and solutions is a very common topic in IELTS and TOEFL writing and speaking tasks.", "Байгаль орчны асуудал, шийдлийг тайлбарлах нь IELTS, TOEFL-ийн бичих, ярих даалгаврын маш түгээмэл сэдэв.")),
    ],
    vocabulary: [
      w("pollution", "пэлүшн", "dirty air, water or land", "бохирдол"),
      w("climate change", "клаймэт чэйнж", "long-term change in the Earth's weather", "уур амьсгалын өөрчлөлт"),
      w("drought", "драут", "a long time without rain", "ган"),
      w("desertification", "дэзэртификэйшн", "land turning into desert", "цөлжилт"),
      w("waste", "уэйст", "things thrown away", "хог хаягдал"),
      w("recycle", "рийсайкл", "to process used things to use again", "дахин боловсруулах"),
      w("renewable energy", "риньюэбл энэржи", "energy from sun, wind, water", "сэргээгдэх эрчим хүч"),
      w("endangered", "индэйнжэрд", "in danger of disappearing", "устах аюулд орсон"),
      w("protect", "протэкт", "to keep safe", "хамгаалах"),
    ],
    examples: [
      ex("Air pollution is a serious problem in many cities.", "эр пэлүшн из э сириэс проблэм ин мэни ситиз", "Агаарын бохирдол олон хотод ноцтой асуудал."),
      ex("Desertification is affecting large areas of the Gobi.", "дэзэртификэйшн из эфэктинг лаарж эриэз ов зэ гоби", "Цөлжилт Говийн өргөн уудам нутагт нөлөөлж байна."),
      ex("We should use more renewable energy.", "уи шүд юз мор риньюэбл энэржи", "Бид сэргээгдэх эрчим хүчийг илүү ашиглах хэрэгтэй."),
      ex("The snow leopard is an endangered animal.", "зэ сноу лэпэрд из эн индэйнжэрд энимэл", "Ирвэс бол устах аюулд орсон амьтан."),
    ],
    quiz: quiz([
      q("q1", bi("A long period without rain is a…", "Удаан хугацаанд бороо орохгүй байхыг…"), [bi("flood", "flood"), bi("drought", "drought"), bi("habitat", "habitat")], 1),
      q("q2", bi("Solar and wind power are…", "Нарны болон салхины эрчим хүч бол…"), [bi("renewable energy", "renewable energy"), bi("pollution", "pollution"), bi("waste", "waste")], 0),
      q("q3", bi("“Endangered” animals…", "“Endangered” амьтад…"), [bi("are dangerous to people", "хүнд аюултай"), bi("live in cities", "хотод амьдардаг"), bi("might disappear completely", "бүрмөсөн устаж магадгүй")], 2),
    ]),
  },
);

const passivePresent = lesson(
  "passive-present",
  bi("The passive (present): it is made, they are recycled", "Идэвхгүй хэв (одоо цаг): is made, are recycled"),
  bi("Focus on the action or the object, not on who does it.", "Хэн хийснийг биш, үйл эсвэл юмсанд анхаарах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("am / is / are + past participle", "am / is / are + үйл үгийн 3-р хэлбэр"),
        bi(
          "Active: People recycle plastic bottles. Passive: Plastic bottles are recycled.\n\nWe use the passive when the person who does the action is unknown, not important or obvious, and when we want to focus on the thing: Cashmere is produced in Mongolia. English is spoken all over the world. A lot of energy is wasted every day.\n\nForm: am / is / are + past participle. Negative: isn't / aren't + past participle. Question: Is glass recycled here? Where are these phones made?",
          "Идэвхтэй хэв: People recycle plastic bottles. (Хүмүүс хуванцар савыг дахин боловсруулдаг.) Идэвхгүй хэв: Plastic bottles are recycled. (Хуванцар савыг дахин боловсруулдаг / дахин боловсруулагддаг.)\n\nҮйлийг хэн хийсэн нь тодорхойгүй, чухал биш, эсвэл ойлгомжтой үед, мөн юманд анхаарахдаа идэвхгүй хэв хэрэглэнэ: Cashmere is produced in Mongolia. (Ноолуурыг Монголд үйлдвэрлэдэг.) English is spoken all over the world. (Англи хэлээр дэлхий даяар ярьдаг.) Монгол хэлний “-гдах/-гддах” нөхцөлтэй ойролцоо.\n\nХэлбэр: am/is/are + 3-р хэлбэр. Үгүйсгэл: isn't/aren't + 3-р хэлбэр. Асуулт: Is glass recycled here? Where are these phones made?",
        ),
      ),
      text(
        bi("by + the agent", "by + үйлдэгч"),
        bi(
          "If we want to say who does the action, we use by: The national park is protected by rangers. But often we leave it out: Coal is burned in ger districts in winter (by people — obvious).\n\nPresent continuous passive: is / are being + past participle — New trees are being planted along the river.",
          "Үйлийг хэн хийснийг хэлэхийг хүсвэл by хэрэглэнэ: The national park is protected by rangers. (Байгалийн цогцолборт газрыг байгаль хамгаалагчид хамгаалдаг.) Гэхдээ ихэвчлэн хасдаг: Coal is burned in ger districts in winter. (Өвөл гэр хороололд нүүрс түлдэг — хүмүүс гэдэг нь ойлгомжтой.)\n\nОдоо үргэлжилж буй цагийн идэвхгүй хэв: is/are being + 3-р хэлбэр — New trees are being planted along the river. (Голын дагуу шинэ мод тарьж байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("produce (produced)", "продьюс (продьюст)", "to make", "үйлдвэрлэх"),
      w("waste (wasted)", "уэйст (уэйстид)", "to use badly or too much", "үрэх, үрэн таран хийх"),
      w("burn (burned)", "бөрн (бөрнд)", "to set fire to", "түлэх, шатаах"),
      w("plant (planted)", "плаант (плаантид)", "to put in the ground to grow", "тарих"),
      w("collect (collected)", "кэлэкт (кэлэктид)", "to gather", "цуглуулах"),
      w("ranger", "рэйнжэр", "a person who protects a park", "байгаль хамгаалагч"),
      w("cashmere", "кэшмиэр", "fine wool from goats", "ноолуур"),
      w("by", "бай", "(showing who does the action)", "…-ын хийсэн, …-аар"),
    ],
    examples: [
      ex("Most of the world's cashmere is produced in Mongolia and China.", "моуст ов зэ вөрлдз кэшмиэр из продьюст ин монголиа энд чайна", "Дэлхийн ноолуурын ихэнхийг Монгол, Хятадад үйлдвэрлэдэг."),
      ex("Rubbish is collected twice a week.", "рабиш из кэлэктид твайс э уик", "Хогийг долоо хоногт хоёр удаа ачдаг."),
      ex("A lot of water is wasted in the city.", "э лот ов уотэр из уэйстид ин зэ сити", "Хотод маш их ус дэмий үрэгддэг."),
      ex("New trees are being planted near the school.", "ньюу трийз ар бийинг плаантид ниэр зэ скүл", "Сургуулийн ойролцоо шинэ мод тарьж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Paper ___ in this factory.", "Paper ___ in this factory."), [bi("recycles", "recycles"), bi("is recycling", "is recycling"), bi("is recycled", "is recycled")], 2),
      q("q2", bi("Make passive: “They speak Kazakh in Bayan-Ölgii.”", "Идэвхгүй болго: “They speak Kazakh in Bayan-Ölgii.”"), [bi("Kazakh is spoken in Bayan-Ölgii.", "Kazakh is spoken in Bayan-Ölgii."), bi("Kazakh speaks in Bayan-Ölgii.", "Kazakh speaks in Bayan-Ölgii."), bi("Kazakh is speak in Bayan-Ölgii.", "Kazakh is speak in Bayan-Ölgii.")], 0),
      q("q3", bi("The forest ___ by rangers.", "The forest ___ by rangers."), [bi("protects", "protects"), bi("is protected", "is protected"), bi("are protected", "are protected")], 1),
      q("q4", bi("Why do we often use the passive?", "Яагаад идэвхгүй хэвийг ихэвчлэн хэрэглэдэг вэ?"), [bi("To talk about the future", "Ирээдүйн тухай ярихад"), bi("Because it is more polite", "Илүү эелдэг учраас"), bi("When who does it is unknown or not important", "Хэн хийсэн нь тодорхойгүй эсвэл чухал биш үед")], 2),
    ]),
  },
);

const secondConditional = lesson(
  "second-conditional",
  bi("The second conditional: if + past, would", "Хоёрдугаар нөхцөл: if + өнгөрсөн цаг, would"),
  bi("Imagine unreal or unlikely situations in the present or future.", "Одоо болон ирээдүйд бодит бус, магадлал багатай нөхцөлийг төсөөлөх."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Form and meaning", "Хэлбэр ба утга"),
        bi(
          "The second conditional imagines a situation that is not real now, or is unlikely in the future:\nIf + past simple, would + verb.\nIf I had more money, I would buy an electric car. (I don't have more money.)\nIf everyone used public transport, the air would be cleaner. (Not everyone does.)\n\nThe past tense here does not mean past time — it shows that the situation is imaginary.",
          "Хоёрдугаар нөхцөл нь одоо бодит бус, эсвэл ирээдүйд болох магадлал багатай нөхцөлийг төсөөлнө:\nIf + past simple, would + үйл үг.\nIf I had more money, I would buy an electric car. (Илүү их мөнгөтэй байсан бол цахилгаан машин авах байсан. — Надад тийм мөнгө байхгүй.)\nIf everyone used public transport, the air would be cleaner. (Хүн бүр нийтийн тээвэр ашигладаг байсан бол агаар илүү цэвэр байх байсан.)\n\nЭнд өнгөрсөн цаг нь өнгөрсөн хугацааг биш, төсөөллийн нөхцөл гэдгийг илэрхийлнэ. Монгол хэлний “-сан бол … -х байсан” хэлбэртэй ойролцоо.",
        ),
      ),
      text(
        bi("were, could, might", "were, could, might"),
        bi(
          "With be, we often use were for all persons, especially in If I were you: If I were the mayor, I would ban coal in the city. In the result, could = would be able to, might = would perhaps: If we had more solar panels, we could save money. Contractions: I'd, you'd, wouldn't.",
          "be үйл үгтэй бол бүх биед were хэрэглэх нь түгээмэл, ялангуяа If I were you-д: If I were the mayor, I would ban coal in the city. (Би хотын дарга байсан бол хотод нүүрс хэрэглэхийг хориглох байсан.) Үр дүнгийн хэсэгт could = would be able to (чадах байсан), might = магадгүй …байсан: If we had more solar panels, we could save money. Товчлол: I'd, you'd, wouldn't.",
        ),
      ),
    ],
    vocabulary: [
      w("would ('d)", "вүд (д)", "(shows an imagined result)", "…х байсан"),
      w("imagine", "имэжин", "to picture in your mind", "төсөөлөх"),
      w("electric car", "илэктрик кар", "a car that uses electricity", "цахилгаан машин"),
      w("public transport", "паблик трэнспорт", "buses, trains, metros", "нийтийн тээвэр"),
      w("ban", "бэн", "to officially stop something", "хориглох"),
      w("mayor", "мэйэр", "the leader of a city", "хотын дарга"),
      w("solar panel", "соулэр пэнл", "a panel that makes electricity from sunlight", "нарны хавтан"),
      w("save money", "сэйв мани", "to spend less", "мөнгө хэмнэх"),
    ],
    examples: [
      ex("If I lived in the countryside, I would grow my own vegetables.", "иф ай ливд ин зэ кантрисайд, ай вүд гроу май оун вэжтэблз", "Хөдөө амьдардаг байсан бол өөрөө ногоо тарих байсан."),
      ex("If there were fewer cars, the air would be cleaner.", "иф зэр вөр фьюэр карз, зи эр вүд би клийнэр", "Машин цөөн байсан бол агаар илүү цэвэр байх байсан."),
      ex("What would you do if you were the president?", "вот вүд ю ду иф ю вөр зэ прэзидэнт?", "Чи ерөнхийлөгч байсан бол юу хийх байсан бэ?"),
      ex("If we had solar panels, we could save a lot of money.", "иф уи хэд соулэр пэнлз, уи күд сэйв э лот ов мани", "Нарны хавтантай байсан бол бид их мөнгө хэмнэж чадах байсан."),
    ],
    quiz: quiz([
      q("q1", bi("If I ___ a car, I would drive to work.", "If I ___ a car, I would drive to work."), [bi("have", "have"), bi("had", "had"), bi("would have", "would have")], 1),
      q("q2", bi("If she were here, she ___ us.", "If she were here, she ___ us."), [bi("would help", "would help"), bi("will help", "will help"), bi("helps", "helps")], 0),
      q("q3", bi("“If I won the lottery…” — the speaker thinks winning is…", "“If I won the lottery…” — ярьж буй хүний бодлоор хонжвор хожих нь…"), [bi("certain", "гарцаагүй"), bi("very likely", "маш магадлалтай"), bi("unlikely / imaginary", "магадлал бага / төсөөлөл")], 2),
    ]),
  },
);

const firstOrSecond = lesson(
  "first-or-second-conditional",
  bi("First or second conditional?", "Нэгдүгээр үү, хоёрдугаар нөхцөл үү?"),
  bi("Choose between real possibilities and imaginary situations.", "Бодит боломж ба төсөөллийн нөхцөлийн аль нэгийг сонгох."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("How likely is it?", "Хэр магадлалтай вэ?"),
        bi(
          "The choice depends on how real the speaker thinks the situation is.\nFirst: If it snows tomorrow, the schools will close. (It's winter, snow is quite possible.)\nSecond: If it snowed in July, I would be very surprised. (Very unlikely.)\n\nCompare: If I get the job, I'll move to Erdenet (I've had an interview — it's possible). If I got a job in New York, I'd move there (just a dream).",
          "Сонголт нь ярьж буй хүн тухайн нөхцөлийг хэр бодитоор харж байгаагаас хамаарна.\nНэгдүгээр: If it snows tomorrow, the schools will close. (Өвөл учраас цас орох нь нэлээд боломжтой.)\nХоёрдугаар: If it snowed in July, I would be very surprised. (Маш магадлал багатай.)\n\nХарьцуул: If I get the job, I'll move to Erdenet. (Ярилцлагад орсон — боломжтой.) If I got a job in New York, I'd move there. (Зүгээр л мөрөөдөл.)",
        ),
      ),
      text(
        bi("Summary table", "Хураангуй"),
        bi(
          "Zero conditional (always true): If you heat ice, it melts. — If + present, present.\nFirst (real future): If you recycle, you'll reduce waste. — If + present, will.\nSecond (imaginary): If I had a garden, I'd keep bees. — If + past, would.",
          "Тэг нөхцөл (үргэлж үнэн): If you heat ice, it melts. (Мөсийг халаавал хайлдаг.) — If + одоо, одоо.\nНэгдүгээр (бодит ирээдүй): If you recycle, you'll reduce waste. — If + одоо, will.\nХоёрдугаар (төсөөлөл): If I had a garden, I'd keep bees. (Цэцэрлэгтэй байсан бол зөгий тэжээх байсан.) — If + өнгөрсөн, would.",
        ),
      ),
      note(bi("Never use would in the if-part: If I had (not “If I would have”) more time, I'd help.", "if-хэсэгт would хэзээ ч бүү хэрэглэ: If I had more time (“If I would have” биш), I'd help.")),
    ],
    vocabulary: [
      w("likely", "лайкли", "probable", "магадлалтай"),
      w("unlikely", "анлайкли", "not probable", "магадлал багатай"),
      w("melt", "мэлт", "to turn from solid to liquid", "хайлах"),
      w("surprised", "сэпрайзд", "feeling something unexpected happened", "гайхсан"),
      w("reduce", "ридьюс", "to make less", "багасгах"),
      w("dream", "дрийм", "a hope or wish", "мөрөөдөл"),
      w("keep bees", "кийп бийз", "to look after bees", "зөгий тэжээх"),
      w("possible", "посибл", "can happen", "боломжтой"),
    ],
    examples: [
      ex("If the bus is late, I'll take a taxi.", "иф зэ бас из лэйт, айл тэйк э тэкси", "Автобус хоцорвол такси барина."),
      ex("If I were rich, I'd travel around the world.", "иф ай вөр рич, айд трэвэл эраунд зэ вөрлд", "Баян байсан бол дэлхийгээр аялах байсан."),
      ex("If we don't reduce waste, our rivers will get dirtier.", "иф уи доунт ридьюс уэйст, ауэр ривэрз уил гэт дөртиэр", "Хог хаягдлаа багасгахгүй бол гол мөрөн маань улам бохирдоно."),
      ex("If you heat ice, it melts.", "иф ю хийт айс, ит мэлтс", "Мөсийг халаавал хайлдаг."),
    ],
    quiz: quiz([
      q("q1", bi("I've got an exam tomorrow. If I ___, I'll celebrate.", "Маргааш шалгалттай. If I ___, I'll celebrate."), [bi("passed", "passed"), bi("pass", "pass"), bi("would pass", "would pass")], 1),
      q("q2", bi("If I ___ a bird, I'd fly over the mountains.", "If I ___ a bird, I'd fly over the mountains."), [bi("were", "were"), bi("am", "am"), bi("will be", "will be")], 0),
      q("q3", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("If I would have time, I'd help you.", "If I would have time, I'd help you."), bi("If I have time, I'd help you.", "If I have time, I'd help you."), bi("If I had time, I'd help you.", "If I had time, I'd help you.")], 2),
    ]),
  },
);

const readingAir = lesson(
  "reading-winter-air",
  bi("Reading: clean air for Ulaanbaatar", "Уншлага: Улаанбаатарын цэвэр агаар"),
  bi("A short text about winter air pollution in the capital and possible solutions.", "Нийслэлийн өвлийн агаарын бохирдол ба боломжит шийдлийн тухай богино эх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Text", "Эх"),
        bi(
          "Ulaanbaatar is one of the coldest capital cities in the world. In winter, temperatures often fall below minus thirty, and many families in the ger districts keep warm by burning coal or wood in their stoves. The smoke is trapped over the city, especially on cold, still days, and the air can become very polluted.\n\nAir pollution is linked to breathing problems, and children and older people are most at risk. In recent years, several steps have been taken. Raw coal has been banned in the city and replaced with processed fuel, and some households have been helped to install better stoves or electric heaters.\n\nMany people believe that more could be done. If more homes were connected to central heating, fewer stoves would be needed. If buildings were better insulated, they would use less energy. Meanwhile, residents protect themselves by wearing masks and using air purifiers on the worst days. Clean air is not only an environmental issue — it is also a question of health and fairness.",
          "Улаанбаатар бол дэлхийн хамгийн хүйтэн нийслэлүүдийн нэг. Өвөл температур ихэвчлэн хасах гучаас доош буудаг бөгөөд гэр хорооллын олон айл зуухандаа нүүрс эсвэл мод түлж дулаацдаг. Утаа хотын дээр, ялангуяа хүйтэн, салхигүй өдрүүдэд тогтож, агаар маш их бохирдож болдог.\n\nАгаарын бохирдол амьсгалын замын өвчинтэй холбоотой бөгөөд хүүхэд, ахмад настнууд хамгийн их эрсдэлтэй. Сүүлийн жилүүдэд хэд хэдэн арга хэмжээ авсан. Хотод түүхий нүүрсийг хориглож, сайжруулсан шахмал түлшээр сольсон бөгөөд зарим айлд илүү сайн зуух эсвэл цахилгаан халаагуур суурилуулахад тусалсан.\n\nОлон хүн илүү ихийг хийж болно гэж үздэг. Илүү олон айл төвийн халаалтад холбогдсон бол цөөн зуух хэрэгтэй болох байсан. Барилгууд илүү сайн дулаалгатай байсан бол бага эрчим хүч зарцуулах байсан. Энэ хооронд оршин суугчид хамгийн муу өдрүүдэд маск зүүж, агаар цэвэршүүлэгч ашиглан өөрсдийгөө хамгаалдаг. Цэвэр агаар бол зөвхөн байгаль орчны асуудал биш — эрүүл мэнд, шударга ёсны асуудал ч мөн.",
        ),
      ),
      note(bi("Find the passives (is trapped, has been banned, were connected) and the second conditionals (If more homes were connected…, fewer stoves would be needed).", "Идэвхгүй хэвүүд (is trapped, has been banned, were connected) болон хоёрдугаар нөхцлүүдийг (If more homes were connected…, fewer stoves would be needed) ол.")),
    ],
    vocabulary: [
      w("stove", "стоув", "a metal box for burning fuel to heat a room", "зуух"),
      w("smoke", "смоук", "grey gas from burning", "утаа"),
      w("trapped", "трэпт", "unable to escape", "тогтсон, гацсан"),
      w("at risk", "эт риск", "in danger", "эрсдэлтэй"),
      w("replace (with)", "риплэйс (уиз)", "to put something new instead", "…-аар солих"),
      w("central heating", "сэнтрэл хийтинг", "heating from a central system", "төвийн халаалт"),
      w("insulated", "инсюлэйтид", "protected from losing heat", "дулаалгатай"),
      w("resident", "рэзидэнт", "a person who lives in a place", "оршин суугч"),
      w("air purifier", "эр пьюрифайэр", "a machine that cleans air", "агаар цэвэршүүлэгч"),
    ],
    examples: [
      ex("Many families keep warm by burning coal.", "мэни фэмилиз кийп уорм бай бөрнинг коул", "Олон айл нүүрс түлж дулаацдаг."),
      ex("Raw coal has been banned in the city.", "ро коул хэз бийн бэнд ин зэ сити", "Хотод түүхий нүүрсийг хориглосон."),
      ex("If buildings were better insulated, they would use less energy.", "иф билдингз вөр бэтэр инсюлэйтид, зэй вүд юз лэс энэржи", "Барилгууд илүү сайн дулаалгатай байсан бол бага эрчим хүч зарцуулах байсан."),
      ex("Children and older people are most at risk.", "чилдрэн энд оулдэр пийпл ар моуст эт риск", "Хүүхэд, ахмад настнууд хамгийн их эрсдэлтэй."),
    ],
    quiz: quiz([
      q("q1", bi("Why is the air worse in winter?", "Өвөл агаар яагаад муудаг вэ?"), [bi("Because of more tourists", "Жуулчид олон учраас"), bi("Because people burn coal and wood for heat", "Хүмүүс дулаацахын тулд нүүрс, мод түлдэг учраас"), bi("Because of summer fires", "Зуны түймрээс")], 1),
      q("q2", bi("Who is most at risk, according to the text?", "Эхийн дагуу хэн хамгийн их эрсдэлтэй вэ?"), [bi("Children and older people", "Хүүхэд, ахмад настнууд"), bi("Drivers", "Жолооч нар"), bi("Students", "Оюутнууд")], 0),
      q("q3", bi("What has replaced raw coal?", "Түүхий нүүрсийг юугаар сольсон бэ?"), [bi("Wood", "Мод"), bi("Nothing", "Юугаар ч үгүй"), bi("Processed fuel", "Сайжруулсан түлш")], 2),
      q("q4", bi("“If buildings were better insulated, they would use less energy” is…", "“If buildings were better insulated, they would use less energy” нь…"), [bi("a second conditional", "хоёрдугаар нөхцөл"), bi("a first conditional", "нэгдүгээр нөхцөл"), bi("reported speech", "шууд бус яриа")], 0),
    ]),
  },
);

export const englishB1Part1: Module[] = [
  mod(1, "life-stories-and-experiences", bi("Life stories and experiences", "Амьдралын түүх ба туршлага"), bi("Past continuous, used to, the present perfect for experiences, and choosing between present perfect and past simple.", "Past continuous, used to, туршлагад present perfect, present perfect ба past simple-ийн сонголт."), [pastContinuous, usedTo, ppExperience, ppOrPast, catchingUp]),
  mod(2, "travel-and-travel-problems", bi("Travel and travel problems", "Аялал ба аяллын асуудал"), bi("Present perfect continuous, travel problems, travel phrasal verbs and polite complaints.", "Present perfect continuous, аяллын асуудлууд, аяллын phrasal verb, эелдэг гомдол."), [ppContinuous, travelProblems, travelPhrasal, complaining, atTheAirport]),
  mod(3, "work-and-careers", bi("Work and careers", "Ажил ба карьер"), bi("Job vocabulary, gerunds and infinitives, verbs with two meanings, application emails and interviews.", "Ажлын үгс, герунди ба инфинитив, хоёр утгатай үйл үг, өргөдлийн имэйл, ярилцлага."), [jobsVocab, gerundInfinitive, bothForms, jobApplication, jobInterview]),
  mod(4, "health-and-lifestyle", bi("Health and lifestyle", "Эрүүл мэнд ба амьдралын хэв маяг"), bi("Symptoms, giving advice, the first conditional and future time clauses.", "Шинж тэмдэг, зөвлөгөө өгөх, нэгдүгээр нөхцөл, ирээдүйн цагийн дагавар өгүүлбэр."), [symptoms, advice, firstConditional, timeClauses, readingSleep]),
  mod(5, "the-environment", bi("The environment", "Байгаль орчин"), bi("Environment vocabulary, the present passive, the second conditional and comparing conditionals.", "Байгаль орчны үгс, одоо цагийн идэвхгүй хэв, хоёрдугаар нөхцөл, нөхцлүүдийг харьцуулах."), [envVocab, passivePresent, secondConditional, firstOrSecond, readingAir]),
];

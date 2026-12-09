import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* Korean — C1, modules 6–10, for Mongolian speakers. DRAFT, unpublished until reviewed by a Korean teacher. Reading = Mongolian Cyrillic guide. */

const m = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });
/** A Korean answer option, identical in both languages. */
const k = (s: string): Bi => bi(s, s);

/* ───────────── Module 6: Environment and the future ───────────── */

const envClimate = lesson(
  "c1x-climate-policy-vocabulary",
  bi("Climate policy: words and register", "Уур амьсгалын бодлого: үг хэллэг, хэв маяг"),
  bi("The vocabulary of climate and energy policy, and how an argumentative text in 한다체 is organised.", "Уур амьсгал, эрчим хүчний бодлогын үг хэллэг ба 한다체-ээр бичсэн аргументтай бичвэрийн бүтэц."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("The core vocabulary", "Гол үгсийн сан"),
        bi(
          "At C1 you meet climate topics in editorials, TOPIK reading passages and listening lectures. Most key words are Sino-Korean nouns that combine with 하다 / 되다:\n• 기후 변화 (climate change), 지구 온난화 (global warming), 온실가스 (greenhouse gas), 탄소 중립 (carbon neutrality), 배출 (emission)\n• 재생 에너지 (renewable energy), 화석 연료 (fossil fuel), 전환 (transition), 감축 (reduction), 규제 (regulation)\n• 지속 가능한 발전 (sustainable development), 생태계 (ecosystem), 멸종 (extinction)\nTypical collocations: 온실가스를 배출하다 / 감축하다, 탄소 중립을 달성하다, 규제를 강화하다 / 완화하다, 에너지 전환을 추진하다.\nNote the verbs: 달성하다 (achieve a target), 추진하다 (push forward), 강화하다 (strengthen) are the “policy verbs” of formal Korean.",
          "C1 түвшинд уур амьсгалын сэдэв редакцийн нийтлэл, TOPIK-ийн унших хэсэг, лекцэд тохиолддог. Ихэнх гол үг нь 하다 / 되다-тэй нийлдэг Хятад гаралтай нэр үг:\n• 기후 변화 (уур амьсгалын өөрчлөлт), 지구 온난화 (дэлхийн дулаарал), 온실가스 (хүлэмжийн хий), 탄소 중립 (нүүрстөрөгчийн саармагжилт), 배출 (ялгарал)\n• 재생 에너지 (сэргээгдэх эрчим хүч), 화석 연료 (чулуужсан түлш), 전환 (шилжилт), 감축 (бууруулалт), 규제 (зохицуулалт, хязгаарлалт)\n• 지속 가능한 발전 (тогтвортой хөгжил), 생태계 (экосистем), 멸종 (устах)\nТүгээмэл хослол: 온실가스를 배출하다 / 감축하다, 탄소 중립을 달성하다, 규제를 강화하다 / 완화하다, 에너지 전환을 추진하다.\nАнхаар: 달성하다 (зорилт биелүүлэх), 추진하다 (урагшлуулах), 강화하다 (чангатгах) нь албан ёсны солонгос хэлний “бодлогын үйл үгс” юм.",
        ),
      ),
      text(
        bi("Structure of an argumentative paragraph", "Аргументтай догол мөрийн бүтэц"),
        bi(
          "A policy text in 한다체 usually moves: problem → cause → consequence → proposal.\n1. Problem: 지구의 평균 기온은 해마다 상승하고 있다.\n2. Cause: 이는 주로 화석 연료의 과도한 사용 때문이다.\n3. Consequence: 이대로 가면 해수면이 높아져 많은 지역이 피해를 입게 될 것이다.\n4. Proposal: 따라서 정부와 기업은 재생 에너지 비중을 높여야 한다.\nThe connectors 이는 (this), 따라서 (therefore), 이대로 가면 (if it continues like this) hold the paragraph together. The last sentence is where the formal recommendation forms of this module appear.",
          "한다체-ээр бичсэн бодлогын бичвэр ихэвчлэн: асуудал → шалтгаан → үр дагавар → санал гэсэн дарааллаар явна.\n1. Асуудал: 지구의 평균 기온은 해마다 상승하고 있다. (Дэлхийн дундаж температур жил бүр өсөж байна.)\n2. Шалтгаан: 이는 주로 화석 연료의 과도한 사용 때문이다. (Энэ нь голдуу чулуужсан түлшийг хэт их ашигласнаас.)\n3. Үр дагавар: 이대로 가면 해수면이 높아져 많은 지역이 피해를 입게 될 것이다. (Ингээд явбал далайн түвшин нэмэгдэж олон бүс нутаг хохирно.)\n4. Санал: 따라서 정부와 기업은 재생 에너지 비중을 높여야 한다. (Иймд засгийн газар, компаниуд сэргээгдэх эрчим хүчний хувийг нэмэх хэрэгтэй.)\n이는, 따라서, 이대로 가면 гэсэн холбоос үгс догол мөрийг нэгтгэнэ. Сүүлийн өгүүлбэр нь энэ модулийн албан ёсны зөвлөмжийн хэлбэрүүд гарах газар.",
        ),
      ),
      note(bi("Mongolian speakers know this theme well: 사막화 (desertification) and 가뭄 (drought) are real issues in Mongolia, so you can reuse them as examples in essays.", "Монгол хүнд энэ сэдэв ойр: 사막화 (говижилт), 가뭄 (ган гачиг) Монголд бодит асуудал тул эсээнд жишээ болгон хэрэглэж болно.")),
    ],
    vocabulary: [
      w("기후 변화", "кихү пёнхва", "climate change", "уур амьсгалын өөрчлөлт"),
      w("온실가스", "оншилгасы", "greenhouse gas", "хүлэмжийн хий"),
      w("배출하다", "пэчхульхада", "to emit", "ялгаруулах"),
      w("감축하다", "камчхукхада", "to reduce", "бууруулах"),
      w("탄소 중립", "тхансо чунним", "carbon neutrality", "нүүрстөрөгчийн саармагжилт"),
      w("재생 에너지", "чэсэн энөжи", "renewable energy", "сэргээгдэх эрчим хүч"),
      w("규제", "кюже", "regulation", "зохицуулалт, хязгаарлалт"),
      w("달성하다", "талсонхада", "to achieve", "биелүүлэх, хүрэх"),
      w("사막화", "самакхва", "desertification", "говижилт"),
      w("생태계", "сэнтхэге", "ecosystem", "экосистем"),
    ],
    examples: [
      ex("정부는 2050년까지 탄소 중립을 달성하겠다고 밝혔다.", "чонбунын ичон оншибнёнкаджи тхансо чунниморыль талсонхагетткодо пальтхатта", "Засгийн газар 2050 он гэхэд нүүрстөрөгчийн саармагжилтад хүрнэ гэж мэдэгдсэн."),
      ex("온실가스 배출량을 감축하려면 에너지 전환이 필수적이다.", "оншилгасы пэчхуллянъыль камчхукхарёмён энөжи чонхвани пильсучогида", "Хүлэмжийн хийн ялгарлыг бууруулахын тулд эрчим хүчний шилжилт зайлшгүй."),
      ex("지구 온난화로 많은 생물이 멸종 위기에 처해 있다.", "чигу онанхваро манын сэнмури мёльчон вигье чхоэ итта", "Дэлхийн дулаарлаас болж олон амьтан устах аюулд өртөөд байна."),
      ex("몽골에서는 사막화가 해마다 빠르게 진행되고 있다.", "монгорэсонын самакхвага хэмада паргэ чинхэнгдвэго итта", "Монголд говижилт жил ирэх тусам хурдацтай явагдаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Which verb collocates with 탄소 중립?", "Аль үйл үг 탄소 중립-тэй зохицох вэ?"), [k("달성하다"), k("먹다"), k("입다"), k("놀다")], 0),
      q("q2", bi("What does 감축 mean?", "감축 гэж юу вэ?"), [bi("expansion", "өргөжилт"), bi("reduction", "бууруулалт"), bi("emission", "ялгарал"), bi("promise", "амлалт")], 1),
      q("q3", bi("Which connector introduces a conclusion or proposal?", "Аль холбоос дүгнэлт, санал оруулах вэ?"), [k("그러나"), k("이는"), k("따라서"), k("예를 들어")], 2),
      q("q4", bi("In the problem–cause–consequence–proposal structure, the recommendation comes…", "Асуудал–шалтгаан–үр дагавар–санал бүтцэд санал нь…"), [bi("first", "эхэнд"), bi("in the middle", "дундуур"), bi("never", "хэзээ ч байхгүй"), bi("at the end", "төгсгөлд")], 3),
    ]),
  },
);

const eoyaHalGeosida = lesson(
  "c1x-eoya-hal-geosida",
  bi("-아/어야 할 것이다: what must be done", "-아/어야 할 것이다: хийх ёстой зүйл"),
  bi("Express necessity and a firm prediction about obligations in a formal, impersonal way.", "Албан ёсны, хувийн бус хэлбэрээр шаардлага ба үүргийн тухай тодорхой таамаглал илэрхийлэх."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("Form and meaning", "Хэлбэр ба утга"),
        bi(
          "-아/어야 하다 means “must / have to”: 우리는 에너지를 절약해야 한다. Adding -(으)ㄹ 것이다 gives -아/어야 할 것이다, which is not a simple command. It means “it will be necessary to…”, “we will have to…”. The writer predicts an obligation that comes from the situation.\n• 앞으로 기업들은 탄소 배출을 줄여야 할 것이다. (Companies will have to cut carbon emissions.)\n• 이 문제는 장기적으로 해결해야 할 것이다.\nCompare:\n  해야 한다 — direct statement of duty (stronger, more urgent).\n  해야 할 것이다 — softer, a judgment about what lies ahead; often used in editorials to sound careful.\nPast form: -아/어야 했을 것이다 (they must have had to…).",
          "-아/어야 하다 нь “заавал…” гэсэн утгатай: 우리는 에너지를 절약해야 한다. Үүнд -(으)ㄹ 것이다 нэмбэл -아/어야 할 것이다 болох ба энэ нь шууд тушаал биш. “…хийх шаардлагатай болно”, “…хийхээс аргагүй болно” гэсэн утга. Бичигч нөхцөл байдлаас үүсэх үүргийг урьдчилан тооцоолж байна.\n• 앞으로 기업들은 탄소 배출을 줄여야 할 것이다. (Цаашид компаниуд нүүрстөрөгчийн ялгарлаа бууруулах хэрэгтэй болно.)\n• 이 문제는 장기적으로 해결해야 할 것이다. (Энэ асуудлыг урт хугацаанд шийдэх хэрэгтэй болно.)\nХарьцуул:\n  해야 한다 — үүргийг шууд хэлнэ (илүү хүчтэй, яаралтай).\n  해야 할 것이다 — зөөлөн, ирээдүйн тухай дүгнэлт; редакцийн нийтлэлд болгоомжтой сонсогдохын тулд хэрэглэнэ.\nӨнгөрсөн: -아/어야 했을 것이다 (тэд…-ох ёстой байсан байх).",
        ),
      ),
      text(
        bi("Typical contexts and cautions", "Хэрэглэх нөхцөл ба анхаарах зүйл"),
        bi(
          "The pattern is typical of 칼럼 (columns), 사설 (editorials) and TOPIK 54 conclusions: 따라서 정부는 보다 적극적인 대책을 마련해야 할 것이다.\nThe subject is usually a group: 정부, 기업, 우리, 사회. Do not use it to order a person to their face; in speech it would sound like a lecture. For a speaker's own plan in conversation use -아/어야겠다 (I think I must…).\nAlso notice the negative: -지 않아야 할 것이다 (should not) is rare; writers prefer -지 말아야 한다 or -(으)면 안 된다 (next lesson).",
          "Энэ хэлбэр 칼럼 (булан), 사설 (редакцийн нийтлэл), TOPIK 54-ийн дүгнэлтэд түгээмэл: 따라서 정부는 보다 적극적인 대책을 마련해야 할 것이다. (Иймд засгийн газар илүү идэвхтэй арга хэмжээ авах хэрэгтэй болно.)\nХэлэгдэгч нь ихэвчлэн бүлэг: 정부, 기업, 우리, 사회. Хүнд нүүрэн тулж тушаахад хэрэглэхгүй; ярианд лекц уншиж байгаа юм шиг сонсогдоно. Ярианд өөрийн төлөвлөгөөг хэлэхэд -아/어야겠다 (…хийх хэрэгтэй юм байна) хэрэглэнэ.\nҮгүйсгэл: -지 않아야 할 것이다 ховор; бичигч -지 말아야 한다 эсвэл -(으)면 안 된다 (дараагийн хичээл) илүүд үздэг.",
        ),
      ),
    ],
    vocabulary: [
      w("절약하다", "чорякхада", "to save, economise", "хэмнэх"),
      w("마련하다", "марёнхада", "to prepare, arrange", "бэлтгэх, хийх (арга хэмжээ)"),
      w("적극적", "чогыкчог", "active, positive", "идэвхтэй"),
      w("장기적", "чангичог", "long-term", "урт хугацааны"),
      w("해결하다", "хэгёльхада", "to solve", "шийдвэрлэх"),
      w("비중", "пиджун", "proportion, share", "эзлэх хувь"),
      w("앞으로", "апыро", "from now on", "цаашид"),
      w("책임", "чхэгим", "responsibility", "хариуцлага"),
      w("사설", "сасоль", "editorial", "редакцийн нийтлэл"),
    ],
    examples: [
      ex("앞으로 기업들은 탄소 배출을 줄여야 할 것이다.", "апыро киоптыруны тхансо пэчхурыль чуряо халь косида", "Цаашид компаниуд нүүрстөрөгчийн ялгарлаа бууруулах хэрэгтэй болно."),
      ex("각국은 협력을 강화해야 할 것이다.", "какугын хёмнёгыль кангхвахэя халь косида", "Улс орнууд хамтын ажиллагаагаа бэхжүүлэх шаардлагатай болно."),
      ex("우리는 지금의 소비 습관을 바꿔야 할 것이다.", "уринын чигымые сопи сыпкваныль паккуо халь косида", "Бид одоогийн хэрэглээний зуршлаа өөрчлөх хэрэгтэй болно."),
      ex("정부는 보다 적극적인 대책을 마련해야 할 것이다.", "чонбунын подаа чогыкчогин тэчхэгыль марёнхэя халь косида", "Засгийн газар илүү идэвхтэй арга хэмжээ авах хэрэгтэй болно."),
      ex("이 문제는 장기적인 관점에서 해결해야 할 것이다.", "и мунджэнын чангичогин кванчомэсо хэгёльхэя халь косида", "Энэ асуудлыг урт хугацааны өнцгөөс шийдвэрлэх хэрэгтэй болно."),
    ],
    quiz: quiz([
      q("q1", bi("Compared with -아/어야 한다, -아/어야 할 것이다 sounds…", "-아/어야 한다-тэй харьцуулахад -아/어야 할 것이다…"), [bi("rude", "бүдүүлэг"), bi("softer and more predictive", "илүү зөөлөн, таамаглах өнгө аястай"), bi("childish", "хүүхдийн хэл"), bi("only spoken", "зөвхөн ярианд")], 1),
      q("q2", bi("Choose the correct form.", "Зөв хэлбэрийг сонго."), [k("줄이어야 할 것이다"), k("줄여야 할 것이다"), k("줄이야 할 것이다"), k("줄여야 할 거예요")], 1, bi("줄이다 + -어야 → 줄여야. The ending -이에요 style does not suit a column.", "줄이다 + -어야 → 줄여야. Нийтлэлд -이에요 хэв маяг тохирохгүй.")),
      q("q3", bi("Which subject is typical for this pattern in an editorial?", "Редакцийн нийтлэлд ихэвчлэн ямар өгүүлэгдэхүүн байдаг вэ?"), [k("정부"), k("내 친구 민수"), k("우리 아기"), k("저 고양이")], 0),
      q("q4", bi("Which is the best ending for a TOPIK 54 conclusion?", "TOPIK 54-ийн дүгнэлтийн төгсгөлд аль нь хамгийн тохиромжтой вэ?"), [k("해야 돼요."), k("해야 합니다."), k("해야 하거든."), k("해야 할 것이다.")], 3),
    ]),
  },
);

const jiAnheumyeon = lesson(
  "c1x-ji-anheumyeon-andoeda",
  bi("-지 않으면 안 되다: no choice but to", "-지 않으면 안 되다: заавал хийх ёстой"),
  bi("The double-negative of obligation, how it differs from -아/어야 하다, and its related forms.", "Үүргийн давхар үгүйсгэл, -아/어야 하다-аас ялгаа, ойролцоо хэлбэрүүд."),
  {
    minutes: 24,
    blocks: [
      text(
        bi("Meaning and form", "Утга ба хэлбэр"),
        bi(
          "-지 않으면 안 되다 literally means “if you do not do it, it is not acceptable”, so “you must / it is indispensable”. It is a double negative that makes the obligation firmer and more urgent than -아/어야 하다.\n• 지금 행동하지 않으면 안 된다. (We must act now. Not acting is not allowed.)\n• 환경을 보호하지 않으면 안 되는 시대가 되었다. (It has become an age in which we cannot avoid protecting the environment.)\nRelated: -지 않을 수 없다 (cannot help but, an emotional or logical inevitability): 그 결과를 보고 놀라지 않을 수 없었다. And -(으)ㄹ 수밖에 없다 (module 3) is about no alternative in a result; -지 않으면 안 되다 is about duty.",
          "-지 않으면 안 되다-ийн шууд утга “хийхгүй бол болохгүй”, өөрөөр хэлбэл “заавал хийх ёстой, зайлшгүй”. Энэ нь давхар үгүйсгэл бөгөөд -아/어야 하다-аас илүү хатуу, яаралтай үүрэг гэсэн өнгө аяс өгнө.\n• 지금 행동하지 않으면 안 된다. (Одоо үйлдэхгүй бол болохгүй.)\n• 환경을 보호하지 않으면 안 되는 시대가 되었다. (Байгаль орчноо хамгаалахгүй байж болохгүй цаг үе болжээ.)\nХолбоотой: -지 않을 수 없다 (…-хаас өөр аргагүй; сэтгэл хөдлөл эсвэл логик зайлшгийн утга): 그 결과를 보고 놀라지 않을 수 없었다. (Үр дүнг хараад гайхахаас өөр аргагүй байлаа.) -(으)ㄹ 수밖에 없다 (3-р модуль) нь үр дүнд өөр сонголтгүй байхыг, -지 않으면 안 되다 нь үүргийг хэлнэ.",
        ),
      ),
      text(
        bi("Choosing the right strength", "Хүчний зэрэг сонгох"),
        bi(
          "From mild to strong: -(으)면 좋겠다 (it would be good) → -(으)ㄹ 필요가 있다 (it is necessary, next lessons) → -아/어야 한다 (must) → -지 않으면 안 된다 (absolutely must).\nIn a persuasive essay do not use the strongest form in every sentence. Save it for the key claim: 이제는 에너지 전환을 서두르지 않으면 안 된다.\nIn speech the shortened form 안 되다 with -(으)면 is common: 지금 가지 않으면 안 돼요. The written form ends in -다.",
          "Зөөлнөөс хатуу руу: -(으)면 좋겠다 (сайн байх) → -(으)ㄹ 필요가 있다 (шаардлагатай, дараагийн хичээлүүд) → -아/어야 한다 (заавал) → -지 않으면 안 된다 (огт болохгүй, зайлшгүй).\nҮнэмлэх эсээнд хамгийн хүчтэй хэлбэрийг өгүүлбэр болгонд хэрэглэж болохгүй. Гол санаандаа л үлдээ: 이제는 에너지 전환을 서두르지 않으면 안 된다. (Одоо эрчим хүчний шилжилтийг түргэсгэхгүй бол болохгүй.)\nЯрианд 지금 가지 않으면 안 돼요 гэж хэлдэг; бичигт -다-аар төгснө.",
        ),
      ),
    ],
    vocabulary: [
      w("행동하다", "хэндонхада", "to act", "үйлдэх, арга хэмжээ авах"),
      w("보호하다", "похвохада", "to protect", "хамгаалах"),
      w("서두르다", "собудыруда", "to hurry, speed up", "түргэсгэх, яарах"),
      w("불가피하다", "пулькапихада", "inevitable", "зайлшгүй"),
      w("시급하다", "щигыпхада", "urgent", "яаралтай"),
      w("인식", "иншик", "awareness, recognition", "ухамсар, ойлголт"),
      w("실천하다", "шилчхонхада", "to put into practice", "хэрэгжүүлэх, үйлдэлд шилжүүлэх"),
      w("세대", "сэдэ", "generation", "үе"),
    ],
    examples: [
      ex("지금 행동하지 않으면 안 된다.", "чигым хэндонхаджи анымёнь ан тведа", "Одоо арга хэмжээ авахгүй бол болохгүй."),
      ex("미래 세대를 위해서라도 환경을 보호하지 않으면 안 된다.", "мирэ сэдэрыль виэсороддо хвангёнъыль похвохаджи анымёнь ан тведа", "Ирээдүй үеийнхээ төлөө ч гэсэн байгаль орчноо хамгаалахгүй бол болохгүй."),
      ex("문제의 심각성을 인식하지 않을 수 없다.", "мунджеые шимгакссонъыль иншикхаджи анъыль су опта", "Асуудлын ноцтой байдлыг ухамсарлахгүй байхын аргагүй."),
      ex("이 정책은 시급히 실천하지 않으면 안 된다.", "и чончхэгын щигыпхи шилчхонхаджи анымёнь ан тведа", "Энэ бодлогыг яаралтай хэрэгжүүлэхгүй бол болохгүй."),
    ],
    quiz: quiz([
      q("q1", bi("-지 않으면 안 되다 means…", "-지 않으면 안 되다 гэдэг нь…"), [bi("you may skip it", "алгасаж болно"), bi("you absolutely must", "заавал хийх ёстой"), bi("you probably will", "магадгүй хийх"), bi("you cannot do it", "хийж чадахгүй")], 1),
      q("q2", bi("Which form expresses “cannot help but feel/do”?", "“…-хаас өөр аргагүй” гэдгийг аль нь илэрхийлэх вэ?"), [k("-지 않을 수 없다"), k("-(으)ㄹ 만하다"), k("-곤 하다"), k("-(으)ㄹ 뻔하다")], 0),
      q("q3", bi("Which is the strongest obligation?", "Аль нь хамгийн хүчтэй үүрэг вэ?"), [k("-(으)면 좋겠다"), k("-(으)ㄹ 필요가 있다"), k("-지 않으면 안 된다"), k("-아/어야 하다")], 2),
      q("q4", bi("Complete: 지금 시작하지 ___ 안 된다.", "Гүйцээ: 지금 시작하지 ___ 안 된다."), [k("않았으면"), k("않으면"), k("않아서"), k("않고")], 1),
    ]),
  },
);

const piryoGaItda = lesson(
  "c1x-pilyoga-itda",
  bi("-(으)ㄹ 필요가 있다 and formal recommendations", "-(으)ㄹ 필요가 있다 ба албан ёсны зөвлөмж"),
  bi("Make careful, objective recommendations in the written style using 필요, 바람직하다 and 해야 한다.", "Бичгийн хэв маягаар болгоомжтой, объектив зөвлөмж өгөх: 필요, 바람직하다, 해야 한다."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("-(으)ㄹ 필요가 있다 / 없다", "-(으)ㄹ 필요가 있다 / 없다"),
        bi(
          "“There is a need to…”. It states the need as a fact rather than an order, so it sounds objective and polite:\n• 에너지 사용을 줄일 필요가 있다. (There is a need to reduce energy use.)\n• 지나치게 걱정할 필요는 없다. (There is no need to worry too much.)\nWith particle 은/는 the negative gains emphasis: 서두를 필요는 없다. For the past: -(으)ㄹ 필요가 있었다. The noun phrase version: 변화의 필요성 (the necessity of change).",
          "“…-х шаардлагатай”. Шаардлагыг тушаал биш баримт мэт хэлдэг тул объектив, эелдэг сонсогдоно:\n• 에너지 사용을 줄일 필요가 있다. (Эрчим хүчний хэрэглээг багасгах шаардлагатай.)\n• 지나치게 걱정할 필요는 없다. (Хэтэрхий санаа зовох шаардлагагүй.)\n은/는 нөхцөлтэй үгүйсгэл илүү өргөлттэй болно: 서두를 필요는 없다. Өнгөрсөн: -(으)ㄹ 필요가 있었다. Нэр үгийн хувилбар: 변화의 필요성 (өөрчлөлтийн зайлшгүй байдал).",
        ),
      ),
      text(
        bi("A ladder of recommendations in 한다체", "한다체-ийн зөвлөмжийн шат"),
        bi(
          "Formal writers vary the ending so the text does not sound like a chain of orders:\n1. -(으)ㄹ 필요가 있다 — there is a need (neutral).\n2. -는 것이 바람직하다 — it is desirable: 대중교통을 이용하는 것이 바람직하다.\n3. -는 편이 좋다 — it is better to: 일찍 대비하는 편이 좋다.\n4. -아/어야 한다 — must.\n5. -도록 해야 한다 / -도록 노력해야 한다 — we should make sure that / try to.\n6. -(으)ㄹ 것을 권고한다 / 제안한다 — we recommend / propose (reports and policy documents).\nTip: end a paragraph with 필요가 있다 or 바람직하다, and use 해야 한다 only for the final conclusion.",
          "Албан ёсны бичигч төгсгөлөө хувилгаж, бичвэр тушаалын гинж мэт сонсогдохоос сэргийлнэ:\n1. -(으)ㄹ 필요가 있다 — шаардлагатай (төвийг сахисан).\n2. -는 것이 바람직하다 — хүссэн хэмжээнд: 대중교통을 이용하는 것이 바람직하다. (Нийтийн тээвэр ашиглах нь зохистой.)\n3. -는 편이 좋다 — …-вал дээр: 일찍 대비하는 편이 좋다. (Эрт бэлдсэн нь дээр.)\n4. -아/어야 한다 — заавал.\n5. -도록 해야 한다 / -도록 노력해야 한다 — …болгохыг хичээх.\n6. -(으)ㄹ 것을 권고한다 / 제안한다 — санал болгож байна (тайлан, бодлогын баримт).\nЗөвлөгөө: догол мөрийг 필요가 있다 эсвэл 바람직하다-аар төгсгөж, 해야 한다-г зөвхөн эцсийн дүгнэлтэд ашигла.",
        ),
      ),
      note(bi("Mongolian recommendation language works the same way: “…хэрэгтэй”, “…нь зүйтэй”, “…байх шаардлагатай”. Match the strength, not the words.", "Монгол хэлний зөвлөмжийн хэллэг ижил зарчимтай: “…хэрэгтэй”, “…нь зүйтэй”, “…байх шаардлагатай”. Үгийг биш хүчний зэргийг тохируул.")),
    ],
    vocabulary: [
      w("필요성", "пирёсон", "necessity", "зайлшгүй шаардлага"),
      w("바람직하다", "парамчикхада", "desirable", "хүсүүштэй, зохистой"),
      w("대중교통", "тэчжунгётхон", "public transport", "нийтийн тээвэр"),
      w("대비하다", "тэбихада", "to prepare for", "урьдчилан бэлтгэх"),
      w("권고하다", "квонгохада", "to recommend, advise", "зөвлөх, санал болгох"),
      w("제안하다", "чэанхада", "to propose", "санал дэвшүүлэх"),
      w("지나치다", "чиначхида", "to be excessive", "хэтрэх"),
      w("관점", "квањом", "point of view", "үзэл бодол, өнцөг"),
      w("실태", "шилтхэ", "actual state", "бодит байдал"),
    ],
    examples: [
      ex("에너지 사용을 줄일 필요가 있다.", "энөжи сайонъыль чуриль пирёга итта", "Эрчим хүчний хэрэглээг багасгах шаардлагатай."),
      ex("출퇴근 시간에는 대중교통을 이용하는 것이 바람직하다.", "чхультхвегын щиганынын тэчжунгётхонъыль июнханын косси парамчикхада", "Ажилдаа явах, ирэх цагт нийтийн тээвэр ашиглах нь зохистой."),
      ex("지나치게 걱정할 필요는 없지만 대비는 해야 한다.", "чиначхиге когчонхаль пирёнын опчиман тэбинын хэя ханда", "Хэтэрхий санаа зовох шаардлагагүй ч урьдчилан бэлтгэх хэрэгтэй."),
      ex("전문가들은 규제를 단계적으로 강화할 것을 권고했다.", "чонмунгадыруны кюжэръыль тангечогыро кангхвахаль косыль квонгохэтта", "Мэргэжилтнүүд зохицуулалтыг үе шаттайгаар чангатгахыг зөвлөсөн."),
    ],
    quiz: quiz([
      q("q1", bi("서두를 필요는 없다 means…", "서두를 필요는 없다 гэдэг нь…"), [bi("There is no need to hurry.", "Яарах шаардлагагүй."), bi("We must hurry.", "Заавал яарах ёстой."), bi("He hurried.", "Тэр яарсан."), bi("Do not slow down.", "Бүү удаашир.")], 0),
      q("q2", bi("Which ending is the softest recommendation?", "Аль төгсгөл хамгийн зөөлөн зөвлөмж вэ?"), [k("-지 않으면 안 된다"), k("-(으)ㄹ 필요가 있다"), k("-아/어야 한다"), k("-(으)ㄹ 수밖에 없다")], 1),
      q("q3", bi("Which verb is used in policy reports for “we recommend”?", "Тайланд “зөвлөж байна” гэхэд аль үйл үг вэ?"), [k("먹다"), k("놀다"), k("권고하다"), k("싸우다")], 2),
      q("q4", bi("Where should 해야 한다 be saved in a paragraph?", "해야 한다-г догол мөрийн хаана үлдээх вэ?"), [bi("in every sentence", "өгүүлбэр бүрд"), bi("in the title only", "зөвхөн гарчигт"), bi("in the introduction", "оршилд"), bi("for the final conclusion", "эцсийн дүгнэлтэд")], 3),
    ]),
  },
);

const readingFuture = lesson(
  "c1x-reading-green-future",
  bi("Reading: a column on the green transition", "Унших: ногоон шилжилтийн тухай булан"),
  bi("A full editorial in 한다체 with every recommendation form from this module, plus a short dialogue.", "Энэ модулийн бүх зөвлөмжийн хэлбэр орсон 한다체-ийн бүрэн редакцийн нийтлэл ба богино харилцан яриа."),
  {
    minutes: 30,
    blocks: [
      text(
        bi("Column: 더 늦기 전에 (Before it is too late)", "Булан: 더 늦기 전에 (Хэтэрхий оройтохоос өмнө)"),
        bi(
          "최근 몇 년 사이 기록적인 폭염과 폭우가 잇따르면서 기후 위기는 더 이상 먼 미래의 이야기가 아니게 되었다. 전문가들은 지금과 같은 속도로 온실가스가 배출될 경우 이번 세기 안에 평균 기온이 크게 오를 것으로 전망한다. 이는 농업과 어업은 물론 도시의 일상까지 흔들 수 있는 위협이다.\n\n그렇다면 무엇을 해야 하는가. 첫째, 정부는 재생 에너지의 비중을 높이는 로드맵을 마련하지 않으면 안 된다. 계획만 발표할 것이 아니라 예산과 제도를 함께 갖추어야 할 것이다. 둘째, 기업은 생산 과정에서 나오는 탄소를 정직하게 공개하고 줄여 나갈 필요가 있다. 셋째, 개인도 대중교통을 이용하고 일회용품을 줄이는 것이 바람직하다. 개인의 노력이 작아 보일 수 있지만, 소비 방식이 바뀌면 시장도 바뀐다.\n\n물론 전환의 비용을 걱정하는 목소리도 있다. 그러나 대응이 늦어질수록 치러야 할 대가는 더 커진다. 이제는 선택의 문제가 아니라 속도의 문제다. 더 늦기 전에 행동해야 한다.",
          "최근 몇 년 사이 기록적인 폭염과 폭우가 잇따르면서 기후 위기는 더 이상 먼 미래의 이야기가 아니게 되었다. 전문가들은 지금과 같은 속도로 온실가스가 배출될 경우 이번 세기 안에 평균 기온이 크게 오를 것으로 전망한다. 이는 농업과 어업은 물론 도시의 일상까지 흔들 수 있는 위협이다.\n\n그렇다면 무엇을 해야 하는가. 첫째, 정부는 재생 에너지의 비중을 높이는 로드맵을 마련하지 않으면 안 된다. 계획만 발표할 것이 아니라 예산과 제도를 함께 갖추어야 할 것이다. 둘째, 기업은 생산 과정에서 나오는 탄소를 정직하게 공개하고 줄여 나갈 필요가 있다. 셋째, 개인도 대중교통을 이용하고 일회용품을 줄이는 것이 바람직하다. 개인의 노력이 작아 보일 수 있지만, 소비 방식이 바뀌면 시장도 바뀐다.\n\n물론 전환의 비용을 걱정하는 목소리도 있다. 그러나 대응이 늦어질수록 치러야 할 대가는 더 커진다. 이제는 선택의 문제가 아니라 속도의 문제다. 더 늦기 전에 행동해야 한다.",
        ),
      ),
      text(
        bi("Meaning and analysis", "Утга ба шинжилгээ"),
        bi(
          "Summary: Extreme heat and floods show that the climate crisis is here. The author argues that (1) the government must prepare a renewable-energy roadmap and fund it, (2) companies should disclose and reduce their carbon, and (3) individuals should use public transport and cut single-use items. Delaying only makes the cost bigger; it is a question of speed, not choice.\nNotice the structure: observation → question (그렇다면 무엇을 해야 하는가) → three steps (첫째, 둘째, 셋째) → counter-argument (물론 … 그러나) → closing call. Notice also how the strength of each recommendation matches the actor: -지 않으면 안 된다 for the government, -(으)ㄹ 필요가 있다 for companies, 바람직하다 for individuals.",
          "Хураангуй: Хэт халуун, үер борооны давтамж уур амьсгалын хямрал аль хэдийн ирснийг харуулж байна. Зохиогч (1) засгийн газар сэргээгдэх эрчим хүчний зураглалыг бэлтгэж санхүүжүүлэх ёстой, (2) компаниуд нүүрстөрөгчөө нээлттэй болгож бууруулах хэрэгтэй, (3) хувь хүн нийтийн тээвэр хэрэглэж нэг удаагийн зүйлээ багасгах нь зохистой гэж үздэг. Хойшлуулах тусам зардал нэмэгдэнэ; энэ нь сонголтын биш хурдны асуудал.\nБүтцийг анхаар: ажиглалт → асуулт (그렇다면 무엇을 해야 하는가) → гурван алхам (첫째, 둘째, 셋째) → эсрэг аргумент (물론 … 그러나) → төгсгөлийн уриалга. Мөн оролцогч бүрт тохирсон хүчний зэрэг: засгийн газарт -지 않으면 안 된다, компаниудад -(으)ㄹ 필요가 있다, хувь хүнд 바람직하다.",
        ),
      ),
      text(
        bi("Short dialogue (speech register)", "Богино харилцан яриа (ярианы хэв маяг)"),
        bi(
          "A: 이 칼럼 읽어 봤어요? 기업이 탄소를 공개해야 한다는 내용이에요.\nB: 네, 저도 동의해요. 그런데 개인이 할 수 있는 일은 많지 않지 않을까요?\nA: 작아 보여도 대중교통을 이용하는 습관이 쌓이면 달라질 거예요.\nB: 그렇게 생각하니 저도 내일부터는 지하철을 타야겠어요.\nNotice how the written -아/어야 한다 becomes -아/어야겠어요 when I decide for myself.",
          "A: 이 칼럼 읽어 봤어요? 기업이 탄소를 공개해야 한다는 내용이에요.\nB: 네, 저도 동의해요. 그런데 개인이 할 수 있는 일은 많지 않지 않을까요?\nA: 작아 보여도 대중교통을 이용하는 습관이 쌓이면 달라질 거예요.\nB: 그렇게 생각하니 저도 내일부터는 지하철을 타야겠어요.\n(A: Энэ булангийн нийтлэлийг уншсан уу? Компаниуд нүүрстөрөгчөө нээлттэй болгох ёстой гэсэн агуулгатай. B: Тийм, би ч санал нэг байна. Гэхдээ хувь хүний хийж чадах зүйл бага биш гэж үү? A: Жижиг мэт ч нийтийн тээвэр хэрэглэх зуршил хуримтлагдвал өөрчлөлт гарна. B: Тэгж бодохоор би ч маргаашаас метро унах хэрэгтэй юм байна.)\nАнхаар: бичгийн -아/어야 한다 нь өөрийн шийдвэрийг хэлэхдээ -아/어야겠어요 болно.",
        ),
      ),
    ],
    vocabulary: [
      w("폭염", "покъём", "heatwave", "хэт халуун"),
      w("폭우", "погу", "heavy rain", "аадар бороо"),
      w("위기", "виги", "crisis", "хямрал"),
      w("잇따르다", "иттаруда", "to follow one after another", "дараалан гарах"),
      w("로드맵", "родымэп", "roadmap", "зураглал, төлөвлөгөө"),
      w("예산", "есан", "budget", "төсөв"),
      w("공개하다", "конгэхада", "to disclose", "нээлттэй болгох"),
      w("일회용품", "илхвэёнпхум", "single-use items", "нэг удаагийн хэрэгсэл"),
      w("대가", "тэка", "price, cost paid", "төлөх үнэ, хариу"),
      w("대응", "тэын", "response", "хариу арга хэмжээ"),
    ],
    examples: [
      ex("기후 위기는 더 이상 먼 미래의 이야기가 아니다.", "кихү вигинын то исан молмирэые иягига анида", "Уур амьсгалын хямрал цаашид холын ирээдүйн яриа биш."),
      ex("대응이 늦어질수록 치러야 할 대가는 더 커진다.", "тэыни ныджёджильсурок чхирояхаль тэганын то кходжинда", "Хариу арга хэмжээ хоцрох тусам төлөх үнэ улам нэмэгдэнэ."),
      ex("이제는 선택의 문제가 아니라 속도의 문제다.", "ичженын сонтхэгые мунджега анира сокдоые мунджеда", "Одоо сонголтын биш хурдны асуудал."),
      ex("개인의 노력이 작아 보여도 소비 방식이 바뀌면 시장도 바뀐다.", "кыиные норёги чаға пояддо сопи пансиги пакуймён щиджандо пакинда", "Хувь хүний хүчин чармайлт жижиг мэт ч хэрэглээний хэв маяг өөрчлөгдвөл зах зээл ч өөрчлөгдөнө."),
    ],
    quiz: quiz([
      q("q1", bi("What is the author's main message?", "Зохиогчийн гол санаа юу вэ?"), [bi("Act quickly, because delay raises the cost.", "Хурдан үйлд, хойшлуулбал зардал өснө."), bi("Climate change is exaggerated.", "Уур амьсгалын өөрчлөлтийг хэтрүүлж байна."), bi("Only governments should act.", "Зөвхөн засгийн газар үйлдэх ёстой."), bi("Costs make action impossible.", "Зардал учир үйлдэх боломжгүй.")], 0),
      q("q2", bi("Which recommendation is addressed to the government?", "Засгийн газарт чиглэсэн зөвлөмж аль нь вэ?"), [k("대중교통을 이용하는 것이 바람직하다"), k("로드맵을 마련하지 않으면 안 된다"), k("탄소를 공개할 필요가 있다"), k("일회용품을 줄이자")], 1),
      q("q3", bi("What does 그렇다면 무엇을 해야 하는가 do in the text?", "그렇다면 무엇을 해야 하는가 нь бичвэрт ямар үүрэгтэй вэ?"), [bi("closes the text", "бичвэрийг төгсгөнө"), bi("gives a statistic", "статистик өгнө"), bi("raises the question that leads to the proposals", "саналуудыг эхлүүлэх асуулт тавина"), bi("quotes an expert", "мэргэжилтнийг иш татна")], 2),
      q("q4", bi("In the dialogue, speaker B expresses a personal decision with…", "Харилцан ярианд B өөрийн шийдвэрийг юугаар илэрхийлсэн бэ?"), [k("-아/어야 한다"), k("-지 않으면 안 된다"), k("-(으)ㄹ 필요가 있다"), k("-아/어야겠다")], 3),
    ]),
  },
);

const module6 = m(
  6,
  "environment-and-future",
  bi("Environment and the future", "Байгаль орчин ба ирээдүй"),
  bi("Climate policy and formal recommendations in 한다체: -아/어야 할 것이다, -지 않으면 안 되다, -(으)ㄹ 필요가 있다.", "Уур амьсгалын бодлого ба 한다체-ийн албан ёсны зөвлөмж: -아/어야 할 것이다, -지 않으면 안 되다, -(으)ㄹ 필요가 있다."),
  [envClimate, eoyaHalGeosida, jiAnheumyeon, piryoGaItda, readingFuture],
);

export const koreanC1Part2: Module[] = [module6];

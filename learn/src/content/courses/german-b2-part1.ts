import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* German — B2, modules 1–5, for Mongolian speakers. DRAFT, unpublished until reviewed by a German teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/* ───────────── Module 1: Personality and relationships ───────────── */

const m1l1 = lesson(
  "b2-konjunktiv-ii-vergangenheit",
  bi("Konjunktiv II of the past", "Өнгөрсөн цаг дахь Konjunktiv II"),
  bi("hätte gemacht, wäre gegangen — talking about what did not happen.", "hätte gemacht, wäre gegangen — болоогүй зүйлийн тухай ярих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Form: hätte / wäre + Partizip II", "Бүтэц: hätte / wäre + Partizip II"),
        bi(
          "Konjunktiv II of the past is built like the Perfekt, but the auxiliary verb is in Konjunktiv II: hätte or wäre + Partizip II. It describes something that did not happen, or an imagined past.\n\nIch hätte dich gern angerufen. (I would have liked to call you, but I did not.)\nEr wäre gern früher gekommen. (He would have liked to come earlier.)\n\nThe choice of auxiliary is the same as in the Perfekt: sein for verbs of movement and change of state (gehen, fahren, werden, einschlafen, bleiben), haben for all others.\n\nhätte: ich hätte, du hättest, er hätte, wir hätten, ihr hättet, sie hätten\nwäre: ich wäre, du wärst, er wäre, wir wären, ihr wärt, sie wären",
          "Өнгөрсөн цаг дахь Konjunktiv II нь Perfekt-тэй адил бүтэх боловч туслах үйл үг нь Konjunktiv II хэлбэртэй байна: hätte эсвэл wäre + Partizip II. Болоогүй зүйл, эсвэл төсөөлсөн өнгөрсөн явдлыг илэрхийлнэ.\n\nIch hätte dich gern angerufen. (Чам руу залгах байсан, гэтэл залгаагүй.)\nEr wäre gern früher gekommen. (Тэр арай эрт ирэхсэн байсан.)\n\nТуслах үйл үгийн сонголт Perfekt-тэй адил: хөдөлгөөн, төлөв өөрчлөлтийн үйл үгэнд (gehen, fahren, werden, einschlafen, bleiben) sein, бусад нь haben.\n\nhätte: ich hätte, du hättest, er hätte, wir hätten, ihr hättet, sie hätten\nwäre: ich wäre, du wärst, er wäre, wir wären, ihr wärt, sie wären",
        ),
      ),
      text(
        bi("Typical uses", "Хэрэглэх нөхцөл"),
        bi(
          "1. Regret: Ich hätte mehr lernen sollen.\n2. Criticism or advice about the past: An deiner Stelle hätte ich gleich widersprochen.\n3. Polite distance in reports: Das hätte ich nicht gedacht.\n4. Near misses: Beinahe wäre ich eingeschlafen. (indicative with beinahe is also possible: Beinahe bin ich eingeschlafen.)\n\nWith a modal verb the past form uses a double infinitive: Ich hätte kommen können. Ich hätte nicht lügen dürfen. In a subordinate clause the auxiliary moves before the two infinitives: …, weil ich hätte kommen können.",
          "1. Харамсах: Ich hätte mehr lernen sollen. (Илүү их сурах ёстой байсан юм.)\n2. Өнгөрсөн явдлын тухай шүүмжлэл, зөвлөгөө: An deiner Stelle hätte ich gleich widersprochen. (Чиний оронд би шууд эсэргүүцэх байсан.)\n3. Эргэлзэж, гайхсанаа илэрхийлэх: Das hätte ich nicht gedacht. (Би үүнийг бодоогүй байсан.)\n4. Төдөлгүй болох байсан зүйл: Beinahe wäre ich eingeschlafen. (Бараг л нойрсчихсон юм.)\n\nМодаль үйл үгтэй бол давхар инфинитив гарна: Ich hätte kommen können. (Би ирж чадах байсан.) Ich hätte nicht lügen dürfen. (Худлаа хэлж болохгүй байсан.) Туслах өгүүлбэрт hätte нь хоёр инфинитивийн өмнө орно: …, weil ich hätte kommen können.",
        ),
      ),
      note(
        bi(
          "Do not mix up: Ich hätte gerne ein Bier (present wish) and Ich hätte gern ein Bier getrunken (past wish that did not come true).",
          "Андуурч болохгүй: Ich hätte gerne ein Bier (одоогийн хүсэл) ба Ich hätte gern ein Bier getrunken (биелээгүй өнгөрсөн хүсэл).",
        ),
      ),
    ],
    vocabulary: [
      w("bereuen", "бэройэн", "to regret", "харамсах, наманчлах"),
      w("verpassen", "фэрпассэн", "to miss (a chance)", "алдах (боломж)"),
      w("widersprechen", "видэршпрэхэн", "to contradict", "эсэргүүцэх, няцаах"),
      w("beinahe", "байнаа-хэ", "almost", "бараг л"),
      w("die Gelegenheit", "ди гэлээгэнхайт", "opportunity", "боломж"),
      w("der Vorwurf", "дэр фоорвурф", "reproach", "зэмлэл"),
      w("sich entschuldigen", "зих энтшульдигэн", "to apologise", "уучлалт гуйх"),
      w("rechtzeitig", "рэхтцайтих", "in time", "цаг тухайд нь"),
    ],
    examples: [
      ex("Wenn ich das gewusst hätte, wäre ich nicht gekommen.", "вэнн их дас гэвуст хэттэ, вээрэ их нихт гэкоммэн", "Үүнийг мэдсэн бол би ирэхгүй байсан."),
      ex("Du hättest dich früher melden sollen.", "ду хэттэст дих фрүүэр мэлдэн золлэн", "Чи арай эрт мэдэгдэх ёстой байсан."),
      ex("Wir wären fast zu spät zum Bahnhof gekommen.", "вир вээрэн фаст цу шпээт цум баанхоф гэкоммэн", "Бид галт тэрэгний буудалд бараг хоцрох шахсан."),
      ex("Das hätte ich dir nie zugetraut.", "дас хэттэ их дир нии цуугэтраут", "Чамаас үүнийг хэзээ ч төсөөлөөгүй байсан юм."),
      ex("Er hätte besser zuhören können.", "ээр хэттэ бэссэр цуухёорэн кёнэн", "Тэр арай сайн сонсож чадах байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Gestern ___ ich gern ins Kino gegangen.", "Gestern ___ ich gern ins Kino gegangen."), [bi("hätte", "hätte"), bi("wäre", "wäre"), bi("würde", "würde"), bi("hatte", "hatte")], 1, bi("gehen takes sein: wäre … gegangen.", "gehen нь sein-тэй хэрэглэгдэнэ: wäre … gegangen.")),
      q("q2", bi("Which sentence expresses regret about a missed chance?", "Алдсан боломжид харамсахыг аль өгүүлбэр илэрхийлж байна вэ?"), [bi("Ich lerne jetzt Deutsch.", "Ich lerne jetzt Deutsch."), bi("Ich hätte die Prüfung bestehen können.", "Ich hätte die Prüfung bestehen können."), bi("Ich habe die Prüfung bestanden.", "Ich habe die Prüfung bestanden.")], 1),
      q("q3", bi("Du ___ mir das früher sagen sollen.", "Du ___ mir das früher sagen sollen."), [bi("wärst", "wärst"), bi("hättest", "hättest"), bi("hast", "hast")], 1, bi("sagen takes haben; with a modal: hättest … sagen sollen.", "sagen нь haben-тэй; модальтай үед hättest … sagen sollen.")),
      q("q4", bi("Complete: …, weil ich nicht ___.", "Бөглө: …, weil ich nicht ___."), [bi("kommen gekonnt hätte", "kommen gekonnt hätte"), bi("hätte kommen können", "hätte kommen können"), bi("kommen können hätte", "kommen können hätte"), bi("könnte gekommen", "könnte gekommen")], 1, bi("In subordinate clauses hätte stands before the double infinitive.", "Туслах өгүүлбэрт hätte нь давхар инфинитивийн өмнө орно.")),
    ]),
  },
);

const m1l2 = lesson(
  "b2-irreale-bedingungssaetze-wuensche",
  bi("Unreal conditions and wishes in the past", "Өнгөрсөн цагийн бодит бус нөхцөл ба хүсэл"),
  bi("Wenn ich das gewusst hätte … / Hätte ich doch …", "Wenn ich das gewusst hätte … / Hätte ich doch …"),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Irreal conditions", "Бодит бус нөхцөл өгүүлбэр"),
        bi(
          "A condition that was not fulfilled in the past, and its imagined result, both use Konjunktiv II of the past:\n\nWenn ich mehr Zeit gehabt hätte, wäre ich mitgekommen.\nWäre er pünktlich gewesen, hätten wir den Zug erreicht.\n\nThe wenn can be dropped: then the verb moves to the first position (Hätte ich Zeit gehabt, …). In the main clause you can put dann or so for clarity. Mixed forms are common: Wenn ich damals Medizin studiert hätte, wäre ich jetzt Ärztin. (past condition, present result: wäre … / würde … sein)",
          "Өнгөрсөнд биелээгүй нөхцөл ба түүний төсөөлсөн үр дүн хоёул өнгөрсөн цагийн Konjunktiv II-ийг хэрэглэнэ:\n\nWenn ich mehr Zeit gehabt hätte, wäre ich mitgekommen. (Хэрэв надад илүү цаг байсан бол, би хамт явах байсан.)\nWäre er pünktlich gewesen, hätten wir den Zug erreicht. (Тэр цагтаа ирсэн бол бид галт тэргэнд амжих байсан.)\n\nwenn-ийг орхиж болно: тэгвэл үйл үг өгүүлбэрийн эхэнд гарна (Hätte ich Zeit gehabt, …). Гол өгүүлбэрт dann эсвэл so нэмж болно. Холимог хэлбэр бас түгээмэл: Wenn ich damals Medizin studiert hätte, wäre ich jetzt Ärztin. (Тэр үед анагаах сурсан бол одоо эмч байх байсан.)",
        ),
      ),
      text(
        bi("Wishes and reproaches", "Хүсэл ба зэмлэл"),
        bi(
          "Unfulfilled wishes: Hätte ich doch auf dich gehört! Wäre ich nur nicht so stur gewesen! (doch, nur or bloß make the wish stronger.)\nAlternatively: Ich wünschte, ich hätte mehr Zeit gehabt.\n\nAdvice about the past: An deiner Stelle hätte ich das nicht gesagt. Du hättest ihn ruhig fragen können. Softer reproach: Du hättest wenigstens anrufen können!",
          "Биелээгүй хүсэл: Hätte ich doch auf dich gehört! (Чамайг сонссон бол!) Wäre ich nur nicht so stur gewesen! (Би ийм зөрүүд биш байсан бол!) doch, nur, bloß нь хүслийг хүчтэй болгоно.\nӨөр хэлбэр: Ich wünschte, ich hätte mehr Zeit gehabt. (Надад илүү цаг байсан байсан бол гэж хүснэ.)\n\nӨнгөрсөн тухай зөвлөгөө: An deiner Stelle hätte ich das nicht gesagt. (Чиний оронд би үүнийг хэлэхгүй байсан.) Du hättest ihn ruhig fragen können. (Чи түүнээс чөлөөтэй асууж болох байсан.) Зөөлөн зэмлэл: Du hättest wenigstens anrufen können! (Наад зах нь залгаж болох байсан шүү дээ!)",
        ),
      ),
      note(
        bi(
          "In speech, würde + infinitive often replaces Konjunktiv II in the present (ich würde gehen), but in the past always use hätte/wäre + Partizip II.",
          "Ярианд одоогийн цагт Konjunktiv II-г würde + инфинитивээр орлуулдаг (ich würde gehen), харин өнгөрсөн цагт заавал hätte/wäre + Partizip II хэрэглэнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("stur", "штуур", "stubborn", "зөрүүд"),
      w("ruhig", "руихих", "(here) without worry, just", "чөлөөтэй, санаа зоволгүй"),
      w("wenigstens", "вээнигстэнс", "at least", "наад зах нь"),
      w("auf jemanden hören", "ауф йээмандэн хёорэн", "to listen to someone", "хэн нэгнийг сонсох"),
      w("erreichen", "эрайхэн", "to catch, to reach", "хүрэх, амжих"),
      w("pünktlich", "пюнктлих", "punctual", "цагтаа"),
      w("damals", "даамальс", "back then", "тэр үед"),
      w("der Rat", "дэр раат", "advice", "зөвлөгөө"),
    ],
    examples: [
      ex("Hätte ich doch auf meine Eltern gehört!", "хэттэ их дох ауф майнэ эльтэрн гэхёорт", "Эцэг эхийнхээ үгийг сонссон бол!"),
      ex("Wenn wir früher losgefahren wären, hätten wir keinen Stau gehabt.", "вэнн вир фрүүэр лоосгэфаарэн вээрэн, хэттэн вир кайнэн штау гэхаабт", "Бид арай эрт гарсан бол бөглөрөлд орохгүй байсан."),
      ex("Ich wünschte, ich wäre geduldiger gewesen.", "их вюншьтэ, их вээрэ гэдульдигэр гэвээзэн", "Би илүү тэвчээртэй байсан бол гэж боддог."),
      ex("An deiner Stelle hätte ich mich entschuldigt.", "ан дайнэр штэллэ хэттэ их мих энтшульдигт", "Чиний оронд би уучлалт гуйх байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Wenn ich Geld gehabt ___, hätte ich das Auto gekauft.", "Wenn ich Geld gehabt ___, hätte ich das Auto gekauft."), [bi("habe", "habe"), bi("hätte", "hätte"), bi("hatte", "hatte")], 1),
      q("q2", bi("___ er pünktlich gewesen, hätten wir den Zug erreicht.", "___ er pünktlich gewesen, hätten wir den Zug erreicht."), [bi("Wenn", "Wenn"), bi("Wäre", "Wäre"), bi("Hätte", "Hätte"), bi("War", "War")], 1, bi("Without wenn, the verb comes first; sein → wäre.", "wenn-гүйгээр үйл үг эхэнд; sein → wäre.")),
      q("q3", bi("Which sentence is a wish about the past?", "Аль өгүүлбэр өнгөрсөн тухай хүсэл вэ?"), [bi("Ich möchte mehr Zeit haben.", "Ich möchte mehr Zeit haben."), bi("Hätte ich doch mehr gelernt!", "Hätte ich doch mehr gelernt!"), bi("Ich lerne morgen mehr.", "Ich lerne morgen mehr.")], 1),
      q("q4", bi("An deiner Stelle ___ ich das nicht getan.", "An deiner Stelle ___ ich das nicht getan."), [bi("wäre", "wäre"), bi("würde", "würde"), bi("hätte", "hätte"), bi("habe", "habe")], 2, bi("tun takes haben: hätte … getan.", "tun нь haben-тэй: hätte … getan.")),
    ]),
  },
);

const m1l3 = lesson(
  "b2-als-ob-vergleichssaetze",
  bi("Unreal comparisons: als ob", "Бодит бус харьцуулал: als ob"),
  bi("Er tut so, als ob er alles wüsste.", "Er tut so, als ob er alles wüsste."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("als ob, als wenn, als + verb", "als ob, als wenn, als + үйл үг"),
        bi(
          "Irreal comparative clauses say how something seems, without claiming that it is true. They start with als ob or als wenn (verb at the end), or with als directly followed by the verb:\n\nEr tut so, als ob er alles wüsste.\nEr tut so, als wüsste er alles.\nSie sieht aus, als hätte sie die ganze Nacht nicht geschlafen.\n\nThe verb is in Konjunktiv II. Present/future meaning: wüsste, hätte, wäre, käme. Past meaning: hätte/wäre + Partizip II. After als (without ob) the conjugated verb stands directly after als.",
          "Бодит бус харьцуулах өгүүлбэр нь юмс ямар харагдаж байгааг үнэн гэж батлахгүйгээр илэрхийлнэ. als ob эсвэл als wenn-ээр (үйл үг төгсгөлд), эсвэл als-ийн шууд ард үйл үг орох хэлбэрээр эхэлнэ:\n\nEr tut so, als ob er alles wüsste. (Тэр бүхнийг мэддэг юм шиг дүр эсгэнэ.)\nEr tut so, als wüsste er alles. (мөн адил утга)\nSie sieht aus, als hätte sie die ganze Nacht nicht geschlafen. (Тэр шөнөжин унтаагүй юм шиг харагдаж байна.)\n\nҮйл үг Konjunktiv II-д байна. Одоо/ирээдүй: wüsste, hätte, wäre, käme. Өнгөрсөн: hätte/wäre + Partizip II. ob-гүй als-ийн дараа хувиргасан үйл үг шууд ордог.",
        ),
      ),
      text(
        bi("Konjunktiv I and the indicative", "Konjunktiv I ба илэрхий хэлбэр"),
        bi(
          "In everyday German the indicative is increasingly common after als ob: Er tut so, als ob er krank ist. Careful writing prefers Konjunktiv II. If the speaker thinks the statement may be true, Konjunktiv I is possible in reports: Er sagt, er sei krank. Do not use als ob for real comparisons: Er ist größer als sein Bruder.",
          "Өдөр тутмын ярианд als ob-ийн дараа илэрхий хэлбэр улам түгээмэл болж байна: Er tut so, als ob er krank ist. Болгоомжтой бичихэд Konjunktiv II-г илүүд үздэг. Хэлсэн зүйл үнэн байж магадгүй гэж үзвэл мэдээлэхдээ Konjunktiv I болно: Er sagt, er sei krank. (Тэр өвчтэй гэж хэлж байна.) Бодит харьцуулалтад als ob хэрэглэхгүй: Er ist größer als sein Bruder.",
        ),
      ),
      note(
        bi(
          "Useful partners of als ob: tun so, aussehen, sich fühlen, klingen, wirken. Es klingt, als ob sie sich freute.",
          "als ob-той хослох үйл үг: tun so, aussehen, sich fühlen, klingen, wirken. Es klingt, als ob sie sich freute. (Тэр баярлаж байгаа юм шиг сонсогдож байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("so tun, als ob", "зоо тун, альс об", "to pretend", "дүр эсгэх"),
      w("wirken", "виркэн", "to seem, to appear", "харагдах, сэтгэгдэл төрүүлэх"),
      w("klingen", "клингэн", "to sound", "сонсогдох"),
      w("angeben", "ангээбэн", "to show off", "сайрхах"),
      w("überheblich", "юбэрхээпллих", "arrogant", "бардам, омог"),
      w("sich verstellen", "зих фэршталлэн", "to put on an act", "дүр үзүүлэх"),
      w("ehrlich", "ээрлих", "honest", "шударга, үнэнч"),
      w("unecht", "унэхт", "fake, insincere", "хуурамч, ёстой биш"),
    ],
    examples: [
      ex("Sie lächelt, als ob nichts passiert wäre.", "зи лэхэльт, альс об нихтс пассиирт вээрэ", "Тэр юу ч болоогүй юм шиг инээмсэглэж байна."),
      ex("Er benimmt sich, als wäre er der Chef.", "ээр бэнимт зих, альс вээрэ ээр дэр шэф", "Тэр өөрийгөө дарга юм шиг авирлаж байна."),
      ex("Es sieht aus, als würde es gleich regnen.", "эс зиит аус, альс вюрдэ эс глайх рэгнэн", "Одоохон бороо орох юм шиг харагдаж байна."),
      ex("Du redest, als hättest du es selbst erlebt.", "ду рээдэт, альс хэттэст ду эс зэлбст эрлээпт", "Чи өөрөө үзсэн юм шиг ярьж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Er tut so, als ___ er schlafen.", "Er tut so, als ___ er schlafen."), [bi("würde", "würde"), bi("wird", "wird"), bi("wurde", "wurde")], 0),
      q("q2", bi("Sie sieht aus, als ob sie nicht geschlafen ___.", "Sie sieht aus, als ob sie nicht geschlafen ___."), [bi("hat", "hat"), bi("hätte", "hätte"), bi("wäre", "wäre"), bi("hatte", "hatte")], 1),
      q("q3", bi("Which sentence is a real comparison, not irreal?", "Аль нь бодит харьцуулал (бодит бус биш) вэ?"), [bi("Er ist älter als ich.", "Er ist älter als ich."), bi("Er tut, als wäre er älter.", "Er tut, als wäre er älter."), bi("Er sieht aus, als ob er älter wäre.", "Er sieht aus, als ob er älter wäre.")], 0),
      q("q4", bi("Er sprach, als ___ er mich nicht kennen.", "Er sprach, als ___ er mich nicht kennen."), [bi("ob", "ob"), bi("wenn", "wenn"), bi("würde", "würde"), bi("wäre", "wäre")], 2, bi("als + würde … kennen is possible; als ob would send the verb to the end.", "als + würde … kennen боломжтой; als ob бол үйл үг төгсгөлд очно.")),
    ]),
  },
);

const m1l4 = lesson(
  "b2-charakter-und-beziehungen",
  bi("Character and relationships", "Зан чанар ба харилцаа"),
  bi("Describing people precisely, and talking about friendship, conflict and trust.", "Хүнийг нарийн дүрсэлж, нөхөрлөл, зөрчил, итгэлийн тухай ярих."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Describing personality", "Зан чанарыг дүрслэх"),
        bi(
          "At B2 you should go beyond nett and freundlich. Positive: zuverlässig (reliable), einfühlsam (empathetic), aufgeschlossen (open-minded), großzügig (generous), humorvoll, ausgeglichen (balanced), hilfsbereit. Critical: launisch (moody), nachtragend (unforgiving), egoistisch, aufbrausend (quick-tempered), oberflächlich, rechthaberisch (always wanting to be right).\n\nUseful pattern: Er ist jemand, der immer zuhört. Sie ist ein Mensch, auf den man sich verlassen kann. Typisch für ihn ist, dass …",
          "B2 түвшинд nett, freundlich-ээс цааш явах хэрэгтэй. Эерэг: zuverlässig (найдвартай), einfühlsam (сэтгэл гаргадаг, ойлгодог), aufgeschlossen (нээлттэй сэтгэлгээтэй), großzügig (өгөөмөр), humorvoll (хошин шогтой), ausgeglichen (тэнцвэртэй), hilfsbereit (тусч). Сөрөг: launisch (сэтгэл санаа тогтворгүй), nachtragend (хэнд ч юмыг мартдаггүй, өшөө хадгалдаг), egoistisch (хувиа хичээсэн), aufbrausend (дүрэлзэмтгий), oberflächlich (өнгөц), rechthaberisch (үргэлж зөв байхыг хүсдэг).\n\nХэрэгтэй бүтэц: Er ist jemand, der immer zuhört. (Тэр үргэлж сонсдог хүн.) Sie ist ein Mensch, auf den man sich verlassen kann. (Тэр найдаж болох хүн.) Typisch für ihn ist, dass … (Түүний онцлог нь …)",
        ),
      ),
      text(
        bi("Relationships and conflict", "Харилцаа ба зөрчил"),
        bi(
          "sich verstehen mit, sich streiten über, sich versöhnen mit, sich trennen von, sich verlieben in + Akk., sich verlassen auf + Akk., Vertrauen schenken, eine Beziehung pflegen, Kontakt halten, den Kontakt verlieren.\n\nIdioms: Wir sind auf einer Wellenlänge. (We think alike.) Sie ist mir ans Herz gewachsen. Zwischen uns hat es gefunkt. Wir haben uns auseinandergelebt. (We drifted apart.)\n\nPast-tense reflection with Konjunktiv II: Ich hätte öfter Kontakt halten sollen.",
          "sich verstehen mit (хэнтэй сайн таарах), sich streiten über (юмаар хэрэлдэх), sich versöhnen mit (эвлэрэх), sich trennen von (салах), sich verlieben in + Akk. (дурлах), sich verlassen auf + Akk. (найдах), Vertrauen schenken (итгэл өгөх), eine Beziehung pflegen (харилцаагаа арчлах), Kontakt halten (холбоотой байх), den Kontakt verlieren (холбоо тасрах).\n\nХэлц: Wir sind auf einer Wellenlänge. (Бид нэг долгион дээр байна, адил бодолтой.) Sie ist mir ans Herz gewachsen. (Тэр надад хайртай болсон.) Zwischen uns hat es gefunkt. (Бидний хооронд оч гялсан, дурлалтай болсон.) Wir haben uns auseinandergelebt. (Бид аажмаар холдсон.)\n\nӨнгөрсөн тухай эргэцүүлэл Konjunktiv II-тэй: Ich hätte öfter Kontakt halten sollen. (Илүү олон удаа холбоотой байх ёстой байсан.)",
        ),
      ),
      note(
        bi(
          "Be careful: sich verlieben in + Akk. (to fall in love), but verliebt sein in + Akk. (to be in love). Both use in.",
          "Анхаар: sich verlieben in + Akk. (дурлах), verliebt sein in + Akk. (дурласан байх). Хоёулаа in хэрэглэнэ.",
        ),
      ),
    ],
    vocabulary: [
      w("zuverlässig", "цуфэрлэссих", "reliable", "найдвартай"),
      w("einfühlsam", "айнфюльзаам", "empathetic", "сэтгэл гаргадаг, ойлгодог"),
      w("aufgeschlossen", "аусгэшлоссэн", "open-minded", "нээлттэй сэтгэлгээтэй"),
      w("nachtragend", "наахтраагэнт", "unforgiving, resentful", "өшөө хадгалдаг"),
      w("sich versöhnen", "зих фэрзёэнэн", "to make up", "эвлэрэх"),
      w("sich trennen", "зих трэннэн", "to split up", "салах"),
      w("sich verlassen auf", "зих фэрлассэн ауф", "to rely on", "найдах"),
      w("sich auseinanderleben", "зих аусайнандэрлээбэн", "to drift apart", "аажмаар холдох"),
      w("das Vertrauen", "дас фэртрауэн", "trust", "итгэл"),
    ],
    examples: [
      ex("Sie ist ein Mensch, auf den man sich immer verlassen kann.", "зи ист айн мэншь, ауф дээн ман зих иммэр фэрлассэн кан", "Тэр үргэлж найдаж болох хүн."),
      ex("Nach dem Streit haben sie sich schnell versöhnt.", "наах дээм штрайт хаабэн зи зих шнэль фэрзёэнт", "Хэрүүлийн дараа тэд хурдан эвлэрсэн."),
      ex("Mit der Zeit haben wir uns auseinandergelebt.", "мит дэр цайт хаабэн вир унс аусайнандэргэлээпт", "Цаг хугацаа өнгөрөхөд бид аажмаар холдсон."),
      ex("Er ist so nachtragend, dass er nie verzeiht.", "ээр ист зоо наахтраагэнт, дас ээр нии фэрцайт", "Тэр үнэхээр өшөөтэй тул хэзээ ч уучилдаггүй."),
    ],
    quiz: quiz([
      q("q1", bi("Someone who always keeps their word is ...", "Үгэндээ үргэлж хүрдэг хүн бол ..."), [bi("launisch", "launisch"), bi("zuverlässig", "zuverlässig"), bi("oberflächlich", "oberflächlich"), bi("nachtragend", "nachtragend")], 1),
      q("q2", bi("Ich habe mich ___ ihn verliebt.", "Ich habe mich ___ ihn verliebt."), [bi("auf", "auf"), bi("für", "für"), bi("in", "in")], 2),
      q("q3", bi("“Wir sind auf einer Wellenlänge” means ...", "“Wir sind auf einer Wellenlänge” гэдэг нь ..."), [bi("we are far apart", "бид холдсон"), bi("we are arguing", "бид хэрэлдэж байна"), bi("we think and feel alike", "бид адил бодож, мэдэрдэг")], 2),
      q("q4", bi("Du kannst dich ___ mich verlassen.", "Du kannst dich ___ mich verlassen."), [bi("an", "an"), bi("auf", "auf"), bi("von", "von")], 1),
    ]),
  },
);

const m1l5 = lesson(
  "b2-dialog-streit-und-versoehnung",
  bi("Dialogue: a quarrel and making up", "Харилцан яриа: хэрүүл ба эвлэрэл"),
  bi("Two friends talk about a missed birthday, with Konjunktiv II and als ob.", "Төрсөн өдрөө орхигдуулсан тухай хоёр найзын яриа, Konjunktiv II ба als ob-той."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Read the dialogue", "Яриаг уншаарай"),
        bi(
          "Lena: Du hast gestern meinen Geburtstag vergessen. Du tust so, als wäre das nichts.\nTobias: Es tut mir wirklich leid. Ich hätte dir wenigstens eine Nachricht schreiben sollen.\nLena: Ja, das hätte ich erwartet. Ich war so enttäuscht, dass ich beinahe nicht mehr mit dir gesprochen hätte.\nTobias: Wenn ich nicht so viel Stress gehabt hätte, wäre mir das nicht passiert. Aber das ist keine Ausrede.\nLena: Hättest du doch einfach angerufen! Es klingt, als ob dir unsere Freundschaft nicht wichtig wäre.\nTobias: Das stimmt nicht. Du bist mir sehr wichtig. Darf ich dich zum Essen einladen?\nLena: Na gut. Aber diesmal bitte pünktlich.",
          "Lena: Чи өчигдөр миний төрсөн өдрийг мартсан. Чи үүнийг юу ч биш юм шиг дүр эсгэж байна.\nTobias: Үнэхээр уучлаарай. Наад зах нь мессеж бичих ёстой байсан.\nLena: Тиймээ, би үүнийг хүлээж байсан. Би маш их урам хугарч, чамтай ярихаа бараг болих шахсан.\nTobias: Хэрэв надад ийм их стресс байгаагүй бол ийм зүйл болохгүй байсан. Гэхдээ энэ нь шалтаг биш.\nLena: Зүгээр л залгасан бол! Бидний нөхөрлөл чамд чухал биш юм шиг сонсогдож байна.\nTobias: Тийм биш. Чи миний хувьд маш чухал. Чамайг хоолонд урьж болох уу?\nLena: За ёстой. Гэхдээ энэ удаад цагтаа ирээрэй.",
        ),
      ),
      text(
        bi("Language notes", "Хэлний тайлбар"),
        bi(
          "Find the forms: wäre (als wäre das nichts), hätte … schreiben sollen (modal, past), hätte … gesprochen (near miss with beinahe), wenn … gehabt hätte, wäre … passiert (irreal condition), Hättest du doch … (wish), als ob … wäre. Note the mixed use of dative: mir ist etwas passiert; es tut mir leid.\n\nPractise: read the dialogue aloud in two roles, then retell it in the third person using reported speech or als ob: Tobias tut so, als hätte er nichts falsch gemacht.",
          "Хэлбэрүүдийг ол: wäre (als wäre das nichts), hätte … schreiben sollen (модаль, өнгөрсөн), hätte … gesprochen (beinahe-тай, төдөлгүй болох байсан), wenn … gehabt hätte, wäre … passiert (бодит бус нөхцөл), Hättest du doch … (хүсэл), als ob … wäre. Dativ-ийг анхаар: mir ist etwas passiert (надад юм тохиолдсон); es tut mir leid (харамсаж байна).\n\nДасгал: яриаг хоёр дүрээр чанга уншаад, дараа нь гуравдагч этгээдээр als ob-той дахин ярь: Tobias tut so, als hätte er nichts falsch gemacht.",
        ),
      ),
    ],
    vocabulary: [
      w("vergessen", "фэргэссэн", "to forget", "мартах"),
      w("enttäuscht", "энттойшт", "disappointed", "урам хугарсан"),
      w("die Ausrede", "ди аусрээдэ", "excuse", "шалтаг"),
      w("einladen", "айнлаадэн", "to invite", "урих"),
      w("die Freundschaft", "ди фройнтшафт", "friendship", "нөхөрлөл"),
      w("passieren", "пассиирэн", "to happen", "тохиолдох"),
      w("erwarten", "эрвартэн", "to expect", "хүлээх, найдах"),
      w("diesmal", "диизмаал", "this time", "энэ удаад"),
    ],
    examples: [
      ex("Es tut mir leid, ich hätte anrufen müssen.", "эс тут мир лайт, их хэттэ анруфэн мюссэн", "Уучлаарай, би залгах ёстой байсан."),
      ex("Hättest du doch etwas gesagt!", "хэттэст ду дох этвас гэзаагт", "Чи ямар нэг юм хэлсэн бол!"),
      ex("Er tut so, als wäre nichts gewesen.", "ээр тут зоо, альс вээрэ нихтс гэвээзэн", "Тэр юу ч болоогүй юм шиг дүр эсгэж байна."),
      ex("Darf ich dich zum Essen einladen?", "дарф их дих цум эссэн айнлаадэн", "Чамайг хоолонд урьж болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("What did Tobias forget?", "Tobias юуг мартсан бэ?"), [bi("Lena’s birthday", "Lena-гийн төрсөн өдөр"), bi("a meeting", "уулзалт"), bi("a gift only", "зөвхөн бэлэг")], 0),
      q("q2", bi("“Hättest du doch angerufen!” expresses ...", "“Hättest du doch angerufen!” нь ..."), [bi("a request for the future", "ирээдүйн хүсэлт"), bi("a wish about the past", "өнгөрсөн тухай хүсэл"), bi("a question", "асуулт"), bi("a fact", "баримт")], 1),
      q("q3", bi("Wenn ich nicht so gestresst ___, wäre mir das nicht passiert.", "Wenn ich nicht so gestresst ___, wäre mir das nicht passiert."), [bi("bin", "bin"), bi("wäre gewesen", "wäre gewesen"), bi("gewesen wäre", "gewesen wäre")], 2),
      q("q4", bi("Lena says it sounds as if the friendship ...", "Lena нөхөрлөл ... юм шиг сонсогдоно гэж хэлсэн"), [bi("were not important", "чухал биш"), bi("were new", "шинэ"), bi("were over for good", "бүр мөсөн дууссан")], 0),
    ]),
  },
);

const module1 = mod(
  1,
  "persoenlichkeit-und-beziehungen",
  bi("Personality and relationships", "Зан чанар ба харилцаа"),
  bi("Konjunktiv II of the past and unreal comparisons (als ob).", "Өнгөрсөн цаг дахь Konjunktiv II ба бодит бус харьцуулал (als ob)."),
  [m1l1, m1l2, m1l3, m1l4, m1l5],
);

/* ───────────── Module 2: Work and career ───────────── */

const m2l1 = lesson(
  "b2-passiv-mit-modalverben",
  bi("Passive with modal verbs", "Модаль үйл үгтэй үйлдэгдэх хэв"),
  bi("Das Formular muss ausgefüllt werden.", "Das Formular muss ausgefüllt werden."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Form", "Бүтэц"),
        bi(
          "Passive with a modal verb: modal (conjugated) + Partizip II + werden (infinitive) at the end.\n\nPräsens: Der Antrag muss bis Freitag eingereicht werden.\nPräteritum: Der Antrag musste bis Freitag eingereicht werden.\nKonjunktiv II: Der Antrag sollte eingereicht werden. / Der Antrag hätte eingereicht werden müssen.\nSubordinate clause: …, weil der Antrag eingereicht werden muss.\n\nIn the Perfekt the double infinitive appears: Der Antrag hat eingereicht werden müssen. (rare; Präteritum is preferred).",
          "Модаль үйл үгтэй үйлдэгдэх хэв: модаль (хувиргасан) + Partizip II + werden (инфинитив) төгсгөлд.\n\nPräsens: Der Antrag muss bis Freitag eingereicht werden. (Өргөдлийг баасан гараг гэхэд өгөх ёстой.)\nPräteritum: Der Antrag musste bis Freitag eingereicht werden.\nKonjunktiv II: Der Antrag sollte eingereicht werden. / Der Antrag hätte eingereicht werden müssen. (Өргөдлийг өгөх ёстой байсан.)\nТуслах өгүүлбэр: …, weil der Antrag eingereicht werden muss.\n\nPerfekt-д давхар инфинитив гарна: Der Antrag hat eingereicht werden müssen. (ховор; Präteritum-ыг илүүд үздэг).",
        ),
      ),
      text(
        bi("When to use the passive", "Хэзээ үйлдэгдэх хэв хэрэглэх вэ"),
        bi(
          "The passive is used when the doer is unknown, unimportant or obvious: the process matters, not the person. It is typical for instructions, rules and job descriptions: Bewerbungen müssen online abgegeben werden. Neue Mitarbeiter können im ersten Monat eingearbeitet werden. If you still want to name the agent, use von + Dativ: Der Vertrag muss vom Chef unterschrieben werden.",
          "Үйлдэгч нь үл мэдэгдэх, чухал биш эсвэл ойлгомжтой үед үйлдэгдэх хэвийг хэрэглэнэ: хүн биш үйл явц чухал. Заавар, дүрэм, ажлын байрны тодорхойлолтод түгээмэл: Bewerbungen müssen online abgegeben werden. (Анкетыг онлайнаар өгөх ёстой.) Neue Mitarbeiter können im ersten Monat eingearbeitet werden. (Шинэ ажилтнуудыг эхний сард дасгаж болно.) Үйлдэгчийг заавал нэрлэх бол von + Dativ: Der Vertrag muss vom Chef unterschrieben werden. (Гэрээнд даргаар гарын үсэг зуруулах ёстой.)",
        ),
      ),
      note(
        bi(
          "Word order trap: in a main clause the modal is in position 2 and “Partizip II + werden” stand together at the end.",
          "Үгийн дарааллын занга: гол өгүүлбэрт модаль 2-р байранд, “Partizip II + werden” хамт төгсгөлд орно.",
        ),
      ),
    ],
    vocabulary: [
      w("der Antrag", "дэр антраак", "application, request", "өргөдөл, хүсэлт"),
      w("einreichen", "айнрайхэн", "to submit", "өгөх, ирүүлэх"),
      w("ausfüllen", "аусфюллэн", "to fill out", "бөглөх"),
      w("unterschreiben", "унтэршрайбэн", "to sign", "гарын үсэг зурах"),
      w("die Frist", "ди фрист", "deadline", "эцсийн хугацаа"),
      w("einarbeiten", "айнарбайтэн", "to train (a new employee)", "ажилд дасгах"),
      w("erledigen", "эрлээдигэн", "to take care of", "шийдвэрлэх, дуусгах"),
      w("die Bescheinigung", "ди бэшайнигунг", "certificate", "тодорхойлолт, гэрчилгээ"),
    ],
    examples: [
      ex("Der Bericht muss noch heute geschrieben werden.", "дэр бэрихт мусс нох хойтэ гэшрибэн вэрдэн", "Тайланг өнөөдөр бичих ёстой."),
      ex("Die Frist durfte nicht verlängert werden.", "ди фрист дурфтэ нихт фэрлэнгэрт вэрдэн", "Хугацааг сунгаж болохгүй байсан."),
      ex("Alle Unterlagen können per E-Mail geschickt werden.", "аллэ унтэрлаагэн кённэн пэр ий-мэйл гэшикт вэрдэн", "Бүх бичиг баримтыг имэйлээр илгээж болно."),
      ex("Er sagte, dass das Problem sofort gelöst werden müsse.", "ээр загтэ, дас дас проблээм зофорт гэлёозт вэрдэн мюссэ", "Тэр асуудлыг даруй шийдвэрлэх ёстой гэж хэлсэн."),
    ],
    quiz: quiz([
      q("q1", bi("Das Formular muss ausgefüllt ___.", "Das Formular muss ausgefüllt ___."), [bi("sein", "sein"), bi("werden", "werden"), bi("worden", "worden")], 1),
      q("q2", bi("…, weil die Rechnung bezahlt werden ___.", "…, weil die Rechnung bezahlt werden ___."), [bi("muss", "muss"), bi("müssen", "müssen"), bi("musste werden", "musste werden"), bi("wird", "wird")], 0),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("Der Vertrag muss unterschrieben sein.", "Der Vertrag muss unterschrieben sein."), bi("Der Vertrag muss unterschrieben werden.", "Der Vertrag muss unterschrieben werden."), bi("Der Vertrag muss werden unterschrieben.", "Der Vertrag muss werden unterschrieben.")], 1),
      q("q4", bi("Past necessity: Der Antrag ___ gestern eingereicht werden.", "Өнгөрсөн шаардлага: Der Antrag ___ gestern eingereicht werden."), [bi("muss", "muss"), bi("musste", "musste"), bi("müsste", "müsste"), bi("hat", "hat")], 1),
    ]),
  },
);

const m2l2 = lesson(
  "b2-passiversatz",
  bi("Passive alternatives", "Үйлдэгдэх хэвийг орлох хэлбэрүүд"),
  bi("sich lassen + Infinitiv, sein + zu + Infinitiv, -bar / -lich, man.", "sich lassen + Infinitiv, sein + zu + Infinitiv, -bar / -lich, man."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Four common substitutes", "Дөрвөн түгээмэл орлуулалт"),
        bi(
          "1. man + active: Man muss den Antrag einreichen. (= Der Antrag muss eingereicht werden.)\n2. sein + zu + Infinitiv = can/must be done: Das Problem ist leicht zu lösen. (= kann gelöst werden) Der Antrag ist bis Montag einzureichen. (= muss eingereicht werden)\n3. sich lassen + Infinitiv = can be done: Das Problem lässt sich leicht lösen. Die Datei lässt sich nicht öffnen. (past: ließ sich, hat sich … lassen)\n4. Adjectives with -bar and -lich: lösbar, machbar, lesbar, erreichbar, verständlich, unvermeidlich. Das Ziel ist erreichbar. = Das Ziel kann erreicht werden.",
          "1. man + үйлдэх хэв: Man muss den Antrag einreichen. (= Der Antrag muss eingereicht werden.)\n2. sein + zu + Infinitiv = хийх боломжтой/хийх ёстой: Das Problem ist leicht zu lösen. (Асуудлыг амархан шийдэж болно.) Der Antrag ist bis Montag einzureichen. (Өргөдлийг даваа гараг гэхэд өгөх ёстой.)\n3. sich lassen + Infinitiv = хийж болох: Das Problem lässt sich leicht lösen. (Асуудал амархан шийдэгдэнэ.) Die Datei lässt sich nicht öffnen. (Файл нээгдэхгүй байна.)\n4. -bar ба -lich төгсгөлтэй тэмдэг нэр: lösbar, machbar, lesbar, erreichbar, verständlich, unvermeidlich. Das Ziel ist erreichbar. = Das Ziel kann erreicht werden. (Зорилгод хүрч болно.)",
        ),
      ),
      text(
        bi("Meaning differences", "Утгын ялгаа"),
        bi(
          "sein + zu and sich lassen usually mean “possible” (kann): Die Aufgabe ist zu schaffen. Both can also express obligation: sein + zu with a clear duty (Die Gebühr ist zu zahlen), which sounds official. Sich lassen needs a reflexive pronoun that matches the subject: Das lässt sich machen. Die Wohnungen lassen sich schnell vermieten. In negative: nicht zu + Inf. often means “cannot / must not”: Das ist nicht zu übersehen. Das ist nicht zu akzeptieren.",
          "sein + zu ба sich lassen нь ихэвчлэн “боломжтой” (kann) гэсэн утгатай: Die Aufgabe ist zu schaffen. (Даалгаврыг гүйцэтгэж болно.) Хоёулаа үүргийн утга ч илэрхийлнэ: sein + zu нь тодорхой үүрэг (Die Gebühr ist zu zahlen — Хураамжийг төлөх ёстой), албан ёсны өнгө аястай. sich lassen нь өгүүлэгдэхүүнтэй таарах өөрийн төлөөний үгтэй: Das lässt sich machen. Die Wohnungen lassen sich schnell vermieten. Сөрөг хэлбэр: nicht zu + Inf. нь ихэвчлэн “болохгүй / боломжгүй”: Das ist nicht zu übersehen. (Үүнийг анзаарахгүй байх аргагүй.) Das ist nicht zu akzeptieren. (Үүнийг зөвшөөрөх аргагүй.)",
        ),
      ),
      note(
        bi(
          "Do not say: Das Problem lässt lösen. Always: Das Problem lässt sich lösen.",
          "Бүү хэл: Das Problem lässt lösen. Үргэлж: Das Problem lässt sich lösen.",
        ),
      ),
    ],
    vocabulary: [
      w("lösbar", "лёосбаар", "solvable", "шийдэх боломжтой"),
      w("machbar", "махбаар", "feasible", "хийх боломжтой"),
      w("erreichbar", "эрайхбаар", "achievable, reachable", "хүрч болохуйц"),
      w("unvermeidlich", "унфэрмайдлих", "unavoidable", "зайлшгүй"),
      w("verständlich", "фэршьтэндлих", "understandable", "ойлгомжтой"),
      w("die Gebühr", "ди гэбюүр", "fee", "хураамж"),
      w("übersehen", "юбэрзээхэн", "to overlook", "анзаараагүй өнгөрөөх"),
      w("vermieten", "фэрмиитэн", "to rent out", "түрээслүүлэх"),
    ],
    examples: [
      ex("Das Problem lässt sich nicht so einfach lösen.", "дас проблээм лэсст зих нихт зоо айнфах лёозэн", "Асуудал тийм амар шийдэгдэхгүй."),
      ex("Die Anmeldung ist bis zum 1. März vorzunehmen.", "ди анмэлдунг ист бис цум эрстэн мэрц фоорцунээмэн", "Бүртгэлийг 3-р сарын 1 гэхэд хийх ёстой."),
      ex("Dieser Fehler ist leicht zu vermeiden.", "диизэр фээлэр ист лайхт цу фэрмайдэн", "Энэ алдааг амархан зайлсхийж болно."),
      ex("Die Software lässt sich auch auf dem Handy nutzen.", "ди зофтвээр лэсст зих аух ауф дээм хэнди нуцэн", "Энэ программыг гар утсан дээр ч ашиглаж болно."),
    ],
    quiz: quiz([
      q("q1", bi("Das Problem ___ sich lösen.", "Das Problem ___ sich lösen."), [bi("kann", "kann"), bi("lässt", "lässt"), bi("wird", "wird")], 1),
      q("q2", bi("“Das Ziel ist erreichbar” means ...", "“Das Ziel ist erreichbar” гэдэг нь ..."), [bi("The goal must be reached.", "Зорилгод хүрэх ёстой."), bi("The goal can be reached.", "Зорилгод хүрч болно."), bi("The goal was reached.", "Зорилгод хүрсэн.")], 1),
      q("q3", bi("Replace with sein + zu: Der Bericht muss abgegeben werden.", "sein + zu-аар сольж бич: Der Bericht muss abgegeben werden."), [bi("Der Bericht ist abzugeben.", "Der Bericht ist abzugeben."), bi("Der Bericht ist zu abgeben.", "Der Bericht ist zu abgeben."), bi("Der Bericht lässt abgeben.", "Der Bericht lässt abgeben."), bi("Der Bericht wird abzugeben.", "Der Bericht wird abzugeben.")], 0, bi("Separable verbs put zu between prefix and verb: ab·zu·geben.", "Салдаг угтвартай үйл үгэнд zu нь угтвар ба үйл үгийн дунд орно: ab·zu·geben.")),
      q("q4", bi("Die Tür ___ sich nicht öffnen.", "Die Tür ___ sich nicht öffnen."), [bi("lässt", "lässt"), bi("ist", "ist"), bi("lassen", "lassen")], 0),
    ]),
  },
);

const m2l3 = lesson(
  "b2-bewerbung-und-lebenslauf",
  bi("Applications and CVs", "Ажилд орох өргөдөл ба намтар"),
  bi("Stellenanzeige, Anschreiben, Lebenslauf — and the passive in job language.", "Stellenanzeige, Anschreiben, Lebenslauf — ажлын хэлэнд үйлдэгдэх хэв."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("The application package", "Ажилд орох бичиг баримт"),
        bi(
          "A German application normally has three parts: das Anschreiben (cover letter), der Lebenslauf (CV, tabular and in reverse chronological order) and die Zeugnisse (certificates, references). A typical job ad (die Stellenanzeige) lists Aufgaben (tasks), Anforderungen (requirements) and Wir bieten (what we offer).\n\nCover letter phrases: Hiermit bewerbe ich mich um die Stelle als … / Mit großem Interesse habe ich Ihre Anzeige gelesen. / Über eine Einladung zu einem Vorstellungsgespräch würde ich mich sehr freuen. / Mit freundlichen Grüßen.",
          "Германд ажилд орох өргөдөл ихэвчлэн гурван хэсэгтэй: das Anschreiben (хавсралт захидал), der Lebenslauf (хүснэгт хэлбэрийн намтар, хамгийн сүүлийнхээс эхэлж), die Zeugnisse (диплом, тодорхойлолт). Ердийн зар (die Stellenanzeige) Aufgaben (даалгавар), Anforderungen (шаардлага), Wir bieten (бидний санал) гэсэн хэсэгтэй.\n\nЗахидлын хэллэг: Hiermit bewerbe ich mich um die Stelle als … (Энэ захидлаар … ажлын байранд өргөдөл гаргаж байна.) / Mit großem Interesse habe ich Ihre Anzeige gelesen. (Таны зарыг маш их сонирхож уншлаа.) / Über eine Einladung zu einem Vorstellungsgespräch würde ich mich sehr freuen. (Ярилцлагад урьсан бол маш их баяртай байх болно.) / Mit freundlichen Grüßen. (Хүндэтгэсэн.)",
        ),
      ),
      text(
        bi("Passive and nominal style in job ads", "Ажлын зар дахь үйлдэгдэх хэв ба нэр үгийн хэв маяг"),
        bi(
          "Ads often use the passive and nouns: Erwartet werden gute Deutschkenntnisse. Bewerbungen sind bis zum 30.6. einzureichen. Von Ihnen wird Teamfähigkeit erwartet. Es wird eine abgeschlossene Ausbildung vorausgesetzt. Qualifications: Berufserfahrung, Zuverlässigkeit, Belastbarkeit (resilience), Eigeninitiative. Say about yourself: Ich verfüge über …, Ich bin vertraut mit …, Zu meinen Stärken zählt …",
          "Зарууд ихэнхдээ үйлдэгдэх хэв ба нэр үг хэрэглэдэг: Erwartet werden gute Deutschkenntnisse. (Герман хэлний сайн мэдлэг шаардана.) Bewerbungen sind bis zum 30.6. einzureichen. (Өргөдлийг 6-р сарын 30 гэхэд өгнө.) Von Ihnen wird Teamfähigkeit erwartet. (Танаас багаар ажиллах чадвар шаардана.) Es wird eine abgeschlossene Ausbildung vorausgesetzt. (Дүүргэсэн боловсрол урьдчилан шаардлагатай.) Мэргэжлийн шаардлага: Berufserfahrung (ажлын туршлага), Zuverlässigkeit (найдвартай байдал), Belastbarkeit (даац), Eigeninitiative (бие даасан санаачилга). Өөрийгөө тодорхойлох: Ich verfüge über … (Надад … бий), Ich bin vertraut mit … (Би … -тай танил), Zu meinen Stärken zählt … (Миний давуу тал бол …)",
        ),
      ),
      note(
        bi(
          "Tip: a German Lebenslauf is a table, not flowing text. Put dates on the left, details on the right, and keep it to 1–2 pages.",
          "Зөвлөгөө: Германы Lebenslauf нь урсгал өгүүлэмж биш хүснэгт юм. Огноог зүүн талд, мэдээллийг баруун талд бичиж, 1–2 хуудас байлга.",
        ),
      ),
    ],
    vocabulary: [
      w("die Bewerbung", "ди бэвэрбунг", "application", "ажилд орох өргөдөл"),
      w("sich bewerben um", "зих бэвэрбэн ум", "to apply for", "өргөдөл гаргах"),
      w("das Anschreiben", "дас аншрайбэн", "cover letter", "хавсралт захидал"),
      w("der Lebenslauf", "дэр лээбэнслауф", "CV", "намтар (CV)"),
      w("die Berufserfahrung", "ди бэруфсэрфаарунг", "work experience", "ажлын туршлага"),
      w("die Belastbarkeit", "ди бэластбаркайт", "resilience", "даац, стрессийг тэсвэрлэх чадвар"),
      w("verfügen über", "фэрфюүгэн юбэр", "to have at one’s disposal", "эзэмшсэн байх"),
      w("voraussetzen", "форауссэцэн", "to require, to presuppose", "урьдчилан шаардах"),
      w("das Vorstellungsgespräch", "дас фоорштэллунгсгэшпрээх", "job interview", "ажлын ярилцлага"),
    ],
    examples: [
      ex("Hiermit bewerbe ich mich um die Stelle als Projektleiterin.", "хиирмит бэвэрбэ их мих ум ди штэллэ альс прожэктлайтэрин", "Төслийн менежерийн ажлын байранд өргөдлөө өгч байна."),
      ex("Erwartet werden mehrjährige Berufserfahrung und gute Englischkenntnisse.", "эрвартэт вэрдэн мээрйээригэ бэруфсэрфаарунг унт гуутэ энглишкэнтнисс", "Хэдэн жилийн ажлын туршлага, англи хэлний сайн мэдлэг шаардана."),
      ex("Ich verfüge über fundierte Kenntnisse im Bereich Marketing.", "их фэрфюүгэ юбэр фундииртэ кэнтнисэ им бэрайх маркэтинг", "Би маркетингийн чиглэлээр тогтвортой мэдлэгтэй."),
      ex("Über eine Einladung würde ich mich freuen.", "юбэр айнэ айнлаадунг вюрдэ их мих фройэн", "Урилга авбал баяртай байх болно."),
    ],
    quiz: quiz([
      q("q1", bi("Which section of a job ad lists what you will do?", "Ажлын зарын аль хэсэг таны хийх ажлыг жагсаадаг вэ?"), [bi("Wir bieten", "Wir bieten"), bi("Anforderungen", "Anforderungen"), bi("Aufgaben", "Aufgaben")], 2),
      q("q2", bi("Ich bewerbe mich ___ die Stelle.", "Ich bewerbe mich ___ die Stelle."), [bi("um", "um"), bi("für", "für"), bi("auf", "auf"), bi("an", "an")], 0, bi("sich bewerben um + Akk. (also: bewerben auf is common in speech, but um is standard).", "sich bewerben um + Akk. нь стандарт.")),
      q("q3", bi("“Belastbarkeit” means ...", "“Belastbarkeit” гэдэг нь ..."), [bi("salary", "цалин"), bi("resilience under pressure", "дарамт тэсвэрлэх чадвар"), bi("holiday", "амралт")], 1),
      q("q4", bi("Erwartet ___ gute Deutschkenntnisse.", "Erwartet ___ gute Deutschkenntnisse."), [bi("wird", "wird"), bi("werden", "werden"), bi("sind", "sind")], 1, bi("Plural subject (Kenntnisse) → werden.", "Олон тооны өгүүлэгдэхүүн (Kenntnisse) → werden.")),
    ]),
  },
);

const m2l4 = lesson(
  "b2-vorstellungsgespraech-und-karriere",
  bi("Job interviews and career planning", "Ажлын ярилцлага ба карьер төлөвлөлт"),
  bi("Answering typical questions; passive in subordinate clauses; career vocabulary.", "Ердийн асуултад хариулах; туслах өгүүлбэр дэх үйлдэгдэх хэв; карьерын үгс."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("Typical interview questions", "Ярилцлагын ердийн асуултууд"),
        bi(
          "Erzählen Sie etwas über sich. Warum interessieren Sie sich für diese Stelle? Was sind Ihre Stärken und Schwächen? Wo sehen Sie sich in fünf Jahren? Wie gehen Sie mit Stress um? Welche Gehaltsvorstellung haben Sie?\n\nStrong answers combine a clause with a concrete example: Ich bin sehr teamfähig; in meinem letzten Projekt wurde unser Team mehrfach ausgezeichnet. Weakness: Manchmal bin ich zu perfektionistisch, aber ich arbeite daran.",
          "Erzählen Sie etwas über sich. (Өөрийнхөө тухай ярина уу.) Warum interessieren Sie sich für diese Stelle? (Яагаад энэ ажлыг сонирхож байна вэ?) Was sind Ihre Stärken und Schwächen? (Давуу ба сул тал юу вэ?) Wo sehen Sie sich in fünf Jahren? (5 жилийн дараа өөрийгөө хаана харж байна вэ?) Wie gehen Sie mit Stress um? (Стресстэй яаж харьцдаг вэ?) Welche Gehaltsvorstellung haben Sie? (Цалингийн хүлээлт хэд вэ?)\n\nСайн хариулт нь тодорхой жишээгээр баталгаажна: Ich bin sehr teamfähig; in meinem letzten Projekt wurde unser Team mehrfach ausgezeichnet. (Би багаар сайн ажилладаг; сүүлийн төсөлд манай баг олон удаа шагнагдсан.) Сул тал: Manchmal bin ich zu perfektionistisch, aber ich arbeite daran. (Заримдаа хэтэрхий төгс байхыг хүсдэг, гэхдээ үүн дээр ажиллаж байна.)",
        ),
      ),
      text(
        bi("Passive and Passiversatz in the workplace", "Ажлын байран дахь үйлдэгдэх хэв"),
        bi(
          "Subordinate clauses with passive: Ich weiß, dass die Stelle bereits besetzt worden ist. (Perfekt passive: Partizip II + worden + sein) Ich habe gehört, dass viele Mitarbeiter befördert werden. Passive Perfekt uses worden, not geworden: Ich bin befördert worden.\n\nCareer words: die Beförderung (promotion), die Gehaltserhöhung, die Weiterbildung, kündigen, entlassen, in den Ruhestand gehen, sich selbstständig machen, die Probezeit, der Arbeitsvertrag.",
          "Туслах өгүүлбэр дэх үйлдэгдэх хэв: Ich weiß, dass die Stelle bereits besetzt worden ist. (Ажлын байр аль хэдийн нөхөгдсөн гэдгийг би мэднэ.) (Perfekt-ийн үйлдэгдэх хэв: Partizip II + worden + sein) Ich habe gehört, dass viele Mitarbeiter befördert werden. (Олон ажилтан албан тушаал ахих гэж сонслоо.) Үйлдэгдэх хэвийн Perfekt-д geworden биш worden хэрэглэнэ: Ich bin befördert worden. (Намайг албан тушаал ахиулсан.)\n\nКарьерын үгс: die Beförderung (албан тушаал ахих), die Gehaltserhöhung (цалин нэмэх), die Weiterbildung (мэргэжил дээшлүүлэх), kündigen (ажлаас гарах/гаргах мэдэгдэл), entlassen (халах), in den Ruhestand gehen (тэтгэвэрт гарах), sich selbstständig machen (бие даан бизнес эрхлэх), die Probezeit (туршилтын хугацаа), der Arbeitsvertrag (хөдөлмөрийн гэрээ).",
        ),
      ),
      note(
        bi(
          "Passive Perfekt: worden. Full verb werden in Perfekt: geworden (Er ist Lehrer geworden).",
          "Үйлдэгдэх хэвийн Perfekt: worden. Бие даасан үйл үг werden: geworden (Er ist Lehrer geworden — Тэр багш болсон).",
        ),
      ),
    ],
    vocabulary: [
      w("die Beförderung", "ди бэфёрдэрунг", "promotion", "албан тушаал ахих"),
      w("die Gehaltserhöhung", "ди гэхальтсэрхёөунг", "pay rise", "цалин нэмэх"),
      w("die Weiterbildung", "ди вайтэрбилдунг", "further training", "мэргэжил дээшлүүлэх сургалт"),
      w("kündigen", "кюндигэн", "to give notice, to terminate", "ажлаас гарах мэдэгдэл өгөх"),
      w("entlassen", "энтлассэн", "to dismiss", "халах"),
      w("selbstständig", "зэлбстшьтэндих", "self-employed", "бие даасан"),
      w("die Probezeit", "ди проообэцайт", "probation period", "туршилтын хугацаа"),
      w("der Arbeitsvertrag", "дэр арбайтсфэртраак", "employment contract", "хөдөлмөрийн гэрээ"),
    ],
    examples: [
      ex("Ich bin im letzten Jahr befördert worden.", "их бин им лэцтэн яар бэфёрдэрт вордэн", "Би өнгөрсөн жил албан тушаал ахисан."),
      ex("Wo sehen Sie sich in fünf Jahren?", "воо зэээн зии зих ин фюнф яарэн", "Та 5 жилийн дараа өөрийгөө хаана харж байна вэ?"),
      ex("Die Probezeit beträgt sechs Monate.", "ди проообэцайт бэтрээгт зэкс моонатэ", "Туршилтын хугацаа зургаан сар."),
      ex("Er hat gekündigt, weil er sich selbstständig machen wollte.", "ээр хат гэкюндигт, вайл ээр зих зэлбстшьтэндих махэн воллтэ", "Тэр бие даан бизнес эрхлэхийг хүссэн учраас ажлаасаа гарсан."),
    ],
    quiz: quiz([
      q("q1", bi("Ich bin gestern befördert ___.", "Ich bin gestern befördert ___."), [bi("geworden", "geworden"), bi("worden", "worden"), bi("werden", "werden"), bi("wurde", "wurde")], 1),
      q("q2", bi("“Die Probezeit” is ...", "“Die Probezeit” бол ..."), [bi("a salary", "цалин"), bi("a trial period", "туршилтын хугацаа"), bi("a holiday", "амралт")], 1),
      q("q3", bi("Which verb means ‘to terminate (as employee)’?", "Аль үйл үг ‘ажилтны хувьд гэрээгээ цуцлах’ гэсэн утгатай вэ?"), [bi("befördern", "befördern"), bi("entlassen", "entlassen"), bi("kündigen", "kündigen"), bi("bewerben", "bewerben")], 2),
      q("q4", bi("Ich weiß, dass das Büro geschlossen worden ___.", "Ich weiß, dass das Büro geschlossen worden ___."), [bi("hat", "hat"), bi("ist", "ist"), bi("wird", "wird")], 1, bi("Passive Perfekt: Partizip II + worden + ist.", "Үйлдэгдэх хэвийн Perfekt: Partizip II + worden + ist.")),
    ]),
  },
);

const m2l5 = lesson(
  "b2-lesetext-arbeitswelt-im-wandel",
  bi("Reading: the changing world of work", "Унших: өөрчлөгдөж буй хөдөлмөрийн ертөнц"),
  bi("A short article using passive with modals and Passiversatz.", "Модаль үйл үгтэй үйлдэгдэх хэв ба орлуулалтыг ашигласан богино нийтлэл."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Read the text", "Текстийг унш"),
        bi(
          "Immer mehr Menschen arbeiten von zu Hause. Früher musste jede Aufgabe im Büro erledigt werden; heute lässt sich vieles online machen. Meetings können per Video geführt werden, und Dokumente sind in Sekunden zu verschicken.\n\nTrotzdem gibt es Probleme. Die Grenze zwischen Arbeit und Freizeit ist schwer zu ziehen, und manche Mitarbeiter sind rund um die Uhr erreichbar. Viele Firmen sagen, dass neue Regeln aufgestellt werden müssen. Eine Lösung wäre, dass feste Pausen eingehalten werden und E-Mails nach Feierabend nicht beantwortet werden müssen.\n\nExperten meinen: Wenn Unternehmen früher auf Weiterbildung gesetzt hätten, wären viele Beschäftigte heute besser vorbereitet.",
          "Улам олон хүн гэрээсээ ажиллаж байна. Өмнө нь ажил бүрийг оффист хийх ёстой байсан; одоо ихэнхийг онлайнаар хийх боломжтой. Уулзалтыг видеогоор явуулж болно, бичиг баримтыг секундэд илгээж болно.\n\nГэсэн ч асуудал бий. Ажил ба чөлөөт цагийн хил хязгаарыг татахад хэцүү, зарим ажилтан өдөр шөнөгүй холбогдох боломжтой байдаг. Олон компани шинэ дүрэм тогтоох хэрэгтэй гэж хэлдэг. Нэг шийдэл нь тогтмол завсарлага баримталж, ажлын цагийн дараа имэйлд хариулах шаардлагагүй байх явдал болно.\n\nМэргэжилтнүүд: хэрэв компаниуд өмнө нь мэргэжил дээшлүүлэх сургалтад ач холбогдол өгсөн бол өнөөдөр олон ажилтан илүү бэлтгэлтэй байх байсан гэж үздэг.",
        ),
      ),
      text(
        bi("Analyse the language", "Хэлийг шинжил"),
        bi(
          "Find: passive with modal (musste erledigt werden, können geführt werden, müssen aufgestellt werden), Passiversatz (lässt sich machen, sind zu verschicken, ist zu ziehen), Konjunktiv II past (hätten gesetzt, wären vorbereitet), Konjunktiv II present (wäre). Exercise: rewrite two sentences replacing the passive with man, and two replacing sein + zu with a modal passive.",
          "Ол: модальтай үйлдэгдэх хэв (musste erledigt werden, können geführt werden, müssen aufgestellt werden), орлуулалт (lässt sich machen, sind zu verschicken, ist zu ziehen), өнгөрсөн цагийн Konjunktiv II (hätten gesetzt, wären vorbereitet), одоогийн Konjunktiv II (wäre). Дасгал: хоёр өгүүлбэрийн үйлдэгдэх хэвийг man-аар сольж, хоёр өгүүлбэрийн sein + zu-г модальтай үйлдэгдэх хэвээр сольж бич.",
        ),
      ),
    ],
    vocabulary: [
      w("die Grenze", "ди грэнцэ", "border, limit", "хил хязгаар"),
      w("erreichbar", "эрайхбаар", "reachable", "холбогдох боломжтой"),
      w("die Freizeit", "ди фрайцайт", "free time", "чөлөөт цаг"),
      w("der Feierabend", "дэр файэраабэнт", "end of the working day", "ажлын цагийн төгсгөл"),
      w("einhalten", "айнхальтэн", "to keep to", "баримтлах"),
      w("aufstellen", "ауфштэллэн", "to set up", "тогтоох, байгуулах"),
      w("der Beschäftigte", "дэр бэшэфтигтэ", "employee", "ажилтан"),
      w("vorbereitet", "фоорбэрайтэт", "prepared", "бэлтгэлтэй"),
    ],
    examples: [
      ex("Neue Regeln müssen aufgestellt werden.", "нойэ рээгэльн мюссэн ауфгэштэллт вэрдэн", "Шинэ дүрэм тогтоох хэрэгтэй."),
      ex("Die Grenze ist schwer zu ziehen.", "ди грэнцэ ист швээр цу циэн", "Хил хязгаарыг татахад хэцүү."),
      ex("Vieles lässt sich heute online erledigen.", "фиилэс лэсст зих хойтэ онлайн эрлээдигэн", "Өнөөдөр ихэнхийг онлайнаар шийдэж болно."),
      ex("E-Mails müssen nach Feierabend nicht beantwortet werden.", "ий-мэйлс мюссэн нах файэраабэнт нихт бэантвортэт вэрдэн", "Ажлын цагийн дараа имэйлд хариулах шаардлагагүй."),
    ],
    quiz: quiz([
      q("q1", bi("Früher musste jede Aufgabe im Büro ___ werden.", "Früher musste jede Aufgabe im Büro ___ werden."), [bi("erledigen", "erledigen"), bi("erledigt", "erledigt"), bi("erledigte", "erledigte")], 1),
      q("q2", bi("“Vieles lässt sich online machen” = ...", "“Vieles lässt sich online machen” = ..."), [bi("Vieles kann online gemacht werden.", "Vieles kann online gemacht werden."), bi("Vieles muss online gemacht sein.", "Vieles muss online gemacht sein."), bi("Man lässt vieles machen.", "Man lässt vieles machen.")], 0),
      q("q3", bi("What problem does the text name?", "Текст ямар асуудлыг нэрлэсэн бэ?"), [bi("no internet", "интернэтгүй"), bi("work and free time blur", "ажил ба чөлөөт цаг бүдгэрдэг"), bi("too many holidays", "хэт олон амралт")], 1),
      q("q4", bi("“Hätten sie gesetzt, wären sie vorbereitet” is ...", "“Hätten sie gesetzt, wären sie vorbereitet” нь ..."), [bi("a real condition", "бодит нөхцөл"), bi("an unreal past condition", "өнгөрсөн бодит бус нөхцөл"), bi("a future plan", "ирээдүйн төлөвлөгөө")], 1),
    ]),
  },
);

const module2 = mod(
  2,
  "arbeit-und-karriere",
  bi("Work and career", "Ажил ба карьер"),
  bi("Passive with modal verbs and Passiversatz (sich lassen, -bar, sein + zu).", "Модаль үйл үгтэй үйлдэгдэх хэв ба орлуулалт (sich lassen, -bar, sein + zu)."),
  [m2l1, m2l2, m2l3, m2l4, m2l5],
);

/* ───────────── Module 3: Science and health ───────────── */

const m3l1 = lesson(
  "b2-partizip-i-als-attribut",
  bi("Partizip I as an attribute", "Partizip I-г тодотгол болгон хэрэглэх"),
  bi("die steigenden Preise, das lachende Kind.", "die steigenden Preise, das lachende Kind."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Form and meaning", "Бүтэц ба утга"),
        bi(
          "Partizip I = infinitive + d: steigen → steigend, lachen → lachend, wachsen → wachsend. Before a noun it takes normal adjective endings: die steigenden Preise, ein lachendes Kind, mit zunehmender Geschwindigkeit.\n\nMeaning: active and simultaneous (the action happens at the same time as the main verb). It replaces a relative clause with the same tense:\ndie Preise, die steigen = die steigenden Preise\nein Kind, das lacht = ein lachendes Kind\ndie Zahl der Menschen, die an Diabetes leiden = die an Diabetes leidende Bevölkerung (extended form, next lessons)",
          "Partizip I = инфинитив + d: steigen → steigend, lachen → lachend, wachsen → wachsend. Нэр үгийн өмнө ердийн тэмдэг нэрийн төгсгөл авна: die steigenden Preise (өсөж буй үнэ), ein lachendes Kind (инээж буй хүүхэд), mit zunehmender Geschwindigkeit (нэмэгдэж буй хурдтайгаар).\n\nУтга: идэвхтэй, зэрэгцээ (үйлдэл гол үйл үгтэй ижил үед болдог). Ижил цагтай тодотгол өгүүлбэрийг орлоно:\ndie Preise, die steigen = die steigenden Preise\nein Kind, das lacht = ein lachendes Kind\n(Дараагийн хичээлд өргөтгөсөн хэлбэрийг үзнэ.)",
        ),
      ),
      text(
        bi("Special cases", "Онцгой тохиолдол"),
        bi(
          "sein → seiend (rare), tun → tuend. Partizip I of reflexive verbs drops the pronoun: das sich verändernde Klima is possible, but usually kept in the extended form. Many Partizip I forms have become ordinary adjectives: spannend (exciting), überzeugend (convincing), bedeutend (significant), anstrengend, aufregend, beruhigend, entscheidend (decisive).\n\nDo not use Partizip I for completed or passive meaning: not das gekaufende Buch, but das gekaufte Buch.",
          "sein → seiend (ховор), tun → tuend. Өөрийн хэвийн үйл үгийн Partizip I-д төлөөний үг хаягддаг: das sich verändernde Klima боломжтой боловч ихэвчлэн өргөтгөсөн хэлбэрээр байна. Олон Partizip I жирийн тэмдэг нэр болсон: spannend (сонирхолтой, хурц), überzeugend (үнэмшилтэй), bedeutend (чухал), anstrengend (ядаргаатай), aufregend (догдлуулсан), beruhigend (тайвшруулсан), entscheidend (шийдвэрлэх).\n\nДууссан эсвэл үйлдэгдэх хэвийн утгад Partizip I-г хэрэглэхгүй: das gekaufende Buch биш, das gekaufte Buch.",
        ),
      ),
      note(
        bi(
          "The ending depends on article and case: der steigende Preis, die steigenden Preise, ein steigender Preis, steigende Preise.",
          "Төгсгөл нь тодотгол ба хэлбэрээс хамаарна: der steigende Preis, die steigenden Preise, ein steigender Preis, steigende Preise.",
        ),
      ),
    ],
    vocabulary: [
      w("steigend", "штайгэнт", "rising", "өсөж буй"),
      w("wachsend", "ваксэнт", "growing", "өсөн нэмэгдэж буй"),
      w("zunehmend", "цуунээмэнт", "increasing", "нэмэгдэж буй"),
      w("abnehmend", "апнээмэнт", "decreasing", "буурч буй"),
      w("überzeugend", "юбэрцойгэнт", "convincing", "үнэмшилтэй"),
      w("entscheidend", "энтшайдэнт", "decisive", "шийдвэрлэх"),
      w("die Forschung", "ди форшунг", "research", "судалгаа"),
      w("die Bevölkerung", "ди бэфёлкэрунг", "population", "хүн ам"),
    ],
    examples: [
      ex("Die steigenden Preise belasten viele Familien.", "ди штайгэндэн прайзэ бэластэн фиилэ фамилиэн", "Өсөж буй үнэ олон гэр бүлд ачаалал өгч байна."),
      ex("Der Arzt beruhigte die weinende Patientin.", "дэр арцт бэруихтэ ди вайнэндэ пацыэнтин", "Эмч уйлж буй өвчтөнийг тайвшруулав."),
      ex("Das ist ein überzeugendes Argument.", "дас ист айн юбэрцойгэндэс аргумэнт", "Энэ бол үнэмшилтэй аргумент."),
      ex("Wegen der zunehmenden Hitze werden mehr Menschen krank.", "вээгэн дэр цуунээмэндэн хитцэ вэрдэн мээр мэншэн кранк", "Нэмэгдэж буй халуунаас болж илүү олон хүн өвддөг."),
    ],
    quiz: quiz([
      q("q1", bi("die ___ Zahl der Patienten (rise)", "die ___ Zahl der Patienten (өсөх)"), [bi("steigende", "steigende"), bi("gestiegen", "gestiegen"), bi("steigend", "steigend")], 0),
      q("q2", bi("Ein Kind, das schläft = ein ___ Kind.", "Ein Kind, das schläft = ein ___ Kind."), [bi("geschlafenes", "geschlafenes"), bi("schlafendes", "schlafendes"), bi("schlafend", "schlafend"), bi("schlafendem", "schlafendem")], 1),
      q("q3", bi("Partizip I expresses ...", "Partizip I нь ..."), [bi("completed, passive meaning", "дууссан, үйлдэгдэх утга"), bi("active, simultaneous meaning", "идэвхтэй, зэрэгцээ утга"), bi("future meaning only", "зөвхөн ирээдүйн утга")], 1),
      q("q4", bi("mit ___ Geschwindigkeit (zunehmen)", "mit ___ Geschwindigkeit (zunehmen)"), [bi("zunehmender", "zunehmender"), bi("zunehmende", "zunehmende"), bi("zugenommener", "zugenommener")], 0, bi("Feminine dative: -er ending.", "Эмэгтэйлэг хүндэтгэх тийн ялгал: -er төгсгөл.")),
    ]),
  },
);

const m3l2 = lesson(
  "b2-partizip-ii-als-attribut",
  bi("Partizip II as an attribute", "Partizip II-г тодотгол болгон хэрэглэх"),
  bi("das gestern gekaufte Buch, der gestiegene Preis.", "das gestern gekaufte Buch, der gestiegene Preis."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Passive or completed meaning", "Үйлдэгдэх эсвэл дууссан утга"),
        bi(
          "Partizip II as an attribute has two meanings:\n\n1. Passive (from transitive verbs): das Buch, das gekauft wurde = das gekaufte Buch; die verschriebenen Medikamente = die Medikamente, die verschrieben wurden.\n2. Active and completed (from intransitive verbs with sein): der Preis, der gestiegen ist = der gestiegene Preis; die angekommenen Gäste; die gestorbene Pflanze.\n\nIt takes adjective endings: das gekaufte Buch, ein neu entdecktes Medikament, mit den erzielten Ergebnissen. Compare: der gesunde Mann ≠ der gesundete Mann; use normal adjectives when they exist.",
          "Тодотгол болсон Partizip II хоёр утгатай:\n\n1. Үйлдэгдэх (шилжих үйл үгээс): das Buch, das gekauft wurde = das gekaufte Buch (худалдан авсан ном); die verschriebenen Medikamente = эмч бичиж өгсөн эм.\n2. Идэвхтэй, дууссан (sein-тэй шилжихгүй үйл үгээс): der Preis, der gestiegen ist = der gestiegene Preis (өссөн үнэ); die angekommenen Gäste (ирсэн зочид); die gestorbene Pflanze (үхсэн ургамал).\n\nТэмдэг нэрийн төгсгөл авна: das gekaufte Buch, ein neu entdecktes Medikament (шинээр нээсэн эм), mit den erzielten Ergebnissen (гаргасан үр дүнтэй). Жирийн тэмдэг нэр байвал түүнийг хэрэглэ.",
        ),
      ),
      text(
        bi("Extended form (erweitertes Partizip)", "Өргөтгөсөн хэлбэр"),
        bi(
          "Adverbs and phrases stand between the article and the participle: das gestern gekaufte Buch, die von Experten empfohlene Behandlung, der seit Jahren erforschte Wirkstoff. The article and noun frame the whole group (Klammer). This is typical for scientific and formal writing. To unpack it, make a relative clause: das Buch, das gestern gekauft wurde.\n\nCheck whether the sentence needs a wurde (past passive) or ist (completed).",
          "Үйл үгийн өмнө дайвар үг, хэллэг орно: das gestern gekaufte Buch (өчигдөр худалдан авсан ном), die von Experten empfohlene Behandlung (мэргэжилтнүүдийн санал болгосон эмчилгээ), der seit Jahren erforschte Wirkstoff (олон жил судалсан үйлчлэгч бодис). Тодотгол ба нэр үг бүхэл бүлгийг хүрээлнэ (Klammer). Энэ нь шинжлэх ухаан, албан бичгийн онцлог. Задлахдаа тодотгол өгүүлбэр болго: das Buch, das gestern gekauft wurde.\n\nӨгүүлбэрт wurde (өнгөрсөн үйлдэгдэх) эсвэл ist (дууссан) хэрэгтэйг шалга.",
        ),
      ),
      note(
        bi(
          "Do not mix up: das gekochte Ei (a boiled egg, passive) and der gelaufene Weg (a path that was walked; rare). Most attributes come from transitive verbs.",
          "Андуурч болохгүй: das gekochte Ei (чанасан өндөг, үйлдэгдэх). Ихэнх тодотгол шилжих үйл үгээс гардаг.",
        ),
      ),
    ],
    vocabulary: [
      w("der Wirkstoff", "дэр вирк-штоф", "active ingredient", "үйлчлэгч бодис"),
      w("verschreiben", "фэршрайбэн", "to prescribe", "эмийн жор бичих"),
      w("entdecken", "энтдэкэн", "to discover", "нээх"),
      w("erzielen", "эрциилэн", "to achieve", "хүрэх, гаргах"),
      w("empfehlen", "эмпфээлэн", "to recommend", "зөвлөх, санал болгох"),
      w("das Ergebnis", "дас эргээпнис", "result", "үр дүн"),
      w("die Behandlung", "ди бэхандлунг", "treatment", "эмчилгээ"),
      w("untersucht", "унтэрзуухт", "examined", "шинжилсэн, судалсан"),
    ],
    examples: [
      ex("Die vom Arzt verschriebenen Tabletten helfen schnell.", "ди фом арцт фэршриибэнэн таблэттэн хэльфэн шнэль", "Эмчийн бичсэн шахмал хурдан тусална."),
      ex("Das neu entdeckte Medikament wird getestet.", "дас ной энтдэктэ мэдикамэнт вирт гэтэстэт", "Шинээр нээсэн эмийг туршиж байна."),
      ex("Der seit Jahren gestiegene Stresspegel macht krank.", "дэр зайт яарэн гэштиигэнэ штрэспээгэль махт кранк", "Олон жилийн турш өссөн стрессийн түвшин өвчин тусгадаг."),
      ex("Die erzielten Ergebnisse sind vielversprechend.", "ди эрциилтэн эргээпнисэ зинт фииль-фэршпрэхэнт", "Гаргасан үр дүн ирээдүйтэй байна."),
    ],
    quiz: quiz([
      q("q1", bi("das Buch, das gestern gekauft wurde = das gestern ___ Buch", "das Buch, das gestern gekauft wurde = das gestern ___ Buch"), [bi("kaufende", "kaufende"), bi("gekaufte", "gekaufte"), bi("gekauft", "gekauft")], 1),
      q("q2", bi("der Preis, der gestiegen ist = der ___ Preis", "der Preis, der gestiegen ist = der ___ Preis"), [bi("steigende", "steigende"), bi("gestiegene", "gestiegene"), bi("gesteigerte", "gesteigerte"), bi("stiegene", "stiegene")], 1),
      q("q3", bi("Which phrase is correct?", "Аль хэлц зөв бэ?"), [bi("die von Experten empfohlene Behandlung", "die von Experten empfohlene Behandlung"), bi("die empfohlene von Experten Behandlung", "die empfohlene von Experten Behandlung"), bi("die Behandlung von Experten empfohlene", "die Behandlung von Experten empfohlene")], 0),
      q("q4", bi("Die ___ Gäste (ankommen) werden begrüßt.", "Die ___ Gäste (ankommen) werden begrüßt."), [bi("ankommenden", "ankommenden"), bi("angekommenen", "angekommenen"), bi("angekommene", "angekommene")], 1, bi("After die + plural: -en. Both ankommenden (still arriving) and angekommenen (already arrived) are possible; here the finished sense is used.", "die + олон тоо: -en. ankommenden (ирж яваа) ба angekommenen (ирсэн) хоёулаа боломжтой; энд дууссан утга.")),
    ]),
  },
);

const m3l3 = lesson(
  "b2-erweiterte-partizipialattribute-und-gerundiv",
  bi("Extended participles and zu + Partizip I", "Өргөтгөсөн оролцоот үг ба zu + Partizip I"),
  bi("die zu behandelnde Krankheit — turning relative clauses into compact attributes.", "die zu behandelnde Krankheit — тодотгол өгүүлбэрийг товч болгох."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("zu + Partizip I (Gerundiv)", "zu + Partizip I (Gerundiv)"),
        bi(
          "zu + Partizip I + adjective ending expresses something that can or must be done (passive + modal):\n\ndie Krankheit, die behandelt werden muss = die zu behandelnde Krankheit\ndas Problem, das gelöst werden kann = das zu lösende Problem\neine nicht zu unterschätzende Gefahr = a danger that must not be underestimated\n\nSeparable verbs: zu goes between prefix and verb, written as one word: die abzugebende Arbeit, die einzuhaltenden Regeln.",
          "zu + Partizip I + тэмдэг нэрийн төгсгөл нь хийх боломжтой эсвэл хийх ёстой зүйлийг (үйлдэгдэх хэв + модаль) илэрхийлнэ:\n\ndie Krankheit, die behandelt werden muss = die zu behandelnde Krankheit (эмчлэх ёстой өвчин)\ndas Problem, das gelöst werden kann = das zu lösende Problem (шийдэж болох асуудал)\neine nicht zu unterschätzende Gefahr = дутуу үнэлж болохгүй аюул\n\nСалдаг угтвартай үйл үг: zu угтвар ба үйл үгийн дунд, нэг үг болж бичигдэнэ: die abzugebende Arbeit (өгөх ёстой ажил), die einzuhaltenden Regeln (баримтлах ёстой дүрэм).",
        ),
      ),
      text(
        bi("Turning relative clauses into participial phrases", "Тодотгол өгүүлбэрийг оролцоот хэллэг болгох"),
        bi(
          "Step 1: find the relative clause. Step 2: decide active (→ Partizip I) or passive/completed (→ Partizip II). Step 3: put the verb in participle form and place the whole group between article and noun.\n\nDie Studie, die von der Universität Köln veröffentlicht wurde, zeigt … → Die von der Universität Köln veröffentlichte Studie zeigt …\nDie Patienten, die an einer seltenen Krankheit leiden → Die an einer seltenen Krankheit leidenden Patienten\n\nStyle: use these forms in academic writing; in speech, relative clauses sound more natural. Do not overload: more than one long group makes a sentence hard to read.",
          "1-р алхам: тодотгол өгүүлбэрийг ол. 2-р алхам: идэвхтэй (→ Partizip I) эсвэл үйлдэгдэх/дууссан (→ Partizip II)-ийг шийд. 3-р алхам: үйл үгийг оролцоот хэлбэрт оруулаад бүхэл бүлгийг тодотгол ба нэр үгийн хооронд тавь.\n\nDie Studie, die von der Universität Köln veröffentlicht wurde, zeigt … → Die von der Universität Köln veröffentlichte Studie zeigt … (Кёльний их сургуулийн нийтэлсэн судалгаа … харуулж байна.)\nDie Patienten, die an einer seltenen Krankheit leiden → Die an einer seltenen Krankheit leidenden Patienten (ховор өвчнөөр шаналж буй өвчтөнүүд)\n\nХэв маяг: эдгээрийг эрдэм шинжилгээний бичигт хэрэглэ; ярианд тодотгол өгүүлбэр илүү байгалийн. Хэт ачаалахгүй: нэгээс олон урт бүлэг өгүүлбэрийг уншихад хэцүү болгоно.",
        ),
      ),
    ],
    vocabulary: [
      w("behandeln", "бэхандэльн", "to treat", "эмчлэх"),
      w("unterschätzen", "унтэршэцэн", "to underestimate", "дутуу үнэлэх"),
      w("veröffentlichen", "фэрёффэнтлихэн", "to publish", "нийтлэх"),
      w("die Studie", "ди штуудиэ", "study", "судалгаа"),
      w("selten", "зэльтэн", "rare", "ховор"),
      w("leiden an", "лайдэн ан", "to suffer from", "шаналах, өвчтэй байх"),
      w("einhalten", "айнхальтэн", "to comply with", "баримтлах"),
      w("die Gefahr", "ди гэфаар", "danger", "аюул"),
    ],
    examples: [
      ex("Das ist ein nicht zu unterschätzendes Risiko.", "дас ист айн нихт цу унтэршэцэндэс рииз-ико", "Энэ бол дутуу үнэлж болохгүй эрсдэл."),
      ex("Die an Diabetes erkrankten Patienten brauchen regelmäßige Kontrollen.", "ди ан диабээтэс эркранктэн пацыэнтэн браухэн рээгэльмэсигэ контроллэн", "Чихрийн шижинтэй өвчтөнүүд тогтмол үзлэг шаардлагатай."),
      ex("Die zu erwartenden Nebenwirkungen stehen im Beipackzettel.", "ди цу эрвартэндэн нээбэнвиркунгэн штээхэн им байпакцэттэл", "Хүлээгдэж буй гаж нөлөө эмийн хуудсанд бичигдсэн."),
      ex("Die an der Universität durchgeführte Studie umfasst 500 Teilnehmer.", "ди ан дэр универзитээт дурхгэфюрттэ штуудиэ умфасст фюнфхундэрт тайльнээмэр", "Их сургуульд хийсэн судалгаа 500 оролцогчийг хамарсан."),
    ],
    quiz: quiz([
      q("q1", bi("die Aufgabe, die gelöst werden muss = die ___ Aufgabe", "die Aufgabe, die gelöst werden muss = die ___ Aufgabe"), [bi("gelöste", "gelöste"), bi("lösende", "lösende"), bi("zu lösende", "zu lösende")], 2),
      q("q2", bi("die Regeln, die eingehalten werden müssen = die ___ Regeln", "die Regeln, die eingehalten werden müssen = die ___ Regeln"), [bi("einzuhaltenden", "einzuhaltenden"), bi("zu einhaltenden", "zu einhaltenden"), bi("einhaltenden", "einhaltenden"), bi("eingehaltenen", "eingehaltenen")], 0, bi("zu goes between prefix and verb: ein·zu·haltend.", "zu нь угтвар ба үйл үгийн дунд: ein·zu·haltend.")),
      q("q3", bi("Die Studie, die in Berlin durchgeführt wurde = die in Berlin ___ Studie", "Die Studie, die in Berlin durchgeführt wurde = die in Berlin ___ Studie"), [bi("durchgeführte", "durchgeführte"), bi("durchführende", "durchführende"), bi("zu durchführende", "zu durchführende")], 0),
      q("q4", bi("Which phrase means ‘must not be underestimated’?", "‘Дутуу үнэлж болохгүй’ гэдэг аль нь вэ?"), [bi("unterschätzte", "unterschätzte"), bi("nicht zu unterschätzende", "nicht zu unterschätzende"), bi("unterschätzende", "unterschätzende")], 1),
    ]),
  },
);

const m3l4 = lesson(
  "b2-gesundheit-und-forschung-wortschatz",
  bi("Health, medicine and research vocabulary", "Эрүүл мэнд, анагаах ухаан ба судалгааны үгс"),
  bi("At the doctor, in a pharmacy, and reading about studies.", "Эмчид, эмийн санд, судалгааны тухай унших."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("At the doctor and the pharmacy", "Эмчид ба эмийн санд"),
        bi(
          "Symptoms and treatment: Ich habe starke Kopfschmerzen / Rückenschmerzen. Mir ist schwindelig. Ich fühle mich schlapp. Der Arzt stellt eine Diagnose, verschreibt ein Medikament, überweist an einen Facharzt. Medicine: die Tablette, die Salbe, der Hustensaft, die Impfung, die Nebenwirkung, der Beipackzettel.\n\nUseful phrases: Seit wann haben Sie die Beschwerden? Nehmen Sie die Tabletten dreimal täglich nach dem Essen. Das Medikament ist rezeptpflichtig. Ich bin gegen … allergisch.",
          "Шинж тэмдэг ба эмчилгээ: Ich habe starke Kopfschmerzen / Rückenschmerzen. (Миний толгой / нуруу маш их өвдөж байна.) Mir ist schwindelig. (Толгой эргэж байна.) Ich fühle mich schlapp. (Сул дорой санагдаж байна.) Эмч оношийг тавьж (stellt eine Diagnose), эм бичиж (verschreibt), мэргэшсэн эмч рүү илгээнэ (überweist). Эм: die Tablette (шахмал), die Salbe (тосон түрхлэг), der Hustensaft (ханиалгын сироп), die Impfung (вакцин), die Nebenwirkung (гаж нөлөө), der Beipackzettel (эмийн хуудас).\n\nХэрэгтэй хэллэг: Seit wann haben Sie die Beschwerden? (Хэзээнээс зовиуртай байна вэ?) Nehmen Sie die Tabletten dreimal täglich nach dem Essen. (Шахмалыг өдөрт гурван удаа, хоолны дараа уугаарай.) Das Medikament ist rezeptpflichtig. (Энэ эм жортой.) Ich bin gegen … allergisch. (Би … -д харшилтай.)",
        ),
      ),
      text(
        bi("Science and studies", "Шинжлэх ухаан ба судалгаа"),
        bi(
          "Research language: eine Studie durchführen, Daten erheben, eine Hypothese aufstellen, die Ergebnisse auswerten, einen Zusammenhang nachweisen, belegen, widerlegen. Careful claims: Die Daten deuten darauf hin, dass … / Es besteht ein Zusammenhang zwischen A und B, aber das beweist keine Ursache (Kausalität). Statistics: die Mehrheit, die Minderheit, der Durchschnitt, die Wahrscheinlichkeit, signifikant.\n\nCombine with participial attributes: die untersuchte Gruppe, die erhobenen Daten, die nachgewiesene Wirkung.",
          "Судалгааны хэл: eine Studie durchführen (судалгаа явуулах), Daten erheben (мэдээлэл цуглуулах), eine Hypothese aufstellen (таамаглал дэвшүүлэх), die Ergebnisse auswerten (үр дүнг шинжлэх), einen Zusammenhang nachweisen (холбоог нотлох), belegen (баталгаажуулах), widerlegen (няцаах). Болгоомжтой дүгнэлт: Die Daten deuten darauf hin, dass … (Мэдээлэл … гэдгийг харуулж байна.) / Es besteht ein Zusammenhang zwischen A und B, aber das beweist keine Ursache (шалтгаан-үр дагавар). Статистик: die Mehrheit (олонх), die Minderheit (цөөнх), der Durchschnitt (дундаж), die Wahrscheinlichkeit (магадлал), signifikant (ач холбогдолтой).\n\nОролцоот тодотголтой хослуул: die untersuchte Gruppe (судалсан бүлэг), die erhobenen Daten (цуглуулсан мэдээлэл), die nachgewiesene Wirkung (нотлогдсон үйлчлэл).",
        ),
      ),
      note(
        bi(
          "Note: die Diagnose, die Therapie, die Allergie, die Infektion are feminine. Der Befund (medical finding) is masculine.",
          "Анхаар: die Diagnose, die Therapie, die Allergie, die Infektion нь эмэгтэйлэг хүйс. Der Befund (шинжилгээний дүгнэлт) нь эрэгтэйлэг.",
        ),
      ),
    ],
    vocabulary: [
      w("die Beschwerden", "ди бэшвээрдэн", "complaints, symptoms", "зовиур, шинж тэмдэг"),
      w("verschreiben", "фэршрайбэн", "to prescribe", "жор бичих"),
      w("überweisen", "юбэрвайзэн", "to refer", "мэргэшсэн эмч рүү илгээх"),
      w("die Nebenwirkung", "ди нээбэнвиркунг", "side effect", "гаж нөлөө"),
      w("nachweisen", "наахвайзэн", "to prove, to demonstrate", "нотлох"),
      w("widerlegen", "видэрлээгэн", "to refute", "няцаах"),
      w("der Zusammenhang", "дэр цузаммэнханг", "connection, correlation", "холбоо, хамаарал"),
      w("der Durchschnitt", "дэр дурхшнит", "average", "дундаж"),
      w("die Wahrscheinlichkeit", "ди ваарьшайнлихкайт", "probability", "магадлал"),
    ],
    examples: [
      ex("Der Arzt hat mich an einen Facharzt überwiesen.", "дэр арцт хат мих ан айнэн фахарцт юбэрвийзэн", "Эмч намайг мэргэшсэн эмч рүү илгээсэн."),
      ex("Die Daten deuten darauf hin, dass Bewegung das Risiko senkt.", "ди даатэн дойтэн дарауф хин, дас бэвээгунг дас риизико зэнкт", "Мэдээлэл хөдөлгөөн эрсдэлийг бууруулдгийг харуулж байна."),
      ex("Ein Zusammenhang ist nachgewiesen, aber keine Ursache.", "айн цузаммэнханг ист наахгэвийзэн, аабэр кайнэ уурзахэ", "Холбоо нотлогдсон, харин шалтгаан нотлогдоогүй."),
      ex("Dieses Medikament ist rezeptpflichtig.", "диизэс мэдикамэнт ист рэцэптпфлихтих", "Энэ эм жортой."),
    ],
    quiz: quiz([
      q("q1", bi("Der Arzt ___ ein Medikament.", "Der Arzt ___ ein Medikament."), [bi("überweist", "überweist"), bi("verschreibt", "verschreibt"), bi("widerlegt", "widerlegt")], 1),
      q("q2", bi("A study ‘refutes’ a hypothesis = it ...", "Судалгаа таамаглалыг ‘widerlegt’ = ..."), [bi("proves it", "нотолдог"), bi("shows it is wrong", "буруу гэдгийг харуулдаг"), bi("repeats it", "давтдаг")], 1),
      q("q3", bi("Was steht im Beipackzettel?", "Beipackzettel-д юу бичигддэг вэ?"), [bi("the bill", "тооцоо"), bi("side effects and dosage", "гаж нөлөө ба тун"), bi("the doctor’s address", "эмчийн хаяг")], 1),
      q("q4", bi("die ___ Daten (erheben → participle)", "die ___ Daten (erheben → оролцоот үг)"), [bi("erhebenden", "erhebenden"), bi("erhobenen", "erhobenen"), bi("erhobene", "erhobene")], 1),
    ]),
  },
);

const m3l5 = lesson(
  "b2-lesetext-forschung-und-alltag",
  bi("Reading: a study on sleep", "Унших: нойрны судалгаа"),
  bi("A science news article full of participial attributes.", "Оролцоот тодотголоор баялаг шинжлэх ухааны мэдээ."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Read the text", "Текстийг унш"),
        bi(
          "Eine an der Universität Tübingen durchgeführte Studie hat den Zusammenhang zwischen Schlaf und Konzentration untersucht. Die 500 befragten Studierenden berichteten über ihre Schlafgewohnheiten. Die erhobenen Daten zeigen, dass die schlafenden Stunden vor Prüfungen entscheidend sind: Wer weniger als sechs Stunden schläft, hat eine deutlich geringere Aufmerksamkeit.\n\nDie Forscher betonen, dass die nachgewiesene Wirkung nicht überschätzt werden darf. Ein weiterer, zu klärender Punkt ist, ob die steigende Nutzung von Smartphones den Schlaf verkürzt. Die Ergebnisse sollen im nächsten Jahr in einer größeren Untersuchung überprüft werden.",
          "Тюбингений их сургуульд явуулсан судалгаа нойр ба анхаарал төвлөрөлтийн хамаарлыг судалсан. Асуулга авсан 500 оюутан нойрны зуршлаа ярьсан. Цуглуулсан мэдээллээс харахад шалгалтын өмнөх нойрны цаг шийдвэрлэх ач холбогдолтой: зургаан цагаас бага унтдаг хүний анхаарал мэдэгдэхүйц буурдаг.\n\nСудлаачид нотлогдсон нөлөөг хэтрүүлж үнэлж болохгүй гэж онцолсон. Тодруулах дахин нэг асуудал бол өсөн нэмэгдэж буй ухаалаг утасны хэрэглээ нойрыг богиносгож байгаа эсэх юм. Үр дүнг ирэх жил илүү том судалгаагаар шалгахаар төлөвлөж байна.",
        ),
      ),
      text(
        bi("Analyse the language", "Хэлийг шинжил"),
        bi(
          "Underline all participial attributes: durchgeführte, befragten, erhobenen, schlafenden, nachgewiesene, zu klärender, steigende. For each, write the relative clause: Die Studie, die an der Universität Tübingen durchgeführt wurde. Which are Partizip I (active, simultaneous), which are Partizip II (passive/completed), which use zu?",
          "Бүх оролцоот тодотголыг доогуур нь зур: durchgeführte, befragten, erhobenen, schlafenden, nachgewiesene, zu klärender, steigende. Тус бүрд тодотгол өгүүлбэрийг бич: Die Studie, die an der Universität Tübingen durchgeführt wurde. Аль нь Partizip I (идэвхтэй, зэрэгцээ), аль нь Partizip II (үйлдэгдэх/дууссан), аль нь zu-тай вэ?",
        ),
      ),
    ],
    vocabulary: [
      w("untersuchen", "унтэрзуухэн", "to examine, to study", "судлах, шинжлэх"),
      w("befragen", "бэфраагэн", "to survey, to question", "асуулга авах"),
      w("die Gewohnheit", "ди гэвоонхайт", "habit", "зуршил"),
      w("die Aufmerksamkeit", "ди ауфмэркзаамкайт", "attention", "анхаарал"),
      w("betonen", "бэтоонэн", "to emphasise", "онцлох"),
      w("überschätzen", "юбэршэцэн", "to overestimate", "хэтрүүлж үнэлэх"),
      w("klären", "клэээрэн", "to clarify", "тодруулах"),
      w("überprüfen", "юбэрпрюүфэн", "to verify", "шалгах, баталгаажуулах"),
    ],
    examples: [
      ex("Die erhobenen Daten sind eindeutig.", "ди эрхообэнэн даатэн зинт айндойтих", "Цуглуулсан мэдээлэл тодорхой байна."),
      ex("Die befragten Personen waren zwischen 18 und 25 Jahre alt.", "ди бэфраактэн пэрзооанэн ваарэн цвишэн ахтцээн унт цванциг фюнф яарэ альт", "Асуулга авсан хүмүүс 18-25 настай байв."),
      ex("Das ist ein noch zu klärender Punkt.", "дас ист айн нох цу клэээрэндэр пункт", "Энэ бол тодруулах ёстой дахин нэг асуудал."),
      ex("Die Wirkung darf nicht überschätzt werden.", "ди вирхунг дарф нихт юбэршэцт вэрдэн", "Нөлөөг хэтрүүлж үнэлж болохгүй."),
    ],
    quiz: quiz([
      q("q1", bi("Which participle in the text is Partizip I?", "Текстэд аль оролцоот үг Partizip I вэ?"), [bi("befragten", "befragten"), bi("erhobenen", "erhobenen"), bi("steigende", "steigende")], 2),
      q("q2", bi("“Zu klärender Punkt” means a point that ...", "“Zu klärender Punkt” нь ... асуудал"), [bi("has been clarified", "тодорхой болсон"), bi("must still be clarified", "тодруулах ёстой"), bi("nobody understands", "хэн ч ойлгохгүй байгаа")], 1),
      q("q3", bi("What does the study link?", "Судалгаа юуг холбож байна вэ?"), [bi("sleep and concentration", "нойр ба анхаарал"), bi("food and sleep", "хоол ба нойр"), bi("money and health", "мөнгө ба эрүүл мэнд")], 0),
      q("q4", bi("“Die befragten Studierenden” = Die Studierenden, die ___.", "“Die befragten Studierenden” = Die Studierenden, die ___."), [bi("befragen", "befragen"), bi("befragt wurden", "befragt wurden"), bi("befragend sind", "befragend sind")], 1),
    ]),
  },
);

const module3 = mod(
  3,
  "wissenschaft-und-gesundheit",
  bi("Science and health", "Шинжлэх ухаан ба эрүүл мэнд"),
  bi("Participial attributes (das gestern gekaufte Buch, die steigenden Preise).", "Оролцоот тодотгол (das gestern gekaufte Buch, die steigenden Preise)."),
  [m3l1, m3l2, m3l3, m3l4, m3l5],
);

/* ───────────── Module 4: City and housing ───────────── */

const m4l1 = lesson(
  "b2-nominalisierung",
  bi("Nominalisation: from verbs to nouns", "Нэрлэсэн хэв: үйл үгээс нэр үг"),
  bi("-ung, -keit, -heit, -nis, infinitive as noun.", "-ung, -keit, -heit, -nis, инфинитив нэр үг болох."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Typical noun endings", "Нэр үгийн ердийн дагавар"),
        bi(
          "Verbal style (Verbalstil) uses verbs: Wir renovieren das Haus. Nominal style (Nominalstil) uses nouns: Die Renovierung des Hauses ist geplant. Nominal style is common in news, official letters and academic writing.\n\nFrom verbs: -ung (renovieren → die Renovierung, lösen → die Lösung, entscheiden → die Entscheidung), ge- (das Gespräch), stem noun (die Zahlung, der Besuch, der Beginn, die Kündigung). From adjectives: -keit / -heit (möglich → die Möglichkeit, frei → die Freiheit, sicher → die Sicherheit). Infinitive as noun: das Wohnen, das Leben, beim Lesen (neuter).\n\nGender: -ung, -keit, -heit are always feminine; -nis is neuter or feminine (das Ergebnis, die Erlaubnis).",
          "Үйл үгийн хэв маяг (Verbalstil) үйл үг хэрэглэнэ: Wir renovieren das Haus. Нэр үгийн хэв маяг (Nominalstil) нэр үг хэрэглэнэ: Die Renovierung des Hauses ist geplant. (Байшингийн засвар төлөвлөгдсөн.) Нэр үгийн хэв маяг мэдээ, албан захидал, эрдэм шинжилгээнд түгээмэл.\n\nҮйл үгээс: -ung (renovieren → die Renovierung, lösen → die Lösung, entscheiden → die Entscheidung), ge- (das Gespräch), үндсээс гарсан нэр үг (die Zahlung, der Besuch, der Beginn, die Kündigung). Тэмдэг нэрээс: -keit / -heit (möglich → die Möglichkeit, frei → die Freiheit, sicher → die Sicherheit). Инфинитив нэр үг болох: das Wohnen, das Leben, beim Lesen (саархуу хүйс).\n\nХүйс: -ung, -keit, -heit үргэлж эмэгтэйлэг; -nis саархуу эсвэл эмэгтэйлэг (das Ergebnis, die Erlaubnis).",
        ),
      ),
      text(
        bi("Support verbs", "Функциональ үйл үг"),
        bi(
          "Nominal style often needs a support verb (Funktionsverbgefüge): eine Entscheidung treffen (= entscheiden), in Betracht ziehen (= erwägen), zur Verfügung stellen (= bereitstellen), in Anspruch nehmen, zum Ausdruck bringen, Kritik üben (= kritisieren), eine Prüfung ablegen. They are fixed: learn them together, with fixed prepositions and articles.",
          "Нэр үгийн хэв маяг ихэнхдээ функциональ үйл үг (Funktionsverbgefüge) шаарддаг: eine Entscheidung treffen (= entscheiden, шийдвэр гаргах), in Betracht ziehen (= erwägen, анхаарч үзэх), zur Verfügung stellen (= bereitstellen, ашиглуулах), in Anspruch nehmen (ашиглах), zum Ausdruck bringen (илэрхийлэх), Kritik üben (= kritisieren, шүүмжлэх), eine Prüfung ablegen (шалгалт өгөх). Эдгээр нь тогтсон: угтвар, тодотгол хамт цээжил.",
        ),
      ),
      note(
        bi(
          "Be careful: not every verb makes a noun with -ung. Many take a stem noun (der Vergleich, die Hilfe, der Einzug). Check in a dictionary.",
          "Анхаар: бүх үйл үг -ung-аар нэр үг болдоггүй. Олонх нь үндсээс бүрддэг (der Vergleich, die Hilfe, der Einzug). Толь бичгээс шалга.",
        ),
      ),
    ],
    vocabulary: [
      w("die Renovierung", "ди рэновиирунг", "renovation", "засвар"),
      w("die Entscheidung", "ди энтшайдунг", "decision", "шийдвэр"),
      w("die Möglichkeit", "ди мёёглихкайт", "possibility", "боломж"),
      w("die Sicherheit", "ди зихэрхайт", "safety, security", "аюулгүй байдал"),
      w("der Einzug", "дэр айнцуук", "moving in", "нүүж орох"),
      w("der Auszug", "дэр аусцуук", "moving out", "нүүж гарах"),
      w("in Anspruch nehmen", "ин аншпрух нээмэн", "to make use of", "ашиглах"),
      w("zur Verfügung stellen", "цур фэрфюүгунг штэллэн", "to make available", "ашиглуулах, бэлэн болгох"),
    ],
    examples: [
      ex("Die Renovierung des Gebäudes beginnt im Mai.", "ди рэновиирунг дэс гэбойдэс бэгиннт им май", "Барилгын засвар 5-р сард эхэлнэ."),
      ex("Die Stadt hat die Entscheidung zur Sanierung getroffen.", "ди штат хат ди энтшайдунг цур заниирунг гэтроффэн", "Хот шинэчлэн сайжруулах шийдвэр гаргасан."),
      ex("Beim Wohnen in der Stadt spielt Lärm eine große Rolle.", "байм воонэн ин дэр штат шпиилт лэрм айнэ гроосэ роллэ", "Хотод амьдрахад дуу чимээ чухал үүрэгтэй."),
      ex("Die Gemeinde stellt Gemeinschaftsräume zur Verfügung.", "ди гэмайндэ штэльт гэмайншафтсройме цур фэрфюүгунг", "Нийгэмлэг нийтийн өрөөг ашиглуулдаг."),
    ],
    quiz: quiz([
      q("q1", bi("renovieren → ___", "renovieren → ___"), [bi("das Renovieren (only)", "das Renovieren (зөвхөн)"), bi("die Renovierung", "die Renovierung"), bi("der Renovier", "der Renovier")], 1),
      q("q2", bi("möglich → ___", "möglich → ___"), [bi("die Möglichkeit", "die Möglichkeit"), bi("das Möglich", "das Möglich"), bi("die Möglichung", "die Möglichung")], 0),
      q("q3", bi("Gender of nouns ending in -ung:", "-ung төгсгөлтэй нэр үгийн хүйс:"), [bi("masculine", "эрэгтэйлэг"), bi("neuter", "саархуу"), bi("feminine", "эмэгтэйлэг")], 2),
      q("q4", bi("Eine Entscheidung ___ means ...", "Eine Entscheidung ___ гэдэг нь ..."), [bi("treffen = to make a decision", "treffen = шийдвэр гаргах"), bi("machen = to meet", "machen = уулзах"), bi("sehen = to see", "sehen = харах")], 0),
    ]),
  },
);

const m4l2 = lesson(
  "b2-verbalstil-nominalstil",
  bi("Verbal style and nominal style", "Үйл үгийн хэв маяг ба нэр үгийн хэв маяг"),
  bi("Turning subordinate clauses into noun phrases and back.", "Туслах өгүүлбэрийг нэр үгийн хэллэг болгож, буцаан хөрвүүлэх."),
  {
    minutes: 22,
    blocks: [
      text(
        bi("From clause to noun phrase", "Өгүүлбэрээс нэр үгийн хэллэг рүү"),
        bi(
          "Conjunctions turn into prepositions, verbs into nouns, the subject into a genitive (or von):\n\nweil → wegen / aufgrund + Gen.: Weil die Mieten steigen → Wegen der steigenden Mieten\nobwohl → trotz + Gen.: Obwohl es regnet → Trotz des Regens\nwenn / falls → bei + Dat. / im Fall(e) + Gen.: Wenn es Probleme gibt → Bei Problemen\nnachdem → nach + Dat.: Nachdem wir eingezogen waren → Nach dem Einzug\nbevor → vor + Dat.: Bevor sie den Vertrag unterschrieb → Vor der Unterzeichnung des Vertrags\nwährend → während + Gen.: Während er umzog → Während des Umzugs\nindem / dadurch, dass → durch + Akk.: Indem man Energie spart → Durch Energiesparen",
          "Холбоос үг угтвар болж, үйл үг нэр үг болж, өгүүлэгдэхүүн Genitiv (эсвэл von) болно:\n\nweil → wegen / aufgrund + Gen. (учир нь → -аас болж): Weil die Mieten steigen → Wegen der steigenden Mieten\nobwohl → trotz + Gen. (хэдий … ч): Obwohl es regnet → Trotz des Regens\nwenn / falls → bei + Dat. / im Fall(e) + Gen. (бол): Wenn es Probleme gibt → Bei Problemen\nnachdem → nach + Dat. (-ын дараа): Nachdem wir eingezogen waren → Nach dem Einzug\nbevor → vor + Dat. (-ын өмнө): Bevor sie den Vertrag unterschrieb → Vor der Unterzeichnung des Vertrags\nwährend → während + Gen. (-ын үед): Während er umzog → Während des Umzugs\nindem / dadurch, dass → durch + Akk. (-аар): Indem man Energie spart → Durch Energiesparen",
        ),
      ),
      text(
        bi("Which style when?", "Хэзээ аль хэв маягийг хэрэглэх вэ?"),
        bi(
          "Nominal style is compact and formal; verbal style is clearer and more natural in speech. Rule of thumb: speak and write to friends in verbal style; write reports, applications and official letters in nominal style. If a sentence has three noun phrases in a row with several genitives, split it. A good writer varies both styles.\n\nPractice: Der Bau neuer Wohnungen wird durch hohe Kosten verzögert. (nominal) = Der Bau neuer Wohnungen wird verzögert, weil die Kosten hoch sind. (verbal)",
          "Нэр үгийн хэв маяг товч, албан ёсны; үйл үгийн хэв маяг ярианд илүү тодорхой, байгалийн. Ерөнхий дүрэм: найзуудтайгаа ярих, бичихдээ үйл үгийн хэв; тайлан, өргөдөл, албан захидалд нэр үгийн хэв. Нэг өгүүлбэрт цувсан нэр үгийн хэллэг, олон Genitiv байвал хуваа. Сайн бичигч хоёр хэв маягийг холиж хэрэглэдэг.\n\nДасгал: Der Bau neuer Wohnungen wird durch hohe Kosten verzögert. (нэр үгийн) = Der Bau neuer Wohnungen wird verzögert, weil die Kosten hoch sind. (үйл үгийн; Шинэ орон сууц барилга өндөр зардлаас болж удааширч байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("die Miete", "ди миитэ", "rent", "түрээс"),
      w("der Umzug", "дэр умцуук", "move (house)", "нүүдэл"),
      w("die Unterzeichnung", "ди унтэрцайхнунг", "signing", "гарын үсэг зурах"),
      w("verzögern", "фэрцёёгэрн", "to delay", "хойшлуулах, удаашруулах"),
      w("die Kosten", "ди костэн", "costs", "зардал"),
      w("sparen", "шпаарэн", "to save", "хэмнэх"),
      w("das Energiesparen", "дас энэргиишпаарэн", "saving energy", "эрчим хүч хэмнэх"),
      w("der Bau", "дэр бау", "construction", "барилга"),
    ],
    examples: [
      ex("Wegen der steigenden Mieten ziehen viele aufs Land.", "вээгэн дэр штайгэндэн миитэн циэн фиилэ ауфс ланд", "Өсөж буй түрээсээс болж олон хүн хөдөө рүү нүүж байна."),
      ex("Bei Problemen wenden Sie sich bitte an die Hausverwaltung.", "бай проблээмэн вэндэн зи зих битэ ан ди хаусфэрвалтунг", "Асуудал гарвал байрны удирдлагад хандана уу."),
      ex("Nach dem Einzug muss die Adresse geändert werden.", "нах дээм айнцуук мусс ди адрэссэ гээндэрт вэрдэн", "Нүүж орсны дараа хаягаа өөрчлөх хэрэгтэй."),
      ex("Durch Energiesparen können die Kosten gesenkt werden.", "дурх энэргиишпаарэн кённэн ди костэн гэзэнкт вэрдэн", "Эрчим хүч хэмнэснээр зардлыг бууруулж болно."),
    ],
    quiz: quiz([
      q("q1", bi("Weil es regnet → ___ des Regens? (reason)", "Weil es regnet → ___ des Regens? (шалтгаан)"), [bi("Trotz", "Trotz"), bi("Wegen", "Wegen"), bi("Nach", "Nach")], 1),
      q("q2", bi("Obwohl es kalt ist → ___ der Kälte", "Obwohl es kalt ist → ___ der Kälte"), [bi("Trotz", "Trotz"), bi("Wegen", "Wegen"), bi("Bei", "Bei"), bi("Durch", "Durch")], 0),
      q("q3", bi("Nachdem wir umgezogen waren → ___ dem Umzug", "Nachdem wir umgezogen waren → ___ dem Umzug"), [bi("Vor", "Vor"), bi("Nach", "Nach"), bi("Wegen", "Wegen")], 1),
      q("q4", bi("Which sentence is nominal style?", "Аль өгүүлбэр нэр үгийн хэв вэ?"), [bi("Weil die Preise steigen, sparen wir.", "Weil die Preise steigen, sparen wir."), bi("Wegen der Preissteigerung sparen wir.", "Wegen der Preissteigerung sparen wir."), bi("Wir sparen, denn die Preise steigen.", "Wir sparen, denn die Preise steigen.")], 1),
    ]),
  },
);

const m4l3 = lesson(
  "b2-praepositionen-mit-genitiv",
  bi("Prepositions with the genitive", "Genitiv-тэй угтварууд"),
  bi("aufgrund, infolge, innerhalb, außerhalb, anstelle, trotz, wegen, während.", "aufgrund, infolge, innerhalb, außerhalb, anstelle, trotz, wegen, während."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("The list", "Жагсаалт"),
        bi(
          "Reason: wegen, aufgrund, infolge, dank (thanks to), angesichts (in view of). Contrast: trotz, ungeachtet. Time: während, innerhalb (within), binnen. Place: innerhalb, außerhalb, oberhalb, unterhalb, diesseits, jenseits. Replacement: anstelle / statt. Others: mithilfe, anhand, hinsichtlich, bezüglich, zugunsten.\n\nExamples: Aufgrund der Lärmbelästigung ziehen Mieter aus. Infolge des Hochwassers wurde die Straße gesperrt. Innerhalb der Stadtgrenzen gilt Tempo 30. Außerhalb der Stadt ist es ruhiger. Anstelle eines Neubaus wird das Haus saniert.",
          "Шалтгаан: wegen, aufgrund (учир нь, -ын улмаас), infolge (үр дүнд), dank (-ын ачаар), angesichts (-ыг харгалзан). Эсрэг: trotz, ungeachtet (-аас үл хамааран). Цаг хугацаа: während (-ын үед), innerhalb (дотор), binnen. Байрлал: innerhalb (дотор), außerhalb (гадна), oberhalb (дээд талд), unterhalb (доод талд), diesseits, jenseits. Орлох: anstelle / statt. Бусад: mithilfe, anhand, hinsichtlich, bezüglich, zugunsten.\n\nЖишээ: Aufgrund der Lärmbelästigung ziehen Mieter aus. (Чимээний саадаас болж түрээслэгчид нүүж гарч байна.) Infolge des Hochwassers wurde die Straße gesperrt. (Үерийн улмаас зам хаагдсан.) Innerhalb der Stadtgrenzen gilt Tempo 30. (Хотын хил дотор хурд 30.) Außerhalb der Stadt ist es ruhiger. (Хотоос гадна илүү тайван.) Anstelle eines Neubaus wird das Haus saniert. (Шинээр барихын оронд байшинг засна.)",
        ),
      ),
      text(
        bi("Genitive forms and colloquial dative", "Genitiv хэлбэр ба ярианы Dativ"),
        bi(
          "Genitive: des/eines + noun with -(e)s (masculine and neuter), der/einer (feminine), der (plural). Wegen des Lärms, aufgrund der Hitze, trotz der Preise. Names and nouns without article often use von: innerhalb von drei Tagen, außerhalb von Berlin. In speech you often hear wegen dem Wetter (dative), but in writing and exams use the genitive. trotz, wegen, während + Dat. are colloquial. Careful: wegen + plural without article: wegen Bauarbeiten (Dat.-like form is accepted when no article).",
          "Genitiv: des/eines + нэр үг -(e)s-тэй (эрэгтэйлэг ба саархуу), der/einer (эмэгтэйлэг), der (олон тоо). Wegen des Lärms, aufgrund der Hitze, trotz der Preise. Нэр, тодотголгүй нэр үгэнд ихэнхдээ von хэрэглэнэ: innerhalb von drei Tagen (гурван өдрийн дотор), außerhalb von Berlin (Берлинээс гадна). Ярианд wegen dem Wetter (Dativ) гэж хэлдэг боловч бичихэд, шалгалтад Genitiv хэрэглэ. Анхаар: тодотголгүй олон тоотой wegen Bauarbeiten гэх мэтэд Dativ-тэй төстэй хэлбэр зөвшөөрөгдөнө.",
        ),
      ),
      note(
        bi(
          "innerhalb/außerhalb + Gen., but with proper names or bare nouns: innerhalb von + Dat.",
          "innerhalb/außerhalb + Gen., харин өөрийн нэр, тодотгол бүхий нэрэнд: innerhalb von + Dat.",
        ),
      ),
    ],
    vocabulary: [
      w("aufgrund", "ауфгрунт", "because of", "улмаас"),
      w("infolge", "инфолгэ", "as a result of", "-ын үр дүнд"),
      w("innerhalb", "иннэрхальп", "within", "дотор"),
      w("außerhalb", "аусэрхальп", "outside of", "гадна"),
      w("anstelle", "анштэллэ", "instead of", "оронд"),
      w("dank", "данк", "thanks to", "ачаар"),
      w("angesichts", "ангэзихтс", "in view of", "харгалзан"),
      w("das Hochwasser", "дас хоохвассэр", "flood", "үер"),
      w("die Lärmbelästigung", "ди лэрмбэлэстигунг", "noise nuisance", "дуу чимээний саад"),
    ],
    examples: [
      ex("Aufgrund der hohen Mieten sucht sie eine kleinere Wohnung.", "ауфгрунт дэр хоохэн миитэн зуухт зи айнэ клайнэрэ воонунг", "Өндөр түрээсээс болж тэр жижиг байр хайж байна."),
      ex("Innerhalb von zwei Wochen muss die Kaution gezahlt werden.", "иннэрхальп фон цвай вохэн мусс ди каутсьон гэцаальт вэрдэн", "Хоёр долоо хоногийн дотор барьцааг төлөх ёстой."),
      ex("Dank der neuen U-Bahn ist die Innenstadt schnell erreichbar.", "данк дэр нойэн ү-баан ист ди иннэнштат шнэль эрайхбаар", "Шинэ метроны ачаар хотын төвд хурдан хүрнэ."),
      ex("Trotz des Lärms ist die Wohnung beliebt.", "троц дэс лэрмс ист ди воонунг бэлииpt", "Дуу чимээтэй ч гэсэн энэ байр алдартай."),
    ],
    quiz: quiz([
      q("q1", bi("___ des Hochwassers wurde die Straße gesperrt.", "___ des Hochwassers wurde die Straße gesperrt."), [bi("Mit", "Mit"), bi("Infolge", "Infolge"), bi("Zu", "Zu")], 1),
      q("q2", bi("___ der Stadt ist es ruhiger. (outside)", "___ der Stadt ist es ruhiger. (гадна)"), [bi("Außerhalb", "Außerhalb"), bi("Innerhalb", "Innerhalb"), bi("Während", "Während"), bi("Anstelle", "Anstelle")], 0),
      q("q3", bi("trotz + ?", "trotz + ?"), [bi("Dativ (colloquial) / Genitiv (standard)", "Dativ (ярианд) / Genitiv (стандарт)"), bi("only Akkusativ", "зөвхөн Akkusativ"), bi("only Nominativ", "зөвхөн Nominativ")], 0),
      q("q4", bi("___ von drei Tagen (within)", "___ von drei Tagen (дотор)"), [bi("Infolge", "Infolge"), bi("Anstelle", "Anstelle"), bi("Innerhalb", "Innerhalb")], 2),
    ]),
  },
);

const m4l4 = lesson(
  "b2-wohnen-und-stadtleben",
  bi("Housing and city life", "Орон сууц ба хотын амьдрал"),
  bi("Renting, utilities, neighbours, urban planning.", "Түрээс, нэмэлт зардал, хөрш, хот төлөвлөлт."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("Renting in Germany", "Германд байр түрээслэх"),
        bi(
          "die Kaltmiete (rent without utilities), die Warmmiete (with Nebenkosten: Heizung, Wasser, Müllabfuhr), die Kaution (usually up to three Kaltmieten), der Mietvertrag, der Vermieter / der Mieter, die Hausordnung, die Eigenbedarfskündigung, die Mietpreisbremse (rent cap), die Möblierung. Typical ad: 3-Zimmer-Altbauwohnung, 75 m², Balkon, EBK (Einbauküche), Nähe U-Bahn, ab sofort frei. Abbreviations to learn: ZKB (Zimmer, Küche, Bad), WG (Wohngemeinschaft), NK (Nebenkosten).",
          "die Kaltmiete (нэмэлт зардалгүй түрээс), die Warmmiete (Nebenkosten-той: халаалт, ус, хогийн зардал), die Kaution (ихэвчлэн гурван сарын Kaltmiete хүртэл барьцаа), der Mietvertrag (түрээсийн гэрээ), der Vermieter / der Mieter (түрээслүүлэгч / түрээслэгч), die Hausordnung (байрны дотоод дүрэм), die Eigenbedarfskündigung (өөрөө амьдрах гэж гэрээ цуцлах), die Mietpreisbremse (түрээсийн үнэ хязгаарлалт), die Möblierung (тавилга). Ердийн зар: 3-Zimmer-Altbauwohnung, 75 m², Balkon, EBK (суурилуулсан гал тогоо), Nähe U-Bahn, ab sofort frei. Товчлол: ZKB (өрөө, гал тогоо, ванн), WG (хамт амьдрах байр), NK (нэмэлт зардал).",
        ),
      ),
      text(
        bi("City life and planning", "Хотын амьдрал ба төлөвлөлт"),
        bi(
          "die Infrastruktur, der öffentliche Nahverkehr, die Verkehrsanbindung, der Ballungsraum, die Innenstadt, der Vorort, die Gentrifizierung, die Luftverschmutzung, die Grünfläche, die Wohnungsnot, der Leerstand. Opinion: Die Wohnungsnot in Großstädten nimmt zu. Die Politik muss mehr bezahlbaren Wohnraum schaffen. Das Leben auf dem Land ist ruhiger, bietet aber weniger Infrastruktur.",
          "die Infrastruktur (дэд бүтэц), der öffentliche Nahverkehr (нийтийн тээвэр), die Verkehrsanbindung (тээврийн холболт), der Ballungsraum (хүн ам төвлөрсөн бүс), die Innenstadt (хотын төв), der Vorort (захын хороолол), die Gentrifizierung (хотын шинэчлэлийн улмаас хямд орон сууцнаас хүн шахагдах үзэгдэл), die Luftverschmutzung (агаарын бохирдол), die Grünfläche (ногоон бүс), die Wohnungsnot (орон сууцны хомсдол), der Leerstand (хоосон байр). Санал: Die Wohnungsnot in Großstädten nimmt zu. (Том хотод орон сууцны хомсдол нэмэгдэж байна.) Die Politik muss mehr bezahlbaren Wohnraum schaffen. (Улс төр үнэ боломжийн орон сууц бий болгох ёстой.) Das Leben auf dem Land ist ruhiger, bietet aber weniger Infrastruktur. (Хөдөөгийн амьдрал тайван боловч дэд бүтэц бага.)",
        ),
      ),
    ],
    vocabulary: [
      w("die Kaltmiete", "ди кальтмиитэ", "base rent", "нэмэлтгүй түрээс"),
      w("die Nebenkosten", "ди нээбэнкостэн", "utilities, extra costs", "нэмэлт зардал"),
      w("die Kaution", "ди каутсьон", "deposit", "барьцаа мөнгө"),
      w("der Vermieter", "дэр фэрмиитэр", "landlord", "түрээслүүлэгч"),
      w("der Mietvertrag", "дэр миитфэртраак", "lease", "түрээсийн гэрээ"),
      w("die Wohnungsnot", "ди воонунгсноот", "housing shortage", "орон сууцны хомсдол"),
      w("die Gentrifizierung", "ди гэнтрифицииэрунг", "gentrification", "газрын үнэ өсч хүн шахагдах үзэгдэл"),
      w("bezahlbar", "бэцаальбаар", "affordable", "төлж чадахуйц"),
      w("der Leerstand", "дэр лээрштант", "vacancy", "хоосон байр"),
    ],
    examples: [
      ex("Die Warmmiete beträgt 950 Euro inklusive Nebenkosten.", "ди вармиитэ бэтрээгт нойнхундэрт фюнфциг ойро инклюзиивэ нээбэнкостэн", "Warmmiete нэмэлт зардлыг оруулаад 950 евро."),
      ex("Die Kaution muss innerhalb von zwei Wochen überwiesen werden.", "ди каутсьон мусс иннэрхальп фон цвай вохэн юбэрвизэн вэрдэн", "Барьцааг хоёр долоо хоногийн дотор шилжүүлэх ёстой."),
      ex("Wegen der Wohnungsnot sind WG-Zimmer sehr gefragt.", "вээгэн дэр воонунгсноот зинт вээ-гээ-цимэр зээр гэфраагт", "Орон сууцны хомсдлоос болж хамт амьдрах өрөөнд эрэлт өндөр."),
      ex("Die Politik muss bezahlbaren Wohnraum schaffen.", "ди политиик мусс бэцаальбаарэн воонраум шафэн", "Улс төр үнэ боломжийн орон сууц бий болгох ёстой."),
    ],
    quiz: quiz([
      q("q1", bi("The Kaltmiete is the rent ...", "Kaltmiete бол ... түрээс"), [bi("with all utilities", "бүх нэмэлт зардалтай"), bi("without utilities", "нэмэлт зардалгүй"), bi("per year", "жилийн")], 1),
      q("q2", bi("Kaution = ?", "Kaution = ?"), [bi("a deposit", "барьцаа"), bi("a fine", "торгууль"), bi("a monthly fee", "сарын хураамж"), bi("a contract", "гэрээ")], 0),
      q("q3", bi("EBK in an ad stands for ...", "Зар дахь EBK гэдэг нь ..."), [bi("Einbauküche", "Einbauküche"), bi("Einzelbad", "Einzelbad"), bi("Eigenbedarf", "Eigenbedarf")], 0),
      q("q4", bi("Which word means ‘affordable’?", "‘Төлж чадахуйц’ гэдэг аль нь вэ?"), [bi("bezahlbar", "bezahlbar"), bi("möbliert", "möbliert"), bi("sanierungsbedürftig", "sanierungsbedürftig")], 0),
    ]),
  },
);

const m4l5 = lesson(
  "b2-dialog-beim-vermieter",
  bi("Dialogue: viewing and renting a flat", "Харилцан яриа: байр үзэх, түрээслэх"),
  bi("A viewing with the landlord, using nominal style and genitive prepositions.", "Түрээслүүлэгчтэй байр үзэх, нэр үгийн хэв ба Genitiv угтвартай."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Read the dialogue", "Яриаг унш"),
        bi(
          "Vermieter: Die Wohnung liegt innerhalb der Innenstadt, aber trotz der zentralen Lage ist es ruhig.\nBayarmaa: Wie hoch ist die Warmmiete?\nVermieter: 850 Euro, inklusive Nebenkosten. Wegen der Renovierung im letzten Jahr ist die Miete etwas höher.\nBayarmaa: Und die Kaution?\nVermieter: Drei Kaltmieten, zahlbar innerhalb von 14 Tagen nach Unterzeichnung des Vertrags.\nBayarmaa: Ab wann kann ich einziehen?\nVermieter: Nach der Übergabe, also ab dem 1. Juni. Aufgrund der Hausordnung dürfen Haustiere nur mit Erlaubnis gehalten werden.\nBayarmaa: Das ist in Ordnung. Ich möchte die Wohnung nehmen.",
          "Түрээслүүлэгч: Байр хотын төвд оршдог боловч төв хэсэгт байгаа ч гэсэн тайван.\nБаярмаа: Warmmiete хэд вэ?\nТүрээслүүлэгч: Нэмэлт зардлыг оруулаад 850 евро. Өнгөрсөн жилийн засвараас болж түрээс бага зэрэг өндөр.\nБаярмаа: Барьцаа?\nТүрээслүүлэгч: Гурван Kaltmiete, гэрээнд гарын үсэг зурснаас хойш 14 хоногийн дотор төлнө.\nБаярмаа: Хэзээнээс нүүж орж болох вэ?\nТүрээслүүлэгч: Хүлээлгэн өгсний дараа, 6-р сарын 1-нээс. Байрны дүрмийн дагуу тэжээвэр амьтныг зөвшөөрөлтэйгөөр л тэжээнэ.\nБаярмаа: Зүгээр. Би энэ байрыг авмаар байна.",
        ),
      ),
      text(
        bi("Language notes", "Хэлний тайлбар"),
        bi(
          "Find the genitive prepositions: innerhalb der Innenstadt, trotz der Lage, wegen der Renovierung, innerhalb von 14 Tagen, aufgrund der Hausordnung. Find the nominalisations: Renovierung, Unterzeichnung, Übergabe, Erlaubnis. Rewrite two sentences in verbal style: Weil die Wohnung renoviert wurde, ist die Miete höher.",
          "Genitiv угтваруудыг ол: innerhalb der Innenstadt, trotz der Lage, wegen der Renovierung, innerhalb von 14 Tagen, aufgrund der Hausordnung. Нэр үгэн хэлбэрийг ол: Renovierung, Unterzeichnung, Übergabe, Erlaubnis. Хоёр өгүүлбэрийг үйл үгийн хэвээр дахин бич: Weil die Wohnung renoviert wurde, ist die Miete höher.",
        ),
      ),
    ],
    vocabulary: [
      w("die Lage", "ди лаагэ", "location", "байршил"),
      w("zentral", "цэнтраал", "central", "төвийн"),
      w("inklusive", "инклюзиивэ", "including", "оруулаад"),
      w("die Übergabe", "ди юберггаабэ", "handover", "хүлээлцэх"),
      w("die Erlaubnis", "ди эрлаубнис", "permission", "зөвшөөрөл"),
      w("das Haustier", "дас хаусттиир", "pet", "тэжээвэр амьтан"),
      w("einziehen", "айнцииэн", "to move in", "нүүж орох"),
      w("zahlbar", "цаальбаар", "payable", "төлөх боломжтой"),
    ],
    examples: [
      ex("Trotz der zentralen Lage ist es ruhig.", "троц дэр цэнтраалэн лаагэ ист эс руихих", "Төвд байрладаг ч гэсэн тайван."),
      ex("Die Kaution ist innerhalb von 14 Tagen zahlbar.", "ди каутсьон ист иннэрхальп фон фиирцээн таагэн цаальбаар", "Барьцааг 14 хоногийн дотор төлнө."),
      ex("Aufgrund der Hausordnung sind Haustiere erlaubnispflichtig.", "ауфгрунт дэр хаусордунг зинт хаусттиирэ эрлаубнисплихтих", "Байрны дүрмийн дагуу тэжээвэр амьтанд зөвшөөрөл хэрэгтэй."),
      ex("Ab wann kann ich einziehen?", "ап ван кан их айнцииэн", "Хэзээнээс нүүж орж болох вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("How high is the Warmmiete?", "Warmmiete хэд вэ?"), [bi("950 Euro", "950 евро"), bi("850 Euro", "850 евро"), bi("750 Euro", "750 евро")], 1),
      q("q2", bi("Innerhalb von ___ nach Vertragsunterzeichnung zahlt man die Kaution.", "Innerhalb von ___ nach Vertragsunterzeichnung zahlt man die Kaution."), [bi("14 Tagen", "14 Tagen"), bi("14 Monaten", "14 Monaten"), bi("14 Stunden", "14 Stunden")], 0),
      q("q3", bi("Haustiere dürfen nur ___ gehalten werden.", "Haustiere dürfen nur ___ gehalten werden."), [bi("kostenlos", "kostenlos"), bi("mit Erlaubnis", "mit Erlaubnis"), bi("im Sommer", "im Sommer")], 1),
      q("q4", bi("Which is a nominalisation of ‘übergeben’?", "‘übergeben’-ийн нэр үгэн хэлбэр аль нь вэ?"), [bi("die Übergabe", "die Übergabe"), bi("das Übergeben (only)", "das Übergeben (зөвхөн)"), bi("der Übergeber", "der Übergeber")], 0),
    ]),
  },
);

const module4 = mod(
  4,
  "stadt-und-wohnen",
  bi("City and housing", "Хот ба орон сууц"),
  bi("Nominalisation (Verbalstil ↔ Nominalstil) and prepositions with the genitive.", "Нэрлэсэн хэв (Verbalstil ↔ Nominalstil) ба Genitiv-тэй угтварууд."),
  [m4l1, m4l2, m4l3, m4l4, m4l5],
);

/* ───────────── Module 5: Money and consumption ───────────── */

const m5l1 = lesson(
  "b2-konzessive-konnektoren",
  bi("Concessive connectors", "Зөрчлийн холбоос үгс"),
  bi("obwohl, trotzdem, dennoch, zwar … aber, auch wenn.", "obwohl, trotzdem, dennoch, zwar … aber, auch wenn."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Subordinating and adverbial connectors", "Туслах холбоос ба дайвар холбоос"),
        bi(
          "A concession names an obstacle that does not stop the result.\n\nobwohl / obgleich / wenn auch / auch wenn + subordinate clause (verb at the end): Obwohl er wenig verdient, spart er jeden Monat.\ntrotzdem / dennoch / nichtsdestotrotz + main clause with inversion (verb in position 2 after the connector): Er verdient wenig. Trotzdem spart er jeden Monat.\nzwar … aber / allerdings: Er verdient zwar wenig, aber er spart trotzdem.\nPreposition: trotz + Gen.: Trotz seines geringen Einkommens spart er.\n\nauch wenn (even if, possible case) vs obwohl (even though, real fact): Auch wenn es teuer wäre, würde ich es kaufen. Obwohl es teuer ist, kaufe ich es.",
          "Зөрчил нь үр дүнг зогсоодоггүй саад бэрхшээлийг нэрлэнэ.\n\nobwohl / obgleich / wenn auch / auch wenn + туслах өгүүлбэр (үйл үг төгсгөлд): Obwohl er wenig verdient, spart er jeden Monat. (Бага цалинтай ч сар бүр хуримтлуулдаг.)\ntrotzdem / dennoch / nichtsdestotrotz + гол өгүүлбэр, дараа нь үйл үг 2-р байранд: Er verdient wenig. Trotzdem spart er jeden Monat.\nzwar … aber / allerdings: Er verdient zwar wenig, aber er spart trotzdem.\nУгтвар: trotz + Gen.: Trotz seines geringen Einkommens spart er.\n\nauch wenn (боломжит нөхцөлд, хэдийгээр … байсан ч) ба obwohl (бодит баримтад, хэдийгээр): Auch wenn es teuer wäre, würde ich es kaufen. (Үнэтэй ч би худалдаж авна.) Obwohl es teuer ist, kaufe ich es. (Үнэтэй боловч би худалдаж авч байна.)",
        ),
      ),
      text(
        bi("Style and common mistakes", "Хэв маяг ба түгээмэл алдаа"),
        bi(
          "Mistake 1: Obwohl er arbeitet viel, … (verb must be at the end). Mistake 2: Trotzdem er arbeitet viel (trotzdem is not a subordinating conjunction; use obwohl). Mistake 3: after obwohl do not use denn or aber in the main clause: Obwohl es regnet, gehen wir spazieren. (no aber.)\n\nFor finer shades: dennoch is more formal than trotzdem. Zwar … aber admits a point first: Das Auto ist zwar teuer, aber es ist zuverlässig.",
          "Алдаа 1: Obwohl er arbeitet viel, … (үйл үг төгсгөлд байх ёстой). Алдаа 2: Trotzdem er arbeitet viel (trotzdem туслах холбоос биш; obwohl хэрэглэ). Алдаа 3: obwohl-ийн дараа гол өгүүлбэрт denn, aber хэрэглэхгүй: Obwohl es regnet, gehen wir spazieren. (aber байхгүй.)\n\nНарийн ялгаа: dennoch нь trotzdem-оос илүү албан ёсны. Zwar … aber эхлээд нэг зүйлийг зөвшөөрнө: Das Auto ist zwar teuer, aber es ist zuverlässig. (Машин үнэтэй боловч найдвартай.)",
        ),
      ),
    ],
    vocabulary: [
      w("obwohl", "обвоол", "although", "хэдийгээр"),
      w("trotzdem", "тротцдээм", "nevertheless", "гэсэн хэдий ч"),
      w("dennoch", "дэннох", "yet, nevertheless", "ийм ч байтугай, гэвч"),
      w("zwar … aber", "цвар … аабэр", "admittedly … but", "хэдий … боловч"),
      w("das Einkommen", "дас айнкоммэн", "income", "орлого"),
      w("verdienen", "фэрдиинэн", "to earn", "орлого олох"),
      w("sparen", "шпаарэн", "to save", "хуримтлуулах, хэмнэх"),
      w("teuer", "тойэр", "expensive", "үнэтэй"),
    ],
    examples: [
      ex("Obwohl die Preise steigen, kaufen viele mehr.", "обвоол ди прайзэ штайгэн, кауфэн фиилэ мээр", "Үнэ өсч байгаа ч олон хүн илүү худалдаж авч байна."),
      ex("Er hat wenig Geld. Trotzdem lädt er uns ein.", "ээр хат вээниг гэльт. тротцдээм лээт ээр унс айн", "Тэр мөнгө багатай. Гэсэн ч биднийг урьж байна."),
      ex("Das Angebot ist zwar günstig, aber die Qualität ist schlecht.", "дас ангэбот ист цвар гюнстиг, аабэр ди квалитээт ист шлэхт", "Санал хямдхан боловч чанар муу."),
      ex("Auch wenn es regnet, gehen wir einkaufen.", "аух вэнн эс рээгнэт, гэээн вир айнкауфэн", "Бороо орсон ч бид дэлгүүр явна."),
    ],
    quiz: quiz([
      q("q1", bi("___ es regnet, gehen wir spazieren.", "___ es regnet, gehen wir spazieren."), [bi("Trotzdem", "Trotzdem"), bi("Obwohl", "Obwohl"), bi("Deshalb", "Deshalb")], 1),
      q("q2", bi("Es regnet. ___ gehen wir spazieren.", "Es regnet. ___ gehen wir spazieren."), [bi("Obwohl", "Obwohl"), bi("Trotzdem", "Trotzdem"), bi("Weil", "Weil"), bi("Sodass", "Sodass")], 1),
      q("q3", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("Obwohl er hat wenig Zeit, hilft er.", "Obwohl er hat wenig Zeit, hilft er."), bi("Obwohl er wenig Zeit hat, hilft er.", "Obwohl er wenig Zeit hat, hilft er."), bi("Trotzdem er wenig Zeit hat, hilft er.", "Trotzdem er wenig Zeit hat, hilft er.")], 1),
      q("q4", bi("Er ist ___ reich, aber nicht glücklich.", "Er ist ___ reich, aber nicht glücklich."), [bi("trotzdem", "trotzdem"), bi("zwar", "zwar"), bi("obwohl", "obwohl")], 1),
    ]),
  },
);

const m5l2 = lesson(
  "b2-konsekutive-konnektoren",
  bi("Consecutive connectors", "Үр дагаврын холбоос үгс"),
  bi("sodass, so … dass, folglich, deshalb, daher, somit.", "sodass, so … dass, folglich, deshalb, daher, somit."),
  {
    minutes: 21,
    blocks: [
      text(
        bi("Expressing result", "Үр дүнг илэрхийлэх"),
        bi(
          "sodass / so dass + subordinate clause: Die Preise sind gestiegen, sodass viele weniger kaufen.\nso + adjective/adverb + dass: Der Kredit ist so teuer, dass ich ihn nicht nehmen kann.\nso ein/e … dass, solch- …: Es war so ein hoher Betrag, dass wir zögerten.\nAdverbial connectors (main clause, verb in position 2): deshalb, deswegen, daher, darum, folglich, infolgedessen, somit, also, demnach: Die Preise sind gestiegen. Folglich kaufen viele weniger.\n\nComparison: weil gives the reason (Ich spare, weil ich ein Auto möchte); sodass gives the result (Ich spare, sodass ich bald ein Auto kaufen kann).",
          "sodass / so dass + туслах өгүүлбэр: Die Preise sind gestiegen, sodass viele weniger kaufen. (Үнэ өссөн тул олон хүн бага худалдаж авна.)\nso + тэмдэг нэр/дайвар + dass: Der Kredit ist so teuer, dass ich ihn nicht nehmen kann. (Зээл маш үнэтэй тул авч чадахгүй.)\nso ein/e … dass, solch- …: Es war so ein hoher Betrag, dass wir zögerten. (Дүн маш өндөр байсан тул бид эргэлзсэн.)\nДайвар холбоос (гол өгүүлбэр, үйл үг 2-р байранд): deshalb, deswegen, daher, darum, folglich, infolgedessen, somit, also, demnach: Die Preise sind gestiegen. Folglich kaufen viele weniger.\n\nХарьцуулалт: weil шалтгааныг өгнө (Ich spare, weil ich ein Auto möchte); sodass үр дүнг өгнө (Ich spare, sodass ich bald ein Auto kaufen kann).",
        ),
      ),
      text(
        bi("Register and nuance", "Хэв маяг ба өнгө аяс"),
        bi(
          "deshalb / deswegen / darum are neutral; daher is slightly formal; folglich, somit, demnach, infolgedessen sound written and logical (essays, reports). Deshalb can also point forward: Ich spare deshalb, weil …. Avoid putting the verb after the connector in main clause: Folglich kaufen viele … (not Folglich viele kaufen).\n\nUseful in essays: Daraus folgt, dass … / Das hat zur Folge, dass … / Das führt dazu, dass …",
          "deshalb / deswegen / darum нь төвийг сахисан; daher бага зэрэг албан ёсны; folglich, somit, demnach, infolgedessen нь бичгийн, логик өнгө аястай (эсээ, тайлан). Deshalb урагш ч заадаг: Ich spare deshalb, weil …. Гол өгүүлбэрт холбоосын дараа үйл үгийг 2-р байранд тавь: Folglich kaufen viele … (Folglich viele kaufen биш).\n\nЭсээнд хэрэгтэй: Daraus folgt, dass … (Эндээс … гэсэн дүгнэлт гарна) / Das hat zur Folge, dass … (Үүний үр дагавар нь …) / Das führt dazu, dass … (Энэ нь … -д хүргэнэ)",
        ),
      ),
    ],
    vocabulary: [
      w("sodass", "зоодас", "so that, with the result that", "тиймээс, үр дүнд нь"),
      w("folglich", "фолглих", "consequently", "иймээс, улмаар"),
      w("somit", "зомит", "thus", "ингэснээр"),
      w("demnach", "дэмнах", "accordingly", "үүний дагуу"),
      w("infolgedessen", "инфолгэдэссэн", "as a result", "үүний улмаас"),
      w("der Betrag", "дэр бэтраак", "amount", "дүн, мөнгөн дүн"),
      w("zögern", "цёёгэрн", "to hesitate", "эргэлзэх, удах"),
      w("die Folge", "ди фолгэ", "consequence", "үр дагавар"),
    ],
    examples: [
      ex("Die Mieten sind so hoch, dass viele wegziehen.", "ди миитэн зинт зоо хоох, дас фиилэ вэкцииэн", "Түрээс маш өндөр тул олон хүн нүүж байна."),
      ex("Er hat gespart, sodass er sich ein Auto leisten konnte.", "ээр хат гэшпаарт, зоодас ээр зих айн ауто лайстэн коннтэ", "Тэр хуримтлуулсны үр дүнд машин авах боломжтой болсон."),
      ex("Die Nachfrage sinkt. Folglich werden die Preise fallen.", "ди наахфраагэ зинкт. фолглих вэрдэн ди прайзэ фаллэн", "Эрэлт буурч байна. Иймээс үнэ унана."),
      ex("Das führt dazu, dass viele Kredite aufnehmen.", "дас фюрт дацу, дас фиилэ крэдииттэ ауфнээмэн", "Энэ нь олон хүнийг зээл авахад хүргэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Der Kredit ist so teuer, ___ ich ihn nicht nehme.", "Der Kredit ist so teuer, ___ ich ihn nicht nehme."), [bi("weil", "weil"), bi("dass", "dass"), bi("obwohl", "obwohl")], 1),
      q("q2", bi("Die Preise steigen. ___ kaufen weniger Leute.", "Die Preise steigen. ___ kaufen weniger Leute."), [bi("Folglich", "Folglich"), bi("Obwohl", "Obwohl"), bi("Zwar", "Zwar"), bi("Sodass", "Sodass")], 0),
      q("q3", bi("Which sentence gives a RESULT (not a reason)?", "Аль өгүүлбэр шалтгаан биш ҮР ДҮН өгч байна вэ?"), [bi("Ich spare, weil ich ein Auto will.", "Ich spare, weil ich ein Auto will."), bi("Ich spare, sodass ich bald ein Auto kaufen kann.", "Ich spare, sodass ich bald ein Auto kaufen kann."), bi("Ich will ein Auto, denn ich brauche es.", "Ich will ein Auto, denn ich brauche es.")], 1),
      q("q4", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("Folglich viele kaufen weniger.", "Folglich viele kaufen weniger."), bi("Folglich kaufen viele weniger.", "Folglich kaufen viele weniger."), bi("Folglich weniger kaufen viele.", "Folglich weniger kaufen viele.")], 1),
    ]),
  },
);

const m5l3 = lesson(
  "b2-je-desto",
  bi("je … desto / umso", "je … desto / umso"),
  bi("Proportional comparisons: the more … the more.", "Харьцангуй ойртуулсан харьцуулал: хичнээн … төчнөөн."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("Structure", "Бүтэц"),
        bi(
          "je + comparative … , desto / umso + comparative …\n\nJe mehr man verdient, desto mehr Steuern muss man zahlen.\nJe länger ich spare, umso größer wird mein Kapital.\n\nThe je-clause is a subordinate clause (verb at the end); the desto-clause is a main clause (verb in position 2 right after the comparative): Je teurer das Produkt ist, desto besser ist die Qualität. Both parts must contain a comparative. desto/umso is more common than je … je, which is colloquial: Je mehr, je besser.",
          "je + харьцуулсан зэрэг … , desto / umso + харьцуулсан зэрэг …\n\nJe mehr man verdient, desto mehr Steuern muss man zahlen. (Хичнээн их орлого олно, төчнөөн их татвар төлнө.)\nJe länger ich spare, umso größer wird mein Kapital. (Хичнээн удаан хуримтлуулна, төчнөөн хөрөнгө өснө.)\n\nje-өгүүлбэр нь туслах өгүүлбэр (үйл үг төгсгөлд); desto-өгүүлбэр нь гол өгүүлбэр (харьцуулсан зэргийн дараа үйл үг 2-р байранд): Je teurer das Produkt ist, desto besser ist die Qualität. Хоёр хэсэгт хоёуланд нь харьцуулсан зэрэг байх ёстой. Desto/umso нь ярианы je … je-ээс илүү түгээмэл: Je mehr, je besser. (Их байх тусмаа сайн.)",
        ),
      ),
      text(
        bi("Variants", "Хувилбарууд"),
        bi(
          "Sometimes only one part needs a clause: Je früher, desto besser. (short form) Je nach + Dat. is a different construction: je nach Einkommen (depending on income); Je nachdem, wie viel Geld man hat, … (depending on how much money one has). Do not confuse je … desto with je nachdem.",
          "Заримдаа хэсэг нь зөвхөн нэг үгтэй байж болно: Je früher, desto besser. (Хичнээн эрт, төчнөөн сайн.) Je nach + Dat. бол өөр бүтэц: je nach Einkommen (орлогоос хамаарч); Je nachdem, wie viel Geld man hat, … (хичнээн мөнгөтэй байхаас хамаарч, …). Je … desto-г je nachdem-тэй бүү андуур.",
        ),
      ),
      note(
        bi(
          "Comparative of adjectives: gut → besser, viel → mehr, gern → lieber, hoch → höher, teuer → teurer.",
          "Харьцуулсан зэрэг: gut → besser, viel → mehr, gern → lieber, hoch → höher, teuer → teurer.",
        ),
      ),
    ],
    vocabulary: [
      w("das Kapital", "дас капиталь", "capital", "хөрөнгө, капитал"),
      w("die Steuer", "ди штойэр", "tax", "татвар"),
      w("die Qualität", "ди квалитээт", "quality", "чанар"),
      w("je nachdem", "йээ нахдээм", "it depends", "хамаарна"),
      w("zunehmen", "цуунээмэн", "to increase", "нэмэгдэх"),
      w("abnehmen", "апнээмэн", "to decrease", "буурах"),
      w("sich leisten", "зих лайстэн", "to afford", "боломжтой байх, чадах"),
      w("der Wert", "дэр вэрт", "value", "үнэ цэнэ"),
    ],
    examples: [
      ex("Je mehr man verdient, desto höher sind die Steuern.", "йээ мээр ман фэрдиинт, дэсто хёёэр зинт ди штойэрн", "Хичнээн их орлого олно, төчнөөн татвар өндөр болно."),
      ex("Je länger ich darüber nachdenke, desto weniger kaufe ich.", "йээ лэнгэр их даррюүбэр нахдэнкэ, дэсто вээнигэр кауфэ их", "Үүний тухай удаан бодох тусам би бага худалдаж авдаг."),
      ex("Je früher du anfängst zu sparen, umso besser.", "йээ фрюүэр ду анфэнгст цу шпаарэн, умзо бэссэр", "Хичнээн эрт хуримтлуулж эхлэнэ, төчнөөн сайн."),
      ex("Je nach Einkommen sind die Beiträge unterschiedlich.", "йээ нах айнкоммэн зинт ди байтрээгэ унтэршииtлих", "Орлогоос хамаарч шимтгэл өөр өөр байна."),
    ],
    quiz: quiz([
      q("q1", bi("Je mehr ich spare, ___ mehr habe ich.", "Je mehr ich spare, ___ mehr habe ich."), [bi("so", "so"), bi("desto", "desto"), bi("dann", "dann")], 1),
      q("q2", bi("Je teurer ein Produkt ist, desto ___ ist oft die Qualität.", "Je teurer ein Produkt ist, desto ___ ist oft die Qualität."), [bi("gut", "gut"), bi("besser", "besser"), bi("am besten", "am besten"), bi("gutere", "gutere")], 1),
      q("q3", bi("Which sentence has the right word order?", "Аль өгүүлбэрийн үгийн дараалал зөв бэ?"), [bi("Je älter er wird, desto er wird weiser.", "Je älter er wird, desto er wird weiser."), bi("Je älter er wird, desto weiser wird er.", "Je älter er wird, desto weiser wird er."), bi("Je er älter wird, desto weiser wird er.", "Je er älter wird, desto weiser wird er.")], 1),
      q("q4", bi("“Je nach Einkommen” means ...", "“Je nach Einkommen” гэдэг нь ..."), [bi("the more income, the better", "орлого их байх тусам сайн"), bi("depending on income", "орлогоос хамаарч"), bi("without income", "орлогогүй")], 1),
    ]),
  },
);

const m5l4 = lesson(
  "b2-geld-und-konsum-wortschatz",
  bi("Money, banking and consumption", "Мөнгө, банк ба хэрэглээ"),
  bi("Accounts, credit, saving, shopping habits and consumer rights.", "Данс, зээл, хуримтлал, худалдан авалтын зуршил, хэрэглэгчийн эрх."),
  {
    minutes: 23,
    blocks: [
      text(
        bi("Money and banking", "Мөнгө ба банк"),
        bi(
          "das Girokonto (current account), das Sparkonto, die Überweisung, der Dauerauftrag (standing order), die Lastschrift (direct debit), die EC-Karte / Girocard, die Zinsen, der Kredit / das Darlehen, die Rate (instalment), die Schulden, die Schufa (credit rating), der Dispo (overdraft). Verbs: überweisen, abheben, einzahlen, abbuchen, sich verschulden, tilgen (to repay), anlegen (to invest), absichern.\n\nPhrases: Ich möchte ein Konto eröffnen. Wie hoch sind die Zinsen? Das Konto ist im Minus. Ich muss meine Schulden abbezahlen.",
          "das Girokonto (харилцах данс), das Sparkonto (хадгаламжийн данс), die Überweisung (шилжүүлэг), der Dauerauftrag (тогтмол шилжүүлэг), die Lastschrift (автоматаар дансаас хасалт), die EC-Karte / Girocard (банкны карт), die Zinsen (хүү), der Kredit / das Darlehen (зээл), die Rate (хэсэгчилсэн төлбөр), die Schulden (өр), die Schufa (зээлийн магадлал), der Dispo (дансны хэтрүүлэн зарцуулалт). Үйл үг: überweisen (шилжүүлэх), abheben (мөнгө авах), einzahlen (мөнгө хийх), abbuchen (дансаас хасах), sich verschulden (өрөнд орох), tilgen (өр төлөх), anlegen (хөрөнгө оруулах), absichern (баталгаажуулах).\n\nХэллэг: Ich möchte ein Konto eröffnen. (Данс нээмээр байна.) Wie hoch sind die Zinsen? (Хүү хэд вэ?) Das Konto ist im Minus. (Данс сөрөг дүнтэй.) Ich muss meine Schulden abbezahlen. (Өрөө төлөх ёстой.)",
        ),
      ),
      text(
        bi("Consumption and rights", "Хэрэглээ ба эрх"),
        bi(
          "der Konsum, der Verbraucher, die Werbung, der Impulskauf, nachhaltiger Konsum, die Wegwerfgesellschaft, das Sonderangebot, der Rabatt, die Garantie, die Gewährleistung, das Rückgaberecht (14 Tage bei Online-Käufen), reklamieren, umtauschen, zurückgeben. Opinion: Viele Menschen kaufen Dinge, die sie nicht brauchen. Nachhaltige Produkte sind oft teurer, dafür aber langlebiger.",
          "der Konsum (хэрэглээ), der Verbraucher (хэрэглэгч), die Werbung (сурталчилгаа), der Impulskauf (санамсаргүй худалдан авалт), nachhaltiger Konsum (тогтвортой хэрэглээ), die Wegwerfgesellschaft (хаяж хэрэглэдэг нийгэм), das Sonderangebot (урамшуулал), der Rabatt (хөнгөлөлт), die Garantie (баталгаат хугацаа), die Gewährleistung (хууль ёсны баталгаа), das Rückgaberecht (онлайн худалдан авалтад 14 хоногийн буцаах эрх), reklamieren (гомдол гаргах), umtauschen (солих), zurückgeben (буцаах). Санал: Viele Menschen kaufen Dinge, die sie nicht brauchen. (Олон хүн хэрэггүй зүйл худалдаж авдаг.) Nachhaltige Produkte sind oft teurer, dafür aber langlebiger. (Тогтвортой бүтээгдэхүүн ихэвчлэн үнэтэй боловч бат бөх.)",
        ),
      ),
    ],
    vocabulary: [
      w("das Girokonto", "дас жиирокономто", "current account", "харилцах данс"),
      w("die Überweisung", "ди юбэрвайзунг", "bank transfer", "шилжүүлэг"),
      w("die Zinsen", "ди цинзэн", "interest", "хүү"),
      w("der Kredit", "дэр крэдиит", "loan", "зээл"),
      w("die Schulden", "ди шульдэн", "debts", "өр"),
      w("tilgen", "тильгэн", "to repay", "өр төлөх"),
      w("der Verbraucher", "дэр фэрбраухэр", "consumer", "хэрэглэгч"),
      w("der Rabatt", "дэр рабат", "discount", "хөнгөлөлт"),
      w("reklamieren", "рэкламиирэн", "to complain (about goods)", "гомдол гаргах, чанарын гомдол"),
      w("nachhaltig", "нахххальтих", "sustainable", "тогтвортой"),
    ],
    examples: [
      ex("Ich möchte bitte 200 Euro vom Girokonto abheben.", "их мёхтэ битэ цвай хундэрт ойро фом жиирокононто апхээбэн", "Харилцах данснаас 200 евро авмаар байна."),
      ex("Die Zinsen für den Kredit sind in diesem Jahr gestiegen.", "ди цинзэн фюр дээн крэдиит зинт ин диизэм яар гэштиигэн", "Энэ жил зээлийн хүү өссөн."),
      ex("Online gekaufte Waren können innerhalb von 14 Tagen zurückgegeben werden.", "онлайн гэкауфтэ ваарэн кённэн иннэрхальп фон фиирцээн таагэн цурюкгэгээбэн вэрдэн", "Онлайнаар авсан барааг 14 хоногийн дотор буцааж болно."),
      ex("Viele Verbraucher achten heute auf nachhaltige Produkte.", "фиилэ фэрбраухэр ахтэн хойтэ ауф нахххальтигэ продуктэ", "Өнөөдөр олон хэрэглэгч тогтвортой бүтээгдэхүүнд анхаардаг."),
    ],
    quiz: quiz([
      q("q1", bi("Ein Dauerauftrag ist ...", "Dauerauftrag бол ..."), [bi("a loan", "зээл"), bi("a regular automatic transfer", "тогтмол автомат шилжүүлэг"), bi("a discount", "хөнгөлөлт")], 1),
      q("q2", bi("Schulden ___ = to repay debts", "Schulden ___ = өр төлөх"), [bi("anlegen", "anlegen"), bi("tilgen", "tilgen"), bi("abheben", "abheben"), bi("einzahlen", "einzahlen")], 1),
      q("q3", bi("How long is the typical online return period?", "Онлайн худалдан авалтын буцаах хугацаа хэд вэ?"), [bi("14 days", "14 хоног"), bi("1 year", "1 жил"), bi("48 hours", "48 цаг")], 0),
      q("q4", bi("“Nachhaltiger Konsum” means ...", "“Nachhaltiger Konsum” гэдэг нь ..."), [bi("buying as much as possible", "аль болох их худалдан авах"), bi("sustainable consumption", "тогтвортой хэрэглээ"), bi("online shopping only", "зөвхөн онлайн худалдаа")], 1),
    ]),
  },
);

const m5l5 = lesson(
  "b2-dialog-konsum-und-sparen",
  bi("Dialogue: to save or to spend?", "Харилцан яриа: хуримтлуулах уу, зарцуулах уу?"),
  bi("Two colleagues discuss money habits with concessive and consecutive connectors.", "Хоёр хамт олон мөнгөний зуршлаа ярьж, зөрчил, үр дагаврын холбоос хэрэглэнэ."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Read the dialogue", "Яриаг унш"),
        bi(
          "Jonas: Ich habe mir gestern wieder ein neues Handy gekauft, obwohl mein altes noch funktioniert.\nMia: Wirklich? Ich versuche zu sparen, auch wenn es schwerfällt. Je weniger ich ausgebe, desto ruhiger schlafe ich.\nJonas: Du hast zwar recht, aber ich gönne mir gern etwas. Die Preise sind so hoch, dass ich oft Ratenzahlung nutze.\nMia: Folglich zahlst du Zinsen. Das ist trotzdem teurer als Sparen.\nJonas: Stimmt. Vielleicht sollte ich einen Dauerauftrag einrichten, sodass jeden Monat etwas auf das Sparkonto geht.\nMia: Genau! Je früher du anfängst, desto besser.",
          "Jonas: Өчигдөр хуучин утас маань ажиллаж байгаа ч дахин шинэ утас авлаа.\nMia: Үнэхээр үү? Би хэцүү ч гэсэн хуримтлуулахыг хичээдэг. Хичнээн бага зарцуулна, төчнөөн тайван унтдаг.\nJonas: Чиний зөв хэдий ч би өөртөө зарим зүйл бэлэглэх дуртай. Үнэ маш өндөр тул би ихэвчлэн хэсэгчилсэн төлбөр ашигладаг.\nMia: Иймээс чи хүү төлдөг. Энэ нь хуримтлуулахаас үнэтэй шүү.\nJonas: Тийм. Сар бүр хадгаламжийн данс руу ямар нэг зүйл орохоор тогтмол шилжүүлэг тохируулах хэрэгтэй юм байна.\nMia: Яг тийм! Хичнээн эрт эхлэнэ, төчнөөн сайн.",
        ),
      ),
      text(
        bi("Language notes", "Хэлний тайлбар"),
        bi(
          "Find: obwohl (concessive subordinate), auch wenn, zwar … aber, trotzdem (concession in main clause), folglich (result), sodass (result), so … dass, je … desto. Exercise: connect the pairs with the right connector. 1) Er verdient viel. Er spart nichts. 2) Die Miete ist hoch. Er zieht um. 3) Je ... desto: mehr arbeiten / mehr verdienen.",
          "Ол: obwohl (туслах зөрчлийн), auch wenn, zwar … aber, trotzdem (гол өгүүлбэр дэх зөрчил), folglich (үр дүн), sodass (үр дүн), so … dass, je … desto. Дасгал: өгүүлбэрүүдийг тохирох холбоосоор холбо. 1) Er verdient viel. Er spart nichts. 2) Die Miete ist hoch. Er zieht um. 3) Je … desto: mehr arbeiten / mehr verdienen.",
        ),
      ),
    ],
    vocabulary: [
      w("ausgeben", "аусгээбэн", "to spend", "зарцуулах"),
      w("sich etwas gönnen", "зих этвас гёнэн", "to treat oneself", "өөртөө бэлэглэх"),
      w("die Ratenzahlung", "ди раатэнцаалунг", "instalment payment", "хэсэгчилсэн төлбөр"),
      w("einrichten", "айнрихтэн", "to set up", "тохируулах"),
      w("schwerfallen", "швээрфаллэн", "to be difficult", "хэцүү байх"),
      w("das Sparkonto", "дас шпааркононто", "savings account", "хадгаламжийн данс"),
      w("recht haben", "рэхт хаабэн", "to be right", "зөв байх"),
      w("funktionieren", "функциониирэн", "to work", "ажиллах"),
    ],
    examples: [
      ex("Obwohl mein Handy noch funktioniert, will ich ein neues.", "обвоол майн хэнди нох функциониирт, вил их айн нойэс", "Утас маань ажиллаж байгаа ч шинэ нэгийг авмаар байна."),
      ex("Er verdient viel. Trotzdem spart er nichts.", "ээр фэрдиинт фииль. тротцдээм шпаарт ээр нихтс", "Тэр их орлоготой. Гэсэн ч юу ч хуримтлуулдаггүй."),
      ex("Die Preise sind so hoch, dass ich Ratenzahlung nutze.", "ди прайзэ зинт зоо хоох, дас их раатэнцаалунг нутцэ", "Үнэ маш өндөр тул би хэсэгчилсэн төлбөр ашигладаг."),
      ex("Je früher du sparst, desto besser.", "йээ фрюүэр ду шпаарст, дэсто бэссэр", "Хичнээн эрт хуримтлуулна, төчнөөн сайн."),
    ],
    quiz: quiz([
      q("q1", bi("Why did Jonas buy a new phone?", "Jonas яагаад шинэ утас авсан бэ?"), [bi("his old one was broken", "хуучин нь эвдэрсэн"), bi("he treats himself though the old one works", "хуучин нь ажиллаж байгаа ч өөртөө бэлэглэсэн"), bi("it was a gift", "бэлэг байсан")], 1),
      q("q2", bi("“Je früher du anfängst, desto besser” expresses ...", "“Je früher du anfängst, desto besser” нь ..."), [bi("a proportional relation", "харьцангуй хамаарал"), bi("a condition only", "зөвхөн нөхцөл"), bi("a contrast", "эсрэг тэсрэг")], 0),
      q("q3", bi("Mia says paying interest is ...", "Mia хүү төлөх нь ... гэж хэлсэн"), [bi("cheaper than saving", "хуримтлуулахаас хямд"), bi("more expensive than saving", "хуримтлуулахаас үнэтэй"), bi("impossible", "боломжгүй")], 1),
      q("q4", bi("Jonas wants a Dauerauftrag so that ...", "Jonas Dauerauftrag-ийг ... гэж хүсч байна"), [bi("money goes to savings monthly", "сар бүр мөнгө хадгаламж руу орох"), bi("he can buy more phones", "илүү олон утас авах"), bi("the bank gives a discount", "банк хөнгөлөлт өгөх")], 0),
    ]),
  },
);

const module5 = mod(
  5,
  "geld-und-konsum",
  bi("Money and consumption", "Мөнгө ба хэрэглээ"),
  bi("Concessive and consecutive connectors (obwohl, trotzdem, sodass, folglich) and je … desto.", "Зөрчил ба үр дагаврын холбоос (obwohl, trotzdem, sodass, folglich) ба je … desto."),
  [m5l1, m5l2, m5l3, m5l4, m5l5],
);

export const germanB2Part1: Module[] = [module1, module2, module3, module4, module5];

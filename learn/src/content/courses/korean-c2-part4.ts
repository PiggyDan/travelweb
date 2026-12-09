import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Korean — C2 (Mastery), modules 7–8, for Mongolian speakers. DRAFT until reviewed by a Korean teacher. Reading = Mongolian Cyrillic guide.
   The joint statement in module 7 is invented for practice. */

/* ───────────── Module 7: Diplomacy and formal occasions ───────────── */

const m7 = [
  L(
    "kc2-diplomatic-language",
    ["Diplomatic language: saying a lot by saying little", "Дипломат хэл: бага хэлж их утга илэрхийлэх"],
    ["Decode the careful phrases of statements, briefings and talks.", "Мэдэгдэл, мэдээлэл, хэлэлцээний болгоомжтой хэллэгийг тайлах."],
    25,
    [
      T(
        "A scale of displeasure",
        "Дургүйцлийн шатлал",
        "Diplomats rarely say “we are angry”. Instead, the choice of phrase shows the level:\n• 주시하고 있다 — we are watching closely (mild).\n• 우려를 표명하다 — to express concern.\n• 깊은 우려를 표명하다 — to express deep concern.\n• 유감을 표명하다 — to express regret (often a soft criticism or a half-apology).\n• 강력히 규탄하다 — to strongly condemn (very strong).\n• 대사를 초치하다 — to summon the ambassador (an action, not just words).\nPositive scale: 건설적인 대화 (constructive talks, = no agreement yet), 원칙적 합의 (agreement in principle, = details unresolved), 실질적 협력 (substantive cooperation), 전략적 동반자 관계 (strategic partnership).",
        "Дипломатууд «бид уурлаж байна» гэж бараг хэлдэггүй. Харин хэллэгийн сонголт түвшинг харуулна:\n• 주시하고 있다 — анхааралтай ажиглаж байна (зөөлөн).\n• 우려를 표명하다 — санаа зовнилоо илэрхийлэх.\n• 깊은 우려를 표명하다 — гүн санаа зовнилоо илэрхийлэх.\n• 유감을 표명하다 — харамсаж буйгаа илэрхийлэх (ихэвчлэн зөөлөн шүүмжлэл эсвэл хагас уучлалт).\n• 강력히 규탄하다 — хатуу буруушаах (маш хүчтэй).\n• 대사를 초치하다 — элчин сайдыг дуудах (үг биш үйлдэл).\nЭерэг шатлал: 건설적인 대화 (бүтээлч яриа, = тохиролцоо хараахан алга), 원칙적 합의 (зарчмын тохиролцоо, = нарийн зүйл шийдэгдээгүй), 실질적 협력 (бодит хамтын ажиллагаа), 전략적 동반자 관계 (стратегийн түншлэл).",
      ),
      T(
        "Reading between the lines",
        "Мөр хооронд унших",
        "• 솔직하고 진지한 대화를 나누었다 (we had frank and serious talks) often means strong disagreement.\n• 상호 관심사에 대해 의견을 교환했다 (exchanged views on matters of mutual interest) = nothing concrete was decided.\n• 긴밀히 소통하기로 했다 (agreed to communicate closely) = the issue remains open.\n• 적절한 시기에 (at an appropriate time) = not now, maybe never.\nKorea and Mongolia upgraded their relations to a 전략적 동반자 관계 in 2021 — a phrase you will see in every official visit report.",
        "• 솔직하고 진지한 대화를 나누었다 (илэн далангүй, нухацтай ярилцав) нь ихэвчлэн хүчтэй санал зөрөлдөөнийг илэрхийлнэ.\n• 상호 관심사에 대해 의견을 교환했다 (харилцан сонирхсон асуудлаар санал солилцов) = тодорхой юу ч шийдээгүй.\n• 긴밀히 소통하기로 했다 (нягт харилцахаар тохиров) = асуудал нээлттэй хэвээр.\n• 적절한 시기에 (тохиромжтой үед) = одоо биш, магадгүй хэзээ ч үгүй.\nСолонгос, Монгол 2021 онд харилцаагаа 전략적 동반자 관계 (стратегийн түншлэл) болгон дээшлүүлсэн — албан айлчлалын мэдээ бүрт энэ хэллэгийг харна.",
      ),
      N("Mongolian diplomatic language works the same way: «санал солилцов», «харилцан ойлголцол», «гүнээ харамсаж байна».", "Монгол дипломат хэл ч адилхан: «санал солилцов», «харилцан ойлголцол», «гүнээ харамсаж байна»."),
    ],
    [
      ["표명하다", "пхёмёнхада", "to express officially", "албан ёсоор илэрхийлэх"],
      ["규탄하다", "кютханхада", "to condemn", "буруушаах"],
      ["초치하다", "чхочхихада", "to summon (a diplomat)", "дуудах (дипломатыг)"],
      ["원칙적 합의", "вончхикчжок хаби", "agreement in principle", "зарчмын тохиролцоо"],
      ["상호", "санхо", "mutual", "харилцан"],
      ["전략적 동반자", "чоллякчжок тонбанджа", "strategic partner", "стратегийн түнш"],
    ],
    [
      ["정부는 이번 사태에 대해 깊은 우려를 표명했다.", "чонбунын ибон сатхэе тэхэ кипхын урёрыль пхёмёнхэтта", "Засгийн газар энэ үйл явдалд гүн санаа зовнилоо илэрхийлэв."],
      ["양국은 상호 관심사에 대해 의견을 교환했다.", "янгугын санхо кванщимсае тэхэ ыйгёныль кёхванхэтта", "Хоёр улс харилцан сонирхсон асуудлаар санал солилцов."],
      ["한국과 몽골은 전략적 동반자 관계로 격상되었다.", "ханъгукква монгорын чоллякчжок тонбанджа квангеро кёксандвеотта", "Солонгос, Монголын харилцаа стратегийн түншлэл болж дээшилсэн."],
    ],
    [
      ["Which is the strongest reaction?", "Аль нь хамгийн хүчтэй хариу үйлдэл вэ?", ["강력히 규탄하다", "주시하고 있다", "우려를 표명하다", "의견을 교환하다"], 0],
      ["원칙적 합의 usually means…", "원칙적 합의 ихэвчлэн юу гэсэн утгатай вэ?", ["agreement in principle, details unresolved", "a final signed treaty", "total disagreement", "a cancelled meeting"], 0],
      ["솔직하고 진지한 대화 often hints at…", "솔직하고 진지한 대화 ихэвчлэн юуг сануулдаг вэ?", ["strong disagreement", "a party", "full agreement", "a holiday"], 0],
      ["When did Korea and Mongolia become strategic partners?", "Солонгос, Монгол хэзээ стратегийн түнш болсон бэ?", ["2021", "1990", "1950", "2004"], 0],
    ],
  ),
  L(
    "kc2-ceremonial-speech",
    ["Congratulatory speeches (축사)", "Баярын үг (축사)"],
    ["Write and deliver a speech for an opening, a graduation or an anniversary.", "Нээлт, төгсөлт, ойн баярт зориулсан үг бичиж, хэлэх."],
    25,
    [
      T(
        "The structure of a 축사",
        "축사-ийн бүтэц",
        "1. Address: 존경하는 내외 귀빈 여러분 (Distinguished guests from home and abroad), 사랑하는 졸업생 여러분.\n2. Greeting and thanks: 오늘 이렇게 뜻깊은 자리에 함께하게 되어 매우 기쁘게 생각합니다.\n3. Congratulation: …을/를 진심으로 축하드립니다.\n4. Looking back: 지난 30년 동안 …(으)로 성장해 왔습니다.\n5. Message or wish for the future: 앞으로도 …기를 기원합니다 / 바랍니다.\n6. Closing thanks: 다시 한번 축하드리며, 여러분의 앞날에 무궁한 발전이 있기를 기원합니다. 감사합니다.",
        "1. Хандалт: 존경하는 내외 귀빈 여러분 (Эрхэм хүндэт дотоод, гадаадын зочид оо), 사랑하는 졸업생 여러분.\n2. Мэндчилгээ, талархал: 오늘 이렇게 뜻깊은 자리에 함께하게 되어 매우 기쁘게 생각합니다 (Өнөөдөр ийм утга учиртай арга хэмжээнд оролцож байгаадаа баяртай байна).\n3. Баяр хүргэх: …을/를 진심으로 축하드립니다.\n4. Эргэн харах: 지난 30년 동안 …(으)로 성장해 왔습니다.\n5. Ирээдүйн ерөөл: 앞으로도 …기를 기원합니다 / 바랍니다.\n6. Төгсгөлийн талархал: 다시 한번 축하드리며, 여러분의 앞날에 무궁한 발전이 있기를 기원합니다. 감사합니다 (Дахин баяр хүргэж, та бүхний ирээдүйд хязгааргүй хөгжил хүсье. Баярлалаа).",
      ),
      T(
        "Style tips",
        "Хэв маягийн зөвлөгөө",
        "• Use -(으)며 to join long sentences smoothly: 축하드리며, 감사드리며.\n• 뜻깊다 (meaningful), 뜻깊은 자리 (a meaningful occasion), 무궁한 발전 (boundless development), 건승 (continued success), 영광 (honour): 이 자리에 서게 되어 영광입니다.\n• A quotation or proverb in the middle adds depth: 천 리 길도 한 걸음부터라는 말처럼…\n• Keep it short: 3–5 minutes. Koreans appreciate a speaker who ends before the audience gets tired (축사는 짧을수록 좋다 is a common joke).",
        "• Урт өгүүлбэрийг -(으)며-ээр зөөлөн холбо: 축하드리며, 감사드리며.\n• 뜻깊다 (утга учиртай), 뜻깊은 자리 (утга учиртай арга хэмжээ), 무궁한 발전 (хязгааргүй хөгжил), 건승 (амжилт), 영광 (нэр төр): 이 자리에 서게 되어 영광입니다 (Энэ индэрт зогсож байгаадаа нэр төрийн хэрэг гэж бодож байна).\n• Дунд нь ишлэл, зүйр үг оруулбал гүнзгий болно: 천 리 길도 한 걸음부터라는 말처럼… (Мянган бээрийн зам нэг алхмаас эхэлдэгчлэн…)\n• Товч байлга: 3–5 минут. Солонгосчууд сонсогчид ядрахаас өмнө дуусгадаг илтгэгчийг үнэлдэг («축사는 짧을수록 좋다» гэдэг түгээмэл онигоо).",
      ),
      N("Mongolian speeches use very similar formulas: «Эрхэм хүндэт зочид оо», «…-д өндөр амжилт хүсье», «Өнөөдрийн энэ өдөр…».", "Монгол илтгэл ч маш төстэй тогтсон хэллэгтэй: «Эрхэм хүндэт зочид оо», «…-д өндөр амжилт хүсье», «Өнөөдрийн энэ өдөр…»."),
    ],
    [
      ["축사", "чхукса", "congratulatory speech", "баярын үг"],
      ["내외 귀빈", "нэве квибин", "distinguished guests (home and abroad)", "дотоод, гадаадын эрхэм зочид"],
      ["뜻깊다", "ттыткипта", "to be meaningful", "утга учиртай"],
      ["기원하다", "кивонхада", "to wish, to pray for", "ерөөх"],
      ["무궁하다", "мугунхада", "to be boundless", "хязгааргүй"],
      ["영광", "ёнгван", "honour", "нэр төр"],
    ],
    [
      ["존경하는 내외 귀빈 여러분, 반갑습니다.", "чонгёнханын нэве квибин ёробун, пангапсымнида", "Эрхэм хүндэт дотоод, гадаадын зочид оо, сайн байцгаана уу."],
      ["오늘 이렇게 뜻깊은 자리에 함께하게 되어 영광입니다.", "оныль ирокхе ттыткипхын чарие хамккехаге твео ёнгванимнида", "Өнөөдөр ийм утга учиртай арга хэмжээнд оролцож байгаа нь нэр төрийн хэрэг."],
      ["여러분의 앞날에 무궁한 발전이 있기를 기원합니다.", "ёрообуне аннале мугунхан пальчжони иккирыль кивонхамнида", "Та бүхний ирээдүйд хязгааргүй хөгжил хүсье."],
    ],
    [
      ["Which address opens a formal speech?", "Аль хандалт албан үгийг нээдэг вэ?", ["존경하는 내외 귀빈 여러분", "야, 다들", "안녕, 친구들", "여보세요"], 0],
      ["-기를 기원합니다 expresses…", "-기를 기원합니다 юуг илэрхийлэх вэ?", ["a wish for the future", "a complaint", "a past event", "a question"], 0],
      ["영광입니다 means…", "영광입니다 гэдэг нь…", ["it is an honour", "it is a light", "it is a movie", "it is a mistake"], 0],
      ["How long should a 축사 be?", "축사 хэр урт байх ёстой вэ?", ["short, 3–5 minutes", "at least one hour", "exactly 10 seconds", "as long as possible"], 0],
    ],
  ),
  L(
    "kc2-toasts-and-drinking",
    ["Toasts and drinking etiquette (건배사)", "Хундага өргөх үг ба архины ёс (건배사)"],
    ["Propose a toast at a dinner and follow Korean drinking manners.", "Оройн зоогт хундага өргөх үг хэлж, солонгос архины ёсыг дагах."],
    25,
    [
      T(
        "Proposing a toast",
        "Хундага өргөх",
        "At company dinners, the senior person often asks someone to give a 건배사:\n• 건배 제의를 하겠습니다 (I'd like to propose a toast).\n• Short speech: 올 한 해 모두 고생 많으셨습니다. 내년에도 우리 팀의 건강과 발전을 위하여!\n• Everyone answers: 위하여! (For…!) or 건배! (Cheers!)\nPopular acronym toasts: the speaker says the first part, everyone shouts the second:\n• 진달래 — 진하고 달콤한 내일을 위하여 (for a rich and sweet tomorrow).\n• 당신멋져 — 당당하게, 신나게, 멋지게, 져주며 살자.\n• 우리는! — 하나다!\nA good 건배사 is under 30 seconds and includes everyone.",
        "Компанийн оройн зоогт ахмад хүн ихэвчлэн хэн нэгнээс 건배사 хэлэхийг хүсдэг:\n• 건배 제의를 하겠습니다 (Хундага өргөхийг санал болгоё).\n• Богино үг: 올 한 해 모두 고생 많으셨습니다. 내년에도 우리 팀의 건강과 발전을 위하여! (Энэ жил бүгд их зүтгэлээ. Ирэх жил ч манай багийн эрүүл мэнд, хөгжлийн төлөө!)\n• Бүгд хариулна: 위하여! (Төлөө!) эсвэл 건배! (Эрүүл мэндийн төлөө!)\nТүгээмэл товчлол-ерөөл: илтгэгч эхний хэсгийг хэлж, бүгд хоёр дахийг хашгирна:\n• 진달래 — 진하고 달콤한 내일을 위하여 (баялаг, амтлаг маргаашийн төлөө).\n• 당신멋져 — 당당하게, 신나게, 멋지게, 져주며 살자 (бахтай, хөгжилтэй, гоё, бусдад тавьж өгч амьдаръя).\n• 우리는! — 하나다! (Бид! — Нэг!)\nСайн 건배사 30 секундээс богино, бүх хүнийг хамардаг.",
      ),
      T(
        "Etiquette",
        "Ёс заншил",
        "• Pour and receive with two hands (or one hand supporting the other wrist) when the other person is senior.\n• Turn your head slightly away from elders when you drink.\n• Don't pour your own drink; fill others' glasses when they are empty, and they will fill yours.\n• You may refuse politely: 저는 술을 잘 못 마셔서 음료수로 하겠습니다. Since around 2018 pressure to drink (술 강요) is increasingly seen as 갑질 and many companies have “no forced drinking” rules.\n• 1차, 2차, 3차 = first, second, third round (venue). It's fine to leave after 1차: 내일 일찍 일정이 있어서 먼저 일어나 보겠습니다.",
        "• Ахмад хүнд хундага хийх, авахдаа хоёр гараар (эсвэл нэг гараараа нөгөө бугуйгаа тулж) хий.\n• Ахмадын өмнө уухдаа толгойгоо бага зэрэг хажуу тийш эргүүл.\n• Өөрийн хундагыг өөрөө бүү дүүргэ; бусдын хундага хоосорвол дүүргэ, тэд ч таныхыг дүүргэнэ.\n• Эелдгээр татгалзаж болно: 저는 술을 잘 못 마셔서 음료수로 하겠습니다 (Би архи сайн уудаггүй тул ундаагаар өргөе). 2018 оноос хойш архи шахах (술 강요)-ыг улам их 갑질 гэж үзэх болсон бөгөөд олон компани «албадан уулгахгүй» журамтай.\n• 1차, 2차, 3차 = эхний, хоёр, гурав дахь газар. 1차-ийн дараа явах нь зүгээр: 내일 일찍 일정이 있어서 먼저 일어나 보겠습니다 (Маргааш эрт ажилтай тул түрүүлж явъя).",
      ),
      N("Mongolian toasting traditions (ерөөл, хүндэтгэлийн хундага) are rich too — Korean colleagues are often delighted if you explain one at a dinner.", "Монголын хундага өргөх уламжлал (ерөөл, хүндэтгэлийн хундага) ч баялаг — оройн зоог дээр нэгийг тайлбарлавал солонгос хамт олон ихэд баярладаг."),
    ],
    [
      ["건배사", "конбэса", "toast speech", "хундага өргөх үг"],
      ["제의하다", "чеыйхада", "to propose", "санал болгох"],
      ["위하여", "вихаё", "for… (toast)", "…-ын төлөө"],
      ["음료수", "ымнёсу", "soft drink", "ундаа"],
      ["강요", "канъё", "coercion, forcing", "албадлага"],
      ["먼저 일어나다", "монджо иронада", "to leave first (politely)", "түрүүлж явах"],
    ],
    [
      ["제가 건배 제의를 하겠습니다. 우리 팀의 발전을 위하여!", "чега конбэ чеыйрыль хагессымнида. ури тхиме пальчжоныль вихаё", "Би хундага өргөхийг санал болгоё. Манай багийн хөгжлийн төлөө!"],
      ["저는 술을 잘 못 마셔서 음료수로 하겠습니다.", "чонын сурыль чаль мот машёсо ымнёсуро хагессымнида", "Би архи сайн уудаггүй тул ундаагаар өргөе."],
      ["내일 일찍 일정이 있어서 먼저 일어나 보겠습니다.", "нэиль ильччик ильчжони иссосо монджо ирона погессымнида", "Маргааш эрт ажилтай тул түрүүлж явъя."],
    ],
    [
      ["After 건배 제의, everyone usually shouts…", "건배 제의-ийн дараа бүгд ихэвчлэн юу гэж хашгирдаг вэ?", ["위하여!", "안녕히 계세요!", "죄송합니다!", "주세요!"], 0],
      ["How should you receive a drink from a senior?", "Ахмадаас хундага хэрхэн авах вэ?", ["with two hands", "with one hand in your pocket", "without looking", "standing on a chair"], 0],
      ["How do you politely refuse alcohol?", "Архинаас хэрхэн эелдгээр татгалзах вэ?", ["저는 술을 잘 못 마셔서 음료수로 하겠습니다", "싫어요", "안 마셔!", "왜요?"], 0],
      ["진달래 as a toast stands for…", "Хундага өргөхөд 진달래 юуны товчлол вэ?", ["진하고 달콤한 내일을 위하여", "a flower shop", "Kim Sowol's poem", "a type of soju"], 0],
    ],
  ),
  L(
    "kc2-weddings-funerals",
    ["Weddings and funerals: words for life's big moments", "Хурим ба оршуулга: амьдралын чухал үеийн үгс"],
    ["Say the right thing at a wedding hall and a funeral hall.", "Хуримын ордон, оршуулгын танхимд зөв үг хэлэх."],
    25,
    [
      T(
        "Weddings",
        "Хурим",
        "• 축의금 — wedding gift money, in a white envelope, given at the reception desk. Odd numbers of 10,000-won notes (30,000, 50,000) are traditional; 100,000 for close people.\n• To the couple: 결혼 축하드립니다. 행복하게 사세요. / 두 분 백년해로하세요 (May you grow old together for a hundred years).\n• To parents: 경사를 축하드립니다 (Congratulations on the happy occasion).\n• 청첩장 = wedding invitation. 하객 = wedding guest. 신랑 / 신부 = groom / bride. 주례 = officiant. 폐백 = traditional ceremony greeting the groom's family.",
        "• 축의금 — хуримын бэлэг мөнгө, цагаан дугтуйнд хийж хүлээн авалтын ширээнд өгнө. 10 мянган вонтын тэгш бус тоо (30,000, 50,000) уламжлалт; ойрын хүнд 100,000.\n• Хосод: 결혼 축하드립니다. 행복하게 사세요. / 두 분 백년해로하세요 (Зуун наслан хамт хөгшрөөрэй).\n• Эцэг эхэд: 경사를 축하드립니다 (Баяр ёслолын өдөр баяр хүргэе).\n• 청첩장 = хуримын урилга. 하객 = хуримын зочин. 신랑 / 신부 = хүргэн / бэр. 주례 = ёслол удирдагч. 폐백 = хүргэний гэр бүлд мэндлэх уламжлалт ёслол.",
      ),
      T(
        "Funerals",
        "Оршуулга",
        "Korean funerals take place over three days at a 장례식장 (funeral hall attached to a hospital).\n• Wear dark clothes. Bow twice to the portrait (or offer a flower), then bow once to the 상주 (chief mourner).\n• Words: 삼가 고인의 명복을 빕니다 (I pray for the peace of the deceased). Keep it short; often silence and a bow are enough. 얼마나 상심이 크십니까 (How great your sorrow must be).\n• 부의금 / 조의금 — condolence money in a white envelope marked 부의 (賻儀).\n• Avoid: asking for details about the cause of death, saying 안녕하세요 cheerfully, or wishing anyone well (잘 지내세요) as you leave.\n• Online: R.I.P. or 삼가 고인의 명복을 빕니다; ㅠㅠ would be inappropriate.",
        "Солонгос оршуулга 장례식장 (эмнэлэгт харьяалагдах оршуулгын танхим)-д гурван өдөр үргэлжилнэ.\n• Бараан хувцас өмс. Хөрөг рүү хоёр удаа ёсолж (эсвэл цэцэг өргөж), дараа нь 상주 (гашуудлын гол хүн)-д нэг удаа ёсол.\n• Үг: 삼가 고인의 명복을 빕니다 (Талийгаачийн сүнс амар амгалан байхыг хүсье). Товч байлга; ихэвчлэн чимээгүй ёслох хангалттай. 얼마나 상심이 크십니까 (Та их гашуудаж байгаа даа).\n• 부의금 / 조의금 — 부의 (賻儀) гэж бичсэн цагаан дугтуйтай эмгэнэлийн мөнгө.\n• Зайлсхий: нас барсан шалтгааныг нарийвчлан асуух, 안녕하세요 гэж хөгжилтэй мэндлэх, гарахдаа сайн сайхныг хүсэх (잘 지내세요).\n• Онлайнд: R.I.P. эсвэл 삼가 고인의 명복을 빕니다; ㅠㅠ зохимжгүй.",
      ),
      N("Mongolian customs differ (e.g. funeral timing and white/blue khadag), but the principle is the same: few words, sincere respect.", "Монгол ёс заншил өөр (оршуулгын хугацаа, цагаан/хөх хадаг гэх мэт), гэхдээ зарчим нь ижил: цөөн үг, чин сэтгэлийн хүндэтгэл."),
    ],
    [
      ["축의금", "чхугыйгым", "wedding gift money", "хуримын бэлэг мөнгө"],
      ["백년해로", "пэннёнхэро", "growing old together", "зуун наслан хамт хөгшрөх"],
      ["장례식장", "чанъресикчжан", "funeral hall", "оршуулгын танхим"],
      ["상주", "санджу", "chief mourner", "гашуудлын гол хүн"],
      ["명복", "мёнбок", "happiness in the afterlife", "хойд насны амар амгалан"],
      ["부의금", "пуыйгым", "condolence money", "эмгэнэлийн мөнгө"],
    ],
    [
      ["두 분 결혼 축하드리고 백년해로하세요.", "ту пун кёрхон чхукхадыриго пэннёнхэрохасеё", "Хоёуланд тань гэрлэлтийн баяр хүргэе, зуун наслан хамт хөгшрөөрэй."],
      ["삼가 고인의 명복을 빕니다.", "самга коине мёнбогыль пимнида", "Талийгаачийн сүнс амар амгалан байхыг хүсье."],
      ["얼마나 상심이 크십니까.", "ольмана сансими кхыщимникка", "Та их гашуудаж байгаа даа."],
    ],
    [
      ["What do you say at a funeral hall?", "Оршуулгын танхимд юу хэлэх вэ?", ["삼가 고인의 명복을 빕니다", "결혼 축하드립니다", "생일 축하해요", "잘 지내세요!"], 0],
      ["축의금 is given at…", "축의금-ийг хаана өгдөг вэ?", ["a wedding", "a funeral", "a job interview", "a hospital check-up"], 0],
      ["Who is the 상주?", "상주 гэж хэн бэ?", ["the chief mourner", "the priest", "the bride", "the doctor"], 0],
      ["Which is inappropriate at a funeral?", "Оршуулгад аль нь зохимжгүй вэ?", ["asking for details of the cause of death", "a quiet bow", "dark clothes", "a white envelope"], 0],
    ],
  ),
  L(
    "kc2-reading-joint-statement",
    ["Reading: a Korea–Mongolia joint statement (practice text)", "Уншлага: Солонгос–Монголын хамтарсан мэдэгдэл (дасгалын бичвэр)"],
    ["Read an invented joint statement and decode what was and wasn't agreed.", "Зохиомол хамтарсан мэдэгдлийг уншиж, юу тохиролцсон, юу тохиролцоогүйг тайлах."],
    30,
    [
      T(
        "Text (invented for practice)",
        "Бичвэр (дасгалд зориулж зохиосон)",
        "대한민국과 몽골 공동성명 (연습용)\n\n1. 양국 정상은 수교 이래 양국 관계가 정치, 경제, 문화 등 각 분야에서 괄목할 만한 발전을 이루어 왔음을 높이 평가하고, 전략적 동반자 관계를 더욱 심화하기로 하였다.\n2. 양측은 희토류 등 핵심 광물 공급망 협력의 중요성에 공감하고, 관련 공동 연구를 추진하는 데 원칙적으로 합의하였다.\n3. 양측은 몽골 내 사막화 방지와 미세먼지 저감을 위한 협력을 지속하기로 하였으며, 이를 위해 ‘한-몽 그린벨트’ 사업의 성과를 바탕으로 후속 사업을 검토하기로 하였다.\n4. 몽골 측은 몽골 국민의 비자 발급 절차 간소화를 요청하였으며, 한국 측은 이에 대해 긍정적으로 검토하겠다고 밝혔다.\n5. 양측은 한반도 및 동북아 정세에 관하여 의견을 교환하였다.",
        "Бүгд Найрамдах Солонгос Улс, Монгол Улсын хамтарсан мэдэгдэл (дасгалын)\n\n1. Хоёр улсын тэргүүнүүд дипломат харилцаа тогтоосноос хойш хоёр улсын харилцаа улс төр, эдийн засаг, соёл зэрэг салбар бүрт гайхамшигтай хөгжилд хүрснийг өндрөөр үнэлж, стратегийн түншлэлийг улам гүнзгийрүүлэхээр тохиров.\n2. Хоёр тал газрын ховор элемент зэрэг чухал эрдсийн нийлүүлэлтийн сүлжээний хамтын ажиллагааны ач холбогдлыг хүлээн зөвшөөрч, холбогдох хамтарсан судалгааг явуулахаар зарчмын хувьд тохиролцов.\n3. Хоёр тал Монгол дахь цөлжилтөөс сэргийлэх, нарийн ширхэгт тоосыг бууруулах хамтын ажиллагааг үргэлжлүүлэхээр тохирч, үүний тулд «Солонгос–Монголын ногоон бүс» төслийн үр дүнд тулгуурлан дараагийн төслийг авч үзэхээр болов.\n4. Монголын тал Монгол Улсын иргэдэд виз олгох журмыг хялбаршуулахыг хүссэн бөгөөд Солонгосын тал үүнийг эерэгээр авч үзнэ гэж мэдэгдэв.\n5. Хоёр тал Солонгосын хойг болон Зүүн хойд Азийн нөхцөл байдлын талаар санал солилцов.",
      ),
      N("Decode it: 원칙적으로 합의 (agreed in principle), 검토하기로 (will consider), 긍정적으로 검토 (will consider positively), 의견을 교환 (exchanged views — nothing decided). The 그린벨트 project with Mongolia is real (2007–2016); the rest of this text is invented.", "Тайлж үз: 원칙적으로 합의 (зарчмын хувьд тохиров), 검토하기로 (авч үзнэ), 긍정적으로 검토 (эерэгээр авч үзнэ), 의견을 교환 (санал солилцов — юу ч шийдээгүй). Монголтой хийсэн «Ногоон хэрэм» төсөл бодит (2007–2016); энэ бичвэрийн бусад хэсэг зохиомол."),
    ],
    [
      ["공동성명", "конъдонсонмён", "joint statement", "хамтарсан мэдэгдэл"],
      ["괄목할 만하다", "кваль-мокхаль манхада", "to be remarkable", "гайхамшигтай"],
      ["심화하다", "щимхвахада", "to deepen", "гүнзгийрүүлэх"],
      ["공급망", "конгымман", "supply chain", "нийлүүлэлтийн сүлжээ"],
      ["간소화", "кансохва", "simplification", "хялбаршуулалт"],
      ["정세", "чонсе", "situation (political)", "нөхцөл байдал"],
    ],
    [
      ["양국 관계는 괄목할 만한 발전을 이루어 왔다.", "янгук квангенын кваль-мокхаль манхан пальчжоныль ируо ватта", "Хоёр улсын харилцаа гайхамшигтай хөгжилд хүрсээр ирсэн."],
      ["양측은 공동 연구를 추진하는 데 원칙적으로 합의하였다.", "янчхыгын конъдон ёнгурыль чхуджинханын те вончхикчжогыро хабихаёотта", "Хоёр тал хамтарсан судалгаа явуулахаар зарчмын хувьд тохиров."],
      ["한국 측은 이에 대해 긍정적으로 검토하겠다고 밝혔다.", "ханъгук чхыгын иэ тэхэ кынчжончжогыро комтхохагеттаго пальккхётта", "Солонгосын тал үүнийг эерэгээр авч үзнэ гэж мэдэгдэв."],
    ],
    [
      ["Which point was only agreed 'in principle'?", "Аль заалтыг зөвхөн «зарчмын хувьд» тохиролцсон бэ?", ["joint research on critical minerals", "deepening the strategic partnership", "visa simplification", "the regional situation"], 0],
      ["What did Korea say about visas?", "Солонгос визийн талаар юу гэсэн бэ?", ["it will consider it positively (not yet decided)", "visas are abolished", "it refused", "nothing"], 0],
      ["What does point 5 really tell us?", "5-р заалт бидэнд үнэндээ юу хэлж байна вэ?", ["views were exchanged, nothing decided", "a war started", "a treaty was signed", "trade doubled"], 0],
      ["Which part of the text is real?", "Бичвэрийн аль хэсэг бодит вэ?", ["the Green Belt project (2007–2016)", "the whole statement", "the visa decision", "none of it"], 0],
    ],
  ),
];

/* ───────────── Module 8: History and culture ───────────── */

const m8 = [
  L(
    "kc2-confucian-values",
    ["Confucian values in modern Korea", "Орчин үеийн Солонгос дахь Күнзийн үнэт зүйлс"],
    ["Discuss 효, 예, 장유유서, 제사 and how they are changing.", "효, 예, 장유유서, 제사 болон тэдгээр хэрхэн өөрчлөгдөж байгааг хэлэлцэх."],
    25,
    [
      T(
        "Core values",
        "Гол үнэт зүйлс",
        "The Joseon dynasty (1392–1910) made Neo-Confucianism (성리학) the state ideology. Its values still shape everyday life:\n• 효 (孝) — filial piety: caring for and respecting parents.\n• 예 (禮) — propriety, manners; the root of the honorific system.\n• 장유유서 (長幼有序) — order between old and young: the reason Koreans ask each other's age.\n• 충 (忠) — loyalty to the state or the group.\n• 제사 (祭祀) — ancestral rites on death anniversaries and at 설날 and 추석 (차례).\n• 족보 (族譜) — family genealogy books; surnames have 본관 (clan origin), e.g. 김해 김씨.",
        "Чосон улс (1392–1910) неоконфуцизмыг (성리학) төрийн үзэл суртал болгосон. Түүний үнэт зүйлс өдөр тутмын амьдралыг одоо ч тодорхойлдог:\n• 효 (孝) — ачлал: эцэг эхээ асран хүндлэх.\n• 예 (禮) — ёс, зан төрх; хүндэтгэлийн тогтолцооны үндэс.\n• 장유유서 (長幼有序) — ахмад, залуугийн дэг журам: солонгосчууд бие биеийнхээ насыг асуудгийн шалтгаан.\n• 충 (忠) — улс, бүлэгтээ үнэнч байх.\n• 제사 (祭祀) — нас барсан өдөр болон 설날, 추석 (차례)-д өвөг дээдэст тахилга өргөх.\n• 족보 (族譜) — угийн бичиг; овог бүр 본관 (овгийн гарал)-тай, ж: 김해 김씨.",
      ),
      T(
        "Change and debate",
        "Өөрчлөлт ба маргаан",
        "Modern Korea is renegotiating these values:\n• 제사 is simplified or skipped by many families; the burden on women (명절 증후군, holiday stress syndrome) is openly criticised.\n• 장유유서 is challenged in workplaces that want flat cultures (C1 module 2).\n• The 호주제 (male family-head system) was abolished in 2008.\n• Yet 효 remains strong: adult children still support parents financially (용돈) and visit at holidays.\nUseful frame for essays: 전통을 계승하되 시대에 맞게 변화시켜야 한다 (We should inherit tradition but adapt it to the times). -되 = “but / while” in formal writing.",
        "Орчин үеийн Солонгос эдгээр үнэт зүйлийг шинээр тохиролцож байна:\n• Олон гэр бүл 제사-г хялбаршуулж эсвэл алгасдаг; эмэгтэйчүүдэд ногдох ачаалал (명절 증후군, баярын стрессийн хам шинж) ил шүүмжлэгддэг.\n• Тэгш соёл хүсдэг ажлын байранд 장유유서 сорилтод орж байна (C1-ийн 2-р модуль).\n• 호주제 (эрэгтэй өрхийн тэргүүний тогтолцоо) 2008 онд хүчингүй болсон.\n• Гэвч 효 хүчтэй хэвээр: насанд хүрсэн хүүхдүүд эцэг эхдээ мөнгөн дэмжлэг (용돈) өгч, баяраар очдог.\nЭсээнд хэрэгтэй хүрээ: 전통을 계승하되 시대에 맞게 변화시켜야 한다 (Уламжлалаа өвлөх боловч цаг үедээ тохируулан өөрчлөх ёстой). -되 = албан бичигт «…боловч».",
      ),
      N("Mongolian culture shares 효-like values (ах захаа хүндлэх, эцэг эхээ асрах) but without the Confucian ritual system — a great comparison topic for an essay.", "Монгол соёл 효-тэй төстэй үнэт зүйлсийг (ах захаа хүндлэх, эцэг эхээ асрах) хуваалцдаг ч Күнзийн зан үйлийн тогтолцоогүй — эсээнд харьцуулах сайхан сэдэв."),
    ],
    [
      ["효", "хё", "filial piety", "ачлал"],
      ["장유유서", "чанъюёсо", "order between old and young", "ахмад залуугийн дэг"],
      ["제사", "чеса", "ancestral rite", "өвөг дээдсийн тахилга"],
      ["족보", "чокпо", "genealogy book", "угийн бичиг"],
      ["계승하다", "кесынхада", "to inherit, to carry on", "өвлөх"],
      ["명절 증후군", "мёнджоль чынхугун", "holiday stress syndrome", "баярын стрессийн хам шинж"],
    ],
    [
      ["한국 사람들이 나이를 묻는 것은 장유유서 문화와 관련이 있다.", "ханъгук сарамдыри наирыль мунын косын чанъюёсо мунхвава кваллёни итта", "Солонгосчууд нас асуудаг нь ахмад залуугийн дэгийн соёлтой холбоотой."],
      ["요즘은 제사를 간소하게 지내는 가정이 늘고 있다.", "ёджымын чесарыль кансохаге чинэнын каджони ныльго итта", "Сүүлийн үед тахилгаа хялбаршуулан хийдэг гэр бүл нэмэгдэж байна."],
      ["전통을 계승하되 시대에 맞게 변화시켜야 한다.", "чонтхоныль кесынхадве щидэе макке пёнхвашикхёя ханда", "Уламжлалаа өвлөх боловч цаг үедээ тохируулан өөрчлөх ёстой."],
    ],
    [
      ["Why do Koreans often ask each other's age?", "Солонгосчууд яагаад бие биеийнхээ насыг асуудаг вэ?", ["because of 장유유서", "for insurance", "it's a law", "to sell products"], 0],
      ["What was abolished in 2008?", "2008 онд юуг хүчингүй болгосон бэ?", ["the 호주제 family-head system", "제사", "설날", "honorifics"], 0],
      ["명절 증후군 refers to…", "명절 증후군 юуг хэлдэг вэ?", ["stress around holidays", "a holiday food", "a disease from travel", "a festival dance"], 0],
      ["-되 in 계승하되 means…", "계승하되-ийн -되 нь…", ["but / while (formal)", "because", "if", "then"], 0],
    ],
  ),
  L(
    "kc2-cultural-keywords",
    ["Cultural keywords: 정, 눈치, 흥, 체면", "Соёлын түлхүүр үгс: 정, 눈치, 흥, 체면"],
    ["Explain untranslatable Korean concepts and use them naturally.", "Орчуулахад бэрх солонгос ойлголтыг тайлбарлаж, байгалийн жамаар хэрэглэх."],
    25,
    [
      T(
        "Four words",
        "Дөрвөн үг",
        "• 정 (情) — affection and attachment that grows through time spent together, even with people you don't especially like: 미운 정 고운 정 (both annoying and sweet attachment). 정이 들다 = to grow attached; 정을 떼다 = to detach oneself. The snack brand 초코파이 famously sells itself with 정.\n• 눈치 — the skill of reading the room and others' unspoken feelings: 눈치가 빠르다 (quick to read the mood), 눈치가 없다 (clueless), 눈치를 보다 (to watch others' reactions anxiously).\n• 흥 (興) — joyful excitement, the urge to sing and dance: 흥이 나다, 흥이 많은 민족 (a people full of 흥).\n• 체면 (體面) — face, social dignity: 체면을 세우다 (save face), 체면이 깎이다 (lose face).",
        "• 정 (情) — хамт өнгөрөөсөн цаг хугацаагаар ургадаг энэрэл, холбоо, тийм ч дуртай биш хүнтэй ч: 미운 정 고운 정 (уурлам ч, хайрлам ч холбоо). 정이 들다 = дасан хайрлах; 정을 떼다 = сэтгэлээ салгах. 초코파이 амттаны брэнд өөрийгөө 정-ээр сурталчилдгаараа алдартай.\n• 눈치 — уур амьсгал, бусдын хэлээгүй мэдрэмжийг унших чадвар: 눈치가 빠르다 (хурдан мэдэрдэг), 눈치가 없다 (мэдрэмжгүй), 눈치를 보다 (бусдын хариу үйлдлийг түгшин ажиглах).\n• 흥 (興) — баяр баясгалант хөөр, дуулж бүжиглэх хүсэл: 흥이 나다, 흥이 많은 민족 (хөөр ихтэй ард түмэн).\n• 체면 (體面) — нүүр царай, нийгмийн нэр хүнд: 체면을 세우다 (нүүрээ аврах), 체면이 깎이다 (нүүр алдах).",
      ),
      T(
        "Using them in context",
        "Агуулгад хэрэглэх",
        "• 같이 산 지 10년이 되니 미운 정 고운 정이 다 들었다.\n• 회의 분위기가 안 좋아서 눈치껏 조용히 있었다 (I read the room and kept quiet). -껏 = as much as possible with: 눈치껏, 힘껏, 정성껏.\n• 노래방에 가니 다들 흥이 나서 새벽까지 놀았다.\n• 체면 때문에 도와 달라는 말을 못 했다.\nIn essays, these words let you explain Korean society from the inside: 한국인의 집단주의는 ‘눈치’와 ‘체면’ 문화와 깊이 연결되어 있다.",
        "• 같이 산 지 10년이 되니 미운 정 고운 정이 다 들었다 (Хамт амьдраад 10 жил болохоор уурлам ч, хайрлам ч холбоо бий болжээ).\n• 회의 분위기가 안 좋아서 눈치껏 조용히 있었다 (Хурлын уур амьсгал муу байсан тул нөхцөл байдлыг мэдэрч чимээгүй байлаа). -껏 = чадах хэрээрээ: 눈치껏, 힘껏, 정성껏.\n• 노래방에 가니 다들 흥이 나서 새벽까지 놀았다.\n• 체면 때문에 도와 달라는 말을 못 했다 (Нүүрээ бодож тусламж гуйж чадсангүй).\nЭсээнд эдгээр үг Солонгосын нийгмийг дотроос нь тайлбарлах боломж өгнө: 한국인의 집단주의는 ‘눈치’와 ‘체면’ 문화와 깊이 연결되어 있다.",
      ),
      N("Mongolian has close cousins: 체면 ≈ «нүүр царай, нэр хүнд», 눈치 ≈ «нүд үзэх, юм мэдрэх», 정 ≈ «сэтгэл, дотно холбоо».", "Монголд ойр дүйцэл бий: 체면 ≈ «нүүр царай, нэр хүнд», 눈치 ≈ «нүд үзэх, юм мэдрэх», 정 ≈ «сэтгэл, дотно холбоо»."),
    ],
    [
      ["정이 들다", "чони тылда", "to grow attached", "дасан хайрлах"],
      ["눈치", "нунчхи", "sensing others' feelings", "юм мэдрэх чадвар"],
      ["흥", "хын", "joyful excitement", "хөөр баясал"],
      ["체면", "чхемён", "face, dignity", "нүүр царай, нэр хүнд"],
      ["눈치껏", "нунчхиккот", "tactfully, reading the room", "нөхцөл байдлыг мэдэрч"],
      ["집단주의", "чиптанджуый", "collectivism", "хамтын үзэл"],
    ],
    [
      ["같이 산 지 10년이 되니 미운 정 고운 정이 다 들었다.", "качхи сан чи симнёни твени миун чон коун чони та тыротта", "Хамт амьдраад 10 жил болохоор уурлам ч, хайрлам ч холбоо бий болжээ."],
      ["회의 분위기가 안 좋아서 눈치껏 조용히 있었다.", "хвеыйе пунвигига ан чоасо нунчхиккот чоёнхи иссотта", "Хурлын уур амьсгал муу байсан тул мэдэрч чимээгүй байлаа."],
      ["체면 때문에 도와 달라는 말을 못 했다.", "чхемён ттэмуне това таллянын марыль мот хэтта", "Нүүрээ бодож тусламж гуйж чадсангүй."],
    ],
    [
      ["정이 들다 means…", "정이 들다 гэдэг нь…", ["to grow attached over time", "to fall in love at first sight", "to be angry", "to forget"], 0],
      ["Someone who can't read the room is…", "Нөхцөл байдлыг мэдэрч чаддаггүй хүнийг юу гэдэг вэ?", ["눈치가 없다", "흥이 많다", "정이 많다", "체면이 서다"], 0],
      ["체면이 깎이다 means…", "체면이 깎이다 гэдэг нь…", ["to lose face", "to cut hair", "to save money", "to gain weight"], 0],
      ["-껏 in 힘껏 means…", "힘껏-ийн -껏 нь…", ["as much as one can", "without", "after", "only"], 0],
    ],
  ),
  L(
    "kc2-religion-shamanism",
    ["Buddhism and shamanism in Korea", "Солонгос дахь буддизм ба бөө мөргөл"],
    ["Talk about temples, templestay, 무속 and the parallels with Mongolia.", "Сүм хийд, templestay, 무속, Монголтой ижил төстэй талын тухай ярих."],
    25,
    [
      T(
        "Buddhism",
        "Буддизм",
        "Buddhism arrived in Korea in the 4th century and was the state religion of Goryeo; Joseon suppressed it, and many temples moved to the mountains. Today about 15% of Koreans are Buddhist, and many non-Buddhists visit temples.\n• 사찰 / 절 (temple), 스님 (monk), 불상 (Buddha statue), 108배 (108 bows), 연등 (lotus lantern) at 부처님 오신 날 (Buddha's Birthday, a public holiday).\n• 템플스테이 — staying at a temple to experience monastic life: 새벽 예불 (dawn service), 발우공양 (formal monastic meal, leaving nothing), 참선 (meditation).\nThe Mongolian and Korean Buddhist traditions differ (Tibetan vs Seon/Zen), but both survived periods of suppression.",
        "Буддизм Солонгост IV зуунд ирж, Горёогийн төрийн шашин байв; Чосон түүнийг хавчиж, олон сүм ууланд нүүсэн. Өнөөдөр солонгосчуудын 15 орчим хувь буддист бөгөөд буддист бус олон хүн сүм хийдээр зочилдог.\n• 사찰 / 절 (сүм), 스님 (лам), 불상 (бурхны шүтээн), 108배 (108 мөргөл), 부처님 오신 날 (Бурхан багшийн мэндэлсэн өдөр, нийтийн амралт)-д 연등 (бадам дэнлүү).\n• 템플스테이 — лам хуврагийн амьдралыг мэдрэхээр сүмд хонох: 새벽 예불 (үүрийн ном), 발우공양 (юу ч үлдээхгүй албан ёсны хоол), 참선 (бясалгал).\nМонгол, Солонгосын буддын уламжлал өөр (Төвд ба Сон/Зэн) ч хоёулаа хавчлагын үеийг даван туулсан.",
      ),
      T(
        "Shamanism (무속)",
        "Бөө мөргөл (무속)",
        "Korean shamanism is older than Buddhism. A 무당 (shaman, usually a woman) performs a 굿 (ritual with music, dance and offerings) to heal, bring luck or comfort the dead. Many Koreans, even non-believers, visit fortune-tellers (점집) before weddings, exams or the new year; 사주 (four pillars of destiny) and 궁합 (marital compatibility) are popular.\nThe word 무당 is often compared with Mongolian удган (female shaman). Scholars also link the tree and stone-pile shrines (서낭당) with Mongolian овоо. Present these links carefully: …와/과 유사하다는 연구가 있다 (there is research suggesting it is similar to…).",
        "Солонгосын бөө мөргөл буддизмаас эртний. 무당 (бөө, ихэвчлэн эмэгтэй) эмчлэх, аз авчрах, нас барагсдыг тайвшруулахын тулд 굿 (хөгжим, бүжиг, тахилгатай зан үйл) хийдэг. Олон солонгос хүн, итгэдэггүй хүмүүс ч гэсэн хурим, шалгалт, шинэ жилийн өмнө мэргэчид (점집) хандаж, 사주 (заяаны дөрвөн тулгуур), 궁합 (гэрлэлтийн тохироо) түгээмэл.\n무당 гэдэг үгийг монгол удгантай ихэвчлэн харьцуулдаг. Эрдэмтэд мод, чулуун овоолго бүхий тахилын газрыг (서낭당) монгол овоотой холбодог. Эдгээр холбоог болгоомжтой илэрхийл: …와/과 유사하다는 연구가 있다 (…-тай төстэй гэсэн судалгаа бий).",
      ),
      N("Discussion: Compare 서낭당 and 오보 (овоо) — walking around them, adding a stone, making a wish. Why might two cultures share such a custom?", "Хэлэлцүүлэг: 서낭당 ба овоог харьцуул — тойрон алхах, чулуу нэмэх, хүсэл шивнэх. Хоёр соёл яагаад ийм заншил хуваалцдаг байж болох вэ?"),
    ],
    [
      ["사찰", "сачхаль", "Buddhist temple", "сүм хийд"],
      ["스님", "сыним", "Buddhist monk", "лам"],
      ["참선", "чхамсон", "Seon meditation", "бясалгал"],
      ["무당", "мудан", "shaman", "бөө, удган"],
      ["굿", "кут", "shamanic ritual", "бөөгийн зан үйл"],
      ["점집", "чомчжип", "fortune-teller's house", "мэргэчийн газар"],
      ["서낭당", "сонандан", "village guardian shrine", "тахилын газар (овоотой төстэй)"],
    ],
    [
      ["주말에 템플스테이를 하며 참선을 체험했다.", "чумаре тхемпхыльсытхеирыль хамё чхамсоныль чхехомхэтта", "Амралтын өдөр templestay хийж бясалгалыг мэдэрсэн."],
      ["결혼 전에 궁합을 보러 점집에 가는 사람도 있다.", "кёрхон чоне кунъхабыль поро чомчжибе канын сарамдо итта", "Гэрлэхээсээ өмнө тохироо үзүүлэхээр мэргэчид очдог хүн ч бий."],
      ["서낭당은 몽골의 오보와 유사하다는 연구가 있다.", "сонанданъын монголе обова юсаханын ёнгуга итта", "Сонандан нь Монголын овоотой төстэй гэсэн судалгаа бий."],
    ],
    [
      ["Under which dynasty was Buddhism the state religion?", "Аль улсын үед буддизм төрийн шашин байсан бэ?", ["Goryeo", "Joseon", "modern Korea", "none"], 0],
      ["What is 발우공양?", "발우공양 гэж юу вэ?", ["a formal monastic meal", "a lantern festival", "a shamanic dance", "a fortune-telling book"], 0],
      ["무당 is often compared with Mongolian…", "무당-г монголын юутай харьцуулдаг вэ?", ["удган", "лам", "хаан", "малчин"], 0],
      ["How should a debated cultural link be presented?", "Маргаантай соёлын холбоог хэрхэн илэрхийлэх вэ?", ["…와 유사하다는 연구가 있다", "…와 완전히 같다", "…는 거짓이다", "…일 수 없다"], 0],
    ],
  ),
  L(
    "kc2-modern-history",
    ["Modern Korean history in brief", "Солонгосын орчин үеийн түүх товчоор"],
    ["Talk accurately about 1945, the Korean War, growth, democratisation and the IMF crisis.", "1945 он, Солонгосын дайн, өсөлт, ардчилал, ОУВС-ийн хямралын тухай зөв ярих."],
    30,
    [
      T(
        "Key events",
        "Гол үйл явдлууд",
        "• 1910–1945: 일제 강점기 (Japanese colonial rule).\n• 1945. 8. 15: 광복 (liberation), then division at the 38th parallel.\n• 1948: two separate governments.\n• 1950–1953: 6·25 전쟁 (the Korean War), ended by an armistice (정전 협정), not a peace treaty.\n• 1960s–1990s: 한강의 기적 (the Miracle on the Han River): rapid industrialisation, exports, and long working hours.\n• 1987: 6월 민주 항쟁 (June Democratic Struggle) → direct presidential elections.\n• 1988: Seoul Olympics.\n• 1997: IMF 외환 위기 (Asian financial crisis): citizens donated gold in the 금 모으기 운동 to help repay debt.\n• 2000s–: 한류 (the Korean Wave), democracy and peaceful transfers of power.",
        "• 1910–1945: 일제 강점기 (Японы колоничлол).\n• 1945. 8. 15: 광복 (чөлөөлөлт), дараа нь 38-р өргөрөгөөр хуваагдал.\n• 1948: хоёр тусдаа засгийн газар.\n• 1950–1953: 6·25 전쟁 (Солонгосын дайн), энхийн гэрээ биш, гал зогсоох хэлэлцээрээр (정전 협정) дууссан.\n• 1960–1990-ээд: 한강의 기적 (Хан мөрний гайхамшиг): хурдацтай аж үйлдвэржилт, экспорт, урт ажлын цаг.\n• 1987: 6월 민주 항쟁 (6-р сарын ардчиллын тэмцэл) → ерөнхийлөгчийн шууд сонгууль.\n• 1988: Сөүлийн олимп.\n• 1997: IMF 외환 위기 (Азийн санхүүгийн хямрал): иргэд өрөө төлөхөд туслахаар 금 모으기 운동 (алт цуглуулах хөдөлгөөн)-д алтаа хандивласан.\n• 2000-аад оноос: 한류 (Солонгосын давалгаа), ардчилал, эрх мэдлийн тайван шилжилт.",
      ),
      T(
        "Talking about sensitive history",
        "Эмзэг түүхийн тухай ярих",
        "Choose neutral, precise vocabulary:\n• 분단 (division), 휴전선 / 군사분계선 (the ceasefire line / Military Demarcation Line), 이산가족 (separated families), 탈북민 (North Korean defectors; preferred over the older 탈북자).\n• For colonial history, Koreans use 일제 강점기 (period of forced occupation), not neutral-sounding terms.\n• Hedge interpretations: …라는 평가를 받는다 (it is evaluated as…), …에 대해서는 견해가 엇갈린다 (opinions differ on…).\nMongolia–Korea link: Mongolia established relations with North Korea in 1948 and with South Korea in 1990, and has hosted talks between the two Koreas and other parties.",
        "Төвийг сахисан, нарийн үгсийг сонго:\n• 분단 (хуваагдал), 휴전선 / 군사분계선 (гал зогсоох шугам / цэргийн хил зааглах шугам), 이산가족 (тасарсан гэр бүлүүд), 탈북민 (Хойд Солонгосоос дүрвэгсэд; хуучин 탈북자-аас илүүд үздэг).\n• Колоничлолын түүхэнд солонгосчууд төвийг сахисан мэт сонсогдох нэр томьёо биш, 일제 강점기 (хүчээр эзэлсэн үе) гэж хэрэглэдэг.\n• Тайлбарыг болгоомжтой хэл: …라는 평가를 받는다 (…гэж үнэлэгддэг), …에 대해서는 견해가 엇갈린다 (…-ын талаар үзэл бодол зөрдөг).\nМонгол–Солонгосын холбоо: Монгол Хойд Солонгостой 1948 онд, Өмнөд Солонгостой 1990 онд харилцаа тогтоосон бөгөөд хоёр Солонгос болон бусад талуудын хэлэлцээг зохион байгуулж байсан.",
      ),
      N("The 금 모으기 운동 is often compared to how Mongolians supported each other during the hard 1990s transition — a good topic for a comparative essay.", "금 모으기 운동-г 1990-ээд оны хүнд шилжилтийн үед монголчууд бие биеэ дэмжсэнтэй ихэвчлэн харьцуулдаг — харьцуулсан эсээний сайхан сэдэв."),
    ],
    [
      ["광복", "кванбок", "liberation (1945)", "чөлөөлөлт"],
      ["정전 협정", "чонджон хёпчжон", "armistice agreement", "гал зогсоох хэлэлцээр"],
      ["민주화", "минджухва", "democratisation", "ардчилал"],
      ["외환 위기", "вехван виги", "foreign-currency crisis", "валютын хямрал"],
      ["이산가족", "исангаджок", "separated families", "тасарсан гэр бүлүүд"],
      ["엇갈리다", "откаллида", "to differ, to diverge", "зөрөх"],
    ],
    [
      ["6·25 전쟁은 평화 협정이 아니라 정전 협정으로 멈추었다.", "югио чонджэнын пхёнхва хёпчжони анира чонджон хёпчжоныро момчхуотта", "Солонгосын дайн энхийн гэрээгээр биш, гал зогсоох хэлэлцээрээр зогссон."],
      ["외환 위기 때 국민들은 금 모으기 운동에 참여했다.", "вехван виги ттэ кунминдырын кым моыги ундонъе чхамёхэтта", "Валютын хямралын үед иргэд алт цуглуулах хөдөлгөөнд оролцсон."],
      ["그 정책에 대해서는 견해가 엇갈린다.", "кы чончхэге тэхэсонын кёнхэга откаллинда", "Тэр бодлогын талаар үзэл бодол зөрдөг."],
    ],
    [
      ["How did the Korean War end?", "Солонгосын дайн хэрхэн дууссан бэ?", ["with an armistice, not a peace treaty", "with a peace treaty", "with unification", "it never started"], 0],
      ["What happened in 1987?", "1987 онд юу болсон бэ?", ["the June Democratic Struggle led to direct presidential elections", "the Seoul Olympics", "the IMF crisis", "liberation"], 0],
      ["What was the 금 모으기 운동?", "금 모으기 운동 гэж юу байсан бэ?", ["citizens donating gold during the 1997 crisis", "a gold-mining boom", "an Olympic medal campaign", "a bank robbery"], 0],
      ["Which phrase hedges a historical interpretation?", "Аль хэллэг түүхэн тайлбарыг болгоомжтой илэрхийлэх вэ?", ["견해가 엇갈린다", "확실하다", "모두가 안다", "말할 필요도 없다"], 0],
    ],
  ),
  L(
    "kc2-reading-hallyu",
    ["Reading: the Korean Wave and soft power", "Уншлага: Солонгосын давалгаа ба зөөлөн хүч"],
    ["Read an analytical essay on Hallyu's success and its limits.", "Хальлюгийн амжилт, хязгаарын тухай шинжилгээний эсээ унших."],
    30,
    [
      T(
        "Text",
        "Бичвэр",
        "1990년대 말 중국 언론이 처음 사용한 ‘한류’라는 말은 이제 세계 어디에서나 통용된다. 드라마에서 시작된 한류는 케이팝, 영화, 웹툰, 음식, 화장품으로 확장되었고, 한국어를 배우려는 사람도 크게 늘었다. 한 국가의 문화가 다른 나라 사람들의 마음을 움직여 호감을 얻는 힘, 즉 ‘소프트 파워’의 대표적인 사례라 할 만하다.\n\n한류의 성공 요인으로는 흔히 세 가지가 꼽힌다. 첫째, 인터넷과 SNS를 적극적으로 활용한 유통 전략이다. 둘째, 체계적인 연습생 제도와 높은 완성도이다. 셋째, 보편적인 감정과 한국적인 특색을 절묘하게 결합한 콘텐츠이다.\n\n그러나 그늘도 존재한다. 연습생들의 혹독한 경쟁과 인권 문제는 꾸준히 지적되어 왔고, 일부 국가에서는 한류에 대한 반감, 이른바 ‘혐한’ 정서가 나타나기도 했다. 또한 한류를 국가 브랜드 홍보 수단으로만 보는 시각은 문화의 자율성을 해칠 우려가 있다.\n\n결국 한류가 일시적인 유행을 넘어 지속 가능한 문화 교류가 되려면, 일방적으로 보여 주는 것에 그치지 않고 다른 문화를 존중하며 함께 만들어 가는 쌍방향의 흐름이 되어야 할 것이다. 몽골에서 활동하는 한국 드라마 제작진과 한국에서 데뷔한 몽골 출신 가수들이 그 가능성을 보여 주고 있다.",
        "Орчуулга:\n1990-ээд оны сүүлээр Хятадын хэвлэл анх хэрэглэсэн «Хальлю» (Солонгосын давалгаа) гэдэг үг одоо дэлхийн хаана ч ойлгогддог. Драмаас эхэлсэн Хальлю кей-поп, кино, вэбтүн, хоол, гоо сайхны бүтээгдэхүүн рүү өргөжиж, солонгос хэл сурах хүсэлтэй хүн ч ихээр нэмэгдсэн. Нэг улсын соёл бусад орны хүмүүсийн сэтгэлийг хөдөлгөж, таашаал олох хүч буюу «зөөлөн хүч»-ний төлөөлөх жишээ гэж хэлж болохуйц.\n\nХальлюгийн амжилтын хүчин зүйлд ихэвчлэн гурван зүйлийг нэрлэдэг. Нэгдүгээрт, интернет, сошиалыг идэвхтэй ашигласан түгээлтийн стратеги. Хоёрдугаарт, системтэй дадлагажигчийн тогтолцоо ба өндөр гүйцэтгэл. Гуравдугаарт, хүн бүрт ойлгомжтой сэтгэл хөдлөл ба солонгос онцлогийг гайхалтай хослуулсан контент.\n\nГэвч сүүдэр тал ч бий. Дадлагажигчдын хатуу ширүүн өрсөлдөөн, хүний эрхийн асуудлыг байнга шүүмжилсээр ирсэн бөгөөд зарим оронд Хальлюг эсэргүүцэх буюу «Солонгосыг үзэн ядах» сэтгэл ч гарч байв. Түүнчлэн Хальлюг зөвхөн улсын брэндийг сурталчлах хэрэгсэл гэж харах нь соёлын бие даасан байдлыг гэмтээх эрсдэлтэй.\n\nЭцэст нь Хальлю түр зуурын моодоос давж тогтвортой соёлын солилцоо болохын тулд нэг талаас харуулаад зогсохгүй бусад соёлыг хүндэтгэж хамтдаа бүтээх хоёр талын урсгал болох ёстой. Монголд ажилладаг солонгос драмын баг, Солонгост дебют хийсэн монгол гаралтай дуучид энэ боломжийг харуулж байна.",
      ),
      N("Grammar in context: -(으)ㄹ 만하다 (worth calling), 꼽히다 (be counted among), -에 그치지 않고 (not stopping at), -아/어야 할 것이다 (should).", "Агуулга дахь дүрэм: -(으)ㄹ 만하다 (…гэж хэлж болохуйц), 꼽히다 (…-д тооцогдох), -에 그치지 않고 (…-аар зогсохгүй), -아/어야 할 것이다 (…ёстой)."),
    ],
    [
      ["통용되다", "тхонъёндведа", "to be in common use", "түгээмэл хэрэглэгдэх"],
      ["호감", "хогам", "favourable impression", "таашаал, сайн сэтгэгдэл"],
      ["연습생", "ёнсыпсэн", "trainee (K-pop)", "дадлагажигч"],
      ["절묘하다", "чольмёхада", "to be exquisite, ingenious", "гайхалтай, уран"],
      ["혹독하다", "хоктокхада", "to be harsh, severe", "хатуу ширүүн"],
      ["반감", "пангам", "antipathy", "эсэргүүцэл, дургүйцэл"],
      ["쌍방향", "ссанбанхян", "two-way", "хоёр талын"],
    ],
    [
      ["한류는 소프트 파워의 대표적인 사례라 할 만하다.", "халлюнын сопхыттхы пхавое тэпхёчжогин саререра халь манхада", "Хальлю бол зөөлөн хүчний төлөөлөх жишээ гэж хэлж болохуйц."],
      ["연습생들의 인권 문제는 꾸준히 지적되어 왔다.", "ёнсыпсэндыре инквон мунджэнын ккуджуни чичжоктвео ватта", "Дадлагажигчдын хүний эрхийн асуудлыг байнга шүүмжилсээр ирсэн."],
      ["한류는 일방적으로 보여 주는 것에 그치지 않아야 한다.", "халлюнын ильбанчжогыро поё чунын косе кычхиджи анаяа ханда", "Хальлю нэг талаас харуулаад зогсох ёсгүй."],
    ],
    [
      ["Who first used the word 한류?", "한류 гэдэг үгийг хэн анх хэрэглэсэн бэ?", ["Chinese media in the late 1990s", "the Korean government in 1950", "Japanese TV in 2020", "American newspapers"], 0],
      ["Which is NOT one of the three success factors?", "Аль нь амжилтын гурван хүчин зүйлийн нэг биш вэ?", ["low ticket prices", "online distribution strategy", "the trainee system and high quality", "universal emotions with Korean colour"], 0],
      ["What shadow of Hallyu is mentioned?", "Хальлюгийн ямар сүүдэр талыг дурдсан бэ?", ["harsh competition and trainees' rights", "too few songs", "low quality", "no fans"], 0],
      ["What should Hallyu become, according to the author?", "Зохиогчийн хэлснээр Хальлю юу болох ёстой вэ?", ["a two-way exchange that respects other cultures", "a government advertisement", "only K-pop", "a temporary trend"], 0],
    ],
  ),
];

export const koreanC2Part4: Module[] = [
  mod(7, "diplomacy-and-formal-occasions", bi("Diplomacy and formal occasions", "Дипломат ба албан ёслол"), bi("Diplomatic language, congratulatory speeches, toasts, weddings and funerals, and a joint statement.", "Дипломат хэл, баярын үг, хундага өргөх үг, хурим ба оршуулга, хамтарсан мэдэгдэл."), m7),
  mod(8, "history-and-culture", bi("History and culture", "Түүх ба соёл"), bi("Confucian values, 정, 눈치 and 체면, Buddhism and shamanism, modern history and the Korean Wave.", "Күнзийн үнэт зүйлс, 정, 눈치, 체면, буддизм ба бөө мөргөл, орчин үеийн түүх, Солонгосын давалгаа."), m8),
];

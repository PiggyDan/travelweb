import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/* Chinese (Mandarin) — C2 (Mastery), modules 7–8, for Mongolian speakers. DRAFT until reviewed by a Chinese teacher. Reading = pinyin. */

/* ───────────── Module 7: Diplomacy and formal occasions ───────────── */

const m7 = [
  L(
    "zc2-diplomatic-language",
    ["Diplomatic language (外交辞令)", "Дипломат хэл (外交辞令)"],
    ["Decode the graded vocabulary of official statements.", "Албан мэдэгдлийн зэрэглэлтэй үгсийг тайлах."],
    25,
    [
      T(
        "Every word is measured",
        "Үг бүр жинлэгдсэн",
        "Official Chinese statements use a fixed scale of words. Positive: 赞赏 (appreciate), 欢迎 (welcome), 支持 (support), 高度评价 (speak highly of). Neutral-cautious: 注意到 (have noted), 关注 (pay attention to), 表示关切 (express concern). Negative, in rising strength: 遗憾 (regret), 不满 (dissatisfaction), 强烈不满 (strong dissatisfaction), 坚决反对 (firmly oppose), 强烈谴责 (strongly condemn).\n\nOther fixed phrases: 双方进行了友好、坦诚的会谈 (the two sides held friendly and frank talks) — 坦诚 (frank) often signals disagreement; 增进互信 (enhance mutual trust), 互利共赢 (mutual benefit), 求同存异 (seek common ground while reserving differences).",
        "Хятадын албан мэдэгдэл тогтсон үгийн шатлал хэрэглэдэг. Эерэг: 赞赏 (талархан үнэлэх), 欢迎 (сайшаах), 支持 (дэмжих), 高度评价 (өндрөөр үнэлэх). Саармаг-болгоомжтой: 注意到 (анхааралдаа авсан), 关注 (анхаарч байна), 表示关切 (санаа зовниж буйгаа илэрхийлэх). Сөрөг, хүч нэмэгдэх дарааллаар: 遗憾 (харамсах), 不满 (дургүйцэл), 强烈不满 (хүчтэй дургүйцэл), 坚决反对 (эрс эсэргүүцэх), 强烈谴责 (хатуу буруушаах).\n\nБусад тогтмол хэллэг: 双方进行了友好、坦诚的会谈 (хоёр тал найрсаг, илэн далангүй яриа хэлэлцээ хийв) — 坦诚 (илэн далангүй) ихэвчлэн санал зөрөлдөөнийг илтгэнэ; 增进互信 (харилцан итгэлцлийг бэхжүүлэх), 互利共赢 (харилцан ашигтай), 求同存异 (нийтлэгийг эрэлхийлж, ялгааг хадгалах).",
      ),
      T(
        "Reading between the lines",
        "Мөр хооронд унших",
        "A change of a single word is news: from 关切 to 不满 means relations are worsening. Diplomats choose 有关方面 (the relevant parties) to avoid naming someone. 我们注意到有关报道 (we have noted the relevant reports) is a polite way to say nothing.\n\nMongolia's foreign policy is often described as 第三邻国政策 (the 'third neighbour' policy): good relations with China and Russia plus partnerships with other democracies.",
        "Ганц үгийн өөрчлөлт мэдээ болно: 关切-аас 不满 рүү шилжих нь харилцаа муудаж байгааг илтгэнэ. Дипломатууд хэн нэгнийг нэрлэхгүйн тулд 有关方面 (холбогдох талууд) гэж сонгодог. 我们注意到有关报道 (бид холбогдох мэдээллийг анхааралдаа авлаа) нь юу ч хэлэхгүй байх эелдэг арга.\n\nМонголын гадаад бодлогыг ихэвчлэн 第三邻国政策 («гуравдагч хөрш»-ийн бодлого) гэж тодорхойлдог: Хятад, Оростой сайн харилцаатай байхын зэрэгцээ бусад ардчилсан оронтой түншлэх.",
      ),
      N("求同存异 is a phrase from Chinese diplomacy of the 1950s and is still used in business and personal disagreements.", "求同存异 нь 1950-аад оны хятад дипломатаас гаралтай хэллэг бөгөөд бизнес, хувийн санал зөрөлдөөнд одоо ч хэрэглэгддэг."),
    ],
    [
      ["外交辞令", "wàijiāo cílìng", "diplomatic language", "дипломат хэл"],
      ["表示关切", "biǎoshì guānqiè", "to express concern", "санаа зовниж буйгаа илэрхийлэх"],
      ["坚决反对", "jiānjué fǎnduì", "to firmly oppose", "эрс эсэргүүцэх"],
      ["谴责", "qiǎnzé", "to condemn", "буруушаах"],
      ["坦诚", "tǎnchéng", "frank, candid", "илэн далангүй"],
      ["求同存异", "qiú tóng cún yì", "seek common ground, reserve differences", "нийтлэгийг эрэлхийлж, ялгааг хадгалах"],
      ["第三邻国", "dì sān línguó", "third neighbour", "гуравдагч хөрш"],
    ],
    [
      ["双方进行了友好、坦诚的会谈。", "Shuāngfāng jìnxíng le yǒuhǎo, tǎnchéng de huìtán.", "Хоёр тал найрсаг, илэн далангүй яриа хэлэлцээ хийв."],
      ["我们对此表示严重关切。", "Wǒmen duì cǐ biǎoshì yánzhòng guānqiè.", "Бид үүнд ноцтой санаа зовниж байгаагаа илэрхийлж байна."],
      ["两国应求同存异，增进互信。", "Liǎng guó yīng qiú tóng cún yì, zēngjìn hùxìn.", "Хоёр орон нийтлэгийг эрэлхийлж, ялгааг хадгалан, харилцан итгэлцлийг бэхжүүлэх ёстой."],
    ],
    [
      ["Which is the strongest negative?", "Аль нь хамгийн хүчтэй сөрөг вэ?", ["遗憾", "强烈谴责", "不满", "关切"], 1],
      ["What does 坦诚的会谈 often signal?", "坦诚的会谈 ихэвчлэн юуг илтгэдэг вэ?", ["complete agreement", "some disagreement", "a party", "a cancelled meeting"], 1],
      ["求同存异 means…", "求同存异 гэдэг нь…", ["fight for differences", "become identical", "seek common ground while reserving differences", "ask for help"], 2],
      ["What is Mongolia's 'third neighbour' policy?", "Монголын «гуравдагч хөрш»-ийн бодлого юу вэ?", ["Moving the capital", "A trade ban", "Choosing one neighbour only", "Partnerships beyond China and Russia"], 3],
    ],
  ),
  L(
    "zc2-toasts-banquets",
    ["Banquets and toasts (祝酒词)", "Хүлээн авалт ба хундага өргөх үг (祝酒词)"],
    ["Seating, toasting and speaking at a Chinese formal dinner.", "Хятад албан зоог дээрх суудал, хундага өргөх, үг хэлэх."],
    25,
    [
      T(
        "The etiquette of a banquet",
        "Хүлээн авалтын ёс",
        "At a Chinese banquet (宴会), the host (主人) sits facing the door; the most important guest (主宾) sits at the host's right. Dishes are shared on a turntable; the host serves guests first (夹菜). Toasts follow rank: the host toasts first, then guests return the toast (回敬). When clinking glasses with someone senior, hold your glass lower than theirs as a sign of respect.\n\n干杯 means 'empty the cup', but today you may say 随意 (as you like, sip) if you don't want to finish. Mongolians will recognise the respect shown through drinks, similar to offering airag or vodka with both hands.",
        "Хятад хүлээн авалтад (宴会) эзэн (主人) хаалга руу харж суудаг; хамгийн хүндэт зочин (主宾) эзний баруун талд суудаг. Хоолыг эргэдэг тавцан дээр хуваалцдаг; эзэн эхлээд зочдод хоол хийж өгнө (夹菜). Хундага зэрэг дэвээр өргөгдөнө: эхлээд эзэн, дараа нь зочид хариу өргөнө (回敬). Ахмад хүнтэй хундага тулгахдаа хүндэтгэлийн тэмдэг болгон хундагаа түүнийхээс доор барина.\n\n干杯 «хундагаа хоослох» гэсэн утгатай ч өнөөдөр дуусгахыг хүсэхгүй бол 随意 (дураараа, балгах) гэж хэлж болно. Монголчууд айраг, архиа хоёр гараар барьдагтай төстэй, ундаагаар илэрхийлэх хүндэтгэлийг таньж мэднэ.",
      ),
      T(
        "A toast (祝酒词)",
        "Хундага өргөх үг (祝酒词)",
        "Structure: thanks, a few words about the relationship, good wishes, and the call to drink. \n\n尊敬的王总，各位朋友：今天能和大家欢聚一堂，我感到非常荣幸。感谢各位多年来对我们公司的支持。中蒙两国山水相连，我们的合作也像草原上的河流一样源远流长。在此，我提议：为我们的友谊，为我们的合作，为各位的健康，干杯！",
        "Бүтэц: талархал, харилцааны тухай хэдэн үг, сайн сайхны ерөөл, уух уриалга.\n\nОрчуулга: «Эрхэм хүндэт Ван захирал аа, найз нөхөд өө: Өнөөдөр та бүхэнтэй цуглан уулзаж байгаадаа маш их хүндэтгэлтэй байна. Олон жилийн турш манай компанийг дэмжсэнд та бүхэндээ баярлалаа. Монгол Хятад хоёр орон уул ус залгаа, бидний хамтын ажиллагаа ч тал нутгийн гол мөрөн шиг эртнээс урт удаан урсаж ирсэн. Энэ дашрамд: бидний нөхөрлөлийн төлөө, бидний хамтын ажиллагааны төлөө, та бүхний эрүүл мэндийн төлөө хундага өргөхийг санал болгож байна, тогтооё!»",
      ),
      N("Useful phrases: 欢聚一堂 (gather happily together), 山水相连 (linked by mountains and rivers — said of neighbouring countries), 源远流长 (long-standing).", "Хэрэгтэй хэллэг: 欢聚一堂 (баяр хөөртэй цуглах), 山水相连 (уул ус залгаа — хөрш орнуудад хэлдэг), 源远流长 (эртнээс урт удаан)."),
    ],
    [
      ["宴会", "yànhuì", "banquet", "хүлээн авалт, зоог"],
      ["主宾", "zhǔbīn", "guest of honour", "хүндэт зочин"],
      ["回敬", "huíjìng", "to return a toast", "хариу хундага өргөх"],
      ["随意", "suíyì", "as you like (drink a little)", "дураараа"],
      ["欢聚一堂", "huān jù yì táng", "to gather happily together", "баяр хөөртэй цуглах"],
      ["源远流长", "yuán yuǎn liú cháng", "long-standing, of ancient origin", "эртнээс урт удаан"],
    ],
    [
      ["我提议，为我们的友谊干杯！", "Wǒ tíyì, wèi wǒmen de yǒuyì gānbēi!", "Бидний нөхөрлөлийн төлөө тогтооё!"],
      ["我不太能喝酒，我随意，您干杯。", "Wǒ bú tài néng hē jiǔ, wǒ suíyì, nín gānbēi.", "Би сайн уудаггүй, би балгая, та тогтоо."],
      ["中蒙两国山水相连，友谊源远流长。", "Zhōng Měng liǎng guó shānshuǐ xiānglián, yǒuyì yuán yuǎn liú cháng.", "Монгол Хятад хоёр орон уул ус залгаа, нөхөрлөл нь эртнээс урт удаан."],
    ],
    [
      ["Where does the guest of honour sit?", "Хүндэт зочин хаана суух вэ?", ["by the door", "at the host's right", "at the far end", "anywhere"], 1],
      ["How do you show respect when clinking glasses with a senior?", "Ахмад хүнтэй хундага тулгахдаа хүндэтгэлээ хэрхэн харуулах вэ?", ["Hold your glass higher.", "Hold your glass lower.", "Don't clink.", "Drink first."], 1],
      ["What can you say if you don't want to empty your glass?", "Хундагаа хоослохыг хүсэхгүй бол юу гэж хэлж болох вэ?", ["干杯", "回敬", "随意", "主宾"], 2],
      ["山水相连 is said about…", "山水相连 нь юуны тухай хэлэгддэг вэ?", ["old friends", "a painting", "a river trip", "neighbouring countries"], 3],
    ],
  ),
  L(
    "zc2-ceremony-speech",
    ["Speeches at ceremonies (致辞)", "Ёслолын үг (致辞)"],
    ["Opening ceremonies, signings and farewells in formal Chinese.", "Нээлтийн ёслол, гэрээ байгуулах, үдэлтийн албан хятад үг."],
    25,
    [
      T(
        "Formulas of a 致辞",
        "致辞-ийн хэлц",
        "Opening: 金秋十月，硕果累累 (in golden October, the harvest is rich) — Chinese speeches often begin with the season. Welcome: 我谨代表…，向各位来宾表示热烈的欢迎 (On behalf of…, I extend a warm welcome to all guests). 谨 (respectfully) adds formality. Thanks: 向…表示衷心的感谢 (express heartfelt thanks to…).\n\nWishes and closing: 预祝本次活动圆满成功 (I wish this event complete success in advance), 祝愿两国友谊万古长青 (may the friendship of our two countries be evergreen). 圆满成功 is the standard wish for any event.",
        "Нээлт: 金秋十月，硕果累累 (алтан намрын аравдугаар сард ургац арвин) — хятад үг ихэвчлэн улирлаар эхэлдэг. Угтан авах: 我谨代表…，向各位来宾表示热烈的欢迎 (…-ийг төлөөлж, эрхэм зочдод халуун мэндчилгээ дэвшүүлье). 谨 (хүндэтгэлтэйгээр) албан өнгө нэмнэ. Талархал: 向…表示衷心的感谢 (…-д чин сэтгэлийн талархал илэрхийлье).\n\nЕрөөл ба төгсгөл: 预祝本次活动圆满成功 (энэ арга хэмжээ бүрэн амжилттай болохыг урьдчилан ерөөе), 祝愿两国友谊万古长青 (хоёр орны нөхөрлөл мөнхөд ногоороосой). 圆满成功 нь аливаа арга хэмжээнд хэлэх стандарт ерөөл.",
      ),
      T(
        "A short signing-ceremony speech",
        "Гэрээ байгуулах ёслолын богино үг",
        "尊敬的各位领导、各位来宾：\n大家上午好！今天，我们在这里隆重举行乌兰巴托大学与北京语言大学合作协议签字仪式。我谨代表乌兰巴托大学，向远道而来的各位来宾表示热烈的欢迎！\n两校的合作由来已久。相信这次协议的签订，必将为两国的教育交流翻开新的一页。\n最后，预祝两校合作取得丰硕成果，祝各位身体健康、工作顺利！谢谢大家！",
        "Орчуулга: «Эрхэм хүндэт удирдлагууд, зочид оо: Өглөөний мэнд хүргэе! Өнөөдөр бид энд Улаанбаатарын их сургууль болон Бээжингийн хэлний их сургуулийн хамтын ажиллагааны гэрээнд гарын үсэг зурах ёслолыг хүндэтгэлтэйгээр зохион байгуулж байна. Улаанбаатарын их сургуулийг төлөөлж, алс холоос ирсэн эрхэм зочдод халуун мэндчилгээ дэвшүүлье! Хоёр сургуулийн хамтын ажиллагаа эртнээс улбаатай. Энэ гэрээ байгуулагдсанаар хоёр орны боловсролын солилцоонд шинэ хуудас нээгдэнэ гэдэгт итгэлтэй байна. Эцэст нь хоёр сургуулийн хамтын ажиллагаа үр өгөөжтэй байхыг урьдчилан ерөөж, та бүхэнд эрүүл энх, ажлын амжилт хүсье! Баярлалаа!»\n\nАнхаар: 隆重举行 (хүндэтгэлтэйгээр зохион байгуулах), 远道而来 (алс холоос ирсэн), 由来已久 (эртнээс улбаатай), 翻开新的一页 (шинэ хуудас нээх), 丰硕成果 (арвин үр дүн).",
      ),
      N("These formulas are almost identical in every Chinese ceremony; learning them once lets you understand hundreds of speeches.", "Эдгээр хэлц хятад ёслол бүрт бараг ижил; нэг удаа сурвал олон зуун үгийг ойлгоно."),
    ],
    [
      ["致辞", "zhìcí", "to give a speech (at a ceremony)", "үг хэлэх"],
      ["谨", "jǐn", "respectfully (formal)", "хүндэтгэлтэйгээр"],
      ["来宾", "láibīn", "guests", "зочид"],
      ["隆重", "lóngzhòng", "grand, ceremonious", "хүндэтгэлтэй, сүр жавхлантай"],
      ["圆满成功", "yuánmǎn chénggōng", "complete success", "бүрэн амжилт"],
      ["丰硕成果", "fēngshuò chéngguǒ", "rich results", "арвин үр дүн"],
    ],
    [
      ["我谨代表全体员工，向各位来宾表示热烈的欢迎。", "Wǒ jǐn dàibiǎo quántǐ yuángōng, xiàng gèwèi láibīn biǎoshì rèliè de huānyíng.", "Нийт ажилтныг төлөөлж, эрхэм зочдод халуун мэндчилгээ дэвшүүлье."],
      ["预祝本次大会圆满成功！", "Yùzhù běn cì dàhuì yuánmǎn chénggōng!", "Энэ их хурал бүрэн амжилттай болохыг урьдчилан ерөөе!"],
      ["这次签约将为两国合作翻开新的一页。", "Zhè cì qiānyuē jiāng wèi liǎng guó hézuò fānkāi xīn de yí yè.", "Энэ гэрээ хоёр орны хамтын ажиллагаанд шинэ хуудас нээнэ."],
    ],
    [
      ["What does 谨 add in 我谨代表?", "我谨代表-д 谨 юу нэмдэг вэ?", ["humour", "formality and respect", "a question", "a negative"], 1],
      ["What is the standard wish for an event?", "Арга хэмжээнд хэлэх стандарт ерөөл аль вэ?", ["干杯", "圆满成功", "随意", "求同存异"], 1],
      ["远道而来 describes guests who…", "远道而来 нь … зочдыг тодорхойлно", ["arrived late", "are very important", "came from far away", "are leaving"], 2],
      ["翻开新的一页 means…", "翻开新的一页 гэдэг нь…", ["to read a book", "to end cooperation", "to sign a page", "to open a new chapter"], 3],
    ],
  ),
  L(
    "zc2-courtesy-phrases",
    ["Courtesy and humility phrases (客套话)", "Ёс журмын ба даруу байдлын хэллэг (客套话)"],
    ["久仰, 失陪, 献丑, 过奖: the polished politeness of educated Chinese.", "久仰, 失陪, 献丑, 过奖: боловсролтой хятадын өнгөлөгдсөн эелдэг байдал."],
    25,
    [
      T(
        "Polite formulas",
        "Эелдэг хэлц",
        "久仰大名 (I have long heard your great name) on meeting someone respected. 幸会 (a pleasure to meet you). 失陪了 (excuse me, I must leave you for a moment). 打扰了 (sorry to disturb). 留步 (no need to see me out), said by a departing guest to the host. 慢走 (take care, literally 'walk slowly'), said by the host. 拜托了 (I'm counting on you). 劳驾 (excuse me, may I trouble you).\n\nThese phrases are used in business, academic and formal social settings. Using them correctly makes you sound educated and well-mannered.",
        "久仰大名 (таны алдар нэрийг эртнээс сонссон) хүндэт хүнтэй танилцахад. 幸会 (танилцсандаа баяртай байна). 失陪了 (уучлаарай, түр орхиж явах нь). 打扰了 (саад болсонд уучлаарай). 留步 (үдэх хэрэггүй), явж буй зочин эзэнд хэлнэ. 慢走 (сайн яваарай, шууд утгаараа «аажуухан алх»), эзэн хэлнэ. 拜托了 (танд найдаж байна). 劳驾 (уучлаарай, зовоох нь ээ).\n\nЭдгээр хэллэгийг бизнес, эрдэм шинжилгээ, албан нийгмийн орчинд хэрэглэдэг. Зөв хэрэглэх нь таныг боловсролтой, ёс журамтай сонсогдуулна.",
      ),
      T(
        "Humility: lowering yourself, raising others",
        "Даруу байдал: өөрийгөө доошлуулж, бусдыг өргөх",
        "Chinese courtesy often lowers oneself (谦辞) and raises the other (敬辞). Accepting praise: 过奖了 / 哪里哪里 (you flatter me). Before performing or speaking: 献丑了 (I'll show my clumsiness). Giving a gift: 一点小意思 (just a small token). Your opinion: 拙见 (my humble opinion). Their opinion: 高见 (your brilliant view); their home: 府上; their name: 贵姓.\n\nModern young people use fewer of these, but at C2 you should understand all of them and use the common ones naturally.",
        "Хятадын ёс журам ихэвчлэн өөрийгөө доошлуулж (谦辞), нөгөөг нь өргөдөг (敬辞). Магтаалыг хүлээж авах: 过奖了 / 哪里哪里 (хэтэрхий магтаж байна). Тоглолт эсвэл үг хэлэхийн өмнө: 献丑了 (болхи байдлаа харуулъя). Бэлэг өгөхдөө: 一点小意思 (өчүүхэн бэлэг). Өөрийн санал: 拙见 (миний өчүүхэн бодол). Тэдний санал: 高见 (таны мэргэн бодол); тэдний гэр: 府上; тэдний овог: 贵姓.\n\nОрчин үеийн залуучууд эдгээрийг цөөн хэрэглэдэг ч C2 түвшинд бүгдийг нь ойлгож, түгээмэлийг нь байгалийн жамаар хэрэглэх ёстой.",
      ),
      N("Mongolian has similar humility forms: «өчүүхэн бэлэг», «миний мунхаг бодлоор».", "Монгол хэлэнд ижил даруу хэлбэр бий: «өчүүхэн бэлэг», «миний мунхаг бодлоор»."),
    ],
    [
      ["久仰", "jiǔyǎng", "I've long admired you", "эртнээс хүндэлж ирсэн"],
      ["失陪", "shīpéi", "excuse me for leaving", "түр орхиж явах"],
      ["留步", "liúbù", "no need to see me out", "үдэх хэрэггүй"],
      ["献丑", "xiànchǒu", "to show one's clumsiness (humble)", "болхи байдлаа харуулах"],
      ["过奖", "guòjiǎng", "you flatter me", "хэтэрхий магтлаа"],
      ["拙见", "zhuōjiàn", "my humble opinion", "миний өчүүхэн бодол"],
    ],
    [
      ["王教授，久仰大名！", "Wáng jiàoshòu, jiǔyǎng dàmíng!", "Ван профессор оо, таны алдар нэрийг эртнээс сонссон!"],
      ["您过奖了，我的中文还差得远呢。", "Nín guòjiǎng le, wǒ de Zhōngwén hái chà de yuǎn ne.", "Та хэтэрхий магтлаа, миний хятад хэл одоо ч хол дутуу."],
      ["请留步，不用送了。", "Qǐng liúbù, búyòng sòng le.", "Битгий үдээрэй, хэрэггүй."],
    ],
    [
      ["Who says 留步?", "留步-г хэн хэлэх вэ?", ["the host", "the departing guest", "a waiter", "a teacher"], 1],
      ["How do you politely accept praise?", "Магтаалыг эелдэгээр хэрхэн хүлээж авах вэ?", ["谢谢，我很棒。", "过奖了。", "当然。", "我知道。"], 1],
      ["What is 拙见?", "拙见 гэж юу вэ?", ["your brilliant view", "a mistake", "my humble opinion", "a gift"], 2],
      ["What does the host say when a guest leaves?", "Зочин явахад эзэн юу гэж хэлэх вэ?", ["久仰", "献丑", "失陪", "慢走"], 3],
    ],
  ),
  L(
    "zc2-dialogue-hohhot-banquet",
    ["Dialogue: a banquet in Hohhot", "Харилцан яриа: Хөх хот дахь хүлээн авалт"],
    ["A Mongolian delegation is welcomed with songs, toasts and courtesy.", "Монголын төлөөлөгчдийг дуу, хундага, ёс журмаар угтана."],
    30,
    [
      T(
        "At the table",
        "Ширээний ард",
        "主人（赵院长）：巴特尔教授，久仰大名！欢迎您远道而来。请上座。\n巴特尔：赵院长太客气了，幸会幸会！这是从乌兰巴托带来的一点小意思，不成敬意。\n赵院长：您太客气了！来，我先敬大家一杯。今天大家欢聚一堂，我提议，为中蒙两校的友谊，干杯！\n巴特尔：谢谢！我回敬赵院长一杯。我酒量不大，我随意，您干杯。\n（一位歌手献上蒙古长调，并按蒙古族的礼节敬上哈达和银碗。）\n巴特尔：用银碗敬酒，这是我们蒙古人最高的礼节。我们按草原的规矩：先用无名指蘸酒，敬天、敬地、敬祖先。\n赵院长：今天真是长见识了！\n（宴会结束）\n巴特尔：今天打扰了，感谢盛情款待！请留步。\n赵院长：哪里哪里，招待不周，请多包涵。慢走！",
        "Орчуулга:\nЭзэн (Жао захирал): Баатар профессор оо, таны алдар нэрийг эртнээс сонссон! Алс холоос ирсэнд тавтай морилно уу. Дээд суудалд заларна уу.\nБаатар: Жао захирал хэтэрхий ёсорхож байна, танилцсандаа баяртай байна! Энэ бол Улаанбаатараас авчирсан өчүүхэн бэлэг, хүндэтгэл болохгүй ч гэсэн.\nЖао захирал: Та хэтэрхий ёсорхож байна! За, би эхлээд та бүхэнд хундага өргөе. Өнөөдөр бид цуглан уулзаж байна, Монгол Хятад хоёр сургуулийн нөхөрлөлийн төлөө тогтооё!\nБаатар: Баярлалаа! Би Жао захиралд хариу хундага өргөе. Би сайн уудаггүй, би балгая, та тогтоо.\n(Нэгэн дуучин монгол уртын дуу дуулж, монгол ёсоор хадаг, мөнгөн аяга барив.)\nБаатар: Мөнгөн аягаар айраг барих бол бидний монголчуудын хамгийн дээд ёслол. Бид тал нутгийн ёсоор: эхлээд ядам хуруугаараа дүрж, тэнгэр, газар, өвөг дээдэст өргөнө.\nЖао захирал: Өнөөдөр үнэхээр шинэ юм мэдлээ!\n(Хүлээн авалт дуусав)\nБаатар: Өнөөдөр саад болсонд уучлаарай, халуун дотно хүлээн авсанд баярлалаа! Үдэх хэрэггүй.\nЖао захирал: Юу л бол, сайн хүлээж авч чадсангүй, өршөөгөөрэй. Сайн яваарай!",
      ),
      T(
        "Two cultures at one table",
        "Нэг ширээнд хоёр соёл",
        "The dialogue combines Chinese courtesy (久仰, 幸会, 一点小意思，不成敬意, 回敬, 随意, 打扰了, 留步, 招待不周，请多包涵) with Mongolian ritual (长调 long song, 哈达 khadag, 银碗 silver bowl, the ring-finger offering to sky, earth and ancestors). Bataar explains his custom confidently and briefly, which turns a cultural difference into a moment of respect.\n\n长见识 means 'to broaden one's knowledge', a polite compliment to someone who taught you something.",
        "Яриа хятад ёс журам (久仰, 幸会, 一点小意思，不成敬意, 回敬, 随意, 打扰了, 留步, 招待不周，请多包涵)-ыг монгол зан үйлтэй (长调 уртын дуу, 哈达 хадаг, 银碗 мөнгөн аяга, тэнгэр, газар, өвөг дээдэст ядам хуруугаар өргөх) хослуулжээ. Баатар өөрийн заншлыг итгэлтэй, товч тайлбарласан нь соёлын ялгааг хүндэтгэлийн мөч болгон хувиргав.\n\n长见识 «мэдлэгээ тэлэх» гэсэн утгатай, танд ямар нэг зүйл заасан хүнд хэлэх эелдэг магтаал.",
      ),
      N("招待不周，请多包涵 ('my hospitality was poor, please forgive me') is the host's ritual modesty even after a magnificent dinner.", "招待不周，请多包涵 («сайн хүлээж авч чадсангүй, өршөөгөөрэй») нь гайхалтай зоогийн дараа ч эзний хэлдэг ёслолын даруу үг."),
    ],
    [
      ["上座", "shàngzuò", "seat of honour", "дээд суудал"],
      ["不成敬意", "bù chéng jìngyì", "not much of a token of respect (humble)", "хүндэтгэл болохгүй ч"],
      ["长调", "chángdiào", "Mongolian long song", "уртын дуу"],
      ["哈达", "hǎdá", "khadag (ceremonial scarf)", "хадаг"],
      ["盛情款待", "shèngqíng kuǎndài", "warm hospitality", "халуун дотно хүлээн авалт"],
      ["包涵", "bāohan", "to forgive, to bear with", "өршөөх"],
    ],
    [
      ["这是一点小意思，不成敬意。", "Zhè shì yìdiǎn xiǎo yìsi, bù chéng jìngyì.", "Энэ бол өчүүхэн бэлэг, хүндэтгэл болохгүй ч гэсэн."],
      ["感谢您的盛情款待！", "Gǎnxiè nín de shèngqíng kuǎndài!", "Халуун дотно хүлээн авсанд баярлалаа!"],
      ["招待不周，请多包涵。", "Zhāodài bù zhōu, qǐng duō bāohan.", "Сайн хүлээж авч чадсангүй, өршөөгөөрэй."],
    ],
    [
      ["What does Bataar say when giving his gift?", "Баатар бэлгээ өгөхдөө юу гэсэн бэ?", ["这很贵。", "一点小意思，不成敬意。", "你一定喜欢。", "快打开。"], 1],
      ["How does Bataar handle the toast?", "Баатар хундагыг хэрхэн өргөсөн бэ?", ["He refuses to drink.", "He returns the toast and sips (随意).", "He drinks three glasses.", "He leaves."], 1],
      ["What Mongolian custom does Bataar explain?", "Баатар ямар монгол заншлыг тайлбарласан бэ?", ["eating with chopsticks", "dancing", "offering with the ring finger to sky, earth and ancestors", "singing karaoke"], 2],
      ["What does the host say at the end?", "Эзэн төгсгөлд юу гэсэн бэ?", ["久仰大名", "我随意", "干杯", "招待不周，请多包涵。慢走！"], 3],
    ],
  ),
];

/* ───────────── Module 8: History and culture ───────────── */

const m8 = [
  L(
    "zc2-yuan-dynasty",
    ["The Yuan dynasty in Chinese history", "Хятадын түүх дэх Юань гүрэн"],
    ["How Chinese textbooks and scholars describe the Mongol era.", "Хятадын сурах бичиг, эрдэмтэд Монголын үеийг хэрхэн тодорхойлдог вэ."],
    25,
    [
      T(
        "元朝 (1271–1368)",
        "元朝 (1271–1368)",
        "In 1271 忽必烈 (Khubilai Khaan) proclaimed the 大元 (Great Yuan) dynasty, taking the name from the 易经 (Book of Changes): 大哉乾元. The capital 大都 (Daidu, 'great capital', in Mongolian Хаанбалгас) stood where Beijing is today; 上都 (Shangdu, Xanadu) was the summer capital in today's Inner Mongolia. The Yuan unified China after centuries of division, extended the 驿站 (relay station) network, promoted trade along the Silk Road, issued 纸币 (paper money) widely and built the 大运河 (Grand Canal) route to Daidu.\n\nMarco Polo (马可·波罗) described Khubilai's court. The dynasty ended in 1368 when the 明朝 (Ming) took Daidu and the Yuan court withdrew to the Mongolian steppe (北元, Northern Yuan).",
        "1271 онд 忽必烈 (Хубилай хаан) 易经 («Зурхайн ном»)-ий 大哉乾元 гэсэн үгнээс нэр авч 大元 (Их Юань) улсыг тунхагласан. Нийслэл 大都 (Дайду, «их нийслэл», монголоор Хаанбалгас) өнөөгийн Бээжингийн байрлалд байсан; 上都 (Шанду, Ксанаду) нь өнөөгийн Өвөр Монголд орших зуны нийслэл байв. Юань гүрэн олон зуун жилийн хуваагдлын дараа Хятадыг нэгтгэж, 驿站 (өртөө) сүлжээг өргөжүүлж, Торгоны замын худалдааг дэмжиж, 纸币 (цаасан мөнгө)-г өргөн гаргаж, Дайду руу 大运河 (Их суваг)-ийн замыг барьсан.\n\nМарко Поло (马可·波罗) Хубилайн ордныг тодорхойлсон. 1368 онд 明朝 (Мин) Дайдуг эзлэхэд Юань ордон Монгол тал нутаг руу буцаж (北元, Умард Юань) гүрэн төгсгөл болсон.",
      ),
      T(
        "Different perspectives",
        "Өөр өөр өнцөг",
        "Chinese historiography treats the Yuan as one of China's legitimate dynasties (正统王朝) and Khubilai as 元世祖. Mongolian historians see the Yuan as part of the Mongol Empire (蒙古帝国), and Chinggis Khaan (成吉思汗, in Chinese 元太祖) as the founder of the Mongol nation. Both views are part of a shared, complex history.\n\nAt C2 you can discuss these perspectives calmly: 从中国史学的角度看… / 从蒙古国的角度看… (from the perspective of Chinese / Mongolian historiography…). Avoid absolute claims about whose history it 'really' is.",
        "Хятадын түүх бичлэг Юанийг Хятадын хууль ёсны гүрнүүдийн нэг (正统王朝) гэж үзэж, Хубилайг 元世祖 гэдэг. Монголын түүхчид Юанийг Монголын эзэнт гүрний (蒙古帝国) нэг хэсэг гэж үзэж, Чингис хааныг (成吉思汗, хятадаар 元太祖) монгол үндэстнийг үндэслэгч гэж үздэг. Хоёр үзэл хоёулаа нийтлэг, ээдрээтэй түүхийн нэг хэсэг.\n\nC2 түвшинд эдгээр өнцгийг тайван хэлэлцэж чадна: 从中国史学的角度看… / 从蒙古国的角度看… (хятадын / монголын түүх судлалын өнцгөөс харвал…). Энэ түүх «үнэндээ» хэнийх вэ гэсэн туйлын дүгнэлтээс зайлсхий.",
      ),
      N("驿站 (the relay system) gave Chinese the word 站, which you learned in Module 5 — history lives in vocabulary.", "驿站 (өртөөний систем) хятад хэлэнд 5-р модульд сурсан 站 үгийг өгсөн — түүх үгсийн санд амьдардаг."),
    ],
    [
      ["元朝", "Yuáncháo", "the Yuan dynasty", "Юань гүрэн"],
      ["大都", "Dàdū", "Daidu (Khanbaliq)", "Дайду (Хаанбалгас)"],
      ["驿站", "yìzhàn", "relay station", "өртөө"],
      ["纸币", "zhǐbì", "paper money", "цаасан мөнгө"],
      ["蒙古帝国", "Měnggǔ Dìguó", "the Mongol Empire", "Монголын эзэнт гүрэн"],
      ["角度", "jiǎodù", "angle, perspective", "өнцөг"],
    ],
    [
      ["元朝的首都大都就在今天的北京。", "Yuáncháo de shǒudū Dàdū jiù zài jīntiān de Běijīng.", "Юань гүрний нийслэл Дайду өнөөгийн Бээжингийн байранд байсан."],
      ["元朝时期，驿站制度非常发达。", "Yuáncháo shíqī, yìzhàn zhìdù fēicháng fādá.", "Юань гүрний үед өртөөний систем маш хөгжсөн байв."],
      ["从蒙古国的角度看，元朝是蒙古帝国的一部分。", "Cóng Měnggǔguó de jiǎodù kàn, Yuáncháo shì Měnggǔ Dìguó de yí bùfen.", "Монгол Улсын өнцгөөс харвал Юань гүрэн бол Монголын эзэнт гүрний нэг хэсэг."],
    ],
    [
      ["Who proclaimed the Yuan dynasty?", "Юань гүрнийг хэн тунхагласан бэ?", ["Chinggis Khaan", "Khubilai Khaan", "Ögedei Khaan", "Marco Polo"], 1],
      ["Where was Daidu?", "Дайду хаана байсан бэ?", ["in Karakorum", "where Beijing is today", "in Hohhot", "in Xi'an"], 1],
      ["What happened in 1368?", "1368 онд юу болсон бэ?", ["The Yuan was founded.", "Marco Polo arrived.", "The Ming took Daidu and the Yuan court withdrew north.", "Paper money was invented."], 2],
      ["How should a C2 speaker discuss different historical views?", "C2 түвшний хүн өөр өөр түүхэн үзлийг хэрхэн хэлэлцэх ёстой вэ?", ["Say only one view is right.", "Avoid the topic.", "Use slang.", "Calmly, presenting each perspective"], 3],
    ],
  ),
  L(
    "zc2-tea-road",
    ["The Tea Road (万里茶道)", "Цайны зам (万里茶道)"],
    ["The great caravan route from Fujian through Mongolia to Russia.", "Фүжянаас Монголоор дамжин Орос хүрэх их жингийн зам."],
    25,
    [
      T(
        "Ten thousand li of tea",
        "Түмэн газрын цай",
        "The 万里茶道 (Ten-Thousand-Li Tea Road) was a trade route of the 17th–19th centuries, about 13,000 km long. Tea from 武夷山 (Wuyishan, Fujian) and 湖南, 湖北 was carried north by boat, cart and camel caravan (驼队) to 张家口 (Kalgan) and 归化 (today's Hohhot), across the Gobi to 库伦 (Ikh Khüree, today's Ulaanbaatar) and on to 恰克图 (Kyakhta) on the Russian border, then to Siberia and Europe.\n\nThe trade was dominated by 晋商 (merchants from Shanxi). Brick tea (砖茶) was so valuable on the steppe that it was used as currency (货币).",
        "万里茶道 (Түмэн газрын цайны зам) нь XVII–XIX зууны 13,000 орчим км урт худалдааны зам байв. 武夷山 (Вуй уул, Фүжянь), 湖南, 湖北-ийн цайг завь, тэрэг, тэмээн жингээр (驼队) хойш 张家口 (Чуулалт хаалга) ба 归化 (өнөөгийн Хөх хот) хүртэл, Говийг гатлан 库伦 (Их Хүрээ, өнөөгийн Улаанбаатар), цааш Оросын хил дээрх 恰克图 (Хиагт) хүртэл, тэндээс Сибирь, Европ руу тээдэг байв.\n\nХудалдааг 晋商 (Шаньси мужийн худалдаачид) голлож байсан. Тоосго цай (砖茶) тал нутагт маш үнэ цэнэтэй байсан тул мөнгөн тэмдэгт (货币) болгон хэрэглэдэг байжээ.",
      ),
      T(
        "A shared heritage",
        "Нийтлэг өв",
        "In recent years China, Mongolia and Russia have worked together to promote the Tea Road as shared cultural heritage (共同的文化遗产), with plans for a 世界文化遗产 (World Heritage) nomination. Mongolian expressions like 'Хиагтын цай' and the habit of salty milk tea (咸奶茶) with brick tea are living traces of this route.\n\nTalking about the Tea Road is a perfect bridge topic: it is economic, historical and cultural, and connects all three countries positively.",
        "Сүүлийн жилүүдэд Хятад, Монгол, Орос гурван улс Цайны замыг нийтлэг соёлын өв (共同的文化遗产) болгон сурталчлахаар хамтран ажиллаж, 世界文化遗产 (Дэлхийн өв)-д нэр дэвшүүлэх төлөвлөгөөтэй байна. Тоосго цайгаар хийсэн давстай сүүтэй цай (咸奶茶) уух зуршил зэрэг нь энэ замын амьд ул мөр юм.\n\nЦайны замын тухай ярих нь гүүр болох төгс сэдэв: эдийн засаг, түүх, соёлын шинжтэй бөгөөд гурван улсыг эерэгээр холбодог.",
      ),
      N("库伦 (Küren / Khüree) is the old Chinese name for Ulaanbaatar; you will meet it in historical texts.", "库伦 (Хүрээ) нь Улаанбаатарын хуучин хятад нэр; түүхэн бичвэрт тааралдана."),
    ],
    [
      ["万里茶道", "wànlǐ chádào", "the Tea Road", "Цайны зам"],
      ["驼队", "tuóduì", "camel caravan", "тэмээн жин"],
      ["晋商", "Jìnshāng", "Shanxi merchants", "Шаньсийн худалдаачид"],
      ["砖茶", "zhuānchá", "brick tea", "тоосго цай"],
      ["库伦", "Kùlún", "Khüree (old Ulaanbaatar)", "Хүрээ"],
      ["文化遗产", "wénhuà yíchǎn", "cultural heritage", "соёлын өв"],
    ],
    [
      ["万里茶道经过蒙古，一直通到俄罗斯。", "Wànlǐ chádào jīngguò Měnggǔ, yìzhí tōng dào Éluósī.", "Цайны зам Монголоор дамжин Орос хүртэл үргэлжилдэг."],
      ["在草原上，砖茶曾经被当作货币使用。", "Zài cǎoyuán shang, zhuānchá céngjīng bèi dàngzuò huòbì shǐyòng.", "Тал нутагт тоосго цайг нэгэн цагт мөнгө болгон хэрэглэдэг байжээ."],
      ["驼队从张家口出发，穿过戈壁到达库伦。", "Tuóduì cóng Zhāngjiākǒu chūfā, chuānguò Gēbì dàodá Kùlún.", "Тэмээн жин Чуулалт хаалгаас гарч, Говийг гатлан Хүрээнд хүрдэг байв."],
    ],
    [
      ["What was carried on the Tea Road?", "Цайны замаар юу тээдэг байсан бэ?", ["silk", "tea", "salt", "horses"], 1],
      ["What was 库伦?", "库伦 гэж юу байсан бэ?", ["a Russian city", "old Ulaanbaatar (Khüree)", "a type of tea", "a camel"], 1],
      ["Who dominated the trade?", "Худалдааг хэн голлож байсан бэ?", ["Mongolian khans", "Russian nobles", "Shanxi merchants (晋商)", "Marco Polo"], 2],
      ["How was brick tea used on the steppe?", "Тал нутагт тоосго цайг хэрхэн хэрэглэдэг байсан бэ?", ["as building material", "as medicine", "as decoration", "as currency"], 3],
    ],
  ),
  L(
    "zc2-three-teachings",
    ["Confucianism, Buddhism and Daoism (儒释道)", "Күнзийн сургаал, Буддизм, Даосизм (儒释道)"],
    ["The three traditions that shaped Chinese thought and how they relate to Mongolia.", "Хятадын сэтгэлгээг бүрдүүлсэн гурван уламжлал, Монголтой хэрхэн холбогдох вэ."],
    25,
    [
      T(
        "Three teachings",
        "Гурван сургаал",
        "儒家 (Confucianism) stresses 仁 (benevolence), 礼 (ritual, propriety), 孝 (filial piety) and social harmony; it shaped family values, education and the examination system. 道家 (Daoism) values 自然 (naturalness), 无为 (non-action, not forcing) and harmony with nature. 佛教 (Buddhism) came from India around the 1st century and became Chinese through schools like 禅宗 (Chan / Zen).\n\nThe phrase 三教合一 ('the three teachings are one') reflects how ordinary Chinese often combine all three: Confucian at work, Daoist in health and nature, Buddhist in matters of life and death.",
        "儒家 (Күнзийн сургаал) 仁 (энэрэл), 礼 (ёс журам), 孝 (эцэг эхээ хүндлэх) болон нийгмийн эв нэгдлийг онцолдог; гэр бүлийн үнэт зүйл, боловсрол, шалгалтын тогтолцоог бүрдүүлсэн. 道家 (Даосизм) 自然 (байгалийн жам), 无为 (хүчлэхгүй байх, үйлдэлгүй), байгальтай эв зохицолтой байхыг эрхэмлэдэг. 佛教 (Буддизм) 1-р зууны орчим Энэтхэгээс ирж, 禅宗 (Чань / Зэн) зэрэг урсгалаар хятад шинжтэй болсон.\n\n三教合一 («гурван сургаал нэг») хэллэг энгийн хятадууд гурвууланг нь ихэвчлэн хослуулдгийг тусгадаг: ажилдаа Күнзийн, эрүүл мэнд, байгальд Даосын, амьдрал үхлийн асуудалд Буддын.",
      ),
      T(
        "Connections with Mongolia",
        "Монголтой холбоо",
        "Mongolia's main religious tradition is 藏传佛教 (Tibetan Buddhism), which spread widely from the 16th century; the 甘丹寺 (Gandan Monastery) in Ulaanbaatar is its centre. Chinese Buddhism and Tibetan Buddhism share many concepts: 慈悲 (compassion), 轮回 (rebirth), 因果 (karma, cause and effect). Mongolian traditions also include 萨满教 (shamanism) and the worship of 长生天 (Eternal Blue Sky, Мөнх хөх тэнгэр).\n\nComparing values is a rich C2 topic: 孝 resembles Mongolian respect for elders; Daoist harmony with nature resonates with nomadic ecology.",
        "Монголын гол шашны уламжлал нь XVI зуунаас өргөн дэлгэрсэн 藏传佛教 (Төвдийн буддизм); Улаанбаатар дахь 甘丹寺 (Гандан хийд) түүний төв. Хятадын буддизм, Төвдийн буддизм олон ойлголт хуваалцдаг: 慈悲 (энэрэл нигүүлсэл), 轮回 (орчлон, дахин төрөл), 因果 (үйлийн үр, шалтгаан ба үр дагавар). Монголын уламжлалд мөн 萨满教 (бөө мөргөл), 长生天 (Мөнх хөх тэнгэр)-ийг шүтэх зан үйл бий.\n\nҮнэт зүйлсийг харьцуулах нь C2-ын баялаг сэдэв: 孝 нь монголчуудын ахмадаа хүндлэхтэй төстэй; Даосын байгальтай эв зохицол нүүдлийн экологитой нийцдэг.",
      ),
      N("天 (Heaven) is central to both Chinese and Mongolian traditions: 天命 (the Mandate of Heaven) in China, Мөнх тэнгэр on the steppe.", "天 (Тэнгэр) нь хятад, монгол уламжлалын аль алинд гол байр суурьтай: Хятадад 天命 (тэнгэрийн зарлиг), тал нутагт Мөнх тэнгэр."),
    ],
    [
      ["儒家", "Rújiā", "Confucianism", "Күнзийн сургаал"],
      ["道家", "Dàojiā", "Daoism", "Даосизм"],
      ["佛教", "Fójiào", "Buddhism", "Буддизм"],
      ["孝", "xiào", "filial piety", "эцэг эхээ хүндлэх"],
      ["无为", "wúwéi", "non-action, not forcing", "хүчлэхгүй байх"],
      ["长生天", "Chángshēngtiān", "Eternal Blue Sky", "Мөнх хөх тэнгэр"],
    ],
    [
      ["儒家思想对中国的家庭观念影响很大。", "Rújiā sīxiǎng duì Zhōngguó de jiātíng guānniàn yǐngxiǎng hěn dà.", "Күнзийн сургаал Хятадын гэр бүлийн үзэл баримтлалд их нөлөөлсөн."],
      ["甘丹寺是蒙古国最大的佛教寺院。", "Gāndān Sì shì Měnggǔguó zuì dà de Fójiào sìyuàn.", "Гандан хийд бол Монгол Улсын хамгийн том буддын хийд."],
      ["蒙古人自古崇拜长生天。", "Měnggǔrén zìgǔ chóngbài Chángshēngtiān.", "Монголчууд эрт дээр үеэс Мөнх хөх тэнгэрийг шүтэж ирсэн."],
    ],
    [
      ["Which tradition stresses filial piety and ritual?", "Аль уламжлал эцэг эхээ хүндлэх, ёс журмыг онцолдог вэ?", ["Daoism", "Confucianism", "Shamanism", "Christianity"], 1],
      ["What is 无为?", "无为 гэж юу вэ?", ["hard work", "not forcing, non-action", "prayer", "war"], 1],
      ["Which form of Buddhism is main in Mongolia?", "Монголд Буддизмын аль урсгал гол вэ?", ["Chan (Zen)", "Theravada", "Tibetan Buddhism", "Pure Land"], 2],
      ["What does 三教合一 express?", "三教合一 юуг илэрхийлдэг вэ?", ["three wars", "three emperors", "three languages", "people combine the three teachings"], 3],
    ],
  ),
  L(
    "zc2-cultural-comparison",
    ["Comparing Chinese and Mongolian values", "Хятад, монгол үнэт зүйлсийг харьцуулах"],
    ["Discuss face, hospitality, family and time across the two cultures.", "Хоёр соёлын нүүр царай, зочломтгой байдал, гэр бүл, цаг хугацааг хэлэлцэх."],
    25,
    [
      T(
        "Similarities and differences",
        "Ижил төстэй ба ялгаатай тал",
        "面子 (face) matters in both cultures, but in China it is more elaborated in social rituals (给面子, 留面子). Hospitality (好客) is central to both: Chinese hosts insist on paying (抢着买单), Mongolian hosts never let a guest leave a ger without tea. Family: both value 孝 and respect for elders; Chinese culture emphasises 光宗耀祖 (bringing honour to ancestors) through education and success, Mongolian culture emphasises lineage (ясан овог) and the homeland (нутаг).\n\nTime: Chinese urban life is fast and planned (效率 efficiency); traditional Mongolian life follows the seasons, and 'Mongolian time' is famously flexible. Relations: Chinese 关系 (guanxi, connections) resembles Mongolian «танил тал».",
        "面子 (нүүр царай) хоёр соёлд хоёуланд нь чухал, гэхдээ Хятадад нийгмийн зан үйлд илүү нарийн боловсрогдсон (给面子 нүүр өгөх, 留面子 нүүр хэлтрүүлэх). Зочломтгой байдал (好客) хоёуланд нь гол байр суурьтай: хятад эзэд заавал төлөх гэж маргалддаг (抢着买单), монгол эзэд зочноо хэзээ ч цай уулгахгүй гэрээсээ гаргадаггүй. Гэр бүл: хоёулаа 孝, ахмадаа хүндлэхийг эрхэмлэдэг; хятад соёл боловсрол, амжилтаар 光宗耀祖 (өвөг дээдсээ алдаршуулах)-ийг онцолдог бол монгол соёл ясан овог, нутгаа онцолдог.\n\nЦаг хугацаа: Хятадын хотын амьдрал хурдан, төлөвлөгдсөн (效率 үр ашиг); уламжлалт монгол амьдрал улирлыг дагадаг бөгөөд «монгол цаг» уян хатан гэдгээрээ алдартай. Харилцаа: хятад 关系 (гуаньши, танил тал) нь монгол «танил тал»-тай төстэй.",
      ),
      T(
        "Discussing differences respectfully",
        "Ялгааг хүндэтгэлтэйгээр хэлэлцэх",
        "Use comparative frames that avoid judgement: 在这一点上，两国文化有相似之处 (on this point the two cultures are similar), 相比之下 (by comparison), 各有特色 (each has its own character), 不能一概而论 (one cannot generalise). Avoid stereotypes (刻板印象): not all Chinese are business-minded, not all Mongolians are herders.\n\nAt C2, intercultural competence (跨文化交际能力) is as important as grammar.",
        "Дүгнэлтээс зайлсхийсэн харьцуулах хэв маяг хэрэглэ: 在这一点上，两国文化有相似之处 (энэ талаар хоёр орны соёл төстэй), 相比之下 (харьцуулбал), 各有特色 (тус бүр өөрийн онцлогтой), 不能一概而论 (нэг хэвээр ерөнхийлж болохгүй). Хэвшмэл ойлголтоос (刻板印象) зайлсхий: бүх хятад бизнесийн сэтгэлгээтэй биш, бүх монгол малчин биш.\n\nC2 түвшинд соёл хоорондын харилцааны чадвар (跨文化交际能力) дүрэмтэй адил чухал.",
      ),
      N("不能一概而论 is your best friend when a Chinese friend asks 'Are all Mongolians…?'", "Хятад найз тань «Бүх монголчууд … уу?» гэж асуухад 不能一概而论 таны хамгийн сайн туслах."),
    ],
    [
      ["面子", "miànzi", "face, dignity", "нүүр царай"],
      ["好客", "hàokè", "hospitable", "зочломтгой"],
      ["关系", "guānxi", "connections, guanxi", "танил тал"],
      ["刻板印象", "kèbǎn yìnxiàng", "stereotype", "хэвшмэл ойлголт"],
      ["一概而论", "yígài ér lùn", "to generalise", "нэг хэвээр ерөнхийлөх"],
      ["跨文化交际", "kuà wénhuà jiāojì", "intercultural communication", "соёл хоорондын харилцаа"],
    ],
    [
      ["中蒙两国的人都非常好客。", "Zhōng Měng liǎng guó de rén dōu fēicháng hàokè.", "Монгол, Хятад хоёр орны хүмүүс хоёулаа маш зочломтгой."],
      ["这个问题不能一概而论。", "Zhège wèntí bù néng yígài ér lùn.", "Энэ асуудлыг нэг хэвээр ерөнхийлж болохгүй."],
      ["相比之下，蒙古人的时间观念更灵活。", "Xiāngbǐ zhī xià, Měnggǔrén de shíjiān guānniàn gèng línghuó.", "Харьцуулбал монголчуудын цаг хугацааны ойлголт илүү уян хатан."],
    ],
    [
      ["What is 关系 closest to in Mongolian?", "关系 монгол хэлний аль үгтэй хамгийн ойр вэ?", ["нутаг", "танил тал", "ясан овог", "зочин"], 1],
      ["What is a 刻板印象?", "刻板印象 гэж юу вэ?", ["a printed picture", "a stereotype", "a good impression", "a memory"], 1],
      ["Which phrase avoids generalising?", "Аль хэллэг ерөнхийлөхөөс зайлсхийдэг вэ?", ["所有人都…", "肯定是…", "不能一概而论", "大家都知道…"], 2],
      ["What does 光宗耀祖 mean?", "光宗耀祖 юу гэсэн утгатай вэ?", ["to travel far", "to make money", "to honour one's teachers", "to bring honour to one's ancestors"], 3],
    ],
  ),
  L(
    "zc2-reading-tea-road-essay",
    ["Reading: tea, camels and friendship", "Уншлага: цай, тэмээ, нөхөрлөл"],
    ["A literary essay on the Tea Road and what it means today.", "Цайны зам ба өнөөдөр түүний утга учрын тухай уран сайхны эсээ."],
    30,
    [
      T(
        "The essay",
        "Эсээ",
        "一杯奶茶里的历史\n\n每天早上，乌兰巴托的许多家庭都会煮上一锅奶茶。很少有人想到，这杯咸咸的奶茶背后，竟藏着一条万里之遥的古道。\n三百年前，满载砖茶的驼队从张家口出发，穿越茫茫戈壁，历时数月才能抵达库伦。驼铃声声，伴随着商人的希望，也伴随着风沙与艰辛。正是这些不知名的赶驼人，把南方的茶叶、北方的皮毛和沿途的语言、习俗连在了一起。\n如今，驼队早已被铁路和卡车取代，但这条路并没有消失。它化作了奶茶的香味，化作了蒙古语里的汉语借词，也化作了今天三国之间的合作与往来。\n“茶为媒，路相连。”历史告诉我们，邻国之间的交往，归根结底是普通人之间的交往。一杯奶茶，喝的是生活，品的是历史。",
        "Орчуулга: «Нэг аяга сүүтэй цай доторх түүх. Өглөө бүр Улаанбаатарын олон айл нэг тогоо сүүтэй цай чанадаг. Энэ давстай сүүтэй цайны цаана түмэн газрын хол эртний зам нуугдаж байгааг цөөхөн хүн санадаг. Гурван зуун жилийн өмнө тоосго цай ачсан тэмээн жин Чуулалт хаалгаас гарч, уудам Говийг гатлан хэдэн сар явж байж Хүрээнд хүрдэг байв. Тэмээний хонхны жингэнээ худалдаачдын найдварыг дагалдахын хамт салхи шуурга, зовлон бэрхшээлийг ч дагалддаг байв. Яг эдгээр нэр нь үл мэдэгдэх тэмээчид өмнөдийн цай, хойдын арьс ширийг замын дагуух хэл, зан заншилтай холбосон юм. Өнөөдөр тэмээн жинг аль хэдийн төмөр зам, ачааны машин орлосон ч энэ зам устаагүй. Тэр сүүтэй цайны үнэр болж, монгол хэл дэх хятад зээлдэц үг болж, өнөөгийн гурван улсын хамтын ажиллагаа, харилцаа болон хувирсан. «Цай зуучилж, зам холбоно.» Түүх бидэнд хөрш орнуудын харилцаа эцсийн дүндээ энгийн хүмүүсийн харилцаа гэдгийг сургадаг. Нэг аяга сүүтэй цай — уух нь амьдрал, амтлах нь түүх.»",
      ),
      T(
        "Literary techniques",
        "Уран сайхны арга",
        "This is a 散文 (literary essay): it moves from a small everyday object (a cup of milk tea) to a big theme (history and friendship). Techniques: contrast between past and present (三百年前 / 如今), sensory detail (驼铃声声 the ringing of camel bells, 香味 aroma), 排比 with 化作了… three times, a quoted motto (茶为媒，路相连), and a balanced final line (喝的是生活，品的是历史).\n\n竟 (unexpectedly), 茫茫 (boundless), 历时 (to last, take time), 抵达 (to arrive, formal), 取代 (to replace) and 媒 (go-between) are worth learning.",
        "Энэ бол 散文 (уран сайхны эсээ): өдөр тутмын жижиг зүйлээс (нэг аяга сүүтэй цай) том сэдэв (түүх ба нөхөрлөл) рүү шилждэг. Арга: өнгөрсөн ба одоогийн эсрэгцэл (三百年前 / 如今), мэдрэхүйн нарийн дүрслэл (驼铃声声 тэмээний хонхны жингэнээ, 香味 үнэр), 化作了…-г гурван удаа давтсан 排比, ишлэсэн уриа (茶为媒，路相连), тэнцвэртэй төгсгөлийн мөр (喝的是生活，品的是历史).\n\n竟 (санаандгүй), 茫茫 (уудам), 历时 (үргэлжлэх), 抵达 (хүрэх, албан), 取代 (орлох), 媒 (зуучлагч) зэрэг үгийг сурах нь зүйтэй.",
      ),
      N("Try writing your own 散文 starting from a Mongolian object: a horse-head fiddle, a deel, a bowl of airag.", "Монгол эд зүйлээс эхэлсэн өөрийн 散文 бичиж үзээрэй: морин хуур, дээл, аяга айраг."),
    ],
    [
      ["散文", "sǎnwén", "literary essay, prose", "уран сайхны эсээ"],
      ["茫茫", "mángmáng", "boundless, vast", "уудам"],
      ["驼铃", "tuólíng", "camel bell", "тэмээний хонх"],
      ["抵达", "dǐdá", "to arrive (formal)", "хүрэх"],
      ["取代", "qǔdài", "to replace", "орлох"],
      ["化作", "huàzuò", "to turn into (literary)", "хувирах"],
    ],
    [
      ["驼队穿越茫茫戈壁，历时数月才能抵达库伦。", "Tuóduì chuānyuè mángmáng Gēbì, lìshí shù yuè cái néng dǐdá Kùlún.", "Тэмээн жин уудам Говийг гатлан хэдэн сар явж байж Хүрээнд хүрдэг байв."],
      ["驼队早已被铁路和卡车取代。", "Tuóduì zǎoyǐ bèi tiělù hé kǎchē qǔdài.", "Тэмээн жинг аль хэдийн төмөр зам, ачааны машин орлосон."],
      ["一杯奶茶，喝的是生活，品的是历史。", "Yì bēi nǎichá, hē de shì shēnghuó, pǐn de shì lìshǐ.", "Нэг аяга сүүтэй цай — уух нь амьдрал, амтлах нь түүх."],
    ],
    [
      ["What everyday object starts the essay?", "Эсээ ямар өдөр тутмын зүйлээр эхэлдэг вэ?", ["a camel", "a cup of milk tea", "a train ticket", "a letter"], 1],
      ["How long did the caravan take to reach Khüree?", "Тэмээн жин Хүрээнд хүрэхэд хэр удаан явдаг байсан бэ?", ["a few days", "several months", "a year", "a week"], 1],
      ["What has the Tea Road 'turned into' today, according to the essay?", "Эсээнд Цайны зам өнөөдөр юу болж «хувирсан» бэ?", ["a museum only", "nothing", "the aroma of tea, loanwords and cooperation", "a motorway"], 2],
      ["What kind of text is this?", "Энэ ямар төрлийн бичвэр вэ?", ["a news report", "a contract", "an academic abstract", "a literary essay (散文)"], 3],
    ],
  ),
];

export const chineseC2Part4: Module[] = [
  mod(7, "diplomacy-and-formal-occasions", bi("Diplomacy and formal occasions", "Дипломат ба албан ёслол"), bi("Diplomatic language, banquets and toasts, ceremony speeches, courtesy phrases, and a banquet in Hohhot.", "Дипломат хэл, хүлээн авалт ба хундага, ёслолын үг, ёс журмын хэллэг, Хөх хот дахь хүлээн авалт."), m7),
  mod(8, "history-and-culture", bi("History and culture", "Түүх ба соёл"), bi("The Yuan dynasty, the Tea Road, the three teachings, comparing values, and a literary essay on milk tea.", "Юань гүрэн, Цайны зам, гурван сургаал, үнэт зүйлсийг харьцуулах, сүүтэй цайны тухай уран сайхны эсээ."), m8),
];

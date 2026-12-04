import type { Bi, Lesson, Module, VocabularyItem } from "../types";
import { bi, lesson, note, q, quiz, text } from "./build";

/*
 * Mongolian — A2 (Elementary), modules 3–6.
 *
 * DRAFT CONTENT, NOT PUBLISHED: part of the in-development A2 course (see mongolian-a2.ts). Must be
 * checked by a qualified Mongolian teacher before publication.
 */

const v = (mn: string, latin: string, en: string): VocabularyItem => ({ mn, latin, en });
const ex = (mn: string, latin: string, en: string) => ({ mn, latin, en });

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/* ───────────── Module 3: Shopping and comparing ───────────── */

const clothes = lesson(
  "clothes-and-sizes",
  bi("Clothes and sizes", "Хувцас ба хэмжээ"),
  bi("Ask for a size and colour, and try things on.", "Хэмжээ, өнгө асууж, өмсөж үзэх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Asking for clothes", "Хувцас асуух"),
        bi(
          "To ask whether a shop has something, use … байна уу? (Is there…? Do you have…?): Цамц байна уу? (Do you have shirts?)\n\nTo ask for a particular colour or size, describe it with -тай / -тэй / -той (“with”) and add нь (“the one”):\n\n• Улаан өнгөтэй нь байна уу? (Do you have a red one?)\n• Хар өнгөтэй нь байна уу? (Do you have it in black?)\n• Том хэмжээтэй нь байна уу? (Do you have it in a large size?)\n\nColours you already know work here: улаан (red), цэнхэр (blue), хар (black), цагаан (white), ногоон (green), шар (yellow).",
          "Дэлгүүрт ямар нэг юм байгаа эсэхийг “… байна уу?” гэж асууна: Цамц байна уу?\n\nТодорхой өнгө, хэмжээ асуухдаа -тай/-тэй/-той нөхцлөөр тодотгоод “нь” гэж нэмнэ:\n\n• Улаан өнгөтэй нь байна уу?\n• Хар өнгөтэй нь байна уу?\n• Том хэмжээтэй нь байна уу?\n\nМэддэг өнгөнүүдээ хэрэглээрэй: улаан, цэнхэр, хар, цагаан, ногоон, шар.",
        ),
      ),
      text(
        bi("Trying things on", "Өмсөж үзэх"),
        bi(
          "өмсөх means to put on or wear clothes. -аад үзэх means “do it and see”, so өмсөөд үзэх is “to try on”: Өмсөөд үзэж болох уу? (May I try it on?)\n\nAfter trying, say how it is with надад (“for me, on me”):\n\n• Надад том байна. (It's too big for me.)\n• Надад бага байна. (It's too small for me.)\n• Яг таарч байна. (It fits perfectly.)\n\nтаарах is about the right size; зохих is about looking good: Танд их зохиж байна (It really suits you).",
          "“Өмсөх” нь хувцас өмсөх. “-аад үзэх” нь “хийгээд үзэх” гэсэн утгатай тул “өмсөөд үзэх” гэдэг нь хувцсаа туршиж өмсөх: Өмсөөд үзэж болох уу?\n\nӨмсөж үзсэнийхээ дараа “надад” гэж хэлнэ:\n\n• Надад том байна.\n• Надад бага байна.\n• Яг таарч байна.\n\n“Таарах” нь хэмжээ тохирох, “зохих” нь хүнд гоё харагдах: Танд их зохиж байна.",
        ),
      ),
      note(
        bi(
          "In shops you will also hear the Russian loan размер (size) and the letters S, M, L. Shoe sizes are European: 38, 42 and so on. Гутал means both shoes and boots.",
          "Дэлгүүрт “размер” гэсэн орос үг, S, M, L үсгийг бас хэрэглэдэг. Гутлын хэмжээ Европын системээр: 38, 42 гэх мэт. “Гутал” гэдэг нь бүх төрлийн гуталд хэрэглэгдэнэ.",
        ),
      ),
    ],
    vocabulary: [
      v("цамц", "tsamts", "shirt, top"),
      v("өмд", "ömd", "trousers"),
      v("гутал", "gutal", "shoes, boots"),
      v("малгай", "malgai", "hat"),
      v("даашинз", "daashinz", "dress"),
      v("хүрэм", "khürem", "jacket"),
      v("хэмжээ", "khemjee", "size"),
      v("өнгө", "öngö", "colour"),
      v("өмсөх", "ömsökh", "to put on, to wear"),
      v("таарах", "taarakh", "to fit (in size)"),
    ],
    examples: [
      ex("Энэ цамцыг өмсөөд үзэж болох уу?", "Ene tsamtsyg ömsööd üzej bolokh uu?", "May I try this shirt on?"),
      ex("Хар өнгөтэй нь байна уу?", "Khar öngötei ni baina uu?", "Do you have it in black?"),
      ex("Энэ гутал надад бага байна.", "Ene gutal nadad baga baina.", "These shoes are too small for me."),
      ex("Яг таарч байна.", "Yag taarch baina.", "It fits perfectly."),
      ex("Танд их зохиж байна.", "Tand ikh zokhij baina.", "It really suits you."),
    ],
    quiz: quiz([
      q("q1", bi("How do you ask “May I try it on?”", "“May I try it on?” гэж хэрхэн асуух вэ?"), [bi("Өмсөөгүй юу?", "Өмсөөгүй юу?"), bi("Өмсөөд үзэж болох уу?", "Өмсөөд үзэж болох уу?"), bi("Өмсөх гэж байна.", "Өмсөх гэж байна.")], 1),
      q("q2", bi("“Надад бага байна” means…", "“Надад бага байна” гэдэг нь…"), [bi("It's too small for me", "Надад жижиг байна"), bi("It's too big for me", "Надад том байна"), bi("It suits me", "Надад зохиж байна")], 0),
      q("q3", bi("Which verb is about the right size?", "Аль үйл үг хэмжээ тохирохыг заадаг вэ?"), [bi("зохих", "зохих"), bi("өмсөх", "өмсөх"), bi("таарах", "таарах")], 2),
      q("q4", bi("“Do you have a red one?” is…", "“Do you have a red one?” гэдэг нь…"), [bi("Улаан байсан уу?", "Улаан байсан уу?"), bi("Улаан өнгөтэй нь байна уу?", "Улаан өнгөтэй нь байна уу?"), bi("Улаан өнгө өмсөнө.", "Улаан өнгө өмсөнө.")], 1),
    ]),
  },
);

const comparing = lesson(
  "bigger-cheaper-better",
  bi("Bigger, cheaper, better", "Том, хямд, сайн: харьцуулалт"),
  bi("Compare things with -аас / -ээс илүү.", "-аас/-ээс илүү гэж харьцуулах."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("X is bigger than Y", "X нь Y-ээс том"),
        bi(
          "Mongolian compares with the ablative case, the “from” ending. Put the thing you compare against in the ablative; the adjective does not change:\n\nУлаанбаатар Дарханаас том. (Ulaanbaatar is bigger than Darkhan; literally “from Darkhan, big”.)\n\nYou can add илүү (more) for emphasis: Энэ дээл тэр дээлээс илүү үнэтэй (This deel is more expensive than that one).\n\nThe ending follows vowel harmony:\n• а, у words → -аас: Дархан → Дарханаас, зах → захаас\n• о words → -оос: хот → хотоос\n• э, и, ү words → -ээс: дээл → дээлээс, ээж → ээжээс, гэр → гэрээс\n• ө words → -өөс: Хөвсгөл → Хөвсгөлөөс, өчигдөр → өчигдрөөс\n• after a long vowel or a diphthong add г: Сараа → Сараагаас, далай → далайгаас\n\nPronouns: би → надаас (than me), чи → чамаас, та → танаас, тэр → түүнээс.",
          "Монгол хэлэнд гарахын тийн ялгалаар харьцуулдаг. Харьцуулж буй зүйлийг гарахын тийн ялгалд тавихад тэмдэг нэр өөрчлөгдөхгүй:\n\nУлаанбаатар Дарханаас том.\n\nТодотгохдоо “илүү” гэж нэмж болно: Энэ дээл тэр дээлээс илүү үнэтэй.\n\nНөхцөл нь эгшгийн зохицлоор:\n• а, у → -аас: Дарханаас, захаас\n• о → -оос: хотоос\n• э, и, ү → -ээс: дээлээс, ээжээс, гэрээс\n• ө → -өөс: Хөвсгөлөөс, өчигдрөөс\n• урт эгшиг, хос эгшгийн дараа г нэмнэ: Сараагаас, далайгаас\n\nТөлөөний үг: надаас, чамаас, танаас, түүнээс.",
        ),
      ),
      text(
        bi("The most, and a bit more", "Хамгийн, арай"),
        bi(
          "For “the most”, put хамгийн before the adjective: хамгийн том (the biggest), хамгийн хямд (the cheapest), хамгийн сайн (the best). Аль нь хамгийн хямд вэ? (Which is the cheapest?)\n\nарай means “a bit (more)”: арай том (a bit bigger), арай хямд (a bit cheaper). In a shop, Арай хямд нь байна уу? means “Do you have a cheaper one?”",
          "“Хамгийн” гэдгийг тэмдэг нэрийн өмнө тавина: хамгийн том, хамгийн хямд, хамгийн сайн. Аль нь хамгийн хямд вэ?\n\n“Арай” нь “бага зэрэг илүү” гэсэн утгатай: арай том, арай хямд. Дэлгүүрт: Арай хямд нь байна уу?",
        ),
      ),
      note(
        bi(
          "Watch the stem of words like өчигдөр: the last vowel drops before the ending, giving өчигдрөөс (than yesterday). You will meet more of these “fleeting vowels” as you go.",
          "“Өчигдөр” зэрэг үгэнд нөхцөл залгахад сүүлийн эгшиг гээгддэг: өчигдрөөс. Ийм гээгдэх эгшигтэй үгтэй цаашид олон удаа таарна.",
        ),
      ),
    ],
    vocabulary: [
      v("том", "tom", "big"),
      v("жижиг", "jijig", "small"),
      v("хямд", "khyamd", "cheap"),
      v("үнэтэй", "ünetei", "expensive"),
      v("илүү", "ilüü", "more"),
      v("хамгийн", "khamgiin", "the most (-est)"),
      v("арай", "arai", "a bit (more)"),
      v("өндөр", "öndör", "tall, high"),
      v("аль", "al", "which"),
    ],
    examples: [
      ex("Улаанбаатар Дарханаас том.", "Ulaanbaatar Darkhanaas tom.", "Ulaanbaatar is bigger than Darkhan."),
      ex("Миний ах надаас өндөр.", "Minii akh nadaas öndör.", "My older brother is taller than me."),
      ex("Өнөөдөр өчигдрөөс хүйтэн байна.", "Önöödör öchigdröös khüiten baina.", "Today is colder than yesterday."),
      ex("Энэ дээл тэр дээлээс илүү үнэтэй.", "Ene deel ter deelees ilüü ünetei.", "This deel is more expensive than that one."),
      ex("Аль нь хамгийн хямд вэ?", "Al ni khamgiin khyamd ve?", "Which one is the cheapest?"),
    ],
    quiz: quiz([
      q("q1", bi("“Than mum”: the ablative of ээж is…", "“Ээж”-ийн гарахын тийн ялгал аль нь вэ?"), [bi("ээжаас", "ээжаас"), bi("ээжоос", "ээжоос"), bi("ээжээс", "ээжээс")], 2, bi("э words take -ээс.", "э эгшигтэй үг -ээс авна.")),
      q("q2", bi("“Ulaanbaatar is bigger than Darkhan” is…", "“Ulaanbaatar is bigger than Darkhan” гэдэг нь…"), [bi("Улаанбаатар Дархантай том.", "Улаанбаатар Дархантай том."), bi("Улаанбаатар Дарханаас том.", "Улаанбаатар Дарханаас том."), bi("Дархан Улаанбаатараас том.", "Дархан Улаанбаатараас том.")], 1),
      q("q3", bi("“хамгийн хямд” means…", "“Хамгийн хямд” гэдэг нь…"), [bi("the cheapest", "хамгийн хямд"), bi("a bit cheaper", "арай хямд"), bi("very expensive", "их үнэтэй")], 0),
      q("q4", bi("“Taller than me” is…", "“Taller than me” гэдэг нь…"), [bi("надад өндөр", "надад өндөр"), bi("миний өндөр", "миний өндөр"), bi("надаас өндөр", "надаас өндөр")], 2),
    ]),
  },
);

const market = lesson(
  "at-the-market",
  bi("At the market", "Зах дээр"),
  bi("Narantuul and other markets: asking prices and bargaining.", "Нарантуул зэрэг зах: үнэ асууж, тохирох."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Asking the price", "Үнэ асуух"),
        bi(
          "Ulaanbaatar's biggest market is Нарантуул, often called Хар зах (“the black market”). In shops prices are fixed, but at the market you can ask for a discount.\n\nTo ask the price: Энэ хэд вэ? (How much is this?) or Энэ ямар үнэтэй вэ? Prices are in төгрөг, usually in thousands:\n\n• мянга (1,000), таван мянга (5,000), арван мянга (10,000)\n• хорин мянга (20,000), тавин мянга (50,000), зуун мянга (100,000)\n\nA number in front of another word takes -н: тав → таван мянга, арав → арван мянга.",
          "Улаанбаатарын хамгийн том зах бол Нарантуул, “Хар зах” гэж бас нэрлэдэг. Дэлгүүрт үнэ тогтмол байдаг ч захад үнэ буулгуулж болно.\n\nҮнэ асуухдаа: Энэ хэд вэ? эсвэл Энэ ямар үнэтэй вэ? Үнийг төгрөгөөр, ихэвчлэн мянгаар хэлдэг:\n\n• мянга, таван мянга, арван мянга\n• хорин мянга, тавин мянга, зуун мянга\n\nТоо өөр үгийн өмнө орохдоо -н авна: таван мянга, арван мянга.",
        ),
      ),
      text(
        bi("Dialogue: bargaining", "Харилцан яриа: үнэ тохирох"),
        bi(
          "Худалдагч: Юу авах вэ?\nАнна: Энэ малгай хэд вэ?\nХудалдагч: Гучин мянга.\nАнна: Хэтэрхий үнэтэй байна. Хямдруулж болох уу?\nХудалдагч: За, хорин таван мянга болгоё.\nАнна: Хорин мянга болох уу?\nХудалдагч: За, за, болно.\nАнна: Баярлалаа! Нэгийг авъя.",
          "Худалдагч: Юу авах вэ?\nАнна: Энэ малгай хэд вэ?\nХудалдагч: Гучин мянга.\nАнна: Хэтэрхий үнэтэй байна. Хямдруулж болох уу?\nХудалдагч: За, хорин таван мянга болгоё.\nАнна: Хорин мянга болох уу?\nХудалдагч: За, за, болно.\nАнна: Баярлалаа! Нэгийг авъя.",
        ),
      ),
      note(
        bi(
          "Markets are crowded: keep your bag in front of you and your phone out of your back pocket. Bargain with a smile; it is a conversation, not a fight.",
          "Зах хөл хөдөлгөөн ихтэй: цүнхээ урдаа барьж, утсаа арын халаасандаа бүү хий. Үнэ тохирохдоо инээмсэглээрэй, энэ бол маргаан биш, яриа.",
        ),
      ),
    ],
    vocabulary: [
      v("зах", "zakh", "market"),
      v("үнэ", "üne", "price"),
      v("төгрөг", "tögrög", "tögrög (Mongolian currency)"),
      v("мянга", "myanga", "thousand"),
      v("хэд вэ?", "khed ve?", "how much?"),
      v("хэтэрхий", "khetekhii", "too (much)"),
      v("хямдруулах", "khyamdruulakh", "to give a discount"),
      v("худалдагч", "khudaldagch", "seller"),
      v("авах", "avakh", "to buy, to take"),
      v("цүнх", "tsünkh", "bag"),
    ],
    examples: [
      ex("Энэ хэд вэ?", "Ene khed ve?", "How much is this?"),
      ex("Хэтэрхий үнэтэй байна.", "Kheterkhii ünetei baina.", "It's too expensive."),
      ex("Хямдруулж болох уу?", "Khyamdruulj bolokh uu?", "Could you give me a discount?"),
      ex("Хорин мянга болгоё.", "Khorin myanga bolgoyo.", "Let's make it twenty thousand."),
      ex("Хоёрыг авъя.", "Khoyoryg avya.", "I'll take two."),
    ],
    quiz: quiz([
      q("q1", bi("What does Анна say when the price seems high?", "Үнэ өндөр санагдахад Анна юу гэсэн бэ?"), [bi("Хэтэрхий үнэтэй байна.", "Хэтэрхий үнэтэй байна."), bi("Яг таарч байна.", "Яг таарч байна."), bi("Хоёрыг авъя.", "Хоёрыг авъя.")], 0),
      q("q2", bi("How much does Анна pay in the end?", "Эцэст нь Анна хэдэн төгрөг төлсөн бэ?"), [bi("30,000", "Гучин мянга"), bi("25,000", "Хорин таван мянга"), bi("20,000", "Хорин мянга")], 2),
      q("q3", bi("“мянга” means…", "“Мянга” гэдэг нь…"), [bi("hundred", "зуу"), bi("thousand", "мянга"), bi("ten thousand", "арван мянга")], 1),
      q("q4", bi("“Хямдруулж болох уу?” asks…", "“Хямдруулж болох уу?” гэж юу асууж байна вэ?"), [bi("Can I pay by card?", "Картаар төлж болох уу?"), bi("Can I try it on?", "Өмсөөд үзэж болох уу?"), bi("Could you give me a discount?", "Үнэ буулгаж болох уу?")], 2),
    ]),
  },
);

const paying = lesson(
  "paying-and-receipts",
  bi("Paying, change and receipts", "Төлбөр, хариулт, баримт"),
  bi("Cards, cash, change and the e-receipt (И-баримт).", "Карт, бэлэн мөнгө, хариулт, И-баримт."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("Card or cash?", "Картаар уу, бэлнээр үү?"),
        bi(
          "Most shops in the city take cards. The cashier may ask: Картаар уу, бэлнээр үү? (By card or in cash?) Answer Картаар (By card) or Бэлнээр (In cash). The ending -аар / -ээр means “by, with”; you will learn it properly in Module 5.\n\nUseful phrases:\n• Нийт хэд болох вэ? (How much is it in total?)\n• Картаар төлж болох уу? (Can I pay by card?)\n• Задгай мөнгө байна уу? (Do you have small change?)\n• Задгай алга. (I have no small change.)\n• Хариултаа аваарай. (Here is your change, literally “please take your change”.)",
          "Хотын ихэнх дэлгүүр картаар төлбөр авдаг. Кассчин “Картаар уу, бэлнээр үү?” гэж асууж магадгүй. “Картаар” эсвэл “Бэлнээр” гэж хариулна. -аар/-ээр нөхцлийг 5-р бүлэгт дэлгэрэнгүй үзнэ.\n\nХэрэгтэй хэллэг:\n• Нийт хэд болох вэ?\n• Картаар төлж болох уу?\n• Задгай мөнгө байна уу?\n• Задгай алга.\n• Хариултаа аваарай.",
        ),
      ),
      text(
        bi("The e-receipt: И-баримт", "И-баримт"),
        bi(
          "In Mongolia, every sale is registered in a national system called И-баримт (e-receipt). The receipt has a QR code; people scan it in the e-barimt app, get back a small part of the VAT and take part in a lottery. Shops will often ask: Баримт авах уу? (Do you want the receipt?) You can say Баримт өгөөч (Please give me the receipt).",
          "Монголд худалдан авалт бүр “И-баримт” системд бүртгэгддэг. Баримт дээр QR код байдаг бөгөөд үүнийг аппликейшнаар уншуулж НӨАТ-ын багахан хэсгийг буцааж авах, сугалаанд оролцох боломжтой. Дэлгүүрт “Баримт авах уу?” гэж асуудаг. “Баримт өгөөч” гэж хэлж болно.",
        ),
      ),
      note(
        bi(
          "Хариултаа аваарай and Баримтаа аваарай use the “own” ending -аа: “take your (own) change / receipt”. You will learn this ending in Module 6.",
          "“Хариултаа аваарай”, “Баримтаа аваарай” гэдэгт “өөрийн” гэсэн -аа нөхцөл орсон. Энэ нөхцлийг 6-р бүлэгт үзнэ.",
        ),
      ),
    ],
    vocabulary: [
      v("төлөх", "tölökh", "to pay"),
      v("карт", "kart", "card"),
      v("бэлэн мөнгө", "belen möngö", "cash"),
      v("картаар", "kartaar", "by card"),
      v("бэлнээр", "belneer", "in cash"),
      v("хариулт", "khariult", "change (money back)"),
      v("задгай мөнгө", "zadgai möngö", "small change"),
      v("баримт", "barimt", "receipt"),
      v("нийт", "niit", "total, in total"),
    ],
    examples: [
      ex("Картаар төлж болох уу?", "Kartaar tölj bolokh uu?", "Can I pay by card?"),
      ex("Нийт хэд болох вэ?", "Niit khed bolokh ve?", "How much is it in total?"),
      ex("Задгай мөнгө байна уу?", "Zadgai möngö baina uu?", "Do you have small change?"),
      ex("Хариултаа аваарай.", "Khariultaa avaarai.", "Here is your change."),
      ex("Баримт өгөөч.", "Barimt ögööch.", "Please give me the receipt."),
    ],
    quiz: quiz([
      q("q1", bi("“Картаар уу, бэлнээр үү?” means…", "“Картаар уу, бэлнээр үү?” гэдэг нь…"), [bi("Do you have a card?", "Карт байна уу?"), bi("By card or in cash?", "Картаар уу, бэлэн мөнгөөр үү?"), bi("Where is the cash machine?", "Бэлэн мөнгөний машин хаана байна?")], 1),
      q("q2", bi("In a shop, “хариулт” is…", "Дэлгүүрт “хариулт” гэдэг нь…"), [bi("the change", "буцааж өгөх мөнгө"), bi("the receipt", "баримт"), bi("the total", "нийт дүн")], 0),
      q("q3", bi("How do you ask “How much is it in total?”", "“How much is it in total?” гэж хэрхэн асуух вэ?"), [bi("Задгай байна уу?", "Задгай байна уу?"), bi("Баримт авах уу?", "Баримт авах уу?"), bi("Нийт хэд болох вэ?", "Нийт хэд болох вэ?")], 2),
    ]),
  },
);

const buyingDeel = lesson(
  "conversation-buying-a-deel",
  bi("Conversation: buying a deel", "Яриа: дээл худалдаж авах"),
  bi("Put it together at a deel shop.", "Дээлийн дэлгүүрт бүгдийг хэрэглэх."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Худалдагч: Сайн байна уу? Юу сонирхож байна?\nЭмма: Сайн байна уу? Би дээл авмаар байна. Цэнхэр өнгөтэй нь байна уу?\nХудалдагч: Байгаа. Энэ торгон дээл ямар вэ?\nЭмма: Их гоё юм. Өмсөөд үзэж болох уу?\nХудалдагч: Болно, болно. Өмсөөд үзээрэй.\nЭмма: Надад арай том байна. Жижиг хэмжээтэй нь байна уу?\nХудалдагч: Энэ нэг хэмжээгээр жижиг.\nЭмма: Яг таарч байна! Хэд вэ?\nХудалдагч: Гурван зуун тавин мянга.\nЭмма: Тэр ногоон дээлээс үнэтэй юм байна. Хямдруулж болох уу?\nХудалдагч: Энэ манай хамгийн чанартай торго. За, гурван зуун мянга болгоё.\nЭмма: За, авъя. Картаар төлж болох уу?\nХудалдагч: Болно. Баримтаа аваарай. Сайхан өмсөөрэй!",
          "Худалдагч: Сайн байна уу? Юу сонирхож байна?\nЭмма: Сайн байна уу? Би дээл авмаар байна. Цэнхэр өнгөтэй нь байна уу?\nХудалдагч: Байгаа. Энэ торгон дээл ямар вэ?\nЭмма: Их гоё юм. Өмсөөд үзэж болох уу?\nХудалдагч: Болно, болно. Өмсөөд үзээрэй.\nЭмма: Надад арай том байна. Жижиг хэмжээтэй нь байна уу?\nХудалдагч: Энэ нэг хэмжээгээр жижиг.\nЭмма: Яг таарч байна! Хэд вэ?\nХудалдагч: Гурван зуун тавин мянга.\nЭмма: Тэр ногоон дээлээс үнэтэй юм байна. Хямдруулж болох уу?\nХудалдагч: Энэ манай хамгийн чанартай торго. За, гурван зуун мянга болгоё.\nЭмма: За, авъя. Картаар төлж болох уу?\nХудалдагч: Болно. Баримтаа аваарай. Сайхан өмсөөрэй!",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "• Юу сонирхож байна? (What are you interested in?) is how shop assistants greet you.\n• Тэр ногоон дээлээс үнэтэй: comparison with -ээс.\n• хамгийн чанартай: the best quality.\n• Сайхан өмсөөрэй! (Wear it well!) is the traditional wish when someone buys new clothes. Reply Баярлалаа.",
          "• “Юу сонирхож байна?” гэж худалдагч угтдаг.\n• “Тэр ногоон дээлээс үнэтэй”: -ээс харьцуулалт.\n• “Хамгийн чанартай”: хамгийн сайн чанартай.\n• “Сайхан өмсөөрэй!” гэж шинэ хувцас авсан хүнд ерөөдөг. “Баярлалаа” гэж хариулна.",
        ),
      ),
      note(
        bi(
          "A deel is worn with a бүс (sash). Many Mongolians buy a new deel for Tsagaan Sar or Naadam; silk (торго) deels are for celebrations, cotton and wool ones for every day.",
          "Дээлийг бүстэй өмсдөг. Олон хүн Цагаан сар, Наадмаар шинэ дээл өмсдөг; торгон дээл баяр ёслолд, даавуун, ноосон дээл өдөр тутамд.",
        ),
      ),
    ],
    vocabulary: [
      v("дээл", "deel", "deel (traditional robe)"),
      v("торго", "torgo", "silk"),
      v("торгон", "torgon", "made of silk"),
      v("бүс", "büs", "sash, belt"),
      v("гоё", "goyo", "beautiful, nice"),
      v("сонирхох", "sonirkhokh", "to be interested in"),
      v("чанартай", "chanartai", "of good quality"),
      v("Сайхан өмсөөрэй!", "Saikhan ömsöörei!", "Wear it well!"),
    ],
    examples: [
      ex("Би дээл авмаар байна.", "Bi deel avmaar baina.", "I'd like to buy a deel."),
      ex("Надад арай том байна.", "Nadad arai tom baina.", "It's a bit big for me."),
      ex("Тэр ногоон дээлээс үнэтэй юм байна.", "Ter nogoon deelees ünetei yum baina.", "It's more expensive than that green deel."),
      ex("Сайхан өмсөөрэй!", "Saikhan ömsöörei!", "Wear it well!"),
    ],
    quiz: quiz([
      q("q1", bi("What colour does Эмма ask for?", "Эмма ямар өнгөтэй дээл асуусан бэ?"), [bi("Green", "Ногоон"), bi("Red", "Улаан"), bi("Blue", "Цэнхэр")], 2),
      q("q2", bi("What was wrong with the first deel?", "Эхний дээл ямар байсан бэ?"), [bi("A bit big", "Арай том"), bi("Too expensive only", "Зөвхөн үнэтэй"), bi("The wrong colour", "Өнгө нь буруу")], 0),
      q("q3", bi("What price did they agree on?", "Ямар үнээр тохирсон бэ?"), [bi("350,000", "Гурван зуун тавин мянга"), bi("300,000", "Гурван зуун мянга"), bi("250,000", "Хоёр зуун тавин мянга")], 1),
      q("q4", bi("“Сайхан өмсөөрэй!” is…", "“Сайхан өмсөөрэй!” гэдэг нь…"), [bi("a wish when someone buys clothes", "шинэ хувцас авсан хүнд хэлэх ерөөл"), bi("a request to try it on", "өмсөж үзэхийг хүсэх"), bi("a complaint about the size", "хэмжээний тухай гомдол")], 0),
    ]),
  },
);

/* ───────────── Module 4: Health and the body ───────────── */

const body = lesson(
  "the-body",
  bi("The body", "Хүний бие"),
  bi("Words for the body and face.", "Бие, нүүрний хэсгийн үгс."),
  {
    minutes: 13,
    blocks: [
      text(
        bi("Head to toe", "Толгойноос хөл хүртэл"),
        bi(
          "толгой (head), нүүр (face), нүд (eye), чих (ear), хамар (nose), ам (mouth), шүд (tooth, teeth), үс (hair), хоолой (throat, neck), нуруу (back), гэдэс (stomach, belly), гар (hand, arm), хөл (foot, leg).\n\nNotice that Mongolian uses one word for hand and arm (гар) and one for foot and leg (хөл). Mongolian often uses the singular for pairs: Миний гар хүйтэн байна (My hands are cold).",
          "толгой, нүүр, нүд, чих, хамар, ам, шүд, үс, хоолой, нуруу, гэдэс, гар, хөл.\n\nАнгли хэлэнд гар, хөлийг хэд хэдэн үгээр ялгадаг бол монгол хэлэнд “гар”, “хөл” гэсэн нэг үгээр илэрхийлдэг. Хос эрхтэнийг ихэвчлэн ганц тоогоор хэлнэ: Миний гар хүйтэн байна.",
        ),
      ),
      text(
        bi("Describing people with -тай / -тэй / -той", "-тай/-тэй/-той нөхцлөөр хүнийг тодорхойлох"),
        bi(
          "The comitative ending (“with”) is also used to describe what someone looks like:\n\n• Тэр хар нүдтэй. (She has dark eyes.)\n• Тэр урт үстэй. (He has long hair.)\n• Морь дөрвөн хөлтэй. (A horse has four legs.)\n\nThe ending follows vowel harmony:\n• а, у words → -тай: хамар → хамартай\n• о words → -той: толгой → толгойтой\n• э, и, ү, ө words → -тэй: нүд → нүдтэй, үс → үстэй, хөл → хөлтэй",
          "Хамтын тийн ялгал (-тай) нь хүний гадаад төрхийг тодорхойлоход бас хэрэглэгдэнэ:\n\n• Тэр хар нүдтэй.\n• Тэр урт үстэй.\n• Морь дөрвөн хөлтэй.\n\nЭгшгийн зохицол:\n• а, у → -тай: хамартай\n• о → -той: толгойтой\n• э, и, ү, ө → -тэй: нүдтэй, үстэй, хөлтэй",
        ),
      ),
    ],
    vocabulary: [
      v("толгой", "tolgoi", "head"),
      v("нүд", "nüd", "eye"),
      v("чих", "chikh", "ear"),
      v("хамар", "khamar", "nose"),
      v("шүд", "shüd", "tooth, teeth"),
      v("үс", "üs", "hair"),
      v("нуруу", "nuruu", "back"),
      v("гэдэс", "gedes", "stomach, belly"),
      v("гар", "gar", "hand, arm"),
      v("хөл", "khöl", "foot, leg"),
    ],
    examples: [
      ex("Тэр хар нүдтэй, урт үстэй.", "Ter khar nüdtei, urt üstei.", "She has dark eyes and long hair."),
      ex("Миний гар хүйтэн байна.", "Minii gar khüiten baina.", "My hands are cold."),
      ex("Морь дөрвөн хөлтэй.", "Mori dörvön khöltei.", "A horse has four legs."),
      ex("Гараа угаагаарай.", "Garaa ugaagaarai.", "Please wash your hands."),
    ],
    quiz: quiz([
      q("q1", bi("“нүд” means…", "“Нүд” гэдэг нь…"), [bi("ear", "чих"), bi("eye", "нүд"), bi("nose", "хамар")], 1),
      q("q2", bi("Which word means both “foot” and “leg”?", "Аль үг хөлийн бүх хэсгийг заадаг вэ?"), [bi("хөл", "хөл"), bi("гар", "гар"), bi("нуруу", "нуруу")], 0),
      q("q3", bi("“with eyes”: add the ending to нүд", "“Нүд” үгэнд хамтын тийн ялгал залгах"), [bi("нүдтай", "нүдтай"), bi("нүдтой", "нүдтой"), bi("нүдтэй", "нүдтэй")], 2, bi("ү words take -тэй.", "ү эгшигтэй үг -тэй авна.")),
      q("q4", bi("“Тэр урт үстэй” means…", "“Тэр урт үстэй” гэдэг нь…"), [bi("He/she is tall", "Тэр өндөр"), bi("He/she has long legs", "Тэр урт хөлтэй"), bi("He/she has long hair", "Тэр урт үстэй")], 2),
    ]),
  },
);

const whatHurts = lesson(
  "what-hurts",
  bi("What hurts?", "Хаана өвдөж байна?"),
  bi("Say what hurts and how you feel.", "Хаана өвдөж, ямар байгаагаа хэлэх."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Something hurts: … өвдөж байна", "… өвдөж байна"),
        bi(
          "Say the body part, then өвдөж байна (is hurting):\n\n• Толгой өвдөж байна. (I have a headache.)\n• Шүд өвдөж байна. (I have toothache.)\n• Гэдэс өвдөж байна. (I have a stomach ache.)\n• Хоолой өвдөж байна. (I have a sore throat.)\n\nYou don't need миний (my); it is clear from the situation. To say since when, use the ablative + хойш: Өчигдрөөс хойш толгой өвдөж байна (I've had a headache since yesterday).\n\nSomeone may ask you: Хаана өвдөж байна? (Where does it hurt?)",
          "Биеийн хэсгээ хэлээд “өвдөж байна” гэнэ:\n\n• Толгой өвдөж байна.\n• Шүд өвдөж байна.\n• Гэдэс өвдөж байна.\n• Хоолой өвдөж байна.\n\n“Миний” гэж хэлэх шаардлагагүй. Хэзээнээс эхэлснийг гарахын тийн ялгал + “хойш” гэж хэлнэ: Өчигдрөөс хойш толгой өвдөж байна.\n\nТанаас “Хаана өвдөж байна?” гэж асууж магадгүй.",
        ),
      ),
      text(
        bi("How you feel", "Биеийн байдал"),
        bi(
          "• Бие муу байна. (I don't feel well.)\n• Би ханиад хүрсэн. (I've caught a cold.)\n• Халуунтай байна. (I have a fever.)\n• Ханиалгаж байна. (I'm coughing.)\n• Толгой эргэж байна. (I feel dizzy.)\n• Дотор муухайрч байна. (I feel sick / nauseous.)\n• Ядарч байна. (I'm tired.)\n\nTo ask how someone is: Бие чинь ямар байна? (How are you feeling?) To wish them well: Хурдан эдгэрээрэй! (Get well soon!)",
          "• Бие муу байна.\n• Би ханиад хүрсэн.\n• Халуунтай байна.\n• Ханиалгаж байна.\n• Толгой эргэж байна.\n• Дотор муухайрч байна.\n• Ядарч байна.\n\nБусдаас асуухдаа: Бие чинь ямар байна? Ерөөхдөө: Хурдан эдгэрээрэй!",
        ),
      ),
      note(
        bi(
          "бие means “body”, but in greetings and health talk it means “health, how you feel”: Бие сайн уу? (Are you well?) is a polite, slightly formal greeting.",
          "“Бие” гэдэг нь бие махбодь, гэхдээ мэндчилгээ болон эрүүл мэндийн ярианд “биеийн байдал” гэсэн утгатай: Бие сайн уу?",
        ),
      ),
    ],
    vocabulary: [
      v("өвдөх", "övdökh", "to hurt, to be ill"),
      v("хоолой", "khooloi", "throat, neck"),
      v("бие муу", "bie muu", "unwell"),
      v("ханиад", "khaniad", "a cold"),
      v("ханиалгах", "khanialgakh", "to cough"),
      v("халуунтай", "khaluuntai", "with a fever"),
      v("толгой эргэх", "tolgoi ergekh", "to feel dizzy"),
      v("ядрах", "yadrakh", "to get tired"),
      v("эдгэрэх", "edgerekh", "to get better, recover"),
    ],
    examples: [
      ex("Толгой өвдөж байна.", "Tolgoi övdöj baina.", "I have a headache."),
      ex("Өчигдрөөс хойш хоолой өвдөж байна.", "Öchigdröös khoish khooloi övdöj baina.", "My throat has been sore since yesterday."),
      ex("Би ханиад хүрсэн.", "Bi khaniad khürsen.", "I've caught a cold."),
      ex("Бие чинь ямар байна?", "Bie chini yamar baina?", "How are you feeling?"),
      ex("Хурдан эдгэрээрэй!", "Khurdan edgereerei!", "Get well soon!"),
    ],
    quiz: quiz([
      q("q1", bi("“I have a stomach ache” is…", "“I have a stomach ache” гэдэг нь…"), [bi("Толгой өвдөж байна.", "Толгой өвдөж байна."), bi("Гэдэс өвдөж байна.", "Гэдэс өвдөж байна."), bi("Шүд өвдөж байна.", "Шүд өвдөж байна.")], 1),
      q("q2", bi("“Халуунтай байна” means…", "“Халуунтай байна” гэдэг нь…"), [bi("I have a fever", "Биеийн халуун өндөр байна"), bi("It's hot today", "Өнөөдөр халуун байна"), bi("I'm thirsty", "Ам цангаж байна")], 0),
      q("q3", bi("What do you say to wish someone a quick recovery?", "Хурдан эдгэрэхийг хүсэхдээ юу гэх вэ?"), [bi("Бие муу байна.", "Бие муу байна."), bi("Хаана өвдөж байна?", "Хаана өвдөж байна?"), bi("Хурдан эдгэрээрэй!", "Хурдан эдгэрээрэй!")], 2),
    ]),
  },
);

const pharmacy = lesson(
  "at-the-pharmacy",
  bi("At the pharmacy", "Эмийн санд"),
  bi("Ask for medicine and understand the instructions.", "Эм асууж, хэрэглэх зааврыг ойлгох."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Asking for medicine", "Эм асуух"),
        bi(
          "Pharmacies (эмийн сан) are everywhere in Ulaanbaatar. Ask with … эм байна уу? or … эм хэрэгтэй байна (I need … medicine):\n\n• Ханиадны эм байна уу? (Do you have cold medicine?)\n• Өвчин намдаах эм хэрэгтэй байна. (I need a painkiller.)\n• Халуун бууруулах эм байна уу? (Do you have something for a fever?)\n\nThe pharmacist may ask: Жортой юу? (Do you have a prescription?) Antibiotics need a prescription (жор).",
          "Улаанбаатарт эмийн сан олон бий. “… эм байна уу?” эсвэл “… эм хэрэгтэй байна” гэж асууна:\n\n• Ханиадны эм байна уу?\n• Өвчин намдаах эм хэрэгтэй байна.\n• Халуун бууруулах эм байна уу?\n\nЭм зүйч “Жортой юу?” гэж асууж магадгүй. Антибиотикийг жороор олгодог.",
        ),
      ),
      text(
        bi("Understanding the instructions", "Хэрэглэх заавар"),
        bi(
          "Instructions use the polite request ending -аарай / -ээрэй (“please do”), which you will study in the next lesson. Уух (to drink) is also used for taking tablets:\n\n• Өдөрт гурван удаа, нэг ширхэгийг уугаарай. (Take one tablet three times a day.)\n• Хоолны дараа уугаарай. (Take it after meals.)\n• Хоолны өмнө (before meals), унтахын өмнө (before sleeping)\n• Гурван хоног уугаарай. (Take it for three days.)",
          "Зааварт “-аарай/-ээрэй” гэсэн эелдэг хүсэлтийн нөхцлийг хэрэглэдэг (дараагийн хичээлд үзнэ). Эм “уух” гэж хэлдэг:\n\n• Өдөрт гурван удаа, нэг ширхэгийг уугаарай.\n• Хоолны дараа уугаарай.\n• Хоолны өмнө, унтахын өмнө\n• Гурван хоног уугаарай.",
        ),
      ),
      note(
        bi(
          "ханиадны and хоолны are genitive forms (“of a cold”, “of a meal”). The genitive comes in Module 6; for now learn these phrases as they are.",
          "“Ханиадны”, “хоолны” нь харьяалахын тийн ялгал. Үүнийг 6-р бүлэгт үзнэ; одоохондоо хэллэгээр нь цээжлээрэй.",
        ),
      ),
    ],
    vocabulary: [
      v("эмийн сан", "emiin san", "pharmacy"),
      v("эм", "em", "medicine"),
      v("ширхэг", "shirkheg", "piece, tablet"),
      v("удаа", "udaa", "time(s), occasion"),
      v("өдөрт", "ödört", "per day"),
      v("хоолны өмнө", "khoolny ömnö", "before meals"),
      v("хоолны дараа", "khoolny daraa", "after meals"),
      v("жор", "jor", "prescription"),
      v("өвчин намдаах эм", "övchin namdaakh em", "painkiller"),
    ],
    examples: [
      ex("Ханиадны эм байна уу?", "Khaniadny em baina uu?", "Do you have cold medicine?"),
      ex("Өвчин намдаах эм хэрэгтэй байна.", "Övchin namdaakh em kheregtei baina.", "I need a painkiller."),
      ex("Өдөрт гурван удаа уугаарай.", "Ödört gurvan udaa uugaarai.", "Take it three times a day."),
      ex("Хоолны өмнө уух уу, дараа нь уух уу?", "Khoolny ömnö uukh uu, daraa ni uukh uu?", "Should I take it before or after meals?"),
      ex("Энэ эмийг жоргүй өгөхгүй.", "Ene emiig jorgüi ögökhgüi.", "This medicine isn't sold without a prescription."),
    ],
    quiz: quiz([
      q("q1", bi("“эмийн сан” is…", "“Эмийн сан” гэдэг нь…"), [bi("a hospital", "эмнэлэг"), bi("a doctor", "эмч"), bi("a pharmacy", "эм зардаг газар")], 2),
      q("q2", bi("“Өдөрт гурван удаа” means…", "“Өдөрт гурван удаа” гэдэг нь…"), [bi("three times a day", "өдөрт гурван удаа"), bi("for three days", "гурван хоног"), bi("three tablets at once", "нэг дор гурван ширхэг")], 0),
      q("q3", bi("“After meals” is…", "“After meals” гэдэг нь…"), [bi("хоолны өмнө", "хоолны өмнө"), bi("хоолны дараа", "хоолны дараа"), bi("унтахын өмнө", "унтахын өмнө")], 1),
    ]),
  },
);

const doctor = lesson(
  "at-the-doctor",
  bi("At the doctor", "Эмчид"),
  bi("Describe symptoms and understand advice.", "Шинж тэмдгээ хэлж, зөвлөгөөг ойлгох."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Polite requests: -аарай / -ээрэй / -оорой / -өөрэй", "Эелдэг хүсэлт: -аарай/-ээрэй/-оорой/-өөрэй"),
        bi(
          "The bare verb stem is a command: Суу! (Sit!), Ир! (Come!). It sounds abrupt. Add -аарай, -ээрэй, -оорой or -өөрэй for a warm, polite “please do”:\n\n• амрах → амраарай (please rest)\n• ирэх → ирээрэй (please come)\n• орох → ороорой (please come in)\n• өгөх → өгөөрэй (please give)\n• after a long vowel add г: уух → уугаарай (please drink), суух → суугаарай (please sit)\n\nTo say “don't”, put бүү before the stem: Хүйтэн ус бүү уу (Don't drink cold water). You can also say -ж болохгүй: Тамхи татаж болохгүй (You mustn't smoke).",
          "Үйл үгийн язгуур дангаараа тушаал болно: Суу! Ир! Энэ нь хатуу сонсогддог. -аарай, -ээрэй, -оорой, -өөрэй нөхцөл залгавал эелдэг хүсэлт болно:\n\n• амрах → амраарай\n• ирэх → ирээрэй\n• орох → ороорой\n• өгөх → өгөөрэй\n• урт эгшгийн дараа г нэмнэ: уух → уугаарай, суух → суугаарай\n\nХориглохдоо язгуурын өмнө “бүү” гэнэ: Хүйтэн ус бүү уу. Эсвэл “-ж болохгүй”: Тамхи татаж болохгүй.",
        ),
      ),
      text(
        bi("With the doctor", "Эмчийн өрөөнд"),
        bi(
          "To see a doctor is эмчид үзүүлэх: Би эмчид үзүүлмээр байна (I'd like to see a doctor). The doctor may ask:\n\n• Юу болсон бэ? (What happened? / What's wrong?)\n• Хаана өвдөж байна? (Where does it hurt?)\n• Хэзээнээс хойш? (Since when?) → Гурван хоног болж байна (For three days now).\n\nand give instructions: Амаа ангайгаарай (Open your mouth), Гүнзгий амьсгалаарай (Breathe deeply), Гэртээ хэвтэж, сайн амраарай (Stay in bed at home and rest well), Их ус уугаарай (Drink plenty of water).",
          "Эмчид үзүүлэх: Би эмчид үзүүлмээр байна. Эмч ингэж асууж магадгүй:\n\n• Юу болсон бэ?\n• Хаана өвдөж байна?\n• Хэзээнээс хойш? → Гурван хоног болж байна.\n\nЗөвлөгөө: Амаа ангайгаарай. Гүнзгий амьсгалаарай. Гэртээ хэвтэж, сайн амраарай. Их ус уугаарай.",
        ),
      ),
      note(
        bi(
          "эмнэлэг is a hospital or clinic. For a quick check-up, many districts have a family health centre (өрхийн эрүүл мэндийн төв).",
          "Эмнэлэг гэдэг нь эмнэлэг, клиник. Дүүрэг, хороо бүрт өрхийн эрүүл мэндийн төв байдаг.",
        ),
      ),
    ],
    vocabulary: [
      v("эмч", "emch", "doctor"),
      v("эмнэлэг", "emneleg", "hospital, clinic"),
      v("эмчид үзүүлэх", "emchid üzüülekh", "to see a doctor"),
      v("амраарай", "amraarai", "please rest"),
      v("хэвтэх", "khevtekh", "to lie down, stay in bed"),
      v("амьсгалах", "amisgalakh", "to breathe"),
      v("бүү", "büü", "don't (before a verb)"),
      v("шинжилгээ", "shinjilgee", "(medical) test"),
      v("зөвлөгөө", "zövlögöö", "advice"),
    ],
    examples: [
      ex("Би эмчид үзүүлмээр байна.", "Bi emchid üzüülmeer baina.", "I'd like to see a doctor."),
      ex("Хэзээнээс хойш өвдөж байна?", "Khezeenees khoish övdöj baina?", "Since when has it been hurting?"),
      ex("Гурван хоног болж байна.", "Gurvan khonog bolj baina.", "For three days now."),
      ex("Гэртээ хэвтэж, сайн амраарай.", "Gertee khevtej, sain amraarai.", "Stay in bed at home and rest well."),
      ex("Хүйтэн ус бүү уу.", "Khüiten us büü uu.", "Don't drink cold water."),
    ],
    quiz: quiz([
      q("q1", bi("The polite request form of ирэх (to come) is…", "“Ирэх”-ийн эелдэг хүсэлтийн хэлбэр…"), [bi("ирээрэй", "ирээрэй"), bi("ираарай", "ираарай"), bi("ироорой", "ироорой")], 0),
      q("q2", bi("…and of орох (to enter)?", "“Орох”-ийн эелдэг хүсэлтийн хэлбэр…"), [bi("орээрэй", "орээрэй"), bi("ороорой", "ороорой"), bi("ораарай", "ораарай")], 1),
      q("q3", bi("“бүү” before a verb means…", "Үйл үгийн өмнөх “бүү” нь…"), [bi("please", "гуйх"), bi("again", "дахиад"), bi("don't", "хориглох")], 2),
      q("q4", bi("“Гурван хоног болж байна” answers which question?", "“Гурван хоног болж байна” гэдэг нь аль асуултын хариулт вэ?"), [bi("Where does it hurt?", "Хаана өвдөж байна?"), bi("Since when?", "Хэзээнээс хойш?"), bi("What medicine?", "Ямар эм?")], 1),
    ]),
  },
);

const emergencies = lesson(
  "emergencies",
  bi("Emergencies", "Яаралтай тусламж"),
  bi("Ask for help and call 103.", "Тусламж хүсэх, 103 руу залгах."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("Emergency numbers and calls", "Яаралтай дугаарууд"),
        bi(
          "In Mongolia: 101 fire (гал команд), 102 police (цагдаа), 103 ambulance (түргэн тусламж).\n\n• Туслаарай! (Help!)\n• Түргэн тусламж дуудаарай! (Call an ambulance!)\n• Цагдаа дуудаарай! (Call the police!)\n• Осол гарсан. (There's been an accident.)\n• Хүн гэмтсэн. (Someone is injured.)\n\nOn the phone, say where you are. Ulaanbaatar addresses use the district (дүүрэг) and sub-district (хороо): Би Сүхбаатар дүүргийн нэгдүгээр хороонд байна.",
          "Монголд: 101 гал команд, 102 цагдаа, 103 түргэн тусламж.\n\n• Туслаарай!\n• Түргэн тусламж дуудаарай!\n• Цагдаа дуудаарай!\n• Осол гарсан.\n• Хүн гэмтсэн.\n\nУтсаар хаана байгаагаа хэлнэ. Улаанбаатарын хаяг дүүрэг, хороогоор: Би Сүхбаатар дүүргийн нэгдүгээр хороонд байна.",
        ),
      ),
      text(
        bi("Other problems", "Бусад бэрхшээл"),
        bi(
          "The ending -чих- before the tense adds the sense “it's happened (unfortunately)”:\n\n• Би төөрчихлөө. (I'm lost.)\n• Паспортоо гээчихлээ. (I've lost my passport.)\n• Миний цүнхийг хулгайлчихсан. (Someone has stolen my bag.)\n\nIf people speak too fast: Удаан ярина уу (Please speak slowly). Англиар ярьдаг хүн байна уу? (Is there anyone who speaks English?)",
          "-чих- нөхцөл үйл аль хэдийн болчихсон (харамсалтай нь) гэсэн өнгө өгнө:\n\n• Би төөрчихлөө.\n• Паспортоо гээчихлээ.\n• Миний цүнхийг хулгайлчихсан.\n\nХэт хурдан ярьвал: Удаан ярина уу. Англиар ярьдаг хүн байна уу?",
        ),
      ),
      note(
        bi(
          "Save the numbers 101, 102 and 103 in your phone, and the address of your hotel or host family in Mongolian.",
          "101, 102, 103 дугаар болон буудаллаж буй газрынхаа хаягийг монголоор утсандаа хадгалаарай.",
        ),
      ),
    ],
    vocabulary: [
      v("Туслаарай!", "Tuslaarai!", "Help!"),
      v("түргэн тусламж", "türgen tuslamj", "ambulance"),
      v("цагдаа", "tsagdaa", "police"),
      v("гал команд", "gal komand", "fire brigade"),
      v("дуудах", "duudakh", "to call (someone to come)"),
      v("осол", "osol", "accident"),
      v("гэмтэх", "gemtekh", "to be injured"),
      v("төөрөх", "töörökh", "to get lost"),
      v("гээх", "geekh", "to lose"),
      v("хаяг", "khayag", "address"),
    ],
    examples: [
      ex("Туслаарай!", "Tuslaarai!", "Help!"),
      ex("Түргэн тусламж дуудаарай!", "Türgen tuslamj duudaarai!", "Call an ambulance!"),
      ex("Осол гарсан, хүн гэмтсэн.", "Osol garsan, khün gemtsen.", "There's been an accident; someone is injured."),
      ex("Би төөрчихлөө.", "Bi töörchikhlöö.", "I'm lost."),
      ex("Паспортоо гээчихлээ.", "Pasportoo geechikhlee.", "I've lost my passport."),
    ],
    quiz: quiz([
      q("q1", bi("Which number calls an ambulance?", "Түргэн тусламжийн дугаар аль нь вэ?"), [bi("101", "101"), bi("102", "102"), bi("103", "103")], 2),
      q("q2", bi("“Би төөрчихлөө” means…", "“Би төөрчихлөө” гэдэг нь…"), [bi("I'm lost", "Би замаа алдлаа"), bi("I'm injured", "Би гэмтлээ"), bi("I'm tired", "Би ядарлаа")], 0),
      q("q3", bi("“Call the police!” is…", "“Call the police!” гэдэг нь…"), [bi("Цагдаа ирсэн!", "Цагдаа ирсэн!"), bi("Цагдаа дуудаарай!", "Цагдаа дуудаарай!"), bi("Цагдаа хаана байна?", "Цагдаа хаана байна?")], 1),
    ]),
  },
);

/* ───────────── Module 5: Travel and transport ───────────── */

const byBus = lesson(
  "by-bus-by-train",
  bi("By bus, by train: -аар", "Автобусаар, галт тэргээр: -аар"),
  bi("Say how you travel with the instrumental case.", "Хэрэглүүрийн тийн ялгалаар хэрхэн явахаа хэлэх."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("How you travel", "Юугаар явах вэ?"),
        bi(
          "The instrumental case means “by, with, through”. Add -аар, -оор, -ээр or -өөр by vowel harmony:\n\n• автобус → автобусаар (by bus), машин → машинаар (by car)\n• онгоц → онгоцоор (by plane)\n• галт тэрэг → галт тэргээр (by train; the last vowel of тэрэг drops)\n• өдөр → өдрөөр (by day, during the day)\n• after a long vowel or diphthong add г: тэмээ → тэмээгээр (by camel), далай → далайгаар (by sea)\n• морь → мориор (on horseback)\n\nOn foot is явган or явганаар. The question is Юугаар? (By what?): Та юугаар ирсэн бэ? (How did you come?)",
          "Хэрэглүүрийн тийн ялгал нь “…-аар, …-ээр” буюу ямар хэрэгслээр, юугаар дамжиж гэсэн утгатай. Эгшгийн зохицлоор -аар, -оор, -ээр, -өөр залгана:\n\n• автобусаар, машинаар\n• онгоцоор\n• галт тэргээр (тэрэг үгийн сүүлийн эгшиг гээгдэнэ)\n• өдрөөр\n• урт эгшиг, хос эгшгийн дараа г нэмнэ: тэмээгээр, далайгаар\n• морь → мориор\n\nЯвган буюу явганаар. Асуулт нь “Юугаар?”: Та юугаар ирсэн бэ?",
        ),
      ),
      text(
        bi("Other uses of -аар", "-аар нөхцлийн бусад хэрэглээ"),
        bi(
          "• Language: монголоор (in Mongolian), англиар (in English).\n• Means: утсаар ярих (to talk on the phone), картаар төлөх (to pay by card).\n• Route: Энэ гудамжаар яваарай (Go along this street).\n• Time: амралтын өдрөөр (at the weekend), зуны амралтаараа (in the summer holidays).",
          "• Хэл: монголоор, англиар.\n• Хэрэгсэл: утсаар ярих, картаар төлөх.\n• Зам: Энэ гудамжаар яваарай.\n• Цаг: амралтын өдрөөр, зуны амралтаараа.",
        ),
      ),
    ],
    vocabulary: [
      v("автобус", "avtobus", "bus"),
      v("галт тэрэг", "galt tereg", "train"),
      v("онгоц", "ongots", "plane"),
      v("машин", "mashin", "car"),
      v("тэмээ", "temee", "camel"),
      v("явганаар", "yavganaar", "on foot"),
      v("юугаар", "yuugaar", "by what, how"),
      v("утсаар", "utsaar", "by phone"),
      v("монголоор", "mongoloor", "in Mongolian"),
    ],
    examples: [
      ex("Би ажилдаа автобусаар явдаг.", "Bi ajildaa avtobusaar yavdag.", "I go to work by bus."),
      ex("Бид Дархан хүртэл галт тэргээр явсан.", "Bid Darkhan khürtel galt tergeer yavsan.", "We went to Darkhan by train."),
      ex("Говьд тэмээгээр аялмаар байна.", "Govid temeegeer ayalmaar baina.", "I'd like to travel by camel in the Gobi."),
      ex("Та юугаар ирсэн бэ?", "Ta yuugaar irsen be?", "How did you come?"),
      ex("Би монголоор бага зэрэг ярьдаг.", "Bi mongoloor baga zereg yaridag.", "I speak a little Mongolian."),
    ],
    quiz: quiz([
      q("q1", bi("“By plane” is…", "“By plane” гэдэг нь…"), [bi("онгоцаар", "онгоцаар"), bi("онгоцоор", "онгоцоор"), bi("онгоцээр", "онгоцээр")], 1, bi("о words take -оор.", "о эгшигтэй үг -оор авна.")),
      q("q2", bi("“By camel” is…", "“By camel” гэдэг нь…"), [bi("тэмээгээр", "тэмээгээр"), bi("тэмээр", "тэмээр"), bi("тэмээээр", "тэмээээр")], 0, bi("After a long vowel add г.", "Урт эгшгийн дараа г нэмнэ.")),
      q("q3", bi("“By train” is…", "“By train” гэдэг нь…"), [bi("галт тэрэгаар", "галт тэрэгаар"), bi("галт тэрэгт", "галт тэрэгт"), bi("галт тэргээр", "галт тэргээр")], 2),
      q("q4", bi("“Юугаар ирсэн бэ?” asks…", "“Юугаар ирсэн бэ?” гэж юу асууж байна вэ?"), [bi("When did you come?", "Хэзээ ирсэн бэ?"), bi("How (by what) did you come?", "Ямар унаагаар ирсэн бэ?"), bi("Who did you come with?", "Хэнтэй ирсэн бэ?")], 1),
    ]),
  },
);

const ticket = lesson(
  "buying-a-ticket",
  bi("Buying a ticket", "Тасалбар авах"),
  bi("Times, seats and prices at the station.", "Буудал дээр цаг, суудал, үнэ."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Where to, and when", "Хаашаа, хэзээ"),
        bi(
          "Direction “to” is руу / рүү after most words and луу / лүү after words ending in р (by vowel harmony):\n\n• Дархан руу, Эрдэнэт рүү, Улаанбаатар луу, Хөвсгөл рүү\n\nClock times take the dative-locative -д / -т (“at”): найман цагт (at eight), найман цаг хагаст (at half past eight).\n\n• Хэдэн цагт хөдлөх вэ? (What time does it leave?)\n• Хэдэн цагт хүрэх вэ? (What time does it arrive?)\n• Эрдэнэт рүү явах тасалбар байна уу? (Are there tickets to Erdenet?)",
          "Чиглэлийг “руу/рүү”, р-ээр төгссөн үгийн дараа “луу/лүү” гэж эгшгийн зохицлоор хэлнэ:\n\n• Дархан руу, Эрдэнэт рүү, Улаанбаатар луу, Хөвсгөл рүү\n\nЦагийг өгөх-оршихын тийн ялгалаар: найман цагт, найман цаг хагаст.\n\n• Хэдэн цагт хөдлөх вэ?\n• Хэдэн цагт хүрэх вэ?\n• Эрдэнэт рүү явах тасалбар байна уу?",
        ),
      ),
      text(
        bi("Dialogue: at the ticket office", "Харилцан яриа: тасалбарын касс дээр"),
        bi(
          "Зорчигч: Сайн байна уу? Маргааш Эрдэнэт рүү явах тасалбар байна уу?\nКассчин: Орой найман цагийн галт тэрэг байна.\nЗорчигч: Хэдэн цагт хүрэх вэ?\nКассчин: Өглөө долоон цагт хүрнэ.\nЗорчигч: Купе байна уу?\nКассчин: Байна. Паспортоо өгөөрэй.\nЗорчигч: Тасалбар хэд вэ?\nКассчин: Дөчин мянга.\nЗорчигч: Буцах тасалбар бас авъя.",
          "Зорчигч: Сайн байна уу? Маргааш Эрдэнэт рүү явах тасалбар байна уу?\nКассчин: Орой найман цагийн галт тэрэг байна.\nЗорчигч: Хэдэн цагт хүрэх вэ?\nКассчин: Өглөө долоон цагт хүрнэ.\nЗорчигч: Купе байна уу?\nКассчин: Байна. Паспортоо өгөөрэй.\nЗорчигч: Тасалбар хэд вэ?\nКассчин: Дөчин мянга.\nЗорчигч: Буцах тасалбар бас авъя.",
        ),
      ),
      note(
        bi(
          "On overnight trains, купе is a four-berth compartment and плацкарт an open sleeper carriage. You need your passport or ID card to buy train and long-distance bus tickets.",
          "Шөнийн галт тэргэнд купе нь дөрвөн ортой тусдаа өрөө, плацкарт нь нээлттэй вагон. Галт тэрэг, хот хоорондын автобусны тасалбар авахад паспорт эсвэл иргэний үнэмлэх хэрэгтэй.",
        ),
      ),
    ],
    vocabulary: [
      v("тасалбар", "tasalbar", "ticket"),
      v("буудал", "buudal", "station, stop"),
      v("галт тэрэгний буудал", "galt teregnii buudal", "railway station"),
      v("хөдлөх", "khödlökh", "to depart, to move"),
      v("хүрэх", "khürekh", "to arrive, reach"),
      v("суудал", "suudal", "seat"),
      v("купе", "kupe", "sleeper compartment"),
      v("зорчигч", "zorchigch", "passenger"),
      v("буцах", "butsakh", "to return, go back"),
    ],
    examples: [
      ex("Эрдэнэт рүү явах тасалбар байна уу?", "Erdenet rüü yavakh tasalbar baina uu?", "Are there tickets to Erdenet?"),
      ex("Галт тэрэг хэдэн цагт хөдлөх вэ?", "Galt tereg kheden tsagt khödlökh ve?", "What time does the train leave?"),
      ex("Өглөө долоон цагт хүрнэ.", "Öglöö doloon tsagt khürne.", "It arrives at seven in the morning."),
      ex("Нэг тасалбар өгөөч.", "Neg tasalbar ögööch.", "One ticket, please."),
      ex("Буцах тасалбар бас авъя.", "Butsakh tasalbar bas avya.", "I'll take a return ticket too."),
    ],
    quiz: quiz([
      q("q1", bi("“To Ulaanbaatar” is…", "“Улаанбаатар” руу чиглэлийг хэрхэн хэлэх вэ?"), [bi("Улаанбаатар руу", "Улаанбаатар руу"), bi("Улаанбаатар рүү", "Улаанбаатар рүү"), bi("Улаанбаатар луу", "Улаанбаатар луу")], 2, bi("After р use луу / лүү.", "р-ийн дараа луу/лүү.")),
      q("q2", bi("When does the train arrive in Erdenet?", "Галт тэрэг Эрдэнэтэд хэдэн цагт хүрэх вэ?"), [bi("At 7 in the morning", "Өглөө долоон цагт"), bi("At 8 in the evening", "Орой найман цагт"), bi("At noon", "Үд дунд")], 0),
      q("q3", bi("“Хэдэн цагт хөдлөх вэ?” asks…", "“Хэдэн цагт хөдлөх вэ?” гэж юу асууж байна вэ?"), [bi("How much is it?", "Хэд вэ?"), bi("What time does it leave?", "Хэдэн цагт явах вэ?"), bi("Where is the station?", "Буудал хаана вэ?")], 1),
    ]),
  },
);

const directions = lesson(
  "directions-in-the-city",
  bi("Directions in the city", "Хотод чиглэл асуух"),
  bi("Turn left, go straight, it's next to…", "Зүүн тийш эргэх, чигээрээ явах, …-ийн хажууд."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Asking the way", "Зам асуух"),
        bi(
          "Start politely: Уучлаарай, … хаана байдаг вэ? (Excuse me, where is …?) The answer will use the polite request forms:\n\n• Чигээрээ яваарай. (Go straight on.)\n• Зүүн тийш эргээрэй. (Turn left.)\n• Баруун тийш эргээрэй. (Turn right.)\n• Гэрлэн дохион дээр зүүн тийш эргээд, чигээрээ яваарай. (Turn left at the traffic lights and go straight on.)\n\nAsk the distance: Хол уу? (Is it far?) — Үгүй, ойрхон. Явганаар таван минут. (No, it's near. Five minutes on foot.)",
          "Эелдгээр эхэлнэ: Уучлаарай, … хаана байдаг вэ? Хариултад эелдэг хүсэлтийн хэлбэр орно:\n\n• Чигээрээ яваарай.\n• Зүүн тийш эргээрэй.\n• Баруун тийш эргээрэй.\n• Гэрлэн дохион дээр зүүн тийш эргээд, чигээрээ яваарай.\n\nЗайг асуух: Хол уу? — Үгүй, ойрхон. Явганаар таван минут.",
        ),
      ),
      text(
        bi("Next to, opposite, behind", "Хажууд, эсрэг талд, ард"),
        bi(
          "Position words follow a noun in the genitive (-ын / -ийн / -ны):\n\n• дэлгүүрийн хажууд (next to the shop)\n• банкны эсрэг талд (opposite the bank)\n• сургуулийн ард (behind the school)\n• зочид буудлын урд (in front of the hotel)\n\nТанай зүүн талд (on your left), баруун талд (on your right): Зүүн талд чинь харагдана (You'll see it on your left).",
          "Байрлал заах үгс харьяалахын тийн ялгалтай нэрийн дараа орно:\n\n• дэлгүүрийн хажууд\n• банкны эсрэг талд\n• сургуулийн ард\n• зочид буудлын урд\n\nЗүүн талд чинь харагдана. Баруун талд.",
        ),
      ),
      note(
        bi(
          "зүүн means both “left” and “east”, and баруун both “right” and “west”: Mongolians traditionally orient themselves facing south. Зүүн аймгууд are the eastern provinces.",
          "“Зүүн” нь зүүн гар тал ба дорно зүг, “баруун” нь баруун гар тал ба өрнө зүг хоёулаа. Монголчууд уламжлалаар урагшаа харж зүг чигээ тодорхойлдог.",
        ),
      ),
    ],
    vocabulary: [
      v("зүүн", "züün", "left; east"),
      v("баруун", "baruun", "right; west"),
      v("тийш", "tiish", "towards"),
      v("эргэх", "ergekh", "to turn"),
      v("чигээрээ", "chigeeree", "straight on"),
      v("гэрлэн дохио", "gerlen dokhio", "traffic lights"),
      v("гудамж", "gudamj", "street"),
      v("хажууд", "khajuud", "next to"),
      v("эсрэг талд", "esreg tald", "opposite"),
      v("ойрхон", "oirkhon", "near, close by"),
    ],
    examples: [
      ex("Уучлаарай, Улсын их дэлгүүр хаана байдаг вэ?", "Uuchlaarai, Ulsyn ikh delgüür khaana baidag ve?", "Excuse me, where is the State Department Store?"),
      ex("Чигээрээ яваад, гэрлэн дохион дээр баруун тийш эргээрэй.", "Chigeeree yavaad, gerlen dokhion deer baruun tiish ergeerei.", "Go straight, then turn right at the traffic lights."),
      ex("Банкны эсрэг талд байгаа.", "Bankny esreg tald baigaa.", "It's opposite the bank."),
      ex("Хол уу? — Үгүй, ойрхон.", "Khol uu? — Ügüi, oirkhon.", "Is it far? — No, it's near."),
    ],
    quiz: quiz([
      q("q1", bi("“Turn left” is…", "“Turn left” гэдэг нь…"), [bi("Баруун тийш эргээрэй.", "Баруун тийш эргээрэй."), bi("Чигээрээ яваарай.", "Чигээрээ яваарай."), bi("Зүүн тийш эргээрэй.", "Зүүн тийш эргээрэй.")], 2),
      q("q2", bi("“чигээрээ” means…", "“Чигээрээ” гэдэг нь…"), [bi("straight on", "шулуун урагшаа"), bi("back", "буцаад"), bi("around the corner", "булан тойроод")], 0),
      q("q3", bi("Besides “right”, баруун also means…", "“Баруун” өөр ямар утгатай вэ?"), [bi("north", "хойд"), bi("west", "өрнө зүг"), bi("east", "дорно зүг")], 1),
      q("q4", bi("“Next to the shop” is…", "“Next to the shop” гэдэг нь…"), [bi("дэлгүүрийн хажууд", "дэлгүүрийн хажууд"), bi("дэлгүүрээс хажууд", "дэлгүүрээс хажууд"), bi("дэлгүүртэй хажууд", "дэлгүүртэй хажууд")], 0),
    ]),
  },
);

const countryside = lesson(
  "in-the-countryside",
  bi("Travelling in the countryside", "Хөдөө аялах"),
  bi("Roads, distances and staying with a family.", "Зам, зай, айлд буух."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("From … to …: -аас … хүртэл", "-аас … хүртэл"),
        bi(
          "The ablative also means “from”. With хүртэл (up to, until) it gives distances and routes:\n\n• Улаанбаатараас Хархорин хүртэл гурван зуу гаруй километр. (It's over 300 km from Ulaanbaatar to Kharkhorin.)\n• Хүрэхэд хэдэн цаг болох вэ? (How many hours does it take to get there?)\n\nIt also asks where someone is from: Та хаанаас ирсэн бэ? (Where are you from?) — Би Францаас ирсэн (I'm from France), Германаас, Англиас, Монголоос.\n\nRoads in the countryside are засмал зам (paved road) or шороон зам (dirt road). Mongolia is divided into aimags (аймаг, provinces) and sums (сум, districts).",
          "Гарахын тийн ялгал “-аас” гэсэн утгатай. “Хүртэл” гэдэгтэй хамт зай, замыг хэлнэ:\n\n• Улаанбаатараас Хархорин хүртэл гурван зуу гаруй километр.\n• Хүрэхэд хэдэн цаг болох вэ?\n\nХаанаас ирснийг асуухдаа: Та хаанаас ирсэн бэ? — Би Францаас ирсэн. Германаас, Англиас, Монголоос.\n\nХөдөөгийн зам засмал эсвэл шороон байдаг. Монгол улс аймаг, сумаас бүрддэг.",
        ),
      ),
      text(
        bi("Staying with a family", "Айлд буух"),
        bi(
          "When you approach a ger, stop at a distance and call Нохой хорио! (Hold the dog!). In summer greet herders with Сайхан зусаж байна уу? (Are you having a good summer?).\n\nTo ask for a place to stay: Танайд нэг шөнө буудаллаж болох уу? (May we stay the night with you?)\n\nInside the ger, move to the left (clockwise), don't step on the threshold (босго), and take the bowl of tea with your right hand.",
          "Гэрт ойртохдоо холоос “Нохой хорио!” гэж дуудна. Зун малчдад “Сайхан зусаж байна уу?” гэж мэндэлнэ.\n\nХонох газар асуухдаа: Танайд нэг шөнө буудаллаж болох уу?\n\nГэрт орохдоо зүүн тийш (нарны зөвөөр) явж, босго бүү гишгэ, цайг баруун гараараа аваарай.",
        ),
      ),
    ],
    vocabulary: [
      v("хөдөө", "khödöö", "countryside"),
      v("аймаг", "aimag", "province"),
      v("сум", "sum", "district (of a province)"),
      v("засмал зам", "zasmal zam", "paved road"),
      v("шороон зам", "shoroon zam", "dirt road"),
      v("хүртэл", "khürtel", "up to, until"),
      v("айл", "ail", "household, family"),
      v("буудаллах", "buudallakh", "to stay overnight"),
      v("Нохой хорио!", "Nokhoi khorio!", "Hold the dog!"),
      v("босго", "bosgo", "threshold"),
    ],
    examples: [
      ex("Улаанбаатараас Хархорин хүртэл гурван зуу гаруй километр.", "Ulaanbaataraas Kharkhorin khürtel gurvan zuu garui kilometr.", "It's over 300 km from Ulaanbaatar to Kharkhorin."),
      ex("Та хаанаас ирсэн бэ? — Би Францаас ирсэн.", "Ta khaanaas irsen be? — Bi Frantsaas irsen.", "Where are you from? — I'm from France."),
      ex("Хүрэхэд хэдэн цаг болох вэ?", "Khürekhed kheden tsag bolokh ve?", "How many hours does it take to get there?"),
      ex("Нохой хорио!", "Nokhoi khorio!", "Hold the dog!"),
      ex("Танайд нэг шөнө буудаллаж болох уу?", "Tanaid neg shönö buudallaj bolokh uu?", "May we stay the night with you?"),
    ],
    quiz: quiz([
      q("q1", bi("“Where are you from?” is…", "“Where are you from?” гэдэг нь…"), [bi("Та хаашаа явах вэ?", "Та хаашаа явах вэ?"), bi("Та хаанаас ирсэн бэ?", "Та хаанаас ирсэн бэ?"), bi("Та хаана байна?", "Та хаана байна?")], 1),
      q("q2", bi("What do you call out when you approach a ger?", "Гэрт ойртохдоо юу гэж дуудах вэ?"), [bi("Нохой хорио!", "Нохой хорио!"), bi("Туслаарай!", "Туслаарай!"), bi("Ороорой!", "Ороорой!")], 0),
      q("q3", bi("“шороон зам” is…", "“Шороон зам” гэдэг нь…"), [bi("a paved road", "засмал зам"), bi("a railway", "төмөр зам"), bi("a dirt road", "шороон зам")], 2),
      q("q4", bi("“From Ulaanbaatar to Kharkhorin” uses…", "“Улаанбаатараас Хархорин хүртэл” гэдэгт аль нөхцөл орсон бэ?"), [bi("-аас … хүртэл", "-аас … хүртэл"), bi("-аар … руу", "-аар … руу"), bi("-тай … хүртэл", "-тай … хүртэл")], 0),
    ]),
  },
);

const khovsgolTrip = lesson(
  "conversation-a-trip-to-khovsgol",
  bi("Conversation: a trip to Khövsgöl", "Яриа: Хөвсгөл рүү аялах"),
  bi("Plan and talk about a real trip.", "Жинхэнэ аяллыг төлөвлөж ярих."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Том: Би ирэх сард Хөвсгөл явах гэж байна. Юугаар явах нь дээр вэ?\nЛхагва: Мөрөн хүртэл онгоцоор нисэх нь хамгийн хурдан. Нэг цаг хагас л болно.\nТом: Автобусаар хэр удаан явах вэ?\nЛхагва: Арав гаруй цаг. Автобус онгоцноос хямд, гэхдээ удаан.\nТом: Мөрөнгөөс нуур хүртэл яаж очих вэ?\nЛхагва: Хатгал хүртэл машинаар хоёр цаг орчим явна. Тэндээс нуур ойрхон.\nТом: Хаана буудаллах вэ?\nЛхагва: Нуурын эрэг дээр жуулчны бааз олон бий. Эсвэл айлд буудаллаж болно.\nТом: Ямар сайхан бэ! Хамт явах уу?\nЛхагва: Тэгье! Би нуурын эргээр морь унамаар байна.",
          "Том: Би ирэх сард Хөвсгөл явах гэж байна. Юугаар явах нь дээр вэ?\nЛхагва: Мөрөн хүртэл онгоцоор нисэх нь хамгийн хурдан. Нэг цаг хагас л болно.\nТом: Автобусаар хэр удаан явах вэ?\nЛхагва: Арав гаруй цаг. Автобус онгоцноос хямд, гэхдээ удаан.\nТом: Мөрөнгөөс нуур хүртэл яаж очих вэ?\nЛхагва: Хатгал хүртэл машинаар хоёр цаг орчим явна. Тэндээс нуур ойрхон.\nТом: Хаана буудаллах вэ?\nЛхагва: Нуурын эрэг дээр жуулчны бааз олон бий. Эсвэл айлд буудаллаж болно.\nТом: Ямар сайхан бэ! Хамт явах уу?\nЛхагва: Тэгье! Би нуурын эргээр морь унамаар байна.",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "• Юугаар явах нь дээр вэ? (What's the best way to go?) — дээр means “better”.\n• онгоцоор, автобусаар, машинаар: the instrumental -аар.\n• Мөрөнгөөс … хүртэл: “from Mörön to …”. Words ending in н often add г before the ablative: Мөрөн → Мөрөнгөөс.\n• Автобус онгоцноос хямд: comparison; онгоц has a hidden н (онгоцноос).\n• нуурын эргээр: “along the lake shore”, the instrumental for a route.",
          "• “Юугаар явах нь дээр вэ?” — “дээр” нь “илүү сайн”.\n• онгоцоор, автобусаар, машинаар: хэрэглүүрийн тийн ялгал.\n• “Мөрөнгөөс … хүртэл”: н-ээр төгссөн үг гарахын тийн ялгалд ихэвчлэн г авна.\n• “Автобус онгоцноос хямд”: харьцуулалт; “онгоц” далд н-тэй.\n• “Нуурын эргээр”: зам заасан хэрэглүүрийн тийн ялгал.",
        ),
      ),
    ],
    vocabulary: [
      v("нисэх", "nisekh", "to fly"),
      v("хурдан", "khurdan", "fast"),
      v("удаан", "udaan", "slow; long (time)"),
      v("дээр", "deer", "better; on"),
      v("нуур", "nuur", "lake"),
      v("эрэг", "ereg", "shore, bank"),
      v("жуулчны бааз", "juulchny baaz", "tourist camp"),
      v("орчим", "orchim", "about, approximately"),
      v("гаруй", "garui", "more than, over"),
    ],
    examples: [
      ex("Юугаар явах нь дээр вэ?", "Yuugaar yavakh ni deer ve?", "What's the best way to go?"),
      ex("Онгоцоор нисэх нь хамгийн хурдан.", "Ongotsoor nisekh ni khamgiin khurdan.", "Flying is the fastest."),
      ex("Автобус онгоцноос хямд, гэхдээ удаан.", "Avtobus ongotsnoos khyamd, gekhdee udaan.", "The bus is cheaper than the plane, but slow."),
      ex("Хатгал хүртэл машинаар хоёр цаг орчим явна.", "Khatgal khürtel mashinaar khoyor tsag orchim yavna.", "It's about two hours by car to Khatgal."),
    ],
    quiz: quiz([
      q("q1", bi("What is the fastest way to Mörön?", "Мөрөн рүү хамгийн хурдан юугаар явах вэ?"), [bi("By bus", "Автобусаар"), bi("By car", "Машинаар"), bi("By plane", "Онгоцоор")], 2),
      q("q2", bi("How long does the bus take?", "Автобусаар хэр удаан явах вэ?"), [bi("Over ten hours", "Арав гаруй цаг"), bi("One and a half hours", "Нэг цаг хагас"), bi("About two hours", "Хоёр цаг орчим")], 0),
      q("q3", bi("Where can they stay?", "Тэд хаана буудаллаж болох вэ?"), [bi("Only in a hotel in Mörön", "Зөвхөн Мөрөнгийн зочид буудалд"), bi("In a tourist camp or with a family", "Жуулчны баазад эсвэл айлд"), bi("On the train", "Галт тэргэнд")], 1),
      q("q4", bi("What does Лхагва want to do?", "Лхагва юу хийхийг хүсч байна вэ?"), [bi("Swim in the lake", "Нууранд сэлэх"), bi("Ride a horse along the shore", "Нуурын эргээр морь унах"), bi("Fish", "Загас барих")], 1),
    ]),
  },
);

/* ───────────── Module 6: Home and daily life ───────────── */

const rooms = lesson(
  "rooms-and-furniture",
  bi("Rooms and furniture", "Өрөө ба тавилга"),
  bi("Describe a flat and a ger.", "Байр болон гэрийг тайлбарлах."),
  {
    minutes: 14,
    blocks: [
      text(
        bi("A flat", "Байр"),
        bi(
          "Most people in Ulaanbaatar live in a flat (байр). Count rooms with -тай / -тэй / -той: Манай байр гурван өрөөтэй (Our flat has three rooms).\n\nRooms: зочны өрөө (living room), унтлагын өрөө (bedroom), гал тогоо (kitchen), угаалгын өрөө (bathroom).\n\nTo say what is in a room, use the dative-locative -д / -т: Гал тогоонд ширээ, дөрвөн сандал байна (In the kitchen there is a table and four chairs). Өрөө becomes өрөөнд (in the room).",
          "Улаанбаатарчуудын ихэнх нь байранд амьдардаг. Өрөөний тоог -тай/-тэй/-той-гоор хэлнэ: Манай байр гурван өрөөтэй.\n\nӨрөөнүүд: зочны өрөө, унтлагын өрөө, гал тогоо, угаалгын өрөө.\n\nӨрөөнд юу байгааг өгөх-оршихын тийн ялгалаар хэлнэ: Гал тогоонд ширээ, дөрвөн сандал байна. Өрөө → өрөөнд.",
        ),
      ),
      text(
        bi("A ger", "Монгол гэр"),
        bi(
          "The door of a ger faces south. In the middle stands the stove (зуух), under the roof ring (тооно). The back of the ger, opposite the door, is the хоймор, the place of honour for elders and guests. As you come in, the left (western) side is traditionally the men's side, with saddles and tools, and the right (eastern) side is the women's side, with the kitchen.\n\nГэрийн голд зуух байдаг (There is a stove in the middle of the ger). Хойморт суугаарай (Please sit in the place of honour).",
          "Гэрийн хаалга урагшаа харсан байдаг. Голд нь тооны доор зуух байна. Хаалганы эсрэг талын хэсэг нь хоймор, ахмад настан, хүндэт зочны суудал. Орж ирэхэд зүүн гар тал (баруун хана) эрэгтэй хүний тал, эмээл хазаар, багаж хэрэгсэлтэй; баруун гар тал (зүүн хана) эмэгтэй хүний тал, гал тогооны хэрэгсэлтэй.\n\nГэрийн голд зуух байдаг. Хойморт суугаарай.",
        ),
      ),
    ],
    vocabulary: [
      v("байр", "bair", "flat, apartment"),
      v("өрөө", "öröö", "room"),
      v("гал тогоо", "gal togoo", "kitchen"),
      v("унтлагын өрөө", "untlagyn öröö", "bedroom"),
      v("угаалгын өрөө", "ugaalgyn öröö", "bathroom"),
      v("ширээ", "shiree", "table"),
      v("сандал", "sandal", "chair"),
      v("ор", "or", "bed"),
      v("шүүгээ", "shüügee", "cupboard, wardrobe"),
      v("хоймор", "khoimor", "place of honour (back of the ger)"),
    ],
    examples: [
      ex("Манай байр гурван өрөөтэй.", "Manai bair gurvan öröötei.", "Our flat has three rooms."),
      ex("Гал тогоонд ширээ, дөрвөн сандал байна.", "Gal togoond shiree, dörvön sandal baina.", "In the kitchen there is a table and four chairs."),
      ex("Гэрийн голд зуух байдаг.", "Geriin gold zuukh baidag.", "There is a stove in the middle of the ger."),
      ex("Хойморт суугаарай.", "Khoimort suugaarai.", "Please sit in the place of honour."),
    ],
    quiz: quiz([
      q("q1", bi("“гал тогоо” is…", "“Гал тогоо” гэдэг нь…"), [bi("the bedroom", "унтлагын өрөө"), bi("the kitchen", "хоол хийдэг өрөө"), bi("the bathroom", "угаалгын өрөө")], 1),
      q("q2", bi("Which way does a ger door face?", "Гэрийн хаалга аль зүг рүү харсан байдаг вэ?"), [bi("South", "Урагшаа"), bi("North", "Хойшоо"), bi("East", "Зүүн тийш")], 0),
      q("q3", bi("“Our flat has three rooms” is…", "“Our flat has three rooms” гэдэг нь…"), [bi("Манай байр гурван өрөөнд.", "Манай байр гурван өрөөнд."), bi("Манай байр гурван өрөөнөөс.", "Манай байр гурван өрөөнөөс."), bi("Манай байр гурван өрөөтэй.", "Манай байр гурван өрөөтэй.")], 2),
    ]),
  },
);

const whose = lesson(
  "whose-is-it",
  bi("Whose is it? -ын / -ийн", "Хэнийх вэ? -ын/-ийн"),
  bi("Possession with the genitive case.", "Харьяалахын тийн ялгал."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("The genitive: “of”, “-'s”", "Харьяалахын тийн ялгал"),
        bi(
          "The genitive shows who something belongs to, like English “-'s” or “of”. The owner comes first: Батын цүнх (Bat's bag), Монголын нийслэл (the capital of Mongolia). Its shape depends on the end of the word:\n\n• most words ending in a consonant: -ын (а, о, у words) / -ийн (э, и, ө, ү words): Бат → Батын, ах → ахын, Монгол → Монголын, гэр → гэрийн, эгч → эгчийн\n• after ж, ч, ш, г, ь always -ийн: Дорж → Доржийн, багш → багшийн, аймаг → аймгийн, сургууль → сургуулийн\n• after н: -ы / -ий: зун → зуны, хүн → хүний\n• after a long vowel: -гийн: Сараа → Сараагийн, дүү → дүүгийн\n• after й or и: just -н: далай → далайн, толгой → толгойн\n• some words have a hidden н and take -ны / -ний: хоол → хоолны, ус → усны, банк → банкны",
          "Харьяалахын тийн ялгал нь юм хэнийх болохыг заана. Эзэмшигч нь түрүүлж орно: Батын цүнх, Монголын нийслэл. Нөхцөл нь үгийн төгсгөлөөс хамаарна:\n\n• гийгүүлэгчээр төгссөн ихэнх үг: -ын (а, о, у) / -ийн (э, и, ө, ү): Батын, ахын, Монголын, гэрийн, эгчийн\n• ж, ч, ш, г, ь-ийн дараа үргэлж -ийн: Доржийн, багшийн, аймгийн, сургуулийн\n• н-ий дараа: -ы/-ий: зуны, хүний\n• урт эгшгийн дараа: -гийн: Сараагийн, дүүгийн\n• й, и-ийн дараа: -н: далайн, толгойн\n• далд н-тэй үг: -ны/-ний: хоолны, усны, банкны",
        ),
      ),
      text(
        bi("Whose? Mine!", "Хэнийх вэ? Минийх!"),
        bi(
          "Pronouns have their own genitive forms: миний (my), чиний (your), түүний (his, her), манай (our), танай (your, polite or plural), таны (your, polite), тэдний (their).\n\nAsk Энэ хэний цүнх вэ? (Whose bag is this?) Add -х to make “mine, his, Bat's” as a standalone word: Энэ цүнх хэнийх вэ? — Минийх. / Батынх.\n\nMongolians often say манай (our) for family and home where English says “my”: манай ээж (my mum), манай гэр (my home). Манайх and танайх also mean “our place, your place”.",
          "Төлөөний үгийн харьяалахын хэлбэр: миний, чиний, түүний, манай, танай, таны, тэдний.\n\nАсуулт: Энэ хэний цүнх вэ? -х нэмбэл бие даасан үг болно: Энэ цүнх хэнийх вэ? — Минийх. / Батынх.\n\nГэр бүл, гэр орноо “манай” гэж хэлэх нь түгээмэл: манай ээж, манай гэр. “Манайх”, “танайх” нь “манай гэр”, “танай гэр” гэсэн утгатай.",
        ),
      ),
    ],
    vocabulary: [
      v("хэний", "khenii", "whose"),
      v("хэнийх", "khenii kh", "whose (one)"),
      v("миний", "minii", "my"),
      v("минийх", "miniikh", "mine"),
      v("манай", "manai", "our; my (family, home)"),
      v("танай", "tanai", "your (polite or plural)"),
      v("түүний", "tüünii", "his, her"),
      v("нийслэл", "niislel", "capital city"),
      v("эгч", "egch", "older sister"),
    ],
    examples: [
      ex("Энэ хэний цүнх вэ?", "Ene khenii tsünkh ve?", "Whose bag is this?"),
      ex("Энэ Батын цүнх.", "Ene Batyn tsünkh.", "This is Bat's bag."),
      ex("Энэ цүнх минийх.", "Ene tsünkh miniikh.", "This bag is mine."),
      ex("Миний эгчийн нөхөр эмч.", "Minii egchiin nökhör emch.", "My older sister's husband is a doctor."),
      ex("Монголын нийслэл Улаанбаатар.", "Mongolyn niislel Ulaanbaatar.", "The capital of Mongolia is Ulaanbaatar."),
    ],
    quiz: quiz([
      q("q1", bi("“Bat's” is…", "“Бат”-ын харьяалахын хэлбэр…"), [bi("Батийн", "Батийн"), bi("Батын", "Батын"), bi("Батаас", "Батаас")], 1),
      q("q2", bi("“Older sister's” is…", "“Эгч”-ийн харьяалахын хэлбэр…"), [bi("эгчийн", "эгчийн"), bi("эгчын", "эгчын"), bi("эгчэд", "эгчэд")], 0, bi("After ч always -ийн.", "ч-ийн дараа үргэлж -ийн.")),
      q("q3", bi("“Энэ цүнх минийх” means…", "“Энэ цүнх минийх” гэдэг нь…"), [bi("Is this my bag?", "Энэ миний цүнх үү?"), bi("I want this bag", "Би энэ цүнхийг авмаар байна"), bi("This bag is mine", "Энэ цүнх минийх")], 2),
      q("q4", bi("The genitive of Сараа is…", "“Сараа”-гийн харьяалахын хэлбэр…"), [bi("Сараагийн", "Сараагийн"), bi("Сараан", "Сараан"), bi("Сараагаас", "Сараагаас")], 0, bi("After a long vowel: -гийн.", "Урт эгшгийн дараа -гийн.")),
    ]),
  },
);

const reflexive = lesson(
  "my-own-reflexive",
  bi("My own: -аа / -ээ", "Өөрийн: -аа/-ээ"),
  bi("The reflexive ending: гэртээ, ээжтэйгээ.", "Ерөнхий хамаатуулах: гэртээ, ээжтэйгээ."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("One's own", "Өөрийн"),
        bi(
          "When something belongs to the subject of the sentence, Mongolian adds -аа / -оо / -ээ / -өө (“one's own”) instead of using миний, чиний or түүний:\n\n• Нэрээ бичээрэй. (Write your name.)\n• Би утсаа мартчихлаа. (I've forgotten my phone.)\n• Гараа угаагаарай. (Wash your hands.)\n\nThis matters: Бат ээжтэйгээ уулзсан means Bat met his own mother; Бат түүний ээжтэй уулзсан means Bat met someone else's mother.\n\nVowel harmony: нэр → нэрээ, утас → утсаа, ном → номоо, хөл → хөлөө. After a long vowel or diphthong add г: дүү → дүүгээ, найзтай → найзтайгаа, ээжтэй → ээжтэйгээ.",
          "Юм өгүүлэгдэхүүнийх бол “миний, чиний, түүний” гэхийн оронд -аа/-оо/-ээ/-өө (ерөнхий хамаатуулах) нөхцөл залгана:\n\n• Нэрээ бичээрэй.\n• Би утсаа мартчихлаа.\n• Гараа угаагаарай.\n\nУтга ялгаатай: “Бат ээжтэйгээ уулзсан” нь өөрийн ээжтэй, “Бат түүний ээжтэй уулзсан” нь өөр хүний ээжтэй уулзсан.\n\nЭгшгийн зохицол: нэрээ, утсаа, номоо, хөлөө. Урт эгшиг, хос эгшгийн дараа г нэмнэ: дүүгээ, найзтайгаа, ээжтэйгээ.",
        ),
      ),
      text(
        bi("On top of case endings", "Тийн ялгалын нөхцөл дээр"),
        bi(
          "The reflexive ending can go after a case ending:\n\n• гэр → гэрт → гэртээ (to/at one's own home): Би гэртээ харьлаа (I'm going home).\n• ажил → ажилд → ажилдаа (to one's own work)\n• гэр → гэрээс → гэрээсээ (from one's own home)\n• машин → машинаар → машинаараа (in one's own car)\n• ээж → ээжтэй → ээжтэйгээ (with one's own mother)\n\nWith the object, it replaces -ыг / -ийг: номыг → номоо (one's own book), утсыг → утсаа (one's own phone).",
          "Ерөнхий хамаатуулах нөхцөл тийн ялгалын нөхцлийн дараа залгагдана:\n\n• гэрт → гэртээ: Би гэртээ харьлаа.\n• ажилд → ажилдаа\n• гэрээс → гэрээсээ\n• машинаар → машинаараа\n• ээжтэй → ээжтэйгээ\n\nЗаахын тийн ялгалын -ыг/-ийг-ийн оронд орно: номыг → номоо, утсыг → утсаа.",
        ),
      ),
      note(
        bi(
          "You have already met this ending: найзуудтайгаа (with my friends) in Module 1, Хариултаа аваарай (Take your change) in Module 3, and Паспортоо өгөөрэй (Give me your passport) in Module 5.",
          "Энэ нөхцөлтэй өмнө нь таарсан: найзуудтайгаа (1-р бүлэг), Хариултаа аваарай (3-р бүлэг), Паспортоо өгөөрэй (5-р бүлэг).",
        ),
      ),
    ],
    vocabulary: [
      v("гэртээ", "gertee", "(to/at) one's own home"),
      v("ажилдаа", "ajildaa", "to one's own work"),
      v("ээжтэйгээ", "eejteigee", "with one's own mother"),
      v("найзтайгаа", "naiztaigaa", "with one's own friend"),
      v("нэрээ", "neree", "one's own name"),
      v("утсаа", "utsaa", "one's own phone"),
      v("харих", "kharikh", "to go home, return"),
      v("мартах", "martakh", "to forget"),
      v("бичих", "bichikh", "to write"),
    ],
    examples: [
      ex("Би гэртээ харьлаа.", "Bi gertee kharilaa.", "I'm going home."),
      ex("Тэр ээжтэйгээ ярьж байна.", "Ter eejteigee yarij baina.", "She is talking with her (own) mother."),
      ex("Нэрээ энд бичээрэй.", "Neree end bicheerei.", "Write your name here."),
      ex("Би утсаа мартчихлаа.", "Bi utsaa martchikhlaa.", "I've forgotten my phone."),
      ex("Бид амралтаараа гэрээсээ гарсангүй.", "Bid amraltaaraa gereesee garsangüi.", "We didn't leave our home during the holiday."),
    ],
    quiz: quiz([
      q("q1", bi("“I'm going (to my own) home” is…", "“I'm going home” гэдэг нь…"), [bi("Би гэрт харьлаа.", "Би гэрт харьлаа."), bi("Би гэртээ харьлаа.", "Би гэртээ харьлаа."), bi("Би миний гэр харьлаа.", "Би миний гэр харьлаа.")], 1),
      q("q2", bi("“With my (own) mother” is…", "“With my own mother” гэдэг нь…"), [bi("ээжтэйээ", "ээжтэйээ"), bi("ээжтэйгаа", "ээжтэйгаа"), bi("ээжтэйгээ", "ээжтэйгээ")], 2, bi("After the diphthong in -тэй add г; э word → -гээ.", "-тэй-н хос эгшгийн дараа г нэмж, -гээ."),),
      q("q3", bi("“Номоо аваарай” means…", "“Номоо аваарай” гэдэг нь…"), [bi("Take your (own) book", "Өөрийнхөө номыг аваарай"), bi("Take my book", "Миний номыг аваарай"), bi("Buy a book", "Ном худалдаж аваарай")], 0),
      q("q4", bi("“Бат ээжтэйгээ уулзсан” means Bat met…", "“Бат ээжтэйгээ уулзсан” гэвэл Бат хэнтэй уулзсан бэ?"), [bi("someone else's mother", "өөр хүний ээжтэй"), bi("his own mother", "өөрийнхөө ээжтэй"), bi("my mother", "миний ээжтэй")], 1),
    ]),
  },
);

const housework = lesson(
  "housework",
  bi("Housework", "Гэрийн ажил"),
  bi("Chores and who does what.", "Гэрийн ажил, хэн юу хийдэг."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Who does what: -даг / -дэг / -дог / -дөг", "Хэн юу хийдэг вэ: -даг/-дэг/-дог/-дөг"),
        bi(
          "For habits and routines, use -даг, -дог, -дэг or -дөг (by vowel harmony), which you met in A1:\n\n• Манайд ээж хоол хийдэг. (At our place mum does the cooking.)\n• Аав аяга таваг угаадаг. (Dad washes the dishes.)\n• Би гэрээ цэвэрлэдэг. (I clean the house.)\n• Дүү маань хог хаядаг. (My younger brother takes out the rubbish.)\n\nThe negative is -даггүй: Би индүүдэггүй (I don't iron).\n\nHow often: өдөр бүр (every day), долоо хоногт нэг удаа (once a week), үргэлж (always), ихэвчлэн (usually), заримдаа (sometimes).",
          "Дадал, давтагддаг үйлийг -даг, -дог, -дэг, -дөг (эгшгийн зохицлоор) нөхцлөөр илэрхийлнэ:\n\n• Манайд ээж хоол хийдэг.\n• Аав аяга таваг угаадаг.\n• Би гэрээ цэвэрлэдэг.\n• Дүү маань хог хаядаг.\n\nҮгүйсгэл: Би индүүдэггүй.\n\nДавтамж: өдөр бүр, долоо хоногт нэг удаа, үргэлж, ихэвчлэн, заримдаа.",
        ),
      ),
      text(
        bi("Going out to do something: -хаар", "Ямар нэг юм хийхээр: -хаар"),
        bi(
          "To say why you go somewhere (“in order to”), add -хаар, -хоор, -хээр or -хөөр to the verb stem:\n\n• авах → авахаар: Би талх авахаар дэлгүүр орсон. (I went into the shop to buy bread.)\n• орох → орохоор: Би дэлгүүр орохоор гарлаа. (I've gone out to pop into the shop.)\n• үзэх → үзэхээр: Бид кино үзэхээр явсан. (We went to see a film.)\n• өгөх → өгөхөөр: Мөнгө өгөхөөр ирлээ. (I've come to give the money.)",
          "Хаашаа, юуны төлөө явж байгаагаа хэлэхдээ үйл үгийн язгуур дээр -хаар, -хоор, -хээр, -хөөр залгана:\n\n• авахаар: Би талх авахаар дэлгүүр орсон.\n• орохоор: Би дэлгүүр орохоор гарлаа.\n• үзэхээр: Бид кино үзэхээр явсан.\n• өгөхөөр: Мөнгө өгөхөөр ирлээ.",
        ),
      ),
    ],
    vocabulary: [
      v("хоол хийх", "khool khiikh", "to cook"),
      v("аяга таваг угаах", "ayaga tavag ugaakh", "to wash the dishes"),
      v("хувцас угаах", "khuvtsas ugaakh", "to do the laundry"),
      v("цэвэрлэх", "tseverlekh", "to clean"),
      v("хог хаях", "khog khayakh", "to take out the rubbish"),
      v("индүүдэх", "indüüdekh", "to iron"),
      v("үргэлж", "ürgelj", "always"),
      v("заримдаа", "zarimdaa", "sometimes"),
      v("талх", "talkh", "bread"),
    ],
    examples: [
      ex("Манайд ээж хоол хийдэг.", "Manaid eej khool khiideg.", "At our place mum does the cooking."),
      ex("Аав заримдаа аяга таваг угаадаг.", "Aav zarimdaa ayaga tavag ugaadag.", "Dad sometimes washes the dishes."),
      ex("Би долоо хоногт нэг удаа гэрээ цэвэрлэдэг.", "Bi doloo khonogt neg udaa geree tseverledeg.", "I clean the house once a week."),
      ex("Би талх авахаар дэлгүүр орсон.", "Bi talkh avakhaar delgüür orson.", "I went into the shop to buy bread."),
      ex("Би хог хаяхаар гарлаа.", "Bi khog khayakhaar garlaa.", "I've gone out to take out the rubbish."),
    ],
    quiz: quiz([
      q("q1", bi("“Dad washes the dishes (habitually)” is…", "“Dad washes the dishes” гэдэг нь…"), [bi("Аав аяга таваг угаасан.", "Аав аяга таваг угаасан."), bi("Аав аяга таваг угаана уу.", "Аав аяга таваг угаана уу."), bi("Аав аяга таваг угаадаг.", "Аав аяга таваг угаадаг.")], 2),
      q("q2", bi("“To see (a film)”, purpose form of үзэх?", "“Үзэх”-ийн зорилгын хэлбэр?"), [bi("үзэхээр", "үзэхээр"), bi("үзэхаар", "үзэхаар"), bi("үзэхоор", "үзэхоор")], 0),
      q("q3", bi("“заримдаа” means…", "“Заримдаа” гэдэг нь…"), [bi("always", "үргэлж"), bi("sometimes", "заримдаа"), bi("never", "хэзээ ч")], 1),
      q("q4", bi("“Би талх авахаар дэлгүүр орсон” means…", "“Би талх авахаар дэлгүүр орсон” гэдэг нь…"), [bi("I went into the shop to buy bread", "Талх авах зорилгоор дэлгүүр орсон"), bi("I bought bread after the shop", "Дэлгүүрийн дараа талх авсан"), bi("I'd like to buy bread", "Талх авмаар байна")], 0),
    ]),
  },
);

const visitingFriends = lesson(
  "conversation-visiting-friends",
  bi("Conversation: visiting friends at home", "Яриа: найзынд зочлох"),
  bi("Being a guest in a Mongolian home.", "Монгол айлд зочлох."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Энхээ: Ороорой, ороорой! Тавтай морил!\nЛиза: Сайн байна уу? Танайх ямар гоё байр вэ!\nЭнхээ: Баярлалаа. Гутлаа тайлаад, энд суугаарай. Цай уух уу?\nЛиза: Тэгье, баярлалаа. Энэ бяцхан бэлгийг танд авчирлаа.\nЭнхээ: Ой, баярлалаа! Хэрэггүй байсан шүү дээ.\nЛиза: Танайх хэдэн өрөөтэй вэ?\nЭнхээ: Гурван өрөөтэй. Энэ манай зочны өрөө, тэр миний охины өрөө.\nЛиза: Охин чинь хаана байна?\nЭнхээ: Найзтайгаа кино үзэхээр явсан. Орой ирнэ.\n…\nЛиза: Би одоо явъя. Их баярлалаа, хоол их амттай байлаа.\nЭнхээ: Дахиад ирээрэй! Сайн яваарай.",
          "Энхээ: Ороорой, ороорой! Тавтай морил!\nЛиза: Сайн байна уу? Танайх ямар гоё байр вэ!\nЭнхээ: Баярлалаа. Гутлаа тайлаад, энд суугаарай. Цай уух уу?\nЛиза: Тэгье, баярлалаа. Энэ бяцхан бэлгийг танд авчирлаа.\nЭнхээ: Ой, баярлалаа! Хэрэггүй байсан шүү дээ.\nЛиза: Танайх хэдэн өрөөтэй вэ?\nЭнхээ: Гурван өрөөтэй. Энэ манай зочны өрөө, тэр миний охины өрөө.\nЛиза: Охин чинь хаана байна?\nЭнхээ: Найзтайгаа кино үзэхээр явсан. Орой ирнэ.\n…\nЛиза: Би одоо явъя. Их баярлалаа, хоол их амттай байлаа.\nЭнхээ: Дахиад ирээрэй! Сайн яваарай.",
        ),
      ),
      text(
        bi("What to notice", "Анхаарах зүйл"),
        bi(
          "• Ороорой, ороорой! Repeating the invitation makes it warmer.\n• Танайх (your place), манай зочны өрөө, миний охины өрөө: the genitive.\n• Гутлаа тайлаад (take off your shoes), Найзтайгаа (with her friend): the reflexive -аа.\n• кино үзэхээр явсан: purpose -хаар.\n• Сайн яваарай (Have a good trip, goodbye) is said to the person leaving; Дахиад ирээрэй means “Come again”.",
          "• “Ороорой, ороорой!” гэж давтах нь илүү найрсаг.\n• Танайх, манай зочны өрөө, миний охины өрөө: харьяалахын тийн ялгал.\n• Гутлаа тайлаад, найзтайгаа: ерөнхий хамаатуулах -аа.\n• “Кино үзэхээр явсан”: зорилгын -хаар.\n• “Сайн яваарай” гэж явж буй хүнд хэлдэг; “Дахиад ирээрэй” гэж урина.",
        ),
      ),
      note(
        bi(
          "In Mongolian homes guests are always offered tea; accept it, even if you only take a sip. In flats people usually take their shoes off at the door, and a small gift (sweets, fruit) is appreciated.",
          "Монгол айлд зочинд заавал цай өгдөг; бага ч болов амсаарай. Байранд гутлаа үүдэнд тайлдаг, жижиг бэлэг (чихэр, жимс) авчрах нь зохимжтой.",
        ),
      ),
    ],
    vocabulary: [
      v("Тавтай морил!", "Tavtai moril!", "Welcome!"),
      v("Ороорой!", "Orooroi!", "Please come in!"),
      v("гутал тайлах", "gutal tailakh", "to take off one's shoes"),
      v("бэлэг", "beleg", "gift, present"),
      v("зочин", "zochin", "guest"),
      v("зочлох", "zochlokh", "to visit (as a guest)"),
      v("амттай", "amttai", "tasty"),
      v("Сайн яваарай!", "Sain yavaarai!", "Goodbye, have a good trip!"),
      v("Дахиад ирээрэй!", "Dakhiad ireerei!", "Come again!"),
    ],
    examples: [
      ex("Ороорой, ороорой! Тавтай морил!", "Orooroi, orooroi! Tavtai moril!", "Come in, come in! Welcome!"),
      ex("Гутлаа тайлаад, энд суугаарай.", "Gutlaa tailaad, end suugaarai.", "Take off your shoes and sit here."),
      ex("Охин маань найзтайгаа кино үзэхээр явсан.", "Okhin maani naiztaigaa kino üzekheer yavsan.", "My daughter has gone to see a film with her friend."),
      ex("Хоол их амттай байлаа.", "Khool ikh amttai bailaa.", "The food was very tasty."),
      ex("Дахиад ирээрэй!", "Dakhiad ireerei!", "Come again!"),
    ],
    quiz: quiz([
      q("q1", bi("What does Энхээ offer Лиза first?", "Энхээ Лизад юуг түрүүлж санал болгосон бэ?"), [bi("Tea", "Цай"), bi("Dinner", "Оройн хоол"), bi("A gift", "Бэлэг")], 0),
      q("q2", bi("Where is Энхээ's daughter?", "Энхээгийн охин хаана байна вэ?"), [bi("At school", "Сургууль дээр"), bi("At the cinema with a friend", "Найзтайгаа кино үзэхээр явсан"), bi("In her room", "Өрөөндөө")], 1),
      q("q3", bi("What do you say to a guest who is leaving?", "Явж буй зочинд юу гэх вэ?"), [bi("Ороорой!", "Ороорой!"), bi("Тавтай морил!", "Тавтай морил!"), bi("Сайн яваарай!", "Сайн яваарай!")], 2),
    ]),
  },
);

/* ───────────── Modules ───────────── */

export const mongolianA2Part2: Module[] = [
  mod(3, "shopping-and-comparing", bi("Shopping and comparing", "Дэлгүүр хэсэх, харьцуулах"), bi("Clothes and sizes, comparing with -аас илүү, bargaining at the market.", "Хувцас, хэмжээ, -аас илүү харьцуулалт, захад үнэ тохирох."), [clothes, comparing, market, paying, buyingDeel]),
  mod(4, "health-and-the-body", bi("Health and the body", "Эрүүл мэнд ба бие"), bi("Body parts, saying what hurts, the pharmacy and the doctor.", "Биеийн хэсэг, хаана өвдөж байгаа, эмийн сан, эмч."), [body, whatHurts, pharmacy, doctor, emergencies]),
  mod(5, "travel-and-transport", bi("Travel and transport", "Аялал ба тээвэр"), bi("Tickets, buses and trains, directions, and travelling with -аар.", "Тасалбар, автобус, галт тэрэг, чиглэл, -аар нөхцөл."), [byBus, ticket, directions, countryside, khovsgolTrip]),
  mod(6, "home-and-daily-life", bi("Home and daily life", "Гэр орон, өдөр тутмын амьдрал"), bi("Rooms and furniture, whose is it (-ын), chores and routines.", "Өрөө, тавилга, хэний вэ (-ын), гэрийн ажил."), [rooms, whose, reflexive, housework, visitingFriends]),
];

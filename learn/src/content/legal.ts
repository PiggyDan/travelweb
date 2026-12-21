import type { Bi } from "./types";

/**
 * Privacy policy and terms for learn.steppeum.com.
 *
 * Every statement here describes how the site and its backend actually work (checked against the
 * code on 2026-12-21: learn_models.py, learn_common.py, mailer.py, progress.ts, the checkout page).
 * If the data the site collects, its service providers or the sales policy change, change this file
 * in the same commit.
 *
 * Not reviewed by a lawyer yet. It deliberately states no legal entity, registered address,
 * governing law or liability limits: those are for the owner and a qualified professional to add.
 */

export interface LegalSection {
  heading: Bi;
  paragraphs: Bi[];
  list?: Bi[];
}

export interface LegalDoc {
  title: Bi;
  summary: Bi;
  updated: string;
  sections: LegalSection[];
}

const CONTACT = "admin@steppeum.com";

export const PRIVACY: LegalDoc = {
  title: { en: "Privacy Policy", mn: "Нууцлалын бодлого" },
  summary: {
    en: "What Steppeum Learn collects when you study, sign up or buy a course, why, who helps us run the site, and how to see or delete your data.",
    mn: "Steppeum Learn-д суралцах, бүртгүүлэх, сургалт худалдан авах үед ямар мэдээлэл цуглуулдаг, яагаад, сайтыг ажиллуулахад хэн тусалдаг, мэдээллээ хэрхэн харах, устгуулах тухай.",
  },
  updated: "2026-12-21",
  sections: [
    {
      heading: { en: "Who we are", mn: "Бид хэн бэ" },
      paragraphs: [
        {
          en: "Steppeum Learn (learn.steppeum.com) is run by Steppeum, the Mongolia travel company behind steppeum.com. This policy covers the Learn site only; steppeum.com has its own privacy policy.",
          mn: "Steppeum Learn (learn.steppeum.com)-ийг steppeum.com-ийн ард байдаг Монголын аяллын компани Steppeum ажиллуулдаг. Энэ бодлого зөвхөн Learn сайтад хамаарна; steppeum.com өөрийн нууцлалын бодлоготой.",
        },
        {
          en: `Questions about your data: ${CONTACT}.`,
          mn: `Мэдээллийн талаарх асуулт: ${CONTACT}.`,
        },
      ],
    },
    {
      heading: { en: "Reading without an account", mn: "Бүртгэлгүйгээр унших" },
      paragraphs: [
        {
          en: "You can read course pages, guides and free lessons without an account. If you mark lessons complete or take quizzes while signed out, that progress is saved only in your own browser (local storage) and is not sent to us. The first time you sign in, it is copied into your account and removed from the browser.",
          mn: "Сургалтын хуудас, гарын авлага, үнэгүй хичээлийг бүртгэлгүйгээр уншиж болно. Нэвтрээгүй үедээ хичээл дуусгасан гэж тэмдэглэх эсвэл сорил өгвөл тэр явц зөвхөн таны хөтөч дээр (local storage) хадгалагдах бөгөөд бидэнд илгээгдэхгүй. Анх нэвтрэх үед тэр нь таны бүртгэлд хуулагдаж, хөтчөөс устгагдана.",
        },
      ],
    },
    {
      heading: { en: "What we collect", mn: "Бидний цуглуулдаг мэдээлэл" },
      paragraphs: [],
      list: [
        {
          en: "Account: your name, email address, preferred language (English or Mongolian), when you signed up and last signed in, and the network (IP) address the account was created from. Your password is stored only as a one-way hash, so nobody, including us, can read it.",
          mn: "Бүртгэл: таны нэр, имэйл хаяг, сонгосон хэл (англи эсвэл монгол), бүртгүүлсэн болон сүүлд нэвтэрсэн огноо, бүртгэл үүсгэсэн сүлжээний (IP) хаяг. Нууц үгийг зөвхөн нэг чиглэлтэй хэш хэлбэрээр хадгалдаг тул хэн ч, тэр дундаа бид ч уншиж чадахгүй.",
        },
        {
          en: "Learning: which courses you are enrolled in, the lessons you complete, your quiz results, and the notifications we show you on the site.",
          mn: "Суралцалт: таны бүртгүүлсэн сургалтууд, дуусгасан хичээлүүд, сорилын дүн, сайт дээр танд харуулдаг мэдэгдлүүд.",
        },
        {
          en: "Orders: the course, price, currency, order status and dates.",
          mn: "Захиалга: сургалт, үнэ, валют, захиалгын төлөв, огноонууд.",
        },
        {
          en: "Bank transfer payments: the transfer reference, payer name, payment date and any note you enter, and the receipt image or PDF if you upload one. Receipts are visible only to you and to Steppeum staff who check payments.",
          mn: "Банкны шилжүүлгээр төлөх үед: таны оруулсан гүйлгээний утга, төлөгчийн нэр, төлсөн огноо, тэмдэглэл, мөн хэрэв оруулсан бол баримтын зураг эсвэл PDF. Баримтыг зөвхөн та болон төлбөр шалгадаг Steppeum-ийн ажилтнууд харна.",
        },
        {
          en: "Card payments: you pay on a secure page run by Polar, our payment partner. We never see or store your card number. Polar tells us the order ID, amount, currency and whether the payment succeeded or was refunded.",
          mn: "Картын төлбөр: та манай төлбөрийн түнш Polar-ын аюулгүй хуудсан дээр төлнө. Бид таны картын дугаарыг хэзээ ч харахгүй, хадгалахгүй. Polar бидэнд захиалгын дугаар, дүн, валют, төлбөр амжилттай болсон эсвэл буцаагдсан эсэхийг мэдэгдэнэ.",
        },
        {
          en: "Security: failed sign-in attempts (the email entered, the IP address and the time), used to slow down password guessing.",
          mn: "Аюулгүй байдал: амжилтгүй нэвтрэх оролдлого (оруулсан имэйл, IP хаяг, цаг), нууц үг таах оролдлогыг удаашруулахад ашиглана.",
        },
      ],
    },
    {
      heading: { en: "How we use it", mn: "Хэрхэн ашигладаг вэ" },
      paragraphs: [
        {
          en: "To run your account, unlock the courses you pay for, save your progress across devices, confirm payments, send account emails such as password-reset links, answer you when you write to us, and keep the site secure. We do not sell your personal data and we do not use it for advertising.",
          mn: "Таны бүртгэлийг ажиллуулах, төлсөн сургалтыг нээх, явцыг төхөөрөмж хооронд хадгалах, төлбөр баталгаажуулах, нууц үг сэргээх холбоос зэрэг бүртгэлийн имэйл илгээх, бидэнд бичсэн үед хариулах, сайтын аюулгүй байдлыг хангахад ашиглана. Бид таны хувийн мэдээллийг худалдахгүй, зар сурталчилгаанд ашиглахгүй.",
        },
      ],
    },
    {
      heading: { en: "Services that help us run the site", mn: "Сайтыг ажиллуулахад тусалдаг үйлчилгээ" },
      paragraphs: [
        {
          en: "We share data with these providers only as far as each needs it to do its job, or when the law requires it:",
          mn: "Бид мэдээллийг зөвхөн дараах үйлчилгээ үзүүлэгчдэд, тус бүрд ажлаа хийхэд шаардлагатай хэмжээнд, эсвэл хууль шаардсан үед л хуваалцана:",
        },
      ],
      list: [
        { en: "Vercel: hosts the website and our server, and counts page visits (see below).", mn: "Vercel: вэбсайт болон манай серверийг байршуулж, хуудас үзэлтийг тоолдог (доор үзнэ үү)." },
        { en: "Neon: stores our database.", mn: "Neon: манай мэдээллийн санг хадгалдаг." },
        { en: "Polar: processes card payments.", mn: "Polar: картын төлбөрийг гүйцэтгэдэг." },
        { en: "Brevo: sends account emails.", mn: "Brevo: бүртгэлийн имэйл илгээдэг." },
      ],
    },
    {
      heading: { en: "Cookies and browser storage", mn: "Күүки ба хөтчийн санах ой" },
      paragraphs: [
        {
          en: "We use no advertising or tracking cookies. The site sets only what it needs to work:",
          mn: "Бид зар сурталчилгааны болон хянах күүки ашигладаггүй. Сайт зөвхөн ажиллахад шаардлагатай зүйлсийг хадгална:",
        },
      ],
      list: [
        {
          en: "A sign-in cookie that keeps you signed in for up to 30 days. It cannot be read by scripts on the page.",
          mn: "Таныг 30 хүртэл хоног нэвтэрсэн байдалд байлгах нэвтрэлтийн күүки. Хуудсан дээрх скрипт үүнийг уншиж чадахгүй.",
        },
        {
          en: "A language cookie that remembers whether you chose English or Mongolian, for one year.",
          mn: "Таны англи эсвэл монгол хэлний сонголтыг нэг жил санах хэлний күүки.",
        },
        {
          en: "Local storage for progress you make while signed out, as described above.",
          mn: "Дээр дурдсанчлан нэвтрээгүй үеийн явцыг хадгалах local storage.",
        },
      ],
    },
    {
      heading: { en: "Visit statistics", mn: "Хандалтын статистик" },
      paragraphs: [
        {
          en: "We use Vercel Web Analytics to see which pages are visited and how people find the site. It sets no cookies and does not identify you: it records the page, the referring site, and your country, browser, operating system and device type. We see only totals, not individual visitors.",
          mn: "Аль хуудсанд хандаж байгаа, хүмүүс сайтыг хэрхэн олж байгааг мэдэхийн тулд Vercel Web Analytics ашигладаг. Энэ нь күүки хадгалахгүй, таныг тодорхойлохгүй: хуудас, шилжиж ирсэн сайт, таны улс, хөтөч, үйлдлийн систем, төхөөрөмжийн төрлийг бүртгэнэ. Бид зөвхөн нийт тоог харна, хувь хүн бүрийг биш.",
        },
      ],
    },
    {
      heading: { en: "Listening to lessons", mn: "Хичээл сонсох" },
      paragraphs: [
        {
          en: "The Listen button in the world-language courses uses your device's built-in voice. The text is read out by your browser or operating system; we do not receive or store recordings.",
          mn: "Гадаад хэлний сургалтуудын «Сонсох» товч таны төхөөрөмжийн суурилагдсан дуу хоолойг ашигладаг. Текстийг таны хөтөч эсвэл үйлдлийн систем уншдаг; бид бичлэг хүлээн авахгүй, хадгалахгүй.",
        },
      ],
    },
    {
      heading: { en: "Learn & Win", mn: "Learn & Win" },
      paragraphs: [
        {
          en: "If you join the Learn & Win campaign, it asks for extra details, such as your country of residence and date of birth. How those are used is set out in the privacy notice in the campaign's official rules, which you accept before joining.",
          mn: "Learn & Win аянд нэгдвэл оршин суугаа улс, төрсөн огноо зэрэг нэмэлт мэдээлэл асууна. Тэдгээрийг хэрхэн ашиглахыг аяны албан ёсны дүрмийн нууцлалын мэдэгдэлд заасан бөгөөд та нэгдэхээсээ өмнө зөвшөөрнө.",
        },
      ],
    },
    {
      heading: { en: "Your choices", mn: "Таны эрх" },
      paragraphs: [
        {
          en: `You can ask us at any time to show you the personal data we hold about you, correct it, or delete your account. Write to ${CONTACT} from the email address on your account. When we delete an account we remove your profile and learning progress; records of payments may be kept where we need them for our accounts.`,
          mn: `Бидэнд хадгалагдаж буй өөрийн хувийн мэдээллийг харах, засуулах, эсвэл бүртгэлээ устгуулахыг хүссэн үедээ хүсэж болно. Бүртгэлтэй имэйл хаягаасаа ${CONTACT} руу бичнэ үү. Бүртгэл устгахдаа бид таны профайл болон суралцалтын явцыг устгана; төлбөрийн бүртгэлийг санхүүгийн тооцоонд шаардлагатай бол хадгалж болно.`,
        },
      ],
    },
    {
      heading: { en: "Changes", mn: "Өөрчлөлт" },
      paragraphs: [
        {
          en: "If what we collect or who helps us run the site changes, we will update this page and its date.",
          mn: "Хэрэв бидний цуглуулдаг мэдээлэл эсвэл сайтыг ажиллуулахад тусалдаг үйлчилгээ өөрчлөгдвөл энэ хуудас болон огноог шинэчилнэ.",
        },
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  title: { en: "Terms of Use", mn: "Үйлчилгээний нөхцөл" },
  summary: {
    en: "The rules for using Steppeum Learn: accounts, prices and payment, what you get when you buy a course, and why all sales are final.",
    mn: "Steppeum Learn-ийг ашиглах нөхцөл: бүртгэл, үнэ ба төлбөр, сургалт худалдан авахад юу авах, яагаад худалдан авалт буцаагдахгүй болох.",
  },
  updated: "2026-12-21",
  sections: [
    {
      heading: { en: "About these terms", mn: "Эдгээр нөхцөлийн тухай" },
      paragraphs: [
        {
          en: "These terms apply to learn.steppeum.com, which is run by Steppeum, the Mongolia travel company behind steppeum.com. By creating an account or buying a course you agree to them. Tours booked on steppeum.com have their own booking terms.",
          mn: "Эдгээр нөхцөл нь steppeum.com-ийн ард байдаг Монголын аяллын компани Steppeum-ийн ажиллуулдаг learn.steppeum.com-д хамаарна. Бүртгэл үүсгэх эсвэл сургалт худалдан авснаар та эдгээрийг зөвшөөрнө. steppeum.com дээр захиалсан аялалд тусдаа захиалгын нөхцөл үйлчилнэ.",
        },
      ],
    },
    {
      heading: { en: "Your account", mn: "Таны бүртгэл" },
      paragraphs: [
        {
          en: "Use a real email address you can receive mail at, and keep your password to yourself. An account and the courses bought with it are for one person; please don't share your sign-in with others.",
          mn: "Имэйл хүлээн авч чадах бодит хаяг ашиглаж, нууц үгээ бусдад бүү хэлээрэй. Бүртгэл болон түүгээр худалдан авсан сургалт нэг хүнд зориулагдсан; нэвтрэх мэдээллээ бусадтай бүү хуваалцаарай.",
        },
      ],
    },
    {
      heading: { en: "Free lessons", mn: "Үнэгүй хичээл" },
      paragraphs: [
        {
          en: "The first lessons of every A1 course and every introductory course are free to read, with no account or payment needed.",
          mn: "A1 түвшний болон танилцуулга сургалт бүрийн эхний хичээлүүдийг бүртгэл, төлбөргүйгээр үнэгүй уншиж болно.",
        },
      ],
    },
    {
      heading: { en: "Prices and payment", mn: "Үнэ ба төлбөр" },
      paragraphs: [
        {
          en: "Prices are in US dollars and are shown on each course page and on the Pricing page. Each price is a one-time payment, not a subscription.",
          mn: "Үнийг ам.доллараар тооцож, сургалт бүрийн хуудас болон Үнэ хуудсанд харуулна. Үнэ бүр нэг удаагийн төлбөр бөгөөд захиалгат (subscription) төлбөр биш.",
        },
        {
          en: "You can pay by card on a secure page run by Polar, our payment partner; the course unlocks as soon as Polar confirms the payment. Or you can pay by bank transfer; the course unlocks once our staff have matched your transfer to your order.",
          mn: "Манай төлбөрийн түнш Polar-ын аюулгүй хуудсаар картаар төлж болно; Polar төлбөрийг баталгаажуулмагц сургалт нээгдэнэ. Эсвэл банкны шилжүүлгээр төлж болно; манай ажилтнууд таны шилжүүлгийг захиалгатай тулгасны дараа сургалт нээгдэнэ.",
        },
      ],
    },
    {
      heading: { en: "All sales are final", mn: "Худалдан авалт буцаагдахгүй" },
      paragraphs: [
        {
          en: "A paid course is unlocked straight away, so orders can't be cancelled and payments aren't refunded once a course is unlocked. You confirm this at checkout. Please read the free lessons and the course outline before you buy. This does not take away any rights you have under consumer law that applies to you.",
          mn: "Төлсөн сургалт шууд нээгддэг тул сургалт нээгдсэний дараа захиалгыг цуцлах, төлбөрийг буцаан олгох боломжгүй. Та үүнийг төлбөр төлөхдөө баталгаажуулна. Худалдан авахаасаа өмнө үнэгүй хичээлүүд болон сургалтын бүтцийг уншина уу. Энэ нь танд хамаарах хэрэглэгчийн хууль тогтоомжоор олгогдсон эрхийг хасахгүй.",
        },
      ],
    },
    {
      heading: { en: "What you get", mn: "Та юу авах вэ" },
      paragraphs: [
        {
          en: "Buying a course gives you lifetime access to all of its lessons and quizzes: they stay open on your account for as long as Steppeum Learn runs, with no time limit and no renewal fee. A pack gives the same access to every course it includes.",
          mn: "Сургалт худалдан авснаар түүний бүх хичээл, сорилд насан туршийн эрх авна: Steppeum Learn ажиллаж байгаа хугацаанд хугацааны хязгаар, сунгалтын төлбөргүйгээр таны бүртгэлд нээлттэй байна. Багц нь багтсан сургалт бүрд адил эрх олгоно.",
        },
        {
          en: "The courses are self-study: written lessons, vocabulary and quizzes, with no live classes or personal tutoring. CEFR levels (A1 to C2) describe the level a course aims at; Steppeum Learn does not issue certificates or official qualifications.",
          mn: "Сургалтууд нь бие даан суралцах хэлбэртэй: бичгэн хичээл, үгсийн сан, сорил бөгөөд шууд хичээл, хувийн багшлах үйлчилгээ байхгүй. CEFR түвшин (A1-ээс C2) нь сургалтын зорьж буй түвшнийг заана; Steppeum Learn гэрчилгээ, албан ёсны мэргэшил олгодоггүй.",
        },
        {
          en: "Lessons that a qualified teacher has not checked yet are labelled as drafts. We correct and improve lessons over time, so the lessons in a course you bought may be updated.",
          mn: "Мэргэшсэн багш хараахан шалгаагүй хичээлүүдийг ноорог гэж тэмдэглэсэн. Бид хичээлүүдийг цаг хугацааны явцад засаж сайжруулдаг тул таны худалдан авсан сургалтын хичээлүүд шинэчлэгдэж болно.",
        },
      ],
    },
    {
      heading: { en: "Using the material", mn: "Материалыг ашиглах" },
      paragraphs: [
        {
          en: "The lessons, guides and quizzes are Steppeum's work. You may use them for your own learning. Please don't copy, republish or resell paid lessons, share them publicly, or use automated tools to download them. Don't try to break into accounts or disrupt the site.",
          mn: "Хичээл, гарын авлага, сорилууд нь Steppeum-ийн бүтээл. Та тэдгээрийг өөрийн суралцахад ашиглаж болно. Төлбөртэй хичээлийг хуулах, дахин нийтлэх, дахин зарах, олон нийтэд түгээх, автомат хэрэгслээр татаж авахыг хориглоно. Бусдын бүртгэлд нэвтрэх, сайтын ажиллагааг тасалдуулахыг оролдохгүй байна уу.",
        },
        {
          en: "We may close an account that breaks these rules, for example one whose paid lessons are being republished.",
          mn: "Эдгээр дүрмийг зөрчсөн, жишээ нь төлбөртэй хичээлийг нь дахин нийтэлж буй бүртгэлийг бид хааж болно.",
        },
      ],
    },
    {
      heading: { en: "Learn & Win", mn: "Learn & Win" },
      paragraphs: [
        {
          en: "The Learn & Win campaign has its own official rules, which apply in addition to these terms when you take part.",
          mn: "Learn & Win аян нь өөрийн албан ёсны дүрэмтэй бөгөөд оролцох үед эдгээр нөхцөл дээр нэмэгдэн үйлчилнэ.",
        },
      ],
    },
    {
      heading: { en: "Privacy", mn: "Нууцлал" },
      paragraphs: [
        {
          en: "How we handle your personal data is explained in our Privacy Policy.",
          mn: "Бид таны хувийн мэдээллийг хэрхэн харьцдагийг Нууцлалын бодлогод тайлбарласан.",
        },
      ],
    },
    {
      heading: { en: "Changes and contact", mn: "Өөрчлөлт ба холбоо барих" },
      paragraphs: [
        {
          en: `We may update these terms; the date at the top shows the latest version. Changes do not take away access to courses you have already bought. Questions: ${CONTACT}.`,
          mn: `Бид эдгээр нөхцөлийг шинэчилж болно; дээд талын огноо хамгийн сүүлийн хувилбарыг заана. Өөрчлөлт нь таны аль хэдийн худалдан авсан сургалтын эрхийг хасахгүй. Асуулт: ${CONTACT}.`,
        },
      ],
    },
  ],
};

import type { Bi, Lesson, Module } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* German — B1, modules 6–10, for Mongolian speakers. DRAFT, unpublished until reviewed by a German teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });

/* ───────────── Module 6: Media and technology ───────────── */

const verbPrepAkk = lesson(
  "verben-mit-praepositionen-akkusativ",
  bi("Verbs with prepositions (accusative)", "Угтвартай үйл үгс (Akkusativ)"),
  bi("warten auf, sich freuen auf/über, sich interessieren für.", "warten auf, sich freuen auf/über, sich interessieren für."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("The preposition belongs to the verb", "Угтвар нь үйл үгийн хэсэг"),
        bi(
          "Many German verbs are fixed to one preposition, and it rarely matches the English or Mongolian one. You have to learn verb + preposition together:\n\nwarten auf + Akk.: Ich warte auf den Bus.\nsich freuen auf + Akk. (something in the future): Ich freue mich auf den Urlaub.\nsich freuen über + Akk. (something now or past): Ich freue mich über das Geschenk.\nsich interessieren für + Akk.: Er interessiert sich für Technik.\nsich ärgern über + Akk.: Wir ärgern uns über den langsamen Internetanschluss.\nsich erinnern an + Akk.: Ich erinnere mich an meinen ersten Computer.",
          "Герман хэлний олон үйл үг нэг тодорхой угтвартай нягт холбоотой бөгөөд энэ нь англи, монгол хэлний угтвартай ховорхон таардаг. Үйл үг + угтварыг хамт цээжилнэ:\n\nwarten auf + Akk. (хүлээх): Ich warte auf den Bus. (Би автобус хүлээж байна.)\nsich freuen auf + Akk. (ирээдүйн зүйлд баярлах): Ich freue mich auf den Urlaub. (Амралтаа тэсэн ядан хүлээж байна.)\nsich freuen über + Akk. (одоо болсон зүйлд баярлах): Ich freue mich über das Geschenk. (Бэлэгт баяртай байна.)\nsich interessieren für + Akk. (сонирхох): Er interessiert sich für Technik. (Тэр технологи сонирхдог.)\nsich ärgern über + Akk. (уурлах): Wir ärgern uns über den langsamen Internetanschluss. (Бид удаан интернэтэд уурлаж байна.)\nsich erinnern an + Akk. (санах): Ich erinnere mich an meinen ersten Computer. (Би анхны компьютерээ санаж байна.)",
        ),
      ),
      text(
        bi("Reflexive pronouns", "Өөрийн төлөөний үг"),
        bi(
          "Many of these verbs are reflexive: ich freue mich, du freust dich, er freut sich, wir freuen uns, ihr freut euch, sie freuen sich. The reflexive pronoun comes right after the conjugated verb.",
          "Эдгээр үйл үгийн ихэнх нь өөрийн хэв (reflexive): ich freue mich, du freust dich, er freut sich, wir freuen uns, ihr freut euch, sie freuen sich. Өөрийн төлөөний үг нь хувиргасан үйл үгийн шууд ард орно.",
        ),
      ),
      note(
        bi(
          "Tip: write new verbs in your notebook as a full phrase, e.g. “warten auf + Akk.”, never the verb alone.",
          "Зөвлөгөө: шинэ үйл үгээ дэвтэртээ бүтэн хэллэгээр бич, жишээ нь “warten auf + Akk.”, ганцаар нь бүү бич.",
        ),
      ),
    ],
    vocabulary: [
      w("warten auf", "вартэн ауф", "to wait for", "хүлээх"),
      w("sich freuen auf", "зих фройэн ауф", "to look forward to", "тэсэн ядан хүлээх"),
      w("sich freuen über", "зих фройэн юбэр", "to be happy about", "баярлах"),
      w("sich interessieren für", "зих интэрэсиирэн фюр", "to be interested in", "сонирхох"),
      w("sich ärgern über", "зих эргэрн юбэр", "to be annoyed about", "уурлах, бухимдах"),
      w("sich erinnern an", "зих эриннэрн ан", "to remember", "санах"),
      w("denken an", "дэнкэн ан", "to think of", "санах, бодох"),
      w("der Anschluss", "дэр аншлусс", "connection (internet)", "холболт (интернэт)"),
    ],
    examples: [
      ex("Ich warte auf eine wichtige E-Mail.", "их вартэ ауф айнэ вихтигэ ий-мэйл", "Би чухал имэйл хүлээж байна."),
      ex("Wir freuen uns auf das Wochenende.", "вир фройэн унс ауф дас вохэнэндэ", "Бид амралтын өдрүүдийг тэсэн ядан хүлээж байна."),
      ex("Sie interessiert sich für künstliche Intelligenz.", "зи интэрэсиирт зих фюр кюнстлихэ интэлигэнц", "Тэр хиймэл оюун ухааныг сонирхдог."),
      ex("Ich ärgere mich über die langsame App.", "их эргэрэ мих юбэр ди ланг-заамэ эп", "Би удаан аппликейшнд бухимдаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Ich warte ___ den Bus.", "Ich warte ___ den Bus."), [bi("für", "für"), bi("auf", "auf"), bi("an", "an")], 1),
      q("q2", bi("Er interessiert sich ___ Musik.", "Er interessiert sich ___ Musik."), [bi("für", "für"), bi("über", "über"), bi("auf", "auf"), bi("mit", "mit")], 0),
      q("q3", bi("Wir freuen uns ___ die Ferien. (they are coming)", "Wir freuen uns ___ die Ferien. (удахгүй ирнэ)"), [bi("über", "über"), bi("an", "an"), bi("auf", "auf")], 2),
      q("q4", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [bi("Ich erinnere mich auf dich.", "Ich erinnere mich auf dich."), bi("Ich erinnere dich an mich.", "Ich erinnere dich an mich."), bi("Ich erinnere mich an dich.", "Ich erinnere mich an dich.")], 2),
    ]),
  },
);

const verbPrepDat = lesson(
  "verben-mit-praepositionen-dativ",
  bi("Verbs with prepositions (dative)", "Угтвартай үйл үгс (Dativ)"),
  bi("teilnehmen an, träumen von, abhängen von, Angst haben vor.", "teilnehmen an, träumen von, abhängen von, Angst haben vor."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("Dative verbs with prepositions", "Dativ-тай угтвартай үйл үгс"),
        bi(
          "Some prepositions go with the dative after a verb:\n\nteilnehmen an + Dat.: Ich nehme an einem Online-Kurs teil.\nsich beschäftigen mit + Dat.: Sie beschäftigt sich mit Videobearbeitung.\nträumen von + Dat.: Er träumt von einem neuen Laptop.\nabhängen von + Dat.: Das hängt vom Wetter ab.\nAngst haben vor + Dat.: Viele haben Angst vor Hackern.\nsprechen mit / über, telefonieren mit, sich unterhalten mit: Ich telefoniere mit meiner Mutter.\nsich verabreden mit: Wir verabreden uns mit Freunden.",
          "Зарим угтвар үйл үгийн дараа Dativ-тай хэрэглэгдэнэ:\n\nteilnehmen an + Dat. (оролцох): Ich nehme an einem Online-Kurs teil. (Би онлайн курсэд оролцож байна.)\nsich beschäftigen mit + Dat. (хичээллэх, ажиллах): Sie beschäftigt sich mit Videobearbeitung. (Тэр видео засвар хийдэг.)\nträumen von + Dat. (мөрөөдөх): Er träumt von einem neuen Laptop. (Тэр шинэ зөөврийн компьютер мөрөөддөг.)\nabhängen von + Dat. (шалтгаалах): Das hängt vom Wetter ab. (Энэ нь цаг агаараас шалтгаална.)\nAngst haben vor + Dat. (айх): Viele haben Angst vor Hackern. (Олон хүн хакераас айдаг.)\nsprechen mit / über, telefonieren mit, sich unterhalten mit: Ich telefoniere mit meiner Mutter. (Би ээжтэйгээ утсаар ярьж байна.)\nsich verabreden mit: Wir verabreden uns mit Freunden. (Бид найзуудтайгаа уулзахаар болзож байна.)",
        ),
      ),
      text(
        bi("Contractions", "Нийлмэл хэлбэр"),
        bi(
          "an dem → am, von dem → vom. Example: Es hängt vom Preis ab. Ich nehme am Kurs teil. Teilnehmen and abhängen are separable verbs: the prefix goes to the end of the main clause.",
          "an dem → am, von dem → vom. Жишээ: Es hängt vom Preis ab. (Энэ нь үнээс шалтгаална.) Ich nehme am Kurs teil. (Би курсэд оролцож байна.) teilnehmen, abhängen нь салдаг угтвартай үйл үг: угтвар нь гол өгүүлбэрийн төгсгөлд очно.",
        ),
      ),
    ],
    vocabulary: [
      w("teilnehmen an", "тайльнээмэн ан", "to take part in", "оролцох"),
      w("sich beschäftigen mit", "зих бэшефтигэн мит", "to deal with", "хичээллэх"),
      w("träumen von", "тройменн фон", "to dream of", "мөрөөдөх"),
      w("abhängen von", "апхэнгэн фон", "to depend on", "шалтгаалах"),
      w("Angst haben vor", "ангст хаабэн фоор", "to be afraid of", "айх"),
      w("telefonieren mit", "тэлэфониирэн мит", "to phone", "утсаар ярих"),
      w("sich verabreden mit", "зих фэраабрээдэн мит", "to arrange to meet", "болзох, уулзахаар тохирох"),
      w("der Hacker", "дэр хэкэр", "hacker", "хакер"),
    ],
    examples: [
      ex("Ich nehme an einem Webinar teil.", "их нээмэ ан айнэм вэбинаар тайль", "Би вебинарт оролцож байна."),
      ex("Sie träumt von einer Karriere als Designerin.", "зи тройммт фон айнэр карьэрэ альс дизайнэрин", "Тэр дизайнераар карьер хийхийг мөрөөддөг."),
      ex("Das hängt vom Internet ab.", "дас хэнгт фом интэрнэт ап", "Энэ нь интернэтээс шалтгаална."),
      ex("Hast du Angst vor Spinnen?", "хаст ду ангст фоор шпиннэн", "Чи аалзнаас айдаг уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Wir sprechen ___ dem Lehrer.", "Wir sprechen ___ dem Lehrer."), [bi("mit", "mit"), bi("auf", "auf"), bi("für", "für")], 0),
      q("q2", bi("Das hängt ___ Wetter ab.", "Das hängt ___ Wetter ab."), [bi("an", "an"), bi("vom", "vom"), bi("von der", "von der")], 1),
      q("q3", bi("Ich habe Angst ___ der Prüfung.", "Ich habe Angst ___ der Prüfung."), [bi("von", "von"), bi("über", "über"), bi("vor", "vor")], 2),
      q("q4", bi("Er träumt ___ einem Haus.", "Er träumt ___ einem Haus."), [bi("von", "von"), bi("an", "an"), bi("auf", "auf"), bi("für", "für")], 0),
    ]),
  },
);

const daWo = lesson(
  "da-und-wo-woerter",
  bi("Da- and wo-words", "da-, wo-гаар эхэлсэн үгс"),
  bi("darauf, davon, worauf, womit — replacing and asking about things.", "darauf, davon, worauf, womit — зүйлийг орлуулах ба асуух."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("da + preposition", "da + угтвар"),
        bi(
          "For things (not people), do not say “auf es”, “mit es”. Instead join da- with the preposition (da- becomes dar- before a vowel):\n\nWartest du auf den Bus? – Ja, ich warte darauf.\nInteressierst du dich für Technik? – Ja, ich interessiere mich dafür.\nFreust du dich auf die Ferien? – Ja, ich freue mich darauf.\nMit dem Laptop arbeite ich gern. → Damit arbeite ich gern.\n\nFor people, keep the preposition + pronoun: Ich warte auf ihn. Ich freue mich auf sie.",
          "Зүйлийн тухайд (хүн биш) “auf es”, “mit es” гэж хэлдэггүй. Харин da-г угтвартай нь нийлүүлнэ (эгшгээр эхэлсэн угтвартай бол dar- болно):\n\nWartest du auf den Bus? – Ja, ich warte darauf. (Чи автобус хүлээж байна уу? – Тиймээ, би үүнийг хүлээж байна.)\nInteressierst du dich für Technik? – Ja, ich interessiere mich dafür. (Чи технологи сонирхдог уу? – Тиймээ, би үүнийг сонирхдог.)\nFreust du dich auf die Ferien? – Ja, ich freue mich darauf. (Чи амралтаа хүлээж байна уу? – Тиймээ.)\nMit dem Laptop arbeite ich gern. → Damit arbeite ich gern. (Би үүгээр ажиллах дуртай.)\n\nХүний тухайд угтвар + төлөөний үгээ хэвээр хадгална: Ich warte auf ihn. (Би түүнийг хүлээж байна.) Ich freue mich auf sie. (Би түүнтэй уулзахыг хүлээж байна.)",
        ),
      ),
      text(
        bi("wo + preposition", "wo + угтвар"),
        bi(
          "To ask about things, use wo(r)- + preposition: Worauf wartest du? Wofür interessierst du dich? Womit arbeitest du? Wovon träumst du? For people: Auf wen wartest du? Mit wem sprichst du?",
          "Зүйлийн тухай асуухдаа wo(r)- + угтвар хэрэглэнэ: Worauf wartest du? (Чи юуг хүлээж байна вэ?) Wofür interessierst du dich? (Чи юуг сонирхдог вэ?) Womit arbeitest du? (Чи юугаар ажилладаг вэ?) Wovon träumst du? (Чи юуны тухай мөрөөддөг вэ?) Хүний тухайд: Auf wen wartest du? (Чи хэнийг хүлээж байна?) Mit wem sprichst du? (Чи хэнтэй ярьж байна?)",
        ),
      ),
      note(
        bi(
          "da- words can also point to a whole clause: Ich freue mich darauf, dass du kommst. Ich warte darauf, dass das Internet wieder funktioniert.",
          "da- үг нь бүтэн өгүүлбэрийг ч заадаг: Ich freue mich darauf, dass du kommst. (Чамайг ирэхийг хүлээж байна.) Ich warte darauf, dass das Internet wieder funktioniert. (Интернэт дахин ажиллахыг хүлээж байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("darauf", "дарауф", "for/on it", "түүнийг, түүн дээр"),
      w("dafür", "дафюр", "for it", "түүний төлөө, түүнийг"),
      w("davon", "дафон", "of it", "түүнээс, түүний тухай"),
      w("damit", "дамит", "with it", "түүгээр"),
      w("worauf", "воорауф", "what for / on what", "юуг (хүлээх гэх мэт)"),
      w("womit", "вомит", "with what", "юугаар"),
      w("wofür", "вофюр", "for what", "юуны төлөө"),
      w("woran", "воран", "of/at what", "юунд"),
    ],
    examples: [
      ex("Worauf wartest du? – Auf das Paket. Ich warte schon lange darauf.", "воорауф вартэст ду? ауф дас пакээт. их вартэ шоон лангэ дарауф", "Чи юу хүлээж байна? – Илгээмж. Би үүнийг аль хэдийн удаан хүлээж байна."),
      ex("Womit schreibst du? – Damit.", "вомит шрайпст ду? дамит", "Чи юугаар бичдэг вэ? – Үүгээр."),
      ex("Wofür interessierst du dich? – Dafür nicht.", "вофюр интэрэсиирст ду дих? дафюр нихт", "Чи юуг сонирхдог вэ? – Үүнийг сонирхдоггүй."),
    ],
    quiz: quiz([
      q("q1", bi("Ich warte auf den Zug. → Ich warte ___.", "Ich warte auf den Zug. → Ich warte ___."), [bi("darauf", "darauf"), bi("auf ihn", "auf ihn"), bi("worauf", "worauf")], 0),
      q("q2", bi("___ träumst du? – Von einem Urlaub.", "___ träumst du? – Von einem Urlaub."), [bi("Womit", "Womit"), bi("Wovon", "Wovon"), bi("Wofür", "Wofür")], 1),
      q("q3", bi("___ arbeitest du? – Mit dem Tablet.", "___ arbeitest du? – Mit dem Tablet."), [bi("Wovon", "Wovon"), bi("Woran", "Woran"), bi("Womit", "Womit")], 2),
      q("q4", bi("Ich warte auf meinen Bruder. → Ich warte ___.", "Ich warte auf meinen Bruder. → Ich warte ___."), [bi("darauf", "darauf"), bi("auf ihn", "auf ihn"), bi("worauf", "worauf"), bi("dafür", "dafür")], 1),
    ]),
  },
);

const mediaOpinion = lesson(
  "medien-und-meinung",
  bi("Media and giving your opinion", "Хэвлэл мэдээлэл ба санал бодлоо илэрхийлэх"),
  bi("News, social media and how to say what you think.", "Мэдээ, сошиал медиа, өөрийн бодлыг хэрхэн хэлэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Talking about media", "Хэвлэл мэдээллийн тухай ярих"),
        bi(
          "Useful words: die Nachrichten (news), die Zeitung (newspaper), der Beitrag (post, article), die Werbung (advertising), das soziale Netzwerk, der Kanal, abonnieren (to subscribe), teilen (to share), die Fake News.\n\nTypical sentences: Ich lese die Nachrichten meistens online. Ich folge einigen Kanälen auf Social Media. Man sollte nicht alles glauben, was im Internet steht.",
          "Хэрэгтэй үгс: die Nachrichten (мэдээ), die Zeitung (сонин), der Beitrag (нийтлэл, пост), die Werbung (сурталчилгаа), das soziale Netzwerk (сошиал сүлжээ), der Kanal (суваг), abonnieren (захиалж дагах), teilen (хуваалцах), die Fake News (хуурамч мэдээ).\n\nЖишээ өгүүлбэр: Ich lese die Nachrichten meistens online. (Би мэдээг ихэвчлэн онлайнаар уншдаг.) Ich folge einigen Kanälen auf Social Media. (Би сошиал медиагийн зарим сувгийг дагадаг.) Man sollte nicht alles glauben, was im Internet steht. (Интернэтэд бичсэн бүхэнд итгэж болохгүй.)",
        ),
      ),
      text(
        bi("Opinion phrases", "Санал бодол хэлэх хэллэг"),
        bi(
          "Ich finde, dass … / Meiner Meinung nach … / Ich denke, … / Ich bin der Meinung, dass …\nAgree: Da stimme ich dir zu. / Das sehe ich auch so. / Genau!\nDisagree: Da bin ich anderer Meinung. / Das sehe ich anders. / Ich bin nicht sicher, ob das stimmt.\nReasons: Ich finde das gut, weil … / Einerseits …, andererseits …\n\nRemember: after dass and weil the verb goes to the end. Ich finde, dass Social Media viel Zeit kostet.",
          "Ich finde, dass … (Миний бодлоор …) / Meiner Meinung nach … (Миний санал бол …) / Ich denke, … (Би …гэж бодож байна) / Ich bin der Meinung, dass … (Миний үзэж байгаагаар …)\nЗөвшөөрөх: Da stimme ich dir zu. (Би чамтай санал нэг байна.) / Das sehe ich auch so. (Би ч бас тэгж бодож байна.) / Genau! (Яг зөв!)\nЗөвшөөрөхгүй: Da bin ich anderer Meinung. (Би өөр бодолтой байна.) / Das sehe ich anders. (Би үүнийг өөрөөр харж байна.) / Ich bin nicht sicher, ob das stimmt. (Энэ үнэн эсэхэд эргэлзэж байна.)\nШалтгаан: Ich finde das gut, weil … (Энэ сайн гэж бодож байна, учир нь …) / Einerseits …, andererseits … (Нэг талаас …, нөгөө талаас …)\n\nСанаарай: dass, weil-ийн дараа үйл үг төгсгөлд орно. Ich finde, dass Social Media viel Zeit kostet. (Сошиал медиа маш их цаг авдаг гэж боддог.)",
        ),
      ),
    ],
    vocabulary: [
      w("die Nachrichten", "ди наахрихтэн", "news", "мэдээ"),
      w("die Zeitung", "ди цайтунг", "newspaper", "сонин"),
      w("der Beitrag", "дэр байтраак", "post, article", "нийтлэл, пост"),
      w("die Werbung", "ди вэрбунг", "advertising", "сурталчилгаа"),
      w("teilen", "тайлэн", "to share", "хуваалцах"),
      w("abonnieren", "абоннийрэн", "to subscribe", "захиалж дагах"),
      w("die Meinung", "ди майнунг", "opinion", "санал бодол"),
      w("zustimmen", "цуушиммэн", "to agree", "зөвшөөрөх"),
      w("einerseits … andererseits", "айнэрзайтс … андэрэрзайтс", "on the one hand … on the other", "нэг талаас … нөгөө талаас"),
    ],
    examples: [
      ex("Ich finde, dass Kinder nicht zu lange am Handy sein sollten.", "их финдэ, дас киндэр нихт цу лангэ ам хэнди зайн зольтэн", "Хүүхдүүд утсан дээр хэт удаан байж болохгүй гэж бодож байна."),
      ex("Meiner Meinung nach ist das Fernsehen nicht mehr so wichtig.", "майнэр майнунг нах ист дас фэрнзээн нихт мээр зоо вихтих", "Миний бодлоор телевиз өмнөх шигээ чухал биш болсон."),
      ex("Einerseits ist das Internet nützlich, andererseits kostet es viel Zeit.", "айнэрзайтс ист дас интэрнэт нюцлих, андэрэрзайтс костэт эс фиил цайт", "Нэг талаас интернэт хэрэгтэй, нөгөө талаас маш их цаг авдаг."),
    ],
    quiz: quiz([
      q("q1", bi("Da bin ich anderer Meinung. means…", "Da bin ich anderer Meinung. гэдэг нь…"), [bi("I agree.", "Би зөвшөөрч байна."), bi("I disagree.", "Би зөвшөөрөхгүй байна."), bi("I don't know.", "Би мэдэхгүй.")], 1),
      q("q2", bi("Ich finde, dass das Internet nützlich ___.", "Ich finde, dass das Internet nützlich ___."), [bi("ist", "ist"), bi("sein", "sein"), bi("ist es", "ist es")], 0),
      q("q3", bi("“to subscribe” in German is…", "“захиалж дагах” герман хэлээр…"), [bi("teilen", "teilen"), bi("zustimmen", "zustimmen"), bi("abonnieren", "abonnieren")], 2),
    ]),
  },
);

const dialogPhone = lesson(
  "dialog-im-handyladen",
  bi("Dialogue: in the phone shop", "Яриа: гар утасны дэлгүүрт"),
  bi("Describe a technical problem and ask for repair or advice.", "Техникийн асуудлаа тайлбарлаж, засвар, зөвлөгөө хүсэх."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Verkäufer: Guten Tag! Wie kann ich Ihnen helfen?\nTemuulen: Hallo. Mein Handy lädt nicht mehr auf, und der Akku ist nach zwei Stunden leer.\nVerkäufer: Seit wann haben Sie das Problem?\nTemuulen: Seit einer Woche. Ich habe es vor zwei Jahren hier gekauft. Gilt noch die Garantie?\nVerkäufer: Die Garantie ist leider schon abgelaufen, aber ich kann den Akku wechseln. Das dauert ungefähr eine Stunde.\nTemuulen: Und womit muss ich rechnen? Was kostet das?\nVerkäufer: Mit 59 Euro. Wenn das Ladekabel auch kaputt ist, kostet es etwas mehr.\nTemuulen: Gut, dann lasse ich den Akku wechseln. Ich warte so lange im Café.\nVerkäufer: Perfekt. Ich rufe Sie an, sobald es fertig ist.",
          "Худалдагч: Сайн байна уу! Би танд юугаар туслах вэ?\nТөмөөлөн: Сайн байна уу. Миний утас цэнэглэгдэхээ больсон, мөн батарей хоёр цагийн дараа дуусдаг.\nХудалдагч: Энэ асуудал хэзээнээс эхэлсэн бэ?\nТөмөөлөн: Нэг долоо хоногийн өмнөөс. Би үүнийг хоёр жилийн өмнө энд авсан. Баталгаа хүчинтэй хэвээр үү?\nХудалдагч: Баталгааны хугацаа харамсалтай нь дууссан, гэхдээ би батарейг солиод өгч чадна. Ойролцоогоор нэг цаг болно.\nТөмөөлөн: Тэгэхээр юу төлөх вэ? Хэд вэ?\nХудалдагч: 59 евро. Цэнэглэгч кабель ч эвдэрсэн бол арай илүү болно.\nТөмөөлөн: За, тэгвэл батарейг солиулъя. Би энэ хугацаанд кафед хүлээнэ.\nХудалдагч: Сайн байна. Бэлэн болмогц би танд залгана.",
        ),
      ),
      note(
        bi(
          "“seit” + dative answers “since when?” and is used with the present tense: Ich habe das Problem seit einer Woche.",
          "“seit” + Dativ нь “хэзээнээс?” гэсэн асуултад хариулах бөгөөд одоо цагтай хэрэглэнэ: Ich habe das Problem seit einer Woche. (Би энэ асуудалтай нэг долоо хоногоос хойш байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("aufladen", "ауфлаадэн", "to charge", "цэнэглэх"),
      w("der Akku", "дэр акку", "battery", "батарей"),
      w("das Ladekabel", "дас лаадэкаабэль", "charging cable", "цэнэглэгч кабель"),
      w("die Garantie", "ди гарантии", "warranty", "баталгаа"),
      w("abgelaufen", "апгэлаауфэн", "expired", "хугацаа дууссан"),
      w("reparieren", "рэпарийрэн", "to repair", "засах"),
      w("sobald", "зобалт", "as soon as", "…мөгц"),
      w("seit", "зайт", "since, for", "…аас хойш"),
    ],
    examples: [
      ex("Mein Laptop ist seit gestern kaputt.", "майн лэптоп ист зайт гэстэрн капутт", "Миний зөөврийн компьютер өчигдрөөс хойш эвдэрсэн."),
      ex("Gilt die Garantie noch?", "гильт ди гарантии нох", "Баталгаа хүчинтэй хэвээр үү?"),
      ex("Ich rufe Sie an, sobald es fertig ist.", "их руфэ зи ан, зобалт эс фэртих ист", "Бэлэн болмогц би танд залгана."),
    ],
    quiz: quiz([
      q("q1", bi("What is wrong with the phone?", "Утсанд юу болсон бэ?"), [bi("The screen is broken", "Дэлгэц хагарсан"), bi("It does not charge and the battery is empty quickly", "Цэнэглэгдэхгүй, батарей хурдан дуусна"), bi("It is lost", "Алдагдсан")], 1),
      q("q2", bi("Is the warranty still valid?", "Баталгаа хүчинтэй юу?"), [bi("Yes, for one year", "Тийм, нэг жил"), bi("Yes, for two years", "Тийм, хоёр жил"), bi("No, it expired", "Үгүй, дууссан")], 2),
      q("q3", bi("How much does the battery change cost?", "Батарей солих хэд вэ?"), [bi("59 euros", "59 евро"), bi("95 euros", "95 евро"), bi("15 euros", "15 евро")], 0),
      q("q4", bi("Where does Temuulen wait?", "Төмөөлөн хаана хүлээх вэ?"), [bi("In the shop", "Дэлгүүрт"), bi("At home", "Гэртээ"), bi("In a café", "Кафед"), bi("In the park", "Цэцэрлэгт хүрээлэнд")], 2),
    ]),
  },
);

/* ───────────── Module 7: Education ───────────── */

const genitiv = lesson(
  "der-genitiv",
  bi("The genitive", "Genitiv: эзэмшлийн тийн ялгал"),
  bi("das Buch des Lehrers, die Meinung der Studentin.", "das Buch des Lehrers, die Meinung der Studentin."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Who does it belong to?", "Хэнийх вэ?"),
        bi(
          "The genitive shows possession or belonging, like Mongolian “-ийн / -ын”. The noun in the genitive stands AFTER the thing it belongs to:\n\ndas Buch des Lehrers (the teacher's book)\ndie Meinung der Studentin (the student's opinion)\ndas Ende des Semesters (the end of the semester)\ndie Preise der Bücher (the prices of the books)\n\nArticles: masc. des, fem. der, neut. des, plural der. Masculine and neuter nouns usually add -s (or -es after a short word or a hissing sound): des Lehrers, des Kindes, des Hauses.",
          "Genitiv нь Монгол хэлний “-ийн / -ын” шиг эзэмшил, харьяаллыг заана. Genitiv-ийн нэр үг нь өөрийнх нь хамаарах зүйлийн ДАРАА орно:\n\ndas Buch des Lehrers (багшийн ном)\ndie Meinung der Studentin (оюутны санал бодол)\ndas Ende des Semesters (семестрийн төгсгөл)\ndie Preise der Bücher (номуудын үнэ)\n\nГишүүн: эр des, эм der, саармаг des, олон тоо der. Эр, саармаг хүйсийн нэр үг ихэвчлэн -s (богино үг эсвэл исгэрэх дуугаар төгссөн бол -es) авна: des Lehrers, des Kindes, des Hauses.",
        ),
      ),
      text(
        bi("Names and the von-alternative", "Нэр ба von-ийн хувилбар"),
        bi(
          "With names, just add -s without an apostrophe: Marias Handy, Oyunas Bruder. In everyday speech Germans often replace the genitive with von + dative: das Buch von dem Lehrer → das Buch vom Lehrer. In writing and at B1 exams the genitive is expected.",
          "Нэрийн хувьд зүгээр л -s нэмнэ, апостроф тавихгүй: Marias Handy (Мариагийн утас), Oyunas Bruder (Оюунагийн ах). Өдөр тутмын яриан дээр германчууд Genitiv-ийг von + Dativ-аар солих нь элбэг: das Buch von dem Lehrer → das Buch vom Lehrer. Гэхдээ бичгийн хэл, B1 шалгалтанд Genitiv-ийг хэрэглэх нь зүйтэй.",
        ),
      ),
    ],
    vocabulary: [
      w("der Lehrer", "дэр лээрэр", "teacher", "багш"),
      w("der Student, die Studentin", "дэр штудэнт, ди штудэнтин", "student", "оюутан"),
      w("das Semester", "дас зэмэстэр", "semester", "семестр"),
      w("das Ende", "дас эндэ", "end", "төгсгөл"),
      w("die Meinung", "ди майнунг", "opinion", "санал бодол"),
      w("das Ergebnis", "дас эргээбнис", "result", "үр дүн"),
      w("die Leistung", "ди лайстунг", "performance", "амжилт, гүйцэтгэл"),
      w("der Beginn", "дэр бэгин", "beginning", "эхлэл"),
    ],
    examples: [
      ex("Das ist das Zimmer des Direktors.", "дас ист дас циммэр дэс дирэкторс", "Энэ бол захирлын өрөө."),
      ex("Der Beginn des Kurses ist am Montag.", "дэр бэгин дэс курсэс ист ам монтаак", "Курсийн эхлэл Даваа гарагт."),
      ex("Die Ergebnisse der Prüfung sind online.", "ди эргээбнисэ дэр прюфунг зинт онлайн", "Шалгалтын үр дүн онлайнаар гарсан."),
      ex("Marias Schwester studiert Medizin.", "мариас швэстэр штудиирт мэдицийн", "Мариагийн эгч анагаах ухаанд сурдаг."),
    ],
    quiz: quiz([
      q("q1", bi("das Buch ___ Lehrers", "das Buch ___ Lehrers"), [bi("der", "der"), bi("des", "des"), bi("dem", "dem")], 1),
      q("q2", bi("die Meinung ___ Studentin", "die Meinung ___ Studentin"), [bi("der", "der"), bi("des", "des"), bi("die", "die"), bi("den", "den")], 0),
      q("q3", bi("Which is correct?", "Аль нь зөв бэ?"), [bi("Marias' Handy", "Marias' Handy"), bi("Marias Handy", "Marias Handy"), bi("Maria's Handy", "Maria's Handy")], 1),
      q("q4", bi("das Ende ___ Semesters", "das Ende ___ Semesters"), [bi("der", "der"), bi("dem", "dem"), bi("des", "des")], 2),
    ]),
  },
);

const genitivPrep = lesson(
  "genitiv-praepositionen",
  bi("Prepositions with the genitive", "Genitiv-тай угтварууд"),
  bi("wegen, trotz, während, statt.", "wegen, trotz, während, statt."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Four important prepositions", "Дөрвөн чухал угтвар"),
        bi(
          "wegen (because of): Wegen des Regens bleiben wir zu Hause.\ntrotz (in spite of): Trotz der Prüfung ist er ruhig.\nwährend (during): Während des Studiums arbeitete sie im Café.\nstatt / anstatt (instead of): Statt eines Buches kaufte ich eine Zeitschrift.\n\nAlso useful: innerhalb (within), außerhalb (outside of), aufgrund (because of).",
          "wegen (…-аас болж): Wegen des Regens bleiben wir zu Hause. (Борооноос болоод бид гэртээ үлдэнэ.)\ntrotz (…-ыг үл харгалзан): Trotz der Prüfung ist er ruhig. (Шалгалттай ч гэсэн тэр тайван байна.)\nwährend (…-ын үеэр): Während des Studiums arbeitete sie im Café. (Сургуульд сурч байх хугацаандаа тэр кафед ажилладаг байсан.)\nstatt / anstatt (…-ын оронд): Statt eines Buches kaufte ich eine Zeitschrift. (Номын оронд би сэтгүүл авсан.)\n\nМөн хэрэгтэй: innerhalb (дотор, хугацаанд), außerhalb (гадна), aufgrund (…-ын улмаас).",
        ),
      ),
      text(
        bi("Spoken German", "Ярианы герман"),
        bi(
          "In speech, many people say wegen dem Regen or trotz dem Wetter (dative). It is common, but at B1 you should use the genitive in written tasks and exams.\n\nNote: wegen/trotz/während + a preposition phrase cannot be replaced by weil/obwohl/während conjunctions without changing the structure: wegen des Regens = weil es regnet.",
          "Ярианд олон хүн wegen dem Regen, trotz dem Wetter (Dativ) гэж хэлдэг. Энэ нь түгээмэл боловч B1 түвшний бичгийн даалгавар, шалгалтанд Genitiv хэрэглэх хэрэгтэй.\n\nАнхаар: угтвартай хэллэгийг холбоосоор сольж болно, гэхдээ бүтэц өөрчлөгдөнө: wegen des Regens = weil es regnet (борооны улмаас = бороо орж байгаа учраас).",
        ),
      ),
    ],
    vocabulary: [
      w("wegen", "вээгэн", "because of", "…-аас болж"),
      w("trotz", "тротц", "despite", "…-ыг үл харгалзан"),
      w("während", "вэрэнт", "during", "…-ын үеэр"),
      w("statt / anstatt", "штатт / аншштатт", "instead of", "…-ын оронд"),
      w("innerhalb", "иннэрхальп", "within", "дотор, хугацаанд"),
      w("außerhalb", "аусэрхальп", "outside of", "гадна"),
      w("der Regen", "дэр рээгэн", "rain", "бороо"),
      w("die Pause", "ди паузэ", "break", "завсарлага"),
    ],
    examples: [
      ex("Wegen der Prüfung lerne ich heute länger.", "вээгэн дэр прюфунг лэрнэ их хойтэ лэнгэр", "Шалгалтаас болоод би өнөөдөр удаан суралцана."),
      ex("Trotz des schlechten Wetters gehen wir spazieren.", "тротц дэс шлэхтэн вэттэрс гээн вир шпацийрэн", "Цаг агаар муу ч гэсэн бид зугаалахаар явна."),
      ex("Während der Pause trinke ich Tee.", "вэрэнт дэр паузэ тринкэ их тээ", "Завсарлагааны үеэр би цай уудаг."),
      ex("Statt eines Taxis nehmen wir den Bus.", "штатт айнэс таксис нээмэн вир дэн бус", "Таксины оронд бид автобусаар явна."),
    ],
    quiz: quiz([
      q("q1", bi("___ des Staus kam er zu spät.", "___ des Staus kam er zu spät."), [bi("Wegen", "Wegen"), bi("Obwohl", "Obwohl"), bi("Weil", "Weil")], 0),
      q("q2", bi("Während ___ Unterrichts darf man nicht telefonieren.", "Während ___ Unterrichts darf man nicht telefonieren."), [bi("dem", "dem"), bi("des", "des"), bi("der", "der")], 1),
      q("q3", bi("Trotz ___ Krankheit ging sie zur Arbeit.", "Trotz ___ Krankheit ging sie zur Arbeit."), [bi("des", "des"), bi("dem", "dem"), bi("der", "der"), bi("die", "die")], 2),
      q("q4", bi("“instead of” is…", "“…-ын оронд” нь…"), [bi("trotz", "trotz"), bi("statt", "statt"), bi("wegen", "wegen")], 1),
    ]),
  },
);

const nDeklination = lesson(
  "n-deklination",
  bi("The n-declension", "n-Deklination"),
  bi("den Studenten, dem Herrn, des Namens.", "den Studenten, dem Herrn, des Namens."),
  {
    minutes: 16,
    blocks: [
      text(
        bi("Masculine nouns with -n / -en", "-n / -en авдаг эр хүйсийн нэр үгс"),
        bi(
          "A small group of masculine nouns takes -n or -en in every case except the nominative singular:\n\nder Student – den Studenten – dem Studenten – des Studenten\nder Kollege – den Kollegen – dem Kollegen – des Kollegen\nder Mensch – den Menschen – dem Menschen – des Menschen\n\nTypical members: people and animals ending in -e (der Junge, der Kunde, der Name*), and many words ending in -ent, -ant, -ist, -at (der Student, der Tourist, der Polizist). Plus der Herr (den Herrn), der Nachbar, der Bär.\n\n*der Name – den Namen – des Namens (extra -s in the genitive).",
          "Эр хүйсийн цөөн бүлэг нэр үг ганц тооны Nominativ-ээс бусад бүх тийн ялгалд -n эсвэл -en авдаг:\n\nder Student – den Studenten – dem Studenten – des Studenten (оюутан)\nder Kollege – den Kollegen – dem Kollegen – des Kollegen (хамт олон)\nder Mensch – den Menschen – dem Menschen – des Menschen (хүн)\n\nТүгээмэл жишээ: -e-ээр төгссөн хүн, амьтны нэр (der Junge — хөвгүүн, der Kunde — үйлчлүүлэгч, der Name*), мөн -ent, -ant, -ist, -at-аар төгссөн олон үг (der Student, der Tourist — жуулчин, der Polizist — цагдаа). Үүнээс гадна der Herr (den Herrn — ноён), der Nachbar (хөрш), der Bär (баавгай).\n\n*der Name – den Namen – des Namens (Genitiv-д нэмэлт -s).",
        ),
      ),
      note(
        bi(
          "Typical mistake: “Ich kenne den Student”. Correct: Ich kenne den Studenten. Check: is the noun masculine, a person or animal, and in the accusative, dative or genitive? Then add -(e)n.",
          "Түгээмэл алдаа: “Ich kenne den Student”. Зөв нь: Ich kenne den Studenten. Шалгах: нэр үг эр хүйстэй, хүн эсвэл амьтан, Akkusativ, Dativ эсвэл Genitiv-д байна уу? Тэгвэл -(e)n нэм.",
        ),
      ),
    ],
    vocabulary: [
      w("der Kollege", "дэр коллээгэ", "colleague", "хамт ажиллагч"),
      w("der Kunde", "дэр кундэ", "customer", "үйлчлүүлэгч"),
      w("der Junge", "дэр юнгэ", "boy", "хөвгүүн"),
      w("der Mensch", "дэр мэнш", "person, human", "хүн"),
      w("der Tourist", "дэр турист", "tourist", "жуулчин"),
      w("der Nachbar", "дэр нахбаар", "neighbour", "хөрш"),
      w("der Herr", "дэр хэрр", "gentleman, Mr.", "ноён"),
      w("der Name", "дэр наамэ", "name", "нэр"),
    ],
    examples: [
      ex("Ich kenne den Studenten gut.", "их кэннэ дэн штудэнтэн гуут", "Би тэр оюутныг сайн мэднэ."),
      ex("Er hilft dem Kunden.", "эр хильфт дэм кундэн", "Тэр үйлчлүүлэгчид тусалж байна."),
      ex("Das ist das Auto meines Nachbarn.", "дас ист дас ауто майнэс нахбаарн", "Энэ бол миний хөршийн машин."),
      ex("Wir fragen den Herrn nach dem Weg.", "вир фраагэн дэн хэрн нах дэм вээг", "Бид ноёноос зам асууна."),
    ],
    quiz: quiz([
      q("q1", bi("Ich sehe den ___.", "Ich sehe den ___."), [bi("Tourist", "Tourist"), bi("Touristen", "Touristen"), bi("Touristes", "Touristes")], 1),
      q("q2", bi("Which noun follows the n-declension?", "Аль нь n-Deklination-д хамаарах вэ?"), [bi("der Tisch", "der Tisch"), bi("der Kollege", "der Kollege"), bi("der Lehrer", "der Lehrer")], 1),
      q("q3", bi("das Auto meines ___", "das Auto meines ___"), [bi("Nachbar", "Nachbar"), bi("Nachbars", "Nachbars"), bi("Nachbarn", "Nachbarn")], 2),
      q("q4", bi("Er antwortet dem ___.", "Er antwortet dem ___."), [bi("Kunde", "Kunde"), bi("Kunden", "Kunden"), bi("Kundes", "Kundes"), bi("Kunds", "Kunds")], 1),
    ]),
  },
);

const studyVocab = lesson(
  "schule-und-studium",
  bi("School and university in Germany", "Германы сургууль ба их сургууль"),
  bi("The school system, degrees and study words.", "Сургуулийн тогтолцоо, зэрэг цол, суралцахад хэрэгтэй үгс."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("The school system", "Сургуулийн тогтолцоо"),
        bi(
          "After four years of Grundschule (primary school), children go to different types of schools: Hauptschule, Realschule, Gymnasium or Gesamtschule. The Gymnasium ends with the Abitur, which allows study at a university. After school you can also begin an Ausbildung (vocational training), where you work in a company and go to a vocational school (Berufsschule).",
          "Дөрвөн жилийн Grundschule (бага сургууль)-ийн дараа хүүхдүүд өөр өөр төрлийн сургуульд ордог: Hauptschule, Realschule, Gymnasium эсвэл Gesamtschule. Gymnasium нь Abitur-ээр төгсдөг бөгөөд энэ нь их сургуульд орох эрх олгоно. Сургуулийн дараа мөн Ausbildung (мэргэжлийн сургалт) эхэлж болно: компанид ажиллаж, мэргэжлийн сургуульд (Berufsschule) явна.",
        ),
      ),
      text(
        bi("At university", "Их сургуульд"),
        bi(
          "Studies are split into Semester (summer and winter). Degrees: Bachelor (usually 6 semesters), Master (usually 4 semesters). Important words: die Vorlesung (lecture), das Seminar, die Prüfung, die Hausarbeit (term paper), die Anmeldung (registration), die Studiengebühr (fee), das Stipendium. Typical phrases: Ich studiere Informatik im dritten Semester. Ich schreibe gerade meine Bachelorarbeit.",
          "Суралцах хугацаа семестрээр (зуны ба өвлийн) хуваагддаг. Зэрэг: Bachelor (ихэвчлэн 6 семестр), Master (ихэвчлэн 4 семестр). Чухал үгс: die Vorlesung (лекц), das Seminar (семинар), die Prüfung (шалгалт), die Hausarbeit (бие даалт), die Anmeldung (бүртгэл), die Studiengebühr (төлбөр), das Stipendium (тэтгэлэг). Түгээмэл хэллэг: Ich studiere Informatik im dritten Semester. (Би мэдээллийн технологийн 3-р семестрт сурдаг.) Ich schreibe gerade meine Bachelorarbeit. (Би яг одоо бакалаврын ажлаа бичиж байна.)",
        ),
      ),
    ],
    vocabulary: [
      w("die Grundschule", "ди грундшуулэ", "primary school", "бага сургууль"),
      w("das Gymnasium", "дас гюмнаазиум", "grammar school", "гимнази (Abitur-т бэлддэг сургууль)"),
      w("das Abitur", "дас абитуур", "school leaving exam", "сургууль төгсөх шалгалт (Abitur)"),
      w("die Ausbildung", "ди аусбилдунг", "vocational training", "мэргэжлийн сургалт"),
      w("die Vorlesung", "ди фоорлээзунг", "lecture", "лекц"),
      w("die Hausarbeit", "ди хаусарбайт", "term paper", "бие даалт"),
      w("die Bachelorarbeit", "ди бачэлорарбайт", "bachelor thesis", "бакалаврын ажил"),
      w("sich anmelden", "зих анмэльдэн", "to register", "бүртгүүлэх"),
      w("bestehen – bestand", "бэштээн – бэштанд", "to pass (an exam)", "тэнцэх"),
    ],
    examples: [
      ex("Nach dem Abitur möchte ich Medizin studieren.", "нах дэм абитуур мёхтэ их мэдицийн штудирэн", "Abitur-ын дараа би анагаах ухаанд сурмаар байна."),
      ex("Er hat die Prüfung beim ersten Mal bestanden.", "эр хат ди прюфунг байм эрстэн маал бэштандэн", "Тэр шалгалтад анхны оролдлогоор тэнцсэн."),
      ex("Ich muss mich bis Freitag für den Kurs anmelden.", "их мус мих бис фрайтаак фюр дэн курс анмэльдэн", "Би Баасан гараг хүртэл курсэд бүртгүүлэх ёстой."),
    ],
    quiz: quiz([
      q("q1", bi("The Abitur allows you to…", "Abitur нь…"), [bi("study at a university", "их сургуульд суралцах эрх олгоно"), bi("drive a car", "машин жолоодох эрх олгоно"), bi("work as a teacher at once", "шууд багш болох эрх олгоно")], 0),
      q("q2", bi("A vocational training is called…", "Мэргэжлийн сургалтыг … гэнэ"), [bi("die Vorlesung", "die Vorlesung"), bi("die Ausbildung", "die Ausbildung"), bi("die Hausarbeit", "die Hausarbeit")], 1),
      q("q3", bi("A Bachelor usually takes…", "Bachelor ихэвчлэн…"), [bi("2 semesters", "2 семестр"), bi("10 semesters", "10 семестр"), bi("6 semesters", "6 семестр")], 2),
    ]),
  },
);

const dialogAdvice = lesson(
  "dialog-studienberatung",
  bi("Dialogue: study advice", "Яриа: суралцах зөвлөгөө"),
  bi("Ask a study advisor about a course and the application.", "Сургалтын зөвлөхөөс курс, өргөдлийн талаар асуух."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Beraterin: Guten Tag, was kann ich für Sie tun?\nOyun: Guten Tag. Ich möchte in Deutschland Wirtschaft studieren. Wissen Sie, welche Unterlagen ich brauche?\nBeraterin: Ja, natürlich. Sie brauchen Ihr Abschlusszeugnis, ein Sprachzertifikat und einen Lebenslauf. Welches Deutschniveau haben Sie?\nOyun: Ich habe B1. Reicht das für den Studiengang?\nBeraterin: Leider nicht. Für die meisten Studiengänge braucht man mindestens C1. Aber Sie könnten zuerst einen Studienkolleg-Kurs besuchen.\nOyun: Und wie lange dauert der Kurs?\nBeraterin: Etwa ein Jahr. Dort bereiten Sie sich auf das Studium vor. Ich gebe Ihnen die Broschüre.\nOyun: Danke! Ich werde mich noch heute online anmelden.",
          "Зөвлөх: Сайн байна уу, би танд юугаар туслах вэ?\nОюун: Сайн байна уу. Би Германд эдийн засгаар сурахыг хүсэж байна. Надад ямар баримт бичиг хэрэгтэйг мэдэх үү?\nЗөвлөх: Мэдээж. Танд төгсөлтийн гэрчилгээ, хэлний сертификат, намтар хэрэгтэй. Таны герман хэлний түвшин ямар вэ?\nОюун: Би B1-тэй. Энэ хөтөлбөрт хүрэлцэх үү?\nЗөвлөх: Харамсалтай нь үгүй. Ихэнх хөтөлбөрт наад зах нь C1 хэрэгтэй. Гэхдээ та эхлээд Studienkolleg-ийн курс үзэж болно.\nОюун: Тэр курс хэр удаан үргэлжлэх вэ?\nЗөвлөх: Ойролцоогоор нэг жил. Тэнд та суралцахад бэлддэг. Би танд товхимол өгье.\nОюун: Баярлалаа! Би өнөөдөр л онлайнаар бүртгүүлнэ.",
        ),
      ),
      note(
        bi(
          "Notice the indirect question: Wissen Sie, welche Unterlagen ich brauche? The question word starts the subordinate clause and the verb goes to the end. You will practise this in Module 8.",
          "Шууд бус асуултад анхаар: Wissen Sie, welche Unterlagen ich brauche? Асуух үг нь гишүүн өгүүлбэрийг эхлүүлж, үйл үг төгсгөлд очно. Үүнийг 8-р бүлэгт дадлагажуулна.",
        ),
      ),
    ],
    vocabulary: [
      w("die Unterlagen", "ди унтэрлаагэн", "documents", "бичиг баримт"),
      w("das Abschlusszeugnis", "дас абшлусцойгнис", "graduation certificate", "төгсөлтийн гэрчилгээ"),
      w("das Zertifikat", "дас цэртификаат", "certificate", "сертификат"),
      w("der Studiengang", "дэр штудиэнганг", "degree programme", "суралцах хөтөлбөр"),
      w("das Niveau", "дас нивоо", "level", "түвшин"),
      w("mindestens", "миндэстэнс", "at least", "наад зах нь"),
      w("sich vorbereiten auf", "зих фоорбэрайтэн ауф", "to prepare for", "бэлтгэх"),
      w("die Broschüre", "ди брошюрэ", "brochure", "товхимол"),
    ],
    examples: [
      ex("Welche Unterlagen brauche ich für die Anmeldung?", "вэлхэ унтэрлаагэн брауэхэ их фюр ди анмэлдунг", "Бүртгэлд надад ямар баримт бичиг хэрэгтэй вэ?"),
      ex("Für diesen Studiengang braucht man mindestens B2.", "фюр дийзэн штудиэнганг браухт ман миндэстэнс бээ-цвай", "Энэ хөтөлбөрт наад зах нь B2 хэрэгтэй."),
      ex("Ich bereite mich auf die Prüfung vor.", "их бэрайтэ мих ауф ди прюфунг фоор", "Би шалгалтад бэлдэж байна."),
    ],
    quiz: quiz([
      q("q1", bi("What does Oyun want to study?", "Оюун юуны чиглэлээр сурахыг хүсэж байна вэ?"), [bi("Medicine", "Анагаах ухаан"), bi("Economics", "Эдийн засаг"), bi("Law", "Хууль")], 1),
      q("q2", bi("Which German level does Oyun have?", "Оюун ямар түвшний герман хэлтэй вэ?"), [bi("A2", "A2"), bi("C1", "C1"), bi("B1", "B1")], 2),
      q("q3", bi("What does the advisor suggest?", "Зөвлөх юу санал болгов?"), [bi("A Studienkolleg course", "Studienkolleg курс"), bi("Working first", "Эхлээд ажиллах"), bi("Another country", "Өөр улс")], 0),
      q("q4", bi("How long does the course take?", "Курс хэр удаан үргэлжлэх вэ?"), [bi("One month", "Нэг сар"), bi("Three years", "Гурван жил"), bi("A week", "Долоо хоног"), bi("About a year", "Ойролцоогоор нэг жил")], 3),
    ]),
  },
);

/* ───────────── Module 8: Culture and society ───────────── */

const indirectOb = lesson(
  "indirekte-fragen-mit-ob",
  bi("Indirect questions with ob", "ob-той шууд бус асуулт"),
  bi("Ich weiß nicht, ob er kommt.", "Ich weiß nicht, ob er kommt."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Yes/no questions inside a sentence", "Өгүүлбэр доторх тийм/үгүй асуулт"),
        bi(
          "A direct yes/no question: Kommt er heute? To put it inside another sentence, use ob and send the verb to the end:\n\nIch weiß nicht, ob er heute kommt.\nKönnen Sie mir sagen, ob der Zug pünktlich ist?\nIch frage mich, ob das Museum am Montag geöffnet hat.\n\nTypical introducing phrases: Ich weiß nicht, … / Können Sie mir sagen, … / Ich möchte wissen, … / Ich bin nicht sicher, … / Weißt du, …",
          "Шууд тийм/үгүй асуулт: Kommt er heute? (Тэр өнөөдөр ирэх үү?) Үүнийг өөр өгүүлбэрт оруулахдаа ob хэрэглэж, үйл үгийг төгсгөлд нь шилжүүлнэ:\n\nIch weiß nicht, ob er heute kommt. (Тэр өнөөдөр ирэх эсэхийг би мэдэхгүй.)\nKönnen Sie mir sagen, ob der Zug pünktlich ist? (Галт тэрэг цагтаа эсэхийг надад хэлж өгч чадах уу?)\nIch frage mich, ob das Museum am Montag geöffnet hat. (Музей Даваа гарагт нээлттэй эсэхийг гайхаж байна.)\n\nЭхлүүлэх хэллэг: Ich weiß nicht, … (би мэдэхгүй) / Können Sie mir sagen, … (хэлж өгч чадах уу) / Ich möchte wissen, … (мэдэхийг хүсч байна) / Ich bin nicht sicher, … (итгэлгүй байна) / Weißt du, … (чи мэдэх үү)",
        ),
      ),
      text(
        bi("Why use them?", "Яагаад хэрэглэх вэ?"),
        bi(
          "Indirect questions sound more polite and less direct. “Wo ist der Bahnhof?” is fine, but “Können Sie mir sagen, wo der Bahnhof ist?” is friendlier with strangers. If the sentence begins with the subordinate clause, the main clause starts with the verb: Ob er kommt, weiß ich nicht.",
          "Шууд бус асуулт нь илүү эелдэг, зөөлөн сонсогдоно. “Wo ist der Bahnhof?” гэж хэлж болно, гэхдээ танихгүй хүнд “Können Sie mir sagen, wo der Bahnhof ist?” (Вокзал хаана байгааг хэлж өгч чадах уу?) гэвэл илүү эелдэг. Гишүүн өгүүлбэр эхэлбэл гол өгүүлбэр үйл үгээр эхэлнэ: Ob er kommt, weiß ich nicht.",
        ),
      ),
    ],
    vocabulary: [
      w("ob", "оп", "whether, if", "…эсэх"),
      w("fragen", "фраагэн", "to ask", "асуух"),
      w("sich fragen", "зих фраагэн", "to wonder", "гайхах, өөрөөсөө асуух"),
      w("sicher", "зихэр", "sure, certain", "итгэлтэй"),
      w("geöffnet", "гэёфнэт", "open", "нээлттэй"),
      w("pünktlich", "пюнктлих", "on time", "цагтаа"),
      w("wissen – wusste", "виссэн – вустэ", "to know", "мэдэх"),
      w("vielleicht", "фийлайхт", "perhaps", "магадгүй"),
    ],
    examples: [
      ex("Ich weiß nicht, ob das Café heute offen ist.", "их вайс нихт, оп дас кафээ хойтэ офэн ист", "Кафе өнөөдөр нээлттэй эсэхийг би мэдэхгүй."),
      ex("Können Sie mir sagen, ob hier jemand Deutsch spricht?", "кёнэн зи мир заагэн, оп хиир еэмант дойч шприхт", "Энд хэн нэгэн герман хэлээр ярьдаг эсэхийг хэлж өгч чадах уу?"),
      ex("Ich frage mich, ob sie schon angekommen ist.", "их фрагэ мих, оп зи шоон ангэкоммэн ист", "Тэр хүрч ирсэн эсэхийг би гайхаж байна."),
    ],
    quiz: quiz([
      q("q1", bi("Ich weiß nicht, ___ er Zeit hat.", "Ich weiß nicht, ___ er Zeit hat."), [bi("ob", "ob"), bi("dass", "dass"), bi("wann", "wann")], 0),
      q("q2", bi("Which order is correct?", "Аль дараалал зөв бэ?"), [bi("Ich frage, ob kommt er.", "Ich frage, ob kommt er."), bi("Ich frage, ob er kommt.", "Ich frage, ob er kommt."), bi("Ich frage, er ob kommt.", "Ich frage, er ob kommt.")], 1),
      q("q3", bi("“Sind Sie verheiratet?” → Darf ich fragen, ___ Sie verheiratet ___?", "“Sind Sie verheiratet?” → Darf ich fragen, ___ Sie verheiratet ___?"), [bi("ob … sind", "ob … sind"), bi("ob … ist", "ob … ist"), bi("dass … sind", "dass … sind")], 0),
    ]),
  },
);

const indirectW = lesson(
  "indirekte-fragen-mit-w-woertern",
  bi("Indirect questions with question words", "Асуух үгтэй шууд бус асуулт"),
  bi("Wissen Sie, wann der Zug fährt?", "Wissen Sie, wann der Zug fährt?"),
  {
    minutes: 17,
    blocks: [
      text(
        bi("The question word stays", "Асуух үг хэвээр үлдэнэ"),
        bi(
          "With W-questions (wer, was, wann, wo, wie, warum, welche…) the question word is kept as the conjunction; the verb goes to the end:\n\nWann beginnt der Film? → Weißt du, wann der Film beginnt?\nWo wohnt sie? → Ich weiß nicht, wo sie wohnt.\nWarum ist er nicht gekommen? → Sag mir, warum er nicht gekommen ist.\nMit wem spricht er? → Ich möchte wissen, mit wem er spricht.\n\nIn the Perfekt, the auxiliary comes last: …, warum er nicht gekommen ist.",
          "W-асуултад (wer, was, wann, wo, wie, warum, welche…) асуух үг нь холбоос болж үлдэж, үйл үг төгсгөлд очно:\n\nWann beginnt der Film? → Weißt du, wann der Film beginnt? (Кино хэзээ эхлэхийг чи мэдэх үү?)\nWo wohnt sie? → Ich weiß nicht, wo sie wohnt. (Тэр хаана амьдардгийг би мэдэхгүй.)\nWarum ist er nicht gekommen? → Sag mir, warum er nicht gekommen ist. (Тэр яагаад ирээгүйг надад хэл.)\nMit wem spricht er? → Ich möchte wissen, mit wem er spricht. (Тэр хэнтэй ярьж байгааг мэдмээр байна.)\n\nPerfekt цагт туслах үйл үг хамгийн сүүлд орно: …, warum er nicht gekommen ist.",
        ),
      ),
      note(
        bi(
          "In an indirect question you remove the question mark if the main clause is a statement: Ich weiß nicht, wo er ist. With a question as the main clause the question mark stays: Wissen Sie, wo er ist?",
          "Гол өгүүлбэр өгүүлэх хэлбэртэй бол шууд бус асуултын төгсгөлд асуултын тэмдэг тавихгүй: Ich weiß nicht, wo er ist. Гол өгүүлбэр нь өөрөө асуулт бол асуултын тэмдэг хэвээр байна: Wissen Sie, wo er ist?",
        ),
      ),
    ],
    vocabulary: [
      w("wann", "ван", "when", "хэзээ"),
      w("warum", "варум", "why", "яагаад"),
      w("wie lange", "ви лангэ", "how long", "хэр удаан"),
      w("welcher", "вэлхэр", "which", "аль"),
      w("wem", "вээм", "to whom", "хэнд"),
      w("womit", "вомит", "with what", "юугаар"),
      w("beginnen – begann", "бэгиннэн – бэганн", "to begin", "эхлэх"),
      w("erklären", "эрклэрэн", "to explain", "тайлбарлах"),
    ],
    examples: [
      ex("Wissen Sie, wann die Bibliothek schließt?", "виссэн зи, ван ди библиотээк шлийст", "Номын сан хэзээ хаагддагийг мэдэх үү?"),
      ex("Ich verstehe nicht, warum er so spät kommt.", "их фэрштээ нихт, варум эр зоо шпээт коммт", "Тэр яагаад ингэтлээ оройтож ирдгийг би ойлгохгүй байна."),
      ex("Können Sie mir erklären, wie das funktioniert?", "кёнэн зи мир эрклэрэн, ви дас функциониирт", "Энэ хэрхэн ажилладгийг надад тайлбарлаж чадах уу?"),
    ],
    quiz: quiz([
      q("q1", bi("Weißt du, wo er ___?", "Weißt du, wo er ___?"), [bi("wohnt", "wohnt"), bi("wohnen", "wohnen"), bi("er wohnt", "er wohnt")], 0),
      q("q2", bi("Ich weiß nicht, ___ er gestern nicht gekommen ist.", "Ich weiß nicht, ___ er gestern nicht gekommen ist."), [bi("ob", "ob"), bi("warum", "warum"), bi("dass", "dass"), bi("wann es", "wann es")], 1),
      q("q3", bi("“Wann fährt der Bus?” → Können Sie mir sagen, ___?", "“Wann fährt der Bus?” → Können Sie mir sagen, ___?"), [bi("wann fährt der Bus", "wann fährt der Bus"), bi("wann der Bus fährt", "wann der Bus fährt"), bi("ob der Bus fährt wann", "ob der Bus fährt wann")], 1),
    ]),
  },
);

const doubleConn = lesson(
  "zweiteilige-konnektoren",
  bi("Two-part connectors", "Хоёр хэсэгт холбоосууд"),
  bi("sowohl … als auch, weder … noch, entweder … oder, nicht nur … sondern auch.", "sowohl … als auch, weder … noch, entweder … oder, nicht nur … sondern auch."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("Four pairs to know", "Мэдэх ёстой дөрвөн хос"),
        bi(
          "sowohl … als auch (both … and): Ich spreche sowohl Mongolisch als auch Deutsch.\nweder … noch (neither … nor): Er hat weder Zeit noch Geld.\nentweder … oder (either … or): Entweder fahren wir mit dem Zug oder wir fliegen.\nnicht nur … sondern auch (not only … but also): Sie ist nicht nur klug, sondern auch sehr freundlich.\n\nThe two parts stand directly in front of the words being compared (nouns, adjectives, verbs, whole clauses). With sowohl … als auch and weder … noch the verb agrees with the combined subject: Sowohl mein Bruder als auch meine Schwester studieren (plural).",
          "sowohl … als auch (…ч …ч, хоёулаа): Ich spreche sowohl Mongolisch als auch Deutsch. (Би монгол хэл ч, герман хэл ч мэднэ.)\nweder … noch (…ч …ч биш): Er hat weder Zeit noch Geld. (Түүнд цаг ч, мөнгө ч алга.)\nentweder … oder (аль нэг нь): Entweder fahren wir mit dem Zug oder wir fliegen. (Бид галт тэргээр явна, эсвэл нисэх онгоцоор явна.)\nnicht nur … sondern auch (зөвхөн … биш … бас): Sie ist nicht nur klug, sondern auch sehr freundlich. (Тэр ухаалаг төдийгүй маш найрсаг.)\n\nХоёр хэсэг нь харьцуулж буй үгийн (нэр үг, тэмдэг нэр, үйл үг, бүтэн өгүүлбэр) өмнө шууд орно. sowohl … als auch, weder … noch-той үед үйл үг нийлмэл эзэнтэй таарна: Sowohl mein Bruder als auch meine Schwester studieren (олон тоо).",
        ),
      ),
      note(
        bi(
          "Don't use nicht with weder … noch — it is already negative: Ich habe weder Hunger noch Durst. (not “Ich habe nicht weder …”).",
          "weder … noch-той хамт nicht хэрэглэхгүй — энэ нь өөрөө үгүйсгэл юм: Ich habe weder Hunger noch Durst. (Надад өлсөх ч, цангах ч юм алга.) “Ich habe nicht weder …” гэж хэлэхгүй.",
        ),
      ),
    ],
    vocabulary: [
      w("sowohl … als auch", "зовоол … альс аух", "both … and", "…ч …ч"),
      w("weder … noch", "вээдэр … нох", "neither … nor", "…ч … ч биш"),
      w("entweder … oder", "энтвээдэр … оодэр", "either … or", "аль нэг нь"),
      w("nicht nur … sondern auch", "нихт нуур … зондэрн аух", "not only … but also", "зөвхөн … биш бас"),
      w("klug", "клуук", "clever", "ухаалаг"),
      w("freundlich", "фройнтлих", "friendly", "найрсаг"),
      w("der Hunger", "дэр хунгэр", "hunger", "өлсгөлөн"),
      w("der Durst", "дэр дурст", "thirst", "цангаа"),
    ],
    examples: [
      ex("Sowohl in Berlin als auch in München gibt es viele Museen.", "зовоол ин бэрлин альс аух ин мюнхэн гибт эс фийлэ музээн", "Берлинд ч, Мюнхэнд ч олон музей бий."),
      ex("Ich mag weder Fisch noch Fleisch.", "их маак вээдэр фиш нох флайш", "Би загас ч, мах ч дургүй."),
      ex("Wir treffen uns entweder heute oder morgen.", "вир трэффэн унс энтвээдэр хойтэ оодэр моргэн", "Бид өнөөдөр эсвэл маргааш уулзана."),
      ex("Das Buch ist nicht nur spannend, sondern auch lehrreich.", "дас бухх ист нихт нуур шпаннэнт, зондэрн аух лээрайх", "Энэ ном зөвхөн сонирхолтой биш, бас сургамжтай."),
    ],
    quiz: quiz([
      q("q1", bi("Er trinkt ___ Kaffee ___ Tee.", "Er trinkt ___ Kaffee ___ Tee. (neither … nor)"), [bi("sowohl … als auch", "sowohl … als auch"), bi("weder … noch", "weder … noch"), bi("entweder … oder", "entweder … oder")], 1),
      q("q2", bi("Sie spricht ___ Englisch ___ Chinesisch.", "Sie spricht ___ Englisch ___ Chinesisch. (both … and)"), [bi("sowohl … als auch", "sowohl … als auch"), bi("weder … noch", "weder … noch"), bi("nicht nur … sondern", "nicht nur … sondern")], 0),
      q("q3", bi("Which sentence is wrong?", "Аль өгүүлбэр буруу вэ?"), [bi("Ich habe weder Zeit noch Lust.", "Ich habe weder Zeit noch Lust."), bi("Ich habe nicht weder Zeit noch Lust.", "Ich habe nicht weder Zeit noch Lust."), bi("Er ist nicht nur nett, sondern auch klug.", "Er ist nicht nur nett, sondern auch klug.")], 1),
      q("q4", bi("___ gehen wir ins Kino, ___ wir bleiben zu Hause.", "___ gehen wir ins Kino, ___ wir bleiben zu Hause."), [bi("Weder … noch", "Weder … noch"), bi("Sowohl … als auch", "Sowohl … als auch"), bi("Nicht nur … sondern", "Nicht nur … sondern"), bi("Entweder … oder", "Entweder … oder")], 3),
    ]),
  },
);

const adjOhne = lesson(
  "adjektive-ohne-artikel",
  bi("Adjective endings without an article", "Гишүүнгүй тэмдэг нэрийн нөхцөл"),
  bi("frisches Brot, kalter Tee, mit netten Leuten.", "frisches Brot, kalter Tee, mit netten Leuten."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("The adjective carries the ending of the article", "Тэмдэг нэр гишүүний нөхцөлийг авна"),
        bi(
          "If there is no article, the adjective itself shows the case, so it takes the endings of the definite article (der, die, das):\n\nNominative: kalter Tee (m), frische Milch (f), frisches Brot (n), nette Leute (pl)\nAccusative: kalten Tee, frische Milch, frisches Brot, nette Leute\nDative: mit kaltem Tee, mit frischer Milch, mit frischem Brot, mit netten Leuten\nGenitive (rare): guten Willens, frischer Milch, guten Brotes…\n\nOnly the masculine and neuter genitive (-en) and the dative plural (-en) differ from the article endings.",
          "Гишүүн байхгүй бол тэмдэг нэр өөрөө тийн ялгалыг харуулах тул тодорхой гишүүний (der, die, das) нөхцөлийг авна:\n\nNominativ: kalter Tee (эр — хүйтэн цай), frische Milch (эм — шинэхэн сүү), frisches Brot (саармаг — шинэхэн талх), nette Leute (олон тоо — эелдэг хүмүүс)\nAkkusativ: kalten Tee, frische Milch, frisches Brot, nette Leute\nDativ: mit kaltem Tee, mit frischer Milch, mit frischem Brot, mit netten Leuten\nGenitiv (ховор): guten Willens, frischer Milch, guten Brotes…\n\nЗөвхөн эр, саармаг хүйсийн Genitiv (-en) болон олон тооны Dativ (-en) нь гишүүний нөхцөлөөс ялгаатай.",
        ),
      ),
      text(
        bi("Where do we need it?", "Хаана хэрэглэх вэ?"),
        bi(
          "Often with food, materials and plurals: kalter Kaffee, frische Brötchen, traditionelle Feste, internationale Gäste. Also in sentences like Ich suche nette Kollegen. Mit großer Freude lade ich euch ein. After numbers and words like viele, einige, wenige, mehrere the plural ending is also -e (viele nette Leute).",
          "Ихэвчлэн хоол хүнс, материал, олон тооны нэр үгтэй: kalter Kaffee (хүйтэн кофе), frische Brötchen (шинэхэн жижиг талх), traditionelle Feste (уламжлалт баяр), internationale Gäste (олон улсын зочид). Мөн Ich suche nette Kollegen. (Би эелдэг хамт олон хайж байна.) Mit großer Freude lade ich euch ein. (Их баяртайгаар та нарыг урьж байна.) гэх мэт өгүүлбэрт. Тооны нэр, viele, einige, wenige, mehrere-ийн дараа ч олон тооны нөхцөл -e (viele nette Leute).",
        ),
      ),
    ],
    vocabulary: [
      w("frisch", "фриш", "fresh", "шинэхэн"),
      w("traditionell", "традицёнэль", "traditional", "уламжлалт"),
      w("nett", "нэтт", "nice", "эелдэг, сайхан"),
      w("das Fest", "дас фэст", "festival, celebration", "баяр, наадам"),
      w("der Gast", "дэр гаст", "guest", "зочин"),
      w("die Leute", "ди лойтэ", "people", "хүмүүс"),
      w("viele", "фийлэ", "many", "олон"),
      w("einladen", "айнлаадэн", "to invite", "урих"),
    ],
    examples: [
      ex("Zum Frühstück esse ich gern frisches Brot.", "цум фрюшштюк эссэ их гэрн фришэс броот", "Өглөөний цайндаа шинэхэн талх идэх дуртай."),
      ex("Wir feiern mit guten Freunden.", "вир файэрн мит гуутэн фройндэн", "Бид сайн найзуудтайгаа баярлана."),
      ex("In Deutschland gibt es viele traditionelle Feste.", "ин дойчлант гибт эс фийлэ традицёнэлэ фэстэ", "Германд олон уламжлалт баяр бий."),
    ],
    quiz: quiz([
      q("q1", bi("Ich trinke gern ___ Tee.", "Ich trinke gern ___ Tee."), [bi("kalten", "kalten"), bi("kalter", "kalter"), bi("kaltes", "kaltes")], 0),
      q("q2", bi("Das ist ___ Brot. (frisch)", "Das ist ___ Brot. (frisch)"), [bi("frische", "frische"), bi("frisches", "frisches"), bi("frischen", "frischen")], 1),
      q("q3", bi("mit ___ Leuten (nett)", "mit ___ Leuten (nett)"), [bi("nette", "nette"), bi("netter", "netter"), bi("netten", "netten")], 2),
      q("q4", bi("___ Kaffee schmeckt gut. (heiß)", "___ Kaffee schmeckt gut. (heiß)"), [bi("Heißes", "Heißes"), bi("Heiße", "Heiße"), bi("Heißen", "Heißen"), bi("Heißer", "Heißer")], 3),
    ]),
  },
);

const readingFeste = lesson(
  "lesen-feste-und-traditionen",
  bi("Reading: festivals and traditions", "Унших: баяр ёслол ба уламжлал"),
  bi("Weihnachten in Germany and Naadam in Mongolia — a comparison.", "Германы Зул сарын баяр ба Монголын Наадам — харьцуулалт."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Text", "Эх бичвэр"),
        bi(
          "Jedes Land hat seine eigenen Feste. In Deutschland ist Weihnachten das wichtigste Fest des Jahres. Schon im November eröffnen die ersten Weihnachtsmärkte, auf denen man Glühwein trinken und gebrannte Mandeln essen kann. Am 24. Dezember feiert man zu Hause mit der Familie, man isst gut und schenkt sich etwas.\n\nIn der Mongolei ist das größte Fest Naadam im Juli. Man sieht nicht nur Ringen, sondern auch Pferderennen und Bogenschießen. Viele Menschen tragen traditionelle Kleidung, den Deel, und besuchen Verwandte. Obwohl die Feste sehr unterschiedlich sind, haben sie etwas gemeinsam: Man verbringt Zeit mit der Familie, und die Traditionen werden von Generation zu Generation weitergegeben.",
          "Улс орон бүр өөрийн гэсэн баяртай. Германд Зул сарын баяр (Weihnachten) бол жилийн хамгийн чухал баяр. Аль хэдийн арваннэгдүгээр сард анхны Зул сарын захууд нээгдэж, тэнд халуун дарс (Glühwein) уух, чихэрлэг самар идэх боломжтой. 12-р сарын 24-нд гэр бүлээрээ гэртээ тэмдэглэж, сайхан хоол идэж, бэлэг солилцоно.\n\nМонголд хамгийн том баяр бол долдугаар сарын Наадам. Үзэгчид зөвхөн бөх биш, мөн морь уралдаан, сур харваа үзнэ. Олон хүн уламжлалт хувцас — дэл өмсөж, төрөл садангаа айлчилна. Баяр ёслолууд маш өөр боловч нэг нийтлэг зүйлтэй: гэр бүлтэйгээ цагийг өнгөрүүлж, уламжлалыг үеэс үед дамжуулдаг.",
        ),
      ),
      note(
        bi(
          "Notice the grammar from this module: the genitive (des Jahres), nicht nur … sondern auch, adjectives without an article (traditionelle Kleidung), and the passive (werden … weitergegeben).",
          "Энэ бүлгийн дүрмийг анзаараарай: Genitiv (des Jahres), nicht nur … sondern auch, гишүүнгүй тэмдэг нэр (traditionelle Kleidung), үйлдэгдэх хэв (werden … weitergegeben).",
        ),
      ),
    ],
    vocabulary: [
      w("das Weihnachten", "дас вайнахтэн", "Christmas", "Зул сарын баяр"),
      w("der Weihnachtsmarkt", "дэр вайнахтсмаркт", "Christmas market", "Зул сарын зах"),
      w("das Pferderennen", "дас пфэрдэрэннэн", "horse race", "морь уралдаан"),
      w("das Bogenschießen", "дас боогэншиисэн", "archery", "сур харваа"),
      w("das Ringen", "дас рингэн", "wrestling", "бөх"),
      w("die Verwandten", "ди фэрвантэн", "relatives", "төрөл садан"),
      w("gemeinsam", "гэмайнзаам", "in common", "нийтлэг"),
      w("weitergeben", "вайтэргээбэн", "to pass on", "дамжуулах"),
    ],
    examples: [
      ex("Weihnachten ist das wichtigste Fest des Jahres.", "вайнахтэн ист дас вихтигстэ фэст дэс яарэс", "Зул сарын баяр бол жилийн хамгийн чухал баяр."),
      ex("Traditionen werden von Generation zu Generation weitergegeben.", "традицёонэн вэрдэн фон гэнэрацёон цу гэнэрацёон вайтэргэгээбэн", "Уламжлал үеэс үед дамждаг."),
      ex("Im Juli feiert man Naadam mit Ringen, Pferderennen und Bogenschießen.", "им юли файэрт ман наадам мит рингэн, пфэрдэрэннэн унт боогэншиисэн", "Долдугаар сард Наадмыг бөх, морь уралдаан, сур харваагаар тэмдэглэнэ."),
    ],
    quiz: quiz([
      q("q1", bi("When do the Christmas markets open?", "Зул сарын зах хэзээ нээгдэх вэ?"), [bi("In November", "11-р сард"), bi("In July", "7-р сард"), bi("In March", "3-р сард")], 0),
      q("q2", bi("What happens at Naadam?", "Наадамд юу болдог вэ?"), [bi("Only music", "Зөвхөн хөгжим"), bi("Wrestling, horse racing, archery", "Бөх, морь уралдаан, сур харваа"), bi("Skiing", "Цанаар гулгах")], 1),
      q("q3", bi("What do the festivals have in common?", "Баяруудын нийтлэг зүйл юу вэ?"), [bi("The date", "Огноо"), bi("The food", "Хоол"), bi("Time with family and tradition", "Гэр бүлтэйгээ өнгөрүүлэх цаг, уламжлал")], 2),
    ]),
  },
);

/* ───────────── Module 9: Everyday problems ───────────── */

const complaintShop = lesson(
  "reklamation-im-geschaeft",
  bi("Making a complaint about a product", "Бүтээгдэхүүний талаар гомдол гаргах"),
  bi("Return, exchange, repair or refund — what to say.", "Буцаах, солих, засуулах, мөнгөө авах — юу гэж хэлэх вэ."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Describing the problem", "Асуудлаа тайлбарлах"),
        bi(
          "Ich habe diese Jacke gestern gekauft, aber der Reißverschluss ist kaputt.\nDas Gerät funktioniert nicht richtig. / Es fehlt ein Teil. / Die Ware ist beschädigt.\nIch möchte das Produkt umtauschen / zurückgeben / reklamieren.\nIch hätte gern mein Geld zurück. / Ich möchte eine Reparatur.\nHier ist der Kassenbon. / Hier ist die Rechnung.\n\nIn Germany you have a legal right to complain (Gewährleistung) for two years after buying a new product.",
          "Ich habe diese Jacke gestern gekauft, aber der Reißverschluss ist kaputt. (Би энэ хүрэмийг өчигдөр авсан, гэхдээ цахилгаан нь эвдэрсэн байна.)\nDas Gerät funktioniert nicht richtig. (Төхөөрөмж зөв ажиллахгүй байна.) / Es fehlt ein Teil. (Нэг хэсэг дутуу байна.) / Die Ware ist beschädigt. (Бараа гэмтсэн байна.)\nIch möchte das Produkt umtauschen / zurückgeben / reklamieren. (Би бүтээгдэхүүнийг солих / буцаах / гомдол гаргахыг хүсэж байна.)\nIch hätte gern mein Geld zurück. (Мөнгөө буцааж авмаар байна.) / Ich möchte eine Reparatur. (Засвар хийлгэмээр байна.)\nHier ist der Kassenbon. (Энд кассын баримт байна.) / Hier ist die Rechnung. (Энд нэхэмжлэх байна.)\n\nГерманд шинэ бүтээгдэхүүн худалдан авснаас хойш хоёр жилийн турш гомдол гаргах хуулийн эрхтэй (Gewährleistung).",
        ),
      ),
      text(
        bi("Polite but firm", "Эелдэг боловч шийдэмгий"),
        bi(
          "Use Konjunktiv II for polite requests: Könnten Sie das bitte prüfen? Ich hätte gern eine Lösung. If you are not satisfied: Das finde ich nicht akzeptabel. Ich möchte mit Ihrem Vorgesetzten sprechen. Danke für Ihre Hilfe!",
          "Эелдэг хүсэлтэд Konjunktiv II ашигла: Könnten Sie das bitte prüfen? (Үүнийг шалгаж өгч болох уу?) Ich hätte gern eine Lösung. (Шийдэл хүсэж байна.) Хэрэв сэтгэл ханахгүй бол: Das finde ich nicht akzeptabel. (Энэ надад хүлээн зөвшөөрөгдөхгүй байна.) Ich möchte mit Ihrem Vorgesetzten sprechen. (Таны дарга нартай ярихыг хүсэж байна.) Danke für Ihre Hilfe! (Тусалсанд баярлалаа!)",
        ),
      ),
    ],
    vocabulary: [
      w("reklamieren", "рэкламийрэн", "to complain (about goods)", "гомдол гаргах"),
      w("umtauschen", "умтаушэн", "to exchange", "солих"),
      w("zurückgeben", "цюрюкгээбэн", "to return", "буцаах"),
      w("der Kassenbon", "дэр кассэнбон", "receipt", "кассын баримт"),
      w("die Rechnung", "ди рэхнунг", "invoice, bill", "нэхэмжлэх"),
      w("beschädigt", "бэшэдигт", "damaged", "гэмтсэн"),
      w("der Reißverschluss", "дэр райсфэршлусс", "zip", "цахилгаан"),
      w("das Geld zurück", "дас гэльд цюрюк", "refund", "мөнгө буцаалт"),
    ],
    examples: [
      ex("Ich möchte diese Hose umtauschen.", "их мёхтэ дийзэ хоозэ умтаушэн", "Би энэ өмдийг солимоор байна."),
      ex("Die Ware ist beschädigt angekommen.", "ди ваарэ ист бэшэдигт ангэкоммэн", "Бараа гэмтсэн байдалтай ирсэн."),
      ex("Könnten Sie das bitte prüfen?", "кёнтэн зи дас биттэ прюфэн", "Үүнийг шалгаж өгч болох уу?"),
    ],
    quiz: quiz([
      q("q1", bi("“Ich möchte das Produkt zurückgeben.” means…", "“Ich möchte das Produkt zurückgeben.” гэдэг нь…"), [bi("I want to buy it.", "Би үүнийг авмаар байна."), bi("I want to return it.", "Би үүнийг буцаамаар байна."), bi("I want to sell it.", "Би үүнийг зарахыг хүсэж байна.")], 1),
      q("q2", bi("What do you show when you complain?", "Гомдол гаргахдаа юу үзүүлэх вэ?"), [bi("der Kassenbon", "der Kassenbon"), bi("der Pass", "der Pass"), bi("die Karte", "die Karte")], 0),
      q("q3", bi("Which request is the most polite?", "Аль хүсэлт хамгийн эелдэг вэ?"), [bi("Geben Sie mir mein Geld!", "Geben Sie mir mein Geld!"), bi("Ich will mein Geld.", "Ich will mein Geld."), bi("Ich hätte gern mein Geld zurück.", "Ich hätte gern mein Geld zurück.")], 2),
    ]),
  },
);

const irrealisWenn = lesson(
  "irreale-wuensche-und-bedingungen",
  bi("Unreal wishes and conditions", "Бодит бус хүсэл ба нөхцөл"),
  bi("Wenn ich mehr Zeit hätte, würde ich reisen.", "Wenn ich mehr Zeit hätte, würde ich reisen."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("If … then (not real)", "Хэрэв … тэгвэл (бодит бус)"),
        bi(
          "You already know Konjunktiv II from Module 4. Combine it with wenn to talk about situations that are not real or unlikely:\n\nWenn ich mehr Zeit hätte, würde ich mehr reisen. (I don't have time.)\nWenn ich reich wäre, kaufte ich ein Haus. / würde ich ein Haus kaufen.\nWenn du mir helfen könntest, wäre ich dir dankbar.\n\nBoth parts use Konjunktiv II. In the wenn-clause use hätte, wäre, könnte, wüsste; in the main clause würde + infinitive is common. Compare with real conditions: Wenn ich Zeit habe, komme ich (maybe I will).",
          "Та Konjunktiv II-г 4-р бүлгээс мэднэ. Үүнийг wenn-тэй хамт хэрэглэж бодит бус эсвэл боломж муутай нөхцлийг хэлнэ:\n\nWenn ich mehr Zeit hätte, würde ich mehr reisen. (Надад цаг илүү байсан бол илүү аялах байсан. — Одоо цаг байхгүй.)\nWenn ich reich wäre, kaufte ich ein Haus. / würde ich ein Haus kaufen. (Би баян байсан бол байшин авах байсан.)\nWenn du mir helfen könntest, wäre ich dir dankbar. (Чи надад тусалж чадвал би чамд талархана.)\n\nХоёр хэсэг хоёулаа Konjunktiv II-тэй. wenn-ийн өгүүлбэрт hätte, wäre, könnte, wüsste; гол өгүүлбэрт ихэвчлэн würde + үндсэн хэлбэр. Бодит нөхцөлтэй харьцуул: Wenn ich Zeit habe, komme ich. (Цаг гарвал очно — магадгүй.)",
        ),
      ),
      text(
        bi("Wishes", "Хүсэл"),
        bi(
          "Wishes that are not fulfilled: Ich wünschte, ich hätte mehr Geld. / Wenn ich doch nur Zeit hätte! / Hätte ich doch nur mehr gelernt!\n\nDropping wenn: Hätte ich mehr Zeit, würde ich reisen. (The verb comes first, no wenn.)",
          "Биелээгүй хүсэл: Ich wünschte, ich hätte mehr Geld. (Надад мөнгө илүү байсан болоосой.) / Wenn ich doch nur Zeit hätte! (Цаг л байсан бол!) / Hätte ich doch nur mehr gelernt! (Илүү их сурсан байсан бол!)\n\nwenn-ийг орхих: Hätte ich mehr Zeit, würde ich reisen. (Үйл үг эхэнд, wenn байхгүй.)",
        ),
      ),
    ],
    vocabulary: [
      w("wenn … doch nur", "вэнн … дох нуур", "if only …", "…л байсан бол"),
      w("ich wünschte", "их вюншьтэ", "I wish", "…байсан болоосой"),
      w("dankbar", "данкбаар", "grateful", "талархсан"),
      w("reich", "райх", "rich", "баян"),
      w("arm", "арм", "poor", "ядуу"),
      w("wüsste", "вюстэ", "would know", "мэдэх байсан"),
      w("das Glück", "дас глюк", "luck, happiness", "аз, жаргал"),
      w("gewinnen – gewann", "гэвиннэн – гэванн", "to win", "хожих"),
    ],
    examples: [
      ex("Wenn ich im Lotto gewänne, würde ich um die Welt reisen.", "вэнн их им лотто гэвэннэ, вюрдэ их ум ди вэльт райзэн", "Би сугалаанд хожсон бол дэлхийгээр аялах байсан."),
      ex("Wenn ich mehr Zeit hätte, würde ich Gitarre lernen.", "вэнн их мээр цайт хэттэ, вюрдэ их гитарэ лэрнэн", "Надад цаг илүү байсан бол гитар сурах байсан."),
      ex("Wäre ich doch nur nicht so müde!", "вээрэ их дох нуур нихт зоо мюдэ", "Би ийм ядарсан биш байсан болоосой!"),
    ],
    quiz: quiz([
      q("q1", bi("Wenn ich Zeit ___, würde ich kommen.", "Wenn ich Zeit ___, würde ich kommen."), [bi("habe", "habe"), bi("hätte", "hätte"), bi("hatte", "hatte")], 1),
      q("q2", bi("Wenn er reich ___, kaufte er ein Schloss.", "Wenn er reich ___, kaufte er ein Schloss."), [bi("wäre", "wäre"), bi("ist", "ist"), bi("war", "war")], 0),
      q("q3", bi("Which sentence is a real condition?", "Аль нь бодит нөхцөл вэ?"), [bi("Wenn ich reich wäre, …", "Wenn ich reich wäre, …"), bi("Wenn es morgen regnet, bleiben wir zu Hause.", "Wenn es morgen regnet, bleiben wir zu Hause."), bi("Wenn ich fliegen könnte, …", "Wenn ich fliegen könnte, …")], 1),
      q("q4", bi("Hätte ich Geld, ___ ich ein Auto.", "Hätte ich Geld, ___ ich ein Auto."), [bi("kaufe", "kaufe"), bi("kaufte", "kaufte"), bi("kaufen", "kaufen"), bi("gekauft", "gekauft")], 1),
    ]),
  },
);

const officeForms = lesson(
  "behoerden-und-formulare",
  bi("Offices and forms", "Албан газар ба маягт"),
  bi("Registration, appointments and the passive with “man”.", "Бүртгэл, цаг товлох ба “man”-тай хэллэг."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("Typical official tasks", "Түгээмэл албан ёсны ажил"),
        bi(
          "In Germany you must register your address within two weeks (die Anmeldung beim Einwohnermeldeamt/Bürgeramt). You often need an appointment (der Termin). You bring: Reisepass, Mietvertrag, Wohnungsgeberbestätigung (landlord confirmation). Other documents: die Aufenthaltserlaubnis (residence permit), die Krankenversicherung (health insurance), die Steuernummer (tax number).",
          "Германд хаягаа хоёр долоо хоногийн дотор бүртгүүлэх ёстой (die Anmeldung beim Einwohnermeldeamt/Bürgeramt). Ихэнх тохиолдолд цаг товлох (der Termin) шаардлагатай. Авч явах: Reisepass (паспорт), Mietvertrag (түрээсийн гэрээ), Wohnungsgeberbestätigung (байрны эзний баталгаа). Бусад баримт: die Aufenthaltserlaubnis (оршин суух зөвшөөрөл), die Krankenversicherung (эрүүл мэндийн даатгал), die Steuernummer (татварын дугаар).",
        ),
      ),
      text(
        bi("“man” and the passive in instructions", "Заавар дахь “man” ба үйлдэгдэх хэв"),
        bi(
          "Official language prefers impersonal forms: Man muss das Formular ausfüllen. / Das Formular muss ausgefüllt werden. / Der Antrag wird innerhalb von zwei Wochen bearbeitet. Useful phrases: Ich möchte mich anmelden. Welche Unterlagen muss ich mitbringen? Wie lange dauert die Bearbeitung? Wo muss ich unterschreiben?",
          "Албан бичигт хүнийг нэрлэхгүй хэлбэр илүү түгээмэл: Man muss das Formular ausfüllen. (Маягтыг бөглөх ёстой.) / Das Formular muss ausgefüllt werden. (Маягтыг бөглөх ёстой.) / Der Antrag wird innerhalb von zwei Wochen bearbeitet. (Өргөдлийг хоёр долоо хоногийн дотор шийдвэрлэнэ.) Хэрэгтэй хэллэг: Ich möchte mich anmelden. (Би бүртгүүлэхийг хүсэж байна.) Welche Unterlagen muss ich mitbringen? (Надад ямар бичиг баримт авчрах хэрэгтэй вэ?) Wie lange dauert die Bearbeitung? (Шийдвэрлэхэд хэр удах вэ?) Wo muss ich unterschreiben? (Хаана гарын үсэг зурах вэ?)",
        ),
      ),
    ],
    vocabulary: [
      w("die Anmeldung", "ди анмэльдунг", "registration", "бүртгэл"),
      w("der Termin", "дэр тэрмийн", "appointment", "цаг товлолт"),
      w("das Formular", "дас формулаар", "form", "маягт"),
      w("ausfüllen", "аусфюллэн", "to fill in", "бөглөх"),
      w("unterschreiben", "унтэршрайбэн", "to sign", "гарын үсэг зурах"),
      w("der Antrag", "дэр антраак", "application", "өргөдөл"),
      w("die Aufenthaltserlaubnis", "ди ауфэнтхальтсэрлаубнис", "residence permit", "оршин суух зөвшөөрөл"),
      w("der Mietvertrag", "дэр мийтфэртраак", "rental contract", "түрээсийн гэрээ"),
      w("die Bearbeitung", "ди бэарбайтунг", "processing", "шийдвэрлэх, боловсруулах"),
    ],
    examples: [
      ex("Ich möchte mich anmelden. Ich habe einen Termin um 10 Uhr.", "их мёхтэ мих анмэльдэн. их хаабэ айнэн тэрмийн ум цээн уур", "Би бүртгүүлэхийг хүсэж байна. Надад 10 цагт цаг байгаа."),
      ex("Das Formular muss vollständig ausgefüllt werden.", "дас формулаар мусс фольштэндих аусгэфюльт вэрдэн", "Маягтыг бүрэн бөглөх ёстой."),
      ex("Wie lange dauert die Bearbeitung des Antrags?", "ви лангэ даурт ди бэарбайтунг дэс антраагс", "Өргөдлийг шийдвэрлэхэд хэр хугацаа шаардагдах вэ?"),
    ],
    quiz: quiz([
      q("q1", bi("Within how many weeks must you register in Germany?", "Германд хэдэн долоо хоногийн дотор бүртгүүлэх ёстой вэ?"), [bi("Two", "Хоёр"), bi("Six", "Зургаа"), bi("Ten", "Арав")], 0),
      q("q2", bi("“ausfüllen” means…", "“ausfüllen” гэдэг нь…"), [bi("to sign", "гарын үсэг зурах"), bi("to fill in", "бөглөх"), bi("to apply", "өргөдөл гаргах")], 1),
      q("q3", bi("Which sentence is passive?", "Аль өгүүлбэр үйлдэгдэх хэвтэй вэ?"), [bi("Man muss unterschreiben.", "Man muss unterschreiben."), bi("Ich fülle das Formular aus.", "Ich fülle das Formular aus."), bi("Der Antrag wird bearbeitet.", "Der Antrag wird bearbeitet.")], 2),
      q("q4", bi("Residence permit in German:", "Оршин суух зөвшөөрөл герман хэлээр:"), [bi("die Steuernummer", "die Steuernummer"), bi("der Mietvertrag", "der Mietvertrag"), bi("die Krankenversicherung", "die Krankenversicherung"), bi("die Aufenthaltserlaubnis", "die Aufenthaltserlaubnis")], 3),
    ]),
  },
);

const subClauses = lesson(
  "nebensaetze-falls-sobald-seit",
  bi("More subordinate clauses", "Бусад гишүүн өгүүлбэрүүд"),
  bi("falls, sobald, solange, seitdem, während, damit.", "falls, sobald, solange, seitdem, während, damit."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("Conjunctions that send the verb to the end", "Үйл үгийг төгсгөлд шилжүүлдэг холбоосууд"),
        bi(
          "falls (in case, if): Falls du Hilfe brauchst, ruf mich an.\nsobald (as soon as): Ich rufe dich an, sobald ich zu Hause bin.\nsolange (as long as): Solange du hier wohnst, musst du die Regeln beachten.\nseitdem (since then): Seitdem ich in Deutschland wohne, spreche ich viel Deutsch.\nwährend (while): Während ich koche, hört er Musik.\nbis (until): Warte, bis ich zurückkomme.\nsodass (so that, result): Es regnete stark, sodass wir drinnen blieben.\n\nPlace the clause first and the main clause begins with the verb: Sobald ich zu Hause bin, rufe ich dich an.",
          "falls (…тохиолдолд, хэрэв): Falls du Hilfe brauchst, ruf mich an. (Тусламж хэрэгтэй бол над руу залга.)\nsobald (…мөгц): Ich rufe dich an, sobald ich zu Hause bin. (Гэртээ ирмэгцээ чам руу залгана.)\nsolange (…хугацаанд): Solange du hier wohnst, musst du die Regeln beachten. (Чи энд амьдарч байгаа цагт дүрмийг баримтлах ёстой.)\nseitdem (түүнээс хойш): Seitdem ich in Deutschland wohne, spreche ich viel Deutsch. (Германд амьдарснаас хойш би их герман хэлээр ярьдаг.)\nwährend (…байх үед): Während ich koche, hört er Musik. (Намайг хоол хийж байхад тэр хөгжим сонсож байна.)\nbis (…хүртэл): Warte, bis ich zurückkomme. (Би эргэж иртэл хүлээ.)\nsodass (тиймээс, үр дүн): Es regnete stark, sodass wir drinnen blieben. (Бороо хүчтэй орсон тул бид дотор үлдсэн.)\n\nГишүүн өгүүлбэр эхэнд орвол гол өгүүлбэр үйл үгээр эхэлнэ: Sobald ich zu Hause bin, rufe ich dich an.",
        ),
      ),
      note(
        bi(
          "wenn vs. falls: both mean “if”, but falls stresses that something is only a possibility (Falls es regnet, nimm einen Schirm mit.).",
          "wenn ба falls хоёулаа “хэрэв” гэсэн утгатай, гэхдээ falls нь зөвхөн боломжийг онцолдог (Falls es regnet, nimm einen Schirm mit. — Бороо орох тохиолдолд шүхрээ аваарай.).",
        ),
      ),
    ],
    vocabulary: [
      w("falls", "фальс", "in case", "…тохиолдолд"),
      w("sobald", "зобальт", "as soon as", "…мөгц"),
      w("solange", "золангэ", "as long as", "…хугацаанд"),
      w("seitdem", "зайтдээм", "since then", "түүнээс хойш"),
      w("während", "вэрэнт", "while", "…байх үед"),
      w("bis", "бис", "until", "…хүртэл"),
      w("sodass", "зодас", "so that (result)", "тиймээс"),
      w("beachten", "бэахтэн", "to observe, pay attention to", "анхаарах, баримтлах"),
    ],
    examples: [
      ex("Falls du Fragen hast, kannst du mich anrufen.", "фальс ду фраагэн хаст, канст ду мих анруфэн", "Асуулт байвал над руу залгаж болно."),
      ex("Sobald das Paket ankommt, schreibe ich dir.", "зобальт дас пакээт анкоммт, шрайбэ их дир", "Илгээмж ирмэгц би чамд бичнэ."),
      ex("Seitdem er in Berlin wohnt, fährt er nur noch Fahrrad.", "зайтдээм эр ин бэрлин воонт, фээрт эр нуур нох фаарраат", "Берлинд амьдарснаас хойш тэр зөвхөн дугуй унадаг."),
    ],
    quiz: quiz([
      q("q1", bi("___ du Hilfe brauchst, sag Bescheid.", "___ du Hilfe brauchst, sag Bescheid."), [bi("Falls", "Falls"), bi("Seitdem", "Seitdem"), bi("Bis", "Bis")], 0),
      q("q2", bi("Warte hier, ___ ich zurückkomme.", "Warte hier, ___ ich zurückkomme."), [bi("falls", "falls"), bi("sobald", "sobald"), bi("bis", "bis")], 2),
      q("q3", bi("Sobald ich ankomme, ___ ich dich an.", "Sobald ich ankomme, ___ ich dich an."), [bi("ich rufe", "ich rufe"), bi("rufe", "rufe"), bi("rufen", "rufen")], 1),
      q("q4", bi("Which means “since then”?", "Аль нь “түүнээс хойш” гэсэн утгатай вэ?"), [bi("sodass", "sodass"), bi("solange", "solange"), bi("während", "während"), bi("seitdem", "seitdem")], 3),
    ]),
  },
);

const dialogOffice = lesson(
  "dialog-im-buergeramt",
  bi("Dialogue: at the registration office", "Яриа: Бүртгэлийн газарт"),
  bi("Register a new address and ask about documents.", "Шинэ хаягаа бүртгүүлж, баримт бичгийн талаар асуух."),
  {
    minutes: 17,
    blocks: [
      text(
        bi("Dialogue", "Харилцан яриа"),
        bi(
          "Beamter: Guten Morgen. Haben Sie einen Termin?\nBayar: Guten Morgen. Ja, um 9:30 Uhr. Ich möchte mich anmelden, weil ich letzte Woche umgezogen bin.\nBeamter: Gut. Haben Sie Ihren Reisepass und den Mietvertrag dabei?\nBayar: Den Pass ja, aber die Bestätigung vom Vermieter habe ich leider vergessen. Muss ich die haben?\nBeamter: Ja, ohne die Wohnungsgeberbestätigung kann ich Sie nicht anmelden. Wenn Sie wollen, bekommen Sie einen neuen Termin.\nBayar: Könnte ich die Bestätigung auch per E-Mail schicken lassen?\nBeamter: Das geht leider nicht. Sie müssen sie ausdrucken und mitbringen. Falls Sie sie bis Freitag bringen, ist das noch in Ordnung.\nBayar: Danke für die Information. Ich komme am Donnerstag wieder.",
          "Албан хаагч: Өглөөний мэнд. Танд цаг товлосон уу?\nБаяр: Өглөөний мэнд. Тийм, 9:30-д. Би өнгөрсөн долоо хоногт нүүсэн тул бүртгүүлэхийг хүсэж байна.\nАлбан хаагч: За. Паспорт болон түрээсийн гэрээгээ авчирсан уу?\nБаяр: Паспорт байна, гэхдээ байрны эзний баталгаа харамсалтай нь мартчихсан. Энэ заавал хэрэгтэй юу?\nАлбан хаагч: Тийм, байрны эзний баталгаагүйгээр би таныг бүртгэж чадахгүй. Хүсвэл танд шинэ цаг өгье.\nБаяр: Баталгааг имэйлээр илгээлгэж болох уу?\nАлбан хаагч: Үгүй, болохгүй. Та хэвлэж авчрах ёстой. Баасан гараг хүртэл авчирвал зүгээр.\nБаяр: Мэдээлэл өгсөнд баярлалаа. Би пүрэв гарагт дахин ирнэ.",
        ),
      ),
      note(
        bi(
          "Notice: umgezogen bin (Perfekt of umziehen, with sein), ohne + Akk. (ohne die Bestätigung), and Falls … as a conditional conjunction.",
          "Анхаар: umgezogen bin (umziehen-ий Perfekt, sein-тэй), ohne + Akk. (ohne die Bestätigung — баталгаагүйгээр), Falls … нөхцөлийн холбоос болж байна.",
        ),
      ),
    ],
    vocabulary: [
      w("der Beamte, die Beamtin", "дэр бэамтэ, ди бэамтин", "official", "албан хаагч"),
      w("umziehen – zog um", "умцийэн – цоог ум", "to move house", "нүүх"),
      w("der Vermieter", "дэр фэрмийтэр", "landlord", "байрны эзэн"),
      w("die Bestätigung", "ди бэштээтигунг", "confirmation", "баталгаа"),
      w("ausdrucken", "аусдруккэн", "to print out", "хэвлэх"),
      w("ohne", "оонэ", "without", "…гүйгээр"),
      w("mitbringen", "митбринген", "to bring along", "авчрах"),
      w("in Ordnung", "ин орднунг", "OK, fine", "зүгээр, хэвийн"),
    ],
    examples: [
      ex("Ich bin letzte Woche umgezogen.", "их бин лэцтэ вохэ умгэцоогэн", "Би өнгөрсөн долоо хоногт нүүсэн."),
      ex("Ohne den Pass kann ich Sie nicht anmelden.", "оонэ дэн пас кан их зи нихт анмэльдэн", "Паспортгүйгээр би таныг бүртгэж чадахгүй."),
      ex("Bitte bringen Sie alle Unterlagen mit.", "биттэ бринген зи аллэ унтэрлаагэн мит", "Бүх бичиг баримтаа авчирна уу."),
    ],
    quiz: quiz([
      q("q1", bi("Why can't Bayar register today?", "Баяр яагаад өнөөдөр бүртгүүлж чадахгүй байна вэ?"), [bi("He has no passport", "Паспортгүй"), bi("He forgot the landlord's confirmation", "Байрны эзний баталгааг мартсан"), bi("The office is closed", "Албан газар хаалттай")], 1),
      q("q2", bi("Can the confirmation be sent by e-mail?", "Баталгааг имэйлээр илгээж болох уу?"), [bi("Yes", "Болно"), bi("Only on Friday", "Зөвхөн Баасан гарагт"), bi("No, it must be printed", "Үгүй, хэвлэсэн байх ёстой")], 2),
      q("q3", bi("When will Bayar come again?", "Баяр хэзээ дахин ирэх вэ?"), [bi("On Thursday", "Пүрэв гарагт"), bi("On Monday", "Даваа гарагт"), bi("Next month", "Дараа сард")], 0),
      q("q4", bi("“ohne” takes…", "“ohne” нь … авна"), [bi("dative", "Dativ"), bi("genitive", "Genitiv"), bi("nominative", "Nominativ"), bi("accusative", "Akkusativ")], 3),
    ]),
  },
);

/* ───────────── Module 10: Review and assessment ───────────── */

const reviewTenses = lesson(
  "wiederholung-vergangenheit-und-passiv",
  bi("Review: past tenses, Konjunktiv II and passive", "Давтлага: өнгөрсөн цаг, Konjunktiv II, үйлдэгдэх хэв"),
  bi("The B1 verb forms side by side.", "B1 түвшний үйл үгийн хэлбэрүүдийг зэрэгцүүлэн харуулах."),
  {
    minutes: 20,
    blocks: [
      text(
        bi("Which form for which situation?", "Аль хэлбэрийг хэзээ хэрэглэх вэ?"),
        bi(
          "Perfekt: everyday speech: Ich habe gestern Pizza gegessen.\nPräteritum: stories, news, writing; also war, hatte and modal verbs in speech: Ich war müde. Er konnte nicht kommen.\nPlusquamperfekt: before another past event: Nachdem ich gegessen hatte, ging ich spazieren.\nKonjunktiv II: polite requests and unreal situations: Könnten Sie mir helfen? Wenn ich Zeit hätte, würde ich kommen.\nPassiv Präsens: Das Haus wird gebaut.\nPassiv Präteritum: Das Haus wurde 1990 gebaut.\nPassiv mit Modalverb: Das Formular muss ausgefüllt werden.",
          "Perfekt: өдөр тутмын яриа: Ich habe gestern Pizza gegessen. (Би өчигдөр пицца идсэн.)\nPräteritum: түүх, мэдээ, бичиг; мөн ярианд war, hatte, модаль үйл үг: Ich war müde. (Би ядарсан байсан.) Er konnte nicht kommen. (Тэр ирж чадаагүй.)\nPlusquamperfekt: өөр өнгөрсөн үйлээс өмнө: Nachdem ich gegessen hatte, ging ich spazieren. (Хоол идсэний дараа би зугаалахаар явсан.)\nKonjunktiv II: эелдэг хүсэлт, бодит бус нөхцөл: Könnten Sie mir helfen? (Надад тусалж болох уу?) Wenn ich Zeit hätte, würde ich kommen. (Цаг байсан бол очих байсан.)\nPassiv Präsens: Das Haus wird gebaut. (Байшин баригдаж байна.)\nPassiv Präteritum: Das Haus wurde 1990 gebaut. (Байшин 1990 онд баригдсан.)\nPassiv mit Modalverb: Das Formular muss ausgefüllt werden. (Маягтыг бөглөх ёстой.)",
        ),
      ),
      text(
        bi("Common mistakes to check", "Шалгах түгээмэл алдаанууд"),
        bi(
          "1. Wrong auxiliary: Ich bin gegangen (not habe). 2. Missing -t- in the Präteritum of weak verbs ending in -t/-d: arbeitete. 3. Passive formed with sein instead of werden: Das Haus wird gebaut (not ist gebaut) for the action. 4. Forgetting that the verb goes to the end in subordinate clauses.",
          "1. Туслах үйл үг буруу: Ich bin gegangen (habe биш). 2. -t/-d-ээр төгссөн дүрмийн үйл үгийн Präteritum-д -e- орхигдуулах: arbeitete. 3. Үйлдлийг заахад werden-ийн оронд sein ашиглах: Das Haus wird gebaut (ist gebaut биш). 4. Гишүүн өгүүлбэрт үйл үгийг төгсгөлд тавихаа мартах.",
        ),
      ),
    ],
    vocabulary: [
      w("das Perfekt", "дас пэрфэкт", "present perfect", "Perfekt"),
      w("das Präteritum", "дас прэтэритум", "simple past", "Präteritum"),
      w("das Passiv", "дас пассиф", "passive", "үйлдэгдэх хэв"),
      w("der Konjunktiv", "дэр конъюнктиф", "subjunctive", "Konjunktiv"),
      w("das Hilfsverb", "дас хильфсвэрб", "auxiliary verb", "туслах үйл үг"),
      w("regelmäßig", "рээгэльмэсих", "regular", "дүрмийн"),
      w("unregelmäßig", "унрээгэльмэсих", "irregular", "дүрмийн бус"),
      w("bauen", "бауэн", "to build", "барих"),
    ],
    examples: [
      ex("Als ich ankam, war der Bus schon abgefahren.", "альс их анкаам, вар дэр бус шоон апгэфаарэн", "Би хүрч ирэхэд автобус аль хэдийн явчихсан байсан."),
      ex("Die Brücke wurde vor hundert Jahren gebaut.", "ди брюкэ вурдэ фоор хундэрт яарэн гэбаут", "Гүүр зуун жилийн өмнө баригдсан."),
      ex("Wenn ich mehr Geld hätte, würde ich ein Auto kaufen.", "вэнн их мээр гэльд хэттэ, вюрдэ их айн ауто кауфэн", "Надад мөнгө илүү байсан бол машин авах байсан."),
    ],
    quiz: quiz([
      q("q1", bi("Nachdem er angerufen ___, kam sie.", "Nachdem er angerufen ___, kam sie."), [bi("hat", "hat"), bi("hatte", "hatte"), bi("wurde", "wurde")], 1),
      q("q2", bi("Die Prüfung ___ gestern korrigiert. (Passiv Präteritum)", "Die Prüfung ___ gestern korrigiert. (Passiv Präteritum)"), [bi("wurde", "wurde"), bi("wird", "wird"), bi("war", "war")], 0),
      q("q3", bi("Which is Konjunktiv II?", "Аль нь Konjunktiv II вэ?"), [bi("ich hatte", "ich hatte"), bi("ich hätte", "ich hätte"), bi("ich habe", "ich habe")], 1),
      q("q4", bi("Das Formular muss ___ werden.", "Das Formular muss ___ werden."), [bi("ausfüllt", "ausfüllt"), bi("ausgefüllt", "ausgefüllt"), bi("ausfüllen", "ausfüllen"), bi("füllte aus", "füllte aus")], 1),
    ]),
  },
);

const reviewClauses = lesson(
  "wiederholung-nebensaetze-und-relativsaetze",
  bi("Review: subordinate and relative clauses", "Давтлага: гишүүн ба харьцангуй өгүүлбэр"),
  bi("Verb at the end — in every type of clause.", "Үйл үг төгсгөлд — бүх төрлийн өгүүлбэрт."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("Clause overview", "Өгүүлбэрийн ангилал"),
        bi(
          "All of these send the verb to the end:\nals, wenn, falls: time and condition\nweil, da: reasons (Ich bleibe, weil ich krank bin.)\nobwohl: contrast (Er arbeitet, obwohl er krank ist.)\ndass: content (Ich glaube, dass das stimmt.)\nob, W-words: indirect questions\num … zu / damit: purpose\nRelative clauses: der Mann, der dort steht / den ich kenne / dem ich helfe / mit dem ich arbeite.\n\nHauptsatz with trotzdem, deshalb, darum: verb stays in second place — Es regnet. Deshalb bleibe ich zu Hause.",
          "Эдгээр бүгд үйл үгийг төгсгөлд шилжүүлнэ:\nals, wenn, falls: цаг ба нөхцөл\nweil, da: шалтгаан (Ich bleibe, weil ich krank bin. — Би өвчтэй учраас гэртээ байна.)\nobwohl: эсрэг тэсрэг (Er arbeitet, obwohl er krank ist. — Тэр өвчтэй ч гэсэн ажиллаж байна.)\ndass: агуулга (Ich glaube, dass das stimmt. — Энэ үнэн гэж би боддог.)\nob, W-үгс: шууд бус асуулт\num … zu / damit: зорилго\nХарьцангуй өгүүлбэр: der Mann, der dort steht (тэнд зогсож байгаа эр) / den ich kenne (миний мэддэг) / dem ich helfe (миний тусалдаг) / mit dem ich arbeite (надтай хамт ажилладаг).\n\ntrotzdem, deshalb, darum-тай гол өгүүлбэрт үйл үг хоёрдугаар байранд хэвээр: Es regnet. Deshalb bleibe ich zu Hause. (Бороо орж байна. Тиймээс би гэртээ байна.)",
        ),
      ),
      text(
        bi("Relative pronouns: a quick table", "Харьцангуй төлөөний үг: хураангуй"),
        bi(
          "Nominative: der / die / das / die\nAccusative: den / die / das / die\nDative: dem / der / dem / denen\nThe pronoun gender and number come from the noun it refers to; the case comes from its function in the relative clause. Das Buch, das ich lese, ist spannend. Die Leute, mit denen ich arbeite, sind nett.",
          "Nominativ: der / die / das / die\nAkkusativ: den / die / das / die\nDativ: dem / der / dem / denen\nТөлөөний үгийн хүйс, тоо нь заасан нэр үгээс, тийн ялгал нь харьцангуй өгүүлбэр доторх үүргээс хамаарна. Das Buch, das ich lese, ist spannend. (Миний уншиж буй ном сонирхолтой.) Die Leute, mit denen ich arbeite, sind nett. (Миний хамт ажилладаг хүмүүс эелдэг.)",
        ),
      ),
    ],
    vocabulary: [
      w("der Nebensatz", "дэр нээбэнзац", "subordinate clause", "гишүүн өгүүлбэр"),
      w("der Hauptsatz", "дэр хауптзац", "main clause", "гол өгүүлбэр"),
      w("das Relativpronomen", "дас рэлатиифпроонооменн", "relative pronoun", "харьцангуй төлөөний үг"),
      w("die Konjunktion", "ди конъюнкцёон", "conjunction", "холбоос"),
      w("deshalb", "дэсхальп", "therefore", "тиймээс"),
      w("trotzdem", "тротцдээм", "nevertheless", "ийм ч байсан"),
      w("weil", "вайл", "because", "учир нь"),
      w("denen", "дээнэн", "whom (dat. plural)", "(Dativ олон тоо) тэдэнд"),
    ],
    examples: [
      ex("Der Mann, den ich gestern getroffen habe, ist Arzt.", "дэр ман, дэн их гэстэрн гэтроффэн хаабэ, ист арцт", "Миний өчигдөр уулзсан эр эмч юм."),
      ex("Ich bleibe zu Hause, weil ich krank bin.", "их блайбэ цу хаузэ, вайл их кранк бин", "Би өвчтэй учраас гэртээ байна."),
      ex("Die Kollegen, mit denen ich arbeite, sind sehr nett.", "ди коллээгэн, мит дээнэн их арбайтэ, зинд зээр нэтт", "Миний хамт ажилладаг хамт олон маш эелдэг."),
    ],
    quiz: quiz([
      q("q1", bi("Das ist die Frau, ___ ich helfe.", "Das ist die Frau, ___ ich helfe."), [bi("die", "die"), bi("der", "der"), bi("den", "den")], 1),
      q("q2", bi("Es regnet. ___ gehen wir spazieren.", "Es regnet. ___ gehen wir spazieren."), [bi("Trotzdem", "Trotzdem"), bi("Weil", "Weil"), bi("Obwohl", "Obwohl")], 0),
      q("q3", bi("Er arbeitet, ___ er krank ist.", "Er arbeitet, ___ er krank ist."), [bi("weil", "weil"), bi("obwohl", "obwohl"), bi("deshalb", "deshalb")], 1),
      q("q4", bi("Die Kinder, ___ ich Süßigkeiten gebe, lachen.", "Die Kinder, ___ ich Süßigkeiten gebe, lachen."), [bi("die", "die"), bi("den", "den"), bi("denen", "denen"), bi("dem", "dem")], 2),
    ]),
  },
);

const formalEmail = lesson(
  "formelle-e-mail-schreiben",
  bi("Writing a formal e-mail", "Албан ёсны имэйл бичих"),
  bi("Structure, polite phrases and connectors for the B1 writing task.", "B1 бичгийн даалгаварт шаардлагатай бүтэц, эелдэг хэллэг, холбоос."),
  {
    minutes: 19,
    blocks: [
      text(
        bi("Structure", "Бүтэц"),
        bi(
          "1. Betreff (subject). 2. Anrede: Sehr geehrte Frau Müller, / Sehr geehrter Herr Schmidt, / Sehr geehrte Damen und Herren, 3. Reason for writing: Ich schreibe Ihnen, weil … / Ich interessiere mich für … 4. Details and questions: Könnten Sie mir bitte mitteilen, ob … ? 5. Closing: Ich würde mich über eine Antwort freuen. 6. Mit freundlichen Grüßen, Name.",
          "1. Betreff (гарчиг). 2. Anrede (мэндчилгээ): Sehr geehrte Frau Müller, / Sehr geehrter Herr Schmidt, / Sehr geehrte Damen und Herren, 3. Бичсэн шалтгаан: Ich schreibe Ihnen, weil … (Би таны хаягаар бичиж байна, учир нь …) / Ich interessiere mich für … (Би … сонирхож байна) 4. Дэлгэрэнгүй, асуулт: Könnten Sie mir bitte mitteilen, ob … ? (Надад … эсэхийг мэдэгдэж болох уу?) 5. Төгсгөл: Ich würde mich über eine Antwort freuen. (Хариу авбал баяртай байх болно.) 6. Mit freundlichen Grüßen, нэр (Хүндэтгэсэн).",
        ),
      ),
      text(
        bi("Linking and style", "Холбоос ба хэв маяг"),
        bi(
          "Use connectors to make the text flow: zuerst, außerdem, deshalb, trotzdem, leider, schließlich. Use Sie and Konjunktiv II (Könnten Sie …? Ich hätte eine Frage.). Avoid abbreviations and spoken forms (hab, nich). Check: the verb in second place in main clauses, at the end in subordinate clauses; capital letters for nouns; formal Sie capitalised.",
          "Текстийг холбоотой болгохын тулд холбоос ашигла: zuerst (эхлээд), außerdem (түүнээс гадна), deshalb (тиймээс), trotzdem (ийм ч байсан), leider (харамсалтай нь), schließlich (эцэст нь). Sie болон Konjunktiv II хэрэглэ (Könnten Sie …? Ich hätte eine Frage. — Надад нэг асуулт байна.). Товчлол, ярианы хэлбэрээс зайлсхий (hab, nich). Шалгах: гол өгүүлбэрт үйл үг хоёрдугаар байранд, гишүүн өгүүлбэрт төгсгөлд; нэр үгийг том үсгээр; албан ёсны Sie-г том үсгээр бич.",
        ),
      ),
      note(
        bi(
          "Sample opening: Sehr geehrte Damen und Herren, ich habe Ihre Anzeige für das Zimmer gelesen und interessiere mich dafür. Könnten Sie mir bitte mitteilen, ob es noch frei ist?",
          "Жишээ эхлэл: Sehr geehrte Damen und Herren, ich habe Ihre Anzeige für das Zimmer gelesen und interessiere mich dafür. Könnten Sie mir bitte mitteilen, ob es noch frei ist? (Эрхэм хүндэт хатагтай, ноёд оо, би өрөөний зарыг уншаад сонирхож байна. Өрөө сул хэвээр үү?)",
        ),
      ),
    ],
    vocabulary: [
      w("der Betreff", "дэр бэтрэф", "subject line", "имэйлийн гарчиг"),
      w("die Anrede", "ди анрээдэ", "salutation", "мэндчилгээ"),
      w("sehr geehrte", "зээр гээрте", "dear (formal)", "эрхэм хүндэт"),
      w("mitteilen", "миттайлэн", "to inform", "мэдэгдэх"),
      w("die Anzeige", "ди анцайгэ", "advertisement", "зар"),
      w("außerdem", "аусэрдээм", "besides", "түүнээс гадна"),
      w("schließlich", "шлийслих", "finally", "эцэст нь"),
      w("Mit freundlichen Grüßen", "мит фройндлихэн грюсэн", "Kind regards", "Хүндэтгэсэн"),
    ],
    examples: [
      ex("Sehr geehrte Frau Becker, ich schreibe Ihnen wegen meiner Bestellung.", "зээр гээрте фрау бэккэр, их шрайбэ ийнэн вээгэн майнэр бэштэллунг", "Эрхэм хатагтай Беккер, би захиалгынхаа талаар танд бичиж байна."),
      ex("Könnten Sie mir bitte mitteilen, ob der Kurs noch frei ist?", "кёнтэн зи мир биттэ миттайлэн, оп дэр курс нох фрай ист", "Курсэд суудал сул байгаа эсэхийг надад мэдэгдэж болох уу?"),
      ex("Ich würde mich über eine baldige Antwort freuen.", "их вюрдэ мих юбэр айнэ бальдигэ антворт фройэн", "Удахгүй хариу авбал баяртай байх болно."),
    ],
    quiz: quiz([
      q("q1", bi("Which greeting is correct for an unknown woman?", "Танихгүй эмэгтэйд аль мэндчилгээ зөв бэ?"), [bi("Hallo Frau!", "Hallo Frau!"), bi("Liebe Frau!", "Liebe Frau!"), bi("Sehr geehrte Frau Weber,", "Sehr geehrte Frau Weber,")], 2),
      q("q2", bi("Which closing is formal?", "Аль төгсгөл албан ёсных вэ?"), [bi("Mit freundlichen Grüßen", "Mit freundlichen Grüßen"), bi("Tschüss!", "Tschüss!"), bi("Bis bald!", "Bis bald!")], 0),
      q("q3", bi("Which sentence sounds polite?", "Аль өгүүлбэр эелдэг сонсогдох вэ?"), [bi("Schick mir die Info.", "Schick mir die Info."), bi("Könnten Sie mir bitte die Informationen schicken?", "Könnten Sie mir bitte die Informationen schicken?"), bi("Ich will die Info.", "Ich will die Info.")], 1),
    ]),
  },
);

const speakingPractice = lesson(
  "sprechen-meinung-und-praesentation",
  bi("Speaking: opinion and short presentation", "Ярих: санал бодол ба богино илтгэл"),
  bi("Prepare a 2-minute talk for the B1 speaking exam.", "B1 ярианы шалгалтад зориулсан 2 минутын илтгэл бэлтгэх."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("A simple structure", "Энгийн бүтэц"),
        bi(
          "1. Introduction: Ich möchte über das Thema … sprechen. / Mein Thema ist … 2. Personal experience: Ich persönlich … / In meinem Heimatland … 3. Advantages and disadvantages: Ein Vorteil ist, dass … Ein Nachteil ist, dass … 4. Your opinion: Meiner Meinung nach … 5. End: Das war meine Präsentation. Vielen Dank für Ihre Aufmerksamkeit. Gibt es Fragen?",
          "1. Оршил: Ich möchte über das Thema … sprechen. (Би … сэдвийн талаар ярихыг хүсэж байна.) / Mein Thema ist … (Миний сэдэв бол …) 2. Хувийн туршлага: Ich persönlich … (Би хувьдаа …) / In meinem Heimatland … (Миний эх оронд …) 3. Давуу ба сул тал: Ein Vorteil ist, dass … (Нэг давуу тал нь …) Ein Nachteil ist, dass … (Нэг сул тал нь …) 4. Өөрийн санал: Meiner Meinung nach … (Миний бодлоор …) 5. Төгсгөл: Das war meine Präsentation. Vielen Dank für Ihre Aufmerksamkeit. Gibt es Fragen? (Миний илтгэл дууслаа. Анхаарал тавьсанд баярлалаа. Асуулт байна уу?)",
        ),
      ),
      text(
        bi("Tips for the exam", "Шалгалтын зөвлөгөө"),
        bi(
          "Speak slowly and use short, correct sentences. Use connectors (weil, obwohl, deshalb, einerseits … andererseits). If you forget a word, describe it: Das ist ein Gerät, mit dem man … Practise with a timer and record yourself.",
          "Удаан, богино, зөв өгүүлбэрээр ярь. Холбоос ашигла (weil, obwohl, deshalb, einerseits … andererseits). Үг мартвал тайлбарла: Das ist ein Gerät, mit dem man … (Энэ бол … хийдэг төхөөрөмж.) Цаг хэмжигчтэй дадлага хийж, өөрийгөө бичлэгт аваарай.",
        ),
      ),
    ],
    vocabulary: [
      w("der Vorteil", "дэр фоортайль", "advantage", "давуу тал"),
      w("der Nachteil", "дэр нахтайль", "disadvantage", "сул тал"),
      w("die Präsentation", "ди прэзэнтацёон", "presentation", "илтгэл"),
      w("das Thema", "дас тээма", "topic", "сэдэв"),
      w("persönlich", "пэрзёонлих", "personally", "хувьдаа"),
      w("das Heimatland", "дас хаймаатланд", "home country", "эх орон"),
      w("die Aufmerksamkeit", "ди ауфмэркзаамкайт", "attention", "анхаарал"),
      w("die Erfahrung", "ди эрфаарунг", "experience", "туршлага"),
    ],
    examples: [
      ex("Ich möchte über das Thema „Online-Lernen“ sprechen.", "их мёхтэ юбэр дас тээма онлайн лэрнэн шпрэхэн", "Би “Онлайн суралцах” сэдвийн талаар ярихыг хүсэж байна."),
      ex("Ein Vorteil ist, dass man überall lernen kann.", "айн фоортайль ист, дас ман юбэраль лэрнэн кан", "Нэг давуу тал нь хаанаас ч сурч болдог."),
      ex("Meiner Meinung nach ersetzt es den Unterricht nicht.", "майнэр майнунг нах эрзэтцт эс дэн унтэрихт нихт", "Миний бодлоор энэ нь хичээлийг орлохгүй."),
    ],
    quiz: quiz([
      q("q1", bi("Ein Vorteil ___, dass man Zeit spart.", "Ein Vorteil ___, dass man Zeit spart."), [bi("ist", "ist"), bi("sind", "sind"), bi("hat", "hat")], 0),
      q("q2", bi("“advantage” in German:", "“давуу тал” герман хэлээр:"), [bi("der Nachteil", "der Nachteil"), bi("der Vorteil", "der Vorteil"), bi("das Thema", "das Thema")], 1),
      q("q3", bi("Which phrase ends a presentation?", "Аль хэллэг илтгэлийг төгсгөх вэ?"), [bi("Mein Thema ist …", "Mein Thema ist …"), bi("Ich persönlich …", "Ich persönlich …"), bi("Vielen Dank für Ihre Aufmerksamkeit.", "Vielen Dank für Ihre Aufmerksamkeit.")], 2),
    ]),
  },
);

const assessment = lesson(
  "b1-assessment",
  bi("B1 assessment", "B1 түвшний эцсийн шалгалт"),
  bi("Ten questions on everything in the course.", "Курсийн бүх агуулгаас арван асуулт."),
  {
    minutes: 25,
    blocks: [
      text(
        bi("How to use this test", "Шалгалтыг хэрхэн хийх вэ"),
        bi(
          "This final test checks the main B1 grammar of the whole course: Präteritum and Plusquamperfekt, als/wenn, nachdem, relative clauses, Konjunktiv II, passive, genitive, n-declension, indirect questions, two-part connectors, verbs with prepositions and da-/wo-words. Do it without notes first. Read the question carefully and choose one answer. Review any lesson where you made mistakes.",
          "Энэ эцсийн шалгалт нь курсийн гол B1 дүрмийг шалгана: Präteritum, Plusquamperfekt, als/wenn, nachdem, харьцангуй өгүүлбэр, Konjunktiv II, үйлдэгдэх хэв, Genitiv, n-Deklination, шууд бус асуулт, хоёр хэсэгт холбоос, угтвартай үйл үг, da-/wo-үгс. Эхлээд тэмдэглэлгүйгээр хий. Асуултыг анхааралтай уншиж, нэг хариу сонго. Алдсан сэдвийнхээ хичээлийг дахин үз.",
        ),
      ),
    ],
    vocabulary: [
      w("die Prüfung", "ди прюфунг", "exam", "шалгалт"),
      w("die Aufgabe", "ди аусгаабэ", "task, exercise", "даалгавар"),
      w("die Antwort", "ди антворт", "answer", "хариу"),
      w("richtig", "рихтих", "correct", "зөв"),
      w("falsch", "фальш", "wrong", "буруу"),
      w("die Wiederholung", "ди вийдэрхоолунг", "revision", "давтлага"),
    ],
    examples: [
      ex("Das Ergebnis ist besser, wenn man regelmäßig übt.", "дас эргээбнис ист бэссэр, вэнн ман рээгэльмэсих юбт", "Тогтмол дадлага хийвэл үр дүн илүү сайн байдаг."),
      ex("Ich habe die Prüfung bestanden.", "их хаабэ ди прюфунг бэштандэн", "Би шалгалтад тэнцсэн."),
      ex("Gut gemacht!", "гуут гэмахт", "Сайн байна!"),
    ],
    quiz: quiz([
      q("q1", bi("Als ich klein ___, wohnten wir auf dem Land.", "Als ich klein ___, wohnten wir auf dem Land."), [bi("bin", "bin"), bi("war", "war"), bi("wäre", "wäre"), bi("wurde", "wurde")], 1),
      q("q2", bi("Nachdem sie gegessen ___, ging sie nach Hause.", "Nachdem sie gegessen ___, ging sie nach Hause."), [bi("hat", "hat"), bi("wurde", "wurde"), bi("hatte", "hatte"), bi("war", "war")], 2),
      q("q3", bi("Das ist der Kollege, ___ ich oft helfe.", "Das ist der Kollege, ___ ich oft helfe."), [bi("den", "den"), bi("der", "der"), bi("dem", "dem"), bi("dessen", "dessen")], 2),
      q("q4", bi("Wenn ich Zeit ___, würde ich dir helfen.", "Wenn ich Zeit ___, würde ich dir helfen."), [bi("habe", "habe"), bi("hätte", "hätte"), bi("hatte", "hatte"), bi("würde haben", "würde haben")], 1),
      q("q5", bi("Das Haus ___ 1950 gebaut.", "Das Haus ___ 1950 gebaut."), [bi("wird", "wird"), bi("wurde", "wurde"), bi("wäre", "wäre"), bi("hat", "hat")], 1),
      q("q6", bi("Das ist das Auto meines ___.", "Das ist das Auto meines ___."), [bi("Nachbar", "Nachbar"), bi("Nachbarn", "Nachbarn"), bi("Nachbars", "Nachbars"), bi("Nachbaren", "Nachbaren")], 1),
      q("q7", bi("Können Sie mir sagen, ___ der Zug pünktlich ist?", "Können Sie mir sagen, ___ der Zug pünktlich ist?"), [bi("dass", "dass"), bi("ob", "ob"), bi("wann ist", "wann ist"), bi("wenn", "wenn")], 1),
      q("q8", bi("Ich habe ___ Zeit ___ Geld.", "Ich habe ___ Zeit ___ Geld. (neither … nor)"), [bi("sowohl … als auch", "sowohl … als auch"), bi("weder … noch", "weder … noch"), bi("entweder … oder", "entweder … oder"), bi("nicht nur … sondern", "nicht nur … sondern")], 1),
      q("q9", bi("Wir warten ___ den Bus. – Ja, wir warten ___.", "Wir warten ___ den Bus. – Ja, wir warten ___."), [bi("für … dafür", "für … dafür"), bi("auf … darauf", "auf … darauf"), bi("an … daran", "an … daran"), bi("auf … worauf", "auf … worauf")], 1),
      q("q10", bi("___ des schlechten Wetters gehen wir spazieren.", "___ des schlechten Wetters gehen wir spazieren. (despite)"), [bi("Wegen", "Wegen"), bi("Trotz", "Trotz"), bi("Während", "Während"), bi("Statt", "Statt")], 1),
    ]),
  },
);

export const germanB1Part2: Module[] = [
  mod(6, "medien-und-technik", bi("Media and technology", "Хэвлэл мэдээлэл ба технологи"), bi("Verbs with prepositions, da-/wo-words, giving opinions, a phone repair.", "Угтвартай үйл үг, da-/wo-үгс, санал бодлоо илэрхийлэх, утасны засвар."), [verbPrepAkk, verbPrepDat, daWo, mediaOpinion, dialogPhone]),
  mod(7, "bildung", bi("Education", "Боловсрол"), bi("The genitive, prepositions with the genitive, the n-declension, school and university, study advice.", "Genitiv, Genitiv-тай угтвар, n-Deklination, сургууль ба их сургууль, суралцах зөвлөгөө."), [genitiv, genitivPrep, nDeklination, studyVocab, dialogAdvice]),
  mod(8, "kultur-und-gesellschaft", bi("Culture and society", "Соёл ба нийгэм"), bi("Indirect questions, two-part connectors, adjectives without an article, festivals.", "Шууд бус асуулт, хоёр хэсэгт холбоос, гишүүнгүй тэмдэг нэр, баяр ёслол."), [indirectOb, indirectW, doubleConn, adjOhne, readingFeste]),
  mod(9, "alltagsprobleme", bi("Everyday problems", "Өдөр тутмын асуудал"), bi("Complaints, unreal wishes with Konjunktiv II, offices and forms, more subordinate clauses.", "Гомдол, Konjunktiv II-той бодит бус хүсэл, албан газар ба маягт, бусад гишүүн өгүүлбэр."), [complaintShop, irrealisWenn, officeForms, subClauses, dialogOffice]),
  mod(10, "wiederholung-und-abschluss", bi("Review and final assessment", "Давтлага ба эцсийн шалгалт"), bi("Review of the B1 grammar, a formal e-mail, speaking practice and the B1 assessment.", "B1 дүрмийн давтлага, албан ёсны имэйл, ярианы дадлага, B1 шалгалт."), [reviewTenses, reviewClauses, formalEmail, speakingPractice, assessment]),
];

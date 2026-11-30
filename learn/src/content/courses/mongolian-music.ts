import type { Course, Module } from "../types";
import { bi, commonsAudio, image, lesson, note, q, quiz, text, youtube } from "./build";

/*
 * Mongolian Music: Traditional Instruments.
 * DRAFT CONTENT for review by a musician. Media are embedded YouTube videos (verified via oEmbed;
 * mostly UNESCO's official channel) and freely licensed Wikimedia Commons recordings, each credited. The playing exercises are first
 * steps that need an instrument; the course says a teacher is the way to go further.
 */

const soundOfSteppe = lesson(
  "the-sound-of-the-steppe",
  bi("The sound of the steppe", "Талын эгшиглэн"),
  bi("Why Mongolian music sounds the way it does, and what UNESCO recognises.", "Монгол хөгжим яагаад ийм эгшигтэй вэ, ЮНЕСКО юуг хүлээн зөвшөөрсөн бэ."),
  {
    minutes: 10,
    free: true,
    blocks: [
      image("/images/naadam-musicians.jpg", bi("Musicians in traditional dress at Naadam", "Наадмын үеэр уламжлалт хувцастай хөгжимчид")),
      text(
        null,
        bi(
          "Mongolian music grew out of herding life: songs sung across open land, music for horses and camels, and epics performed through long winter nights. Much of it uses the five-note (pentatonic) scale, long held notes and rich ornaments, and many pieces imitate the sounds of nature — wind, water and above all the horse.\n\nSeveral traditions are on UNESCO's lists of Intangible Cultural Heritage, including the morin khuur, the long song (уртын дуу), khöömei throat singing, the biyelgee dance, the tuuli epic, the tsuur flute and circular breathing on the limbe flute.",
          "Монгол хөгжим малчин амьдралаас үүссэн: уудам талд дуулдаг дуу, адуу тэмээнд зориулсан аялгуу, урт өвлийн шөнө хайлдаг тууль. Ихэнх нь таван авиат (пентатоник) хөг, удаан сунгасан авиа, баялаг чимэглэлтэй бөгөөд олон аялгуу байгалийн дуу авиаг — салхи, усыг, юуны түрүүнд морийг дуурайдаг.\n\nМорин хуур, уртын дуу, хөөмий, бие биелгээ, тууль, цуур, лимбэний битүү амьсгаа зэрэг хэд хэдэн уламжлал ЮНЕСКО-гийн Биет бус соёлын өвийн жагсаалтад багтсан.",
        ),
      ),
      note(
        bi(
          "Each lesson ends with videos and recordings — mostly UNESCO's own films of these traditions. Watch them after reading, and listen for the sounds the lesson describes.",
          "Хичээл бүрийн төгсгөлд видео, бичлэг бий — ихэнх нь ЮНЕСКО-гийн эдгээр уламжлалын тухай кино. Уншсаныхаа дараа үзэж, хичээлд дурдсан эгшгийг сонсоорой.",
        ),
      ),
    ],
    media: [
      youtube("yAfUZ81E42I", bi("Mongol Biyelgee: Mongolian traditional folk dance (UNESCO)", "Монгол бие биелгээ: ардын уламжлалт бүжиг (ЮНЕСКО)"), "UNESCO"),
      youtube("ZPVyKJinpf4", bi("Mongol Tuuli: Mongolian epic (UNESCO)", "Монгол тууль (ЮНЕСКО)"), "UNESCO"),
    ],
    quiz: quiz([
      q("s1", bi("Which scale does much Mongolian music use?", "Монгол хөгжмийн ихэнх нь ямар хөг ашигладаг вэ?"), [bi("The five-note pentatonic scale", "Таван авиат пентатоник хөг"), bi("The twelve-tone scale", "Арван хоёр авиат хөг"), bi("No scale", "Хөггүй")], 0),
      q("s2", bi("Which of these is on UNESCO's heritage lists?", "Эдгээрийн аль нь ЮНЕСКО-гийн өвийн жагсаалтад бий вэ?"), [bi("Khöömei", "Хөөмий"), bi("The piano", "Төгөлдөр хуур"), bi("Opera", "Дуурь")], 0),
    ]),
  },
);

const morinKhuur = lesson(
  "the-morin-khuur",
  bi("The morin khuur (horse-head fiddle)", "Морин хуур"),
  bi("The national instrument: its legend, its parts and your first notes.", "Үндэсний хөгжмийн зэмсэг: домог, бүтэц, анхны эгшиг."),
  {
    minutes: 18,
    blocks: [
      text(
        bi("A legend", "Домог"),
        bi(
          "A well-known legend tells of Khökhöö Namjil, who was given a winged horse. When the horse died, he grieved so deeply that he carved its head on a wooden neck and strung it with hair from its tail — and the first morin khuur sang with the horse's voice. Whatever its true origins, the morin khuur is Mongolia's national instrument and a symbol of the country.",
          "Өргөн тархсан домогт Хөхөө Намжилд жигүүртэй морь өгсөн тухай өгүүлдэг. Морь нь үхэхэд тэрээр маш их гашуудаж, модон ишин дээр толгойг нь сийлж, сүүлний хялгасаар нь утас татсанаар анхны морин хуур морины дуугаар эгшиглэсэн гэдэг. Жинхэнэ гарал үүсэл нь ямар ч байсан морин хуур бол Монголын үндэсний хөгжмийн зэмсэг, улсын бэлгэ тэмдэг юм.",
        ),
      ),
      text(
        bi("How it's made", "Бүтэц"),
        bi(
          "The morin khuur has a trapezoid wooden sound box, a long neck topped with a carved horse's head, and two strings, traditionally of horsehair and today often of nylon. The strings are usually tuned a fourth apart. It is played with a bow strung with horsehair and rubbed with rosin.\n\nThe player sits with the sound box between the knees and the neck against the left shoulder. The left hand stops the strings not by pressing them onto the neck, as on a violin, but by touching them from the side — with the fingertips and nails, or with the knuckles from below.",
          "Морин хуур трапец хэлбэрийн модон хайрцагтай, оройдоо сийлсэн морины толгойтой урт иштэй, уламжлал ёсоор хялгасан, өнөөдөр ихэвчлэн нейлон хоёр утастай. Утсыг ихэвчлэн кварт зайтай хөглөдөг. Хялгасан, давирхай түрхсэн нумаар хөгжимдөнө.\n\nХуурч хайрцгийг өвдгөө хооронд хавчиж, ишийг зүүн мөрөндөө тулан суудаг. Зүүн гар нь хийл шиг утсыг ишин дээр дарах бус, хажуугаас нь хуруу, хумсаараа эсвэл доороос үеэрээ хүрч эгшиг гаргадаг.",
        ),
      ),
      text(
        bi("Your first exercise (with an instrument)", "Анхны дасгал (зэмсэгтэй)"),
        bi(
          "1. Sit on the front of a chair, feet flat, the morin khuur upright between your knees.\n\n2. Hold the bow with the palm facing up, the hair kept tight by your fingers.\n\n3. Draw slow, full bows on both open strings together, from one end of the bow to the other. Aim for a steady, even sound — this drone is the base of much morin khuur playing.\n\n4. Practise five minutes a day before trying melodies. A teacher will show you the left-hand positions.",
          "1. Сандлын урд хэсэгт хөлөө шалан дээр тавьж суугаад морин хуурыг өвдгөө хооронд босоо барина.\n\n2. Нумыг алгаа дээш харуулан барьж, хялгасыг хуруугаараа чангалж байлгана.\n\n3. Хоёр сул утсыг зэрэг нумын нэг үзүүрээс нөгөө үзүүр хүртэл удаан, бүтэн татна. Тогтвортой, жигд эгшиг гаргахыг зорь — энэ дуугарах суурь эгшиг нь морин хуурын тоглолтын үндэс.\n\n4. Аялгуу тоглохоос өмнө өдөрт таван минут дасгал хий. Зүүн гарын байрлалыг багш заана.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "морин хуур", latin: "morin khuur", en: "horse-head fiddle" },
      { mn: "нум", latin: "num", en: "bow" },
      { mn: "утас", latin: "utas", en: "string" },
      { mn: "хуурч", latin: "khuurch", en: "morin khuur player" },
    ],
    media: [
      youtube("GoZEOF9kGHY", bi("The Traditional Music of the Morin Khuur (UNESCO)", "Морин хуурын уламжлалт хөгжим (ЮНЕСКО)"), "UNESCO"),
    ],
    quiz: quiz([
      q("m1", bi("How many strings does a morin khuur have?", "Морин хуур хэдэн утастай вэ?"), [bi("Two", "Хоёр"), bi("Four", "Дөрөв"), bi("Twenty-one", "Хорин нэг")], 0),
      q("m2", bi("How does the left hand stop the strings?", "Зүүн гар утсыг хэрхэн хаадаг вэ?"), [bi("By touching them from the side", "Хажуугаас нь хүрч"), bi("By pressing them onto the neck", "Ишин дээр дарж"), bi("It doesn't touch them", "Огт хүрдэггүй")], 0),
      q("m3", bi("What is carved at the top of the neck?", "Ишний оройд юу сийлсэн байдаг вэ?"), [bi("A horse's head", "Морины толгой"), bi("A dragon", "Луу"), bi("An eagle", "Бүргэд")], 0),
    ]),
  },
);

const yatga = lesson(
  "the-yatga",
  bi("The yatga (Mongolian zither)", "Ятга"),
  bi("A plucked zither with movable bridges, and a first pentatonic exercise.", "Хөдөлгөөнт тулгууртай хөвч хөгжим ба анхны пентатоник дасгал."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("What it is", "Ятга гэж юу вэ"),
        bi(
          "The yatga is a long wooden zither laid flat in front of the player. Each string rests on its own movable bridge, which sets its pitch. Older yatgas had around twelve or thirteen strings; the concert yatga used today usually has twenty-one. It was once a court instrument and is now heard in ensembles and as a solo instrument.",
          "Ятга бол хуурчийн өмнө хэвтээ тавьдаг урт модон хөвч хөгжим. Утас бүр өөрийн хөдөлгөөнт тулгуур дээр тулж, түүгээрээ авиа нь тогтдог. Эртний ятга арван хоёр, арван гурван утастай байсан бол өнөөгийн тайзны ятга ихэвчлэн хорин нэг утастай. Нэгэн цагт ордны хөгжим байсан бөгөөд одоо чуулга болон бие даасан тоглолтод эгшиглэдэг.",
        ),
      ),
      text(
        bi("How it's played", "Хэрхэн тоглодог вэ"),
        bi(
          "The right hand plucks the strings on one side of the bridges. The left hand presses the strings on the other side to bend the pitch, add vibrato and ornaments — this is what gives the yatga its singing, sliding sound. The strings are usually tuned to a pentatonic scale.\n\nFirst exercise: with the strings tuned pentatonic, pluck each string in turn from the lowest upwards with your right index finger, slowly and evenly, then come back down. Then press gently on the left side of one string while it rings and listen to the pitch rise.",
          "Баруун гар тулгуурын нэг талд утсыг хуруугаар чимхэж тоглоно. Зүүн гар тулгуурын нөгөө талд утсыг дарж авиаг өндөрсгөх, чичиргээ, чимэглэл нэмнэ — үүгээр ятга дуулж буй мэт гулсах эгшиг гаргадаг. Утсыг ихэвчлэн пентатоник хөгөөр хөглөдөг.\n\nАнхны дасгал: утсыг пентатоникоор хөглөөд баруун гарын долоовор хуруугаар хамгийн бүдүүнээс эхлэн утас бүрийг удаан, жигд ээлжлэн чимхээд, буцаж доош бууна. Дараа нь нэг утас эгшиглэж байхад зүүн талаас нь зөөлөн дарж, авиа өндөрсөхийг сонсоорой.",
        ),
      ),
    ],
    vocabulary: [
      { mn: "ятга", latin: "yatga", en: "Mongolian zither" },
      { mn: "тулгуур", latin: "tulguur", en: "bridge" },
    ],
    media: [
      youtube("46KJFd6eBAo", bi("The yatga played by the Erdene Zuu ensemble", "Эрдэнэ зуу хамтлагийн ятгын тоглолт"), "Ludo Kuipers"),
      youtube("zOyTzjP9hF8", bi("Yatga oblong table zither — a Smithsonian Folkways recording", "Ятга — Smithsonian Folkways-ийн бичлэг"), "Smithsonian Folkways (Release – Topic)"),
    ],
    quiz: quiz([
      q("y1", bi("How many strings does a modern concert yatga usually have?", "Өнөөгийн тайзны ятга ихэвчлэн хэдэн утастай вэ?"), [bi("Two", "Хоёр"), bi("Twenty-one", "Хорин нэг"), bi("Six", "Зургаа")], 1),
      q("y2", bi("What does the left hand do on the yatga?", "Ятганд зүүн гар юу хийдэг вэ?"), [bi("Bends the pitch and adds ornaments", "Авиаг өндөрсгөж, чимэглэл нэмнэ"), bi("Holds the bow", "Нум барина"), bi("Nothing", "Юу ч хийхгүй")], 0),
    ]),
  },
);

const otherInstruments = lesson(
  "more-instruments",
  bi("More instruments: tovshuur, tsuur, limbe and others", "Бусад зэмсэг: товшуур, цуур, лимбэ гэх мэт"),
  bi("The lutes, flutes and dulcimer you'll hear in a Mongolian ensemble.", "Монгол чуулгад сонсох хуур, лимбэ, ёочин."),
  {
    minutes: 12,
    blocks: [
      text(
        null,
        bi(
          "Tovshuur (товшуур): a two-string plucked lute from western Mongolia, traditionally used to accompany epics and the biyelgee dance.\n\nTsuur (цуур): an end-blown wooden flute of the Altai. The player hums a low drone in the throat while blowing, so two sounds come out at once.\n\nLimbe (лимбэ): a side-blown flute. Players use circular breathing — breathing in through the nose while still blowing out — to hold the endless phrases of the long song.\n\nShudraga (шудрага): a long-necked three-string lute. Yoochin (ёочин): a hammered dulcimer played with two light sticks. Khuuchir (хуучир): a small bowed fiddle.",
          "Товшуур: баруун Монголын хоёр утастай, чимхэж тоглодог хөгжим, уламжлал ёсоор тууль, бие биелгээг дагалддаг.\n\nЦуур: Алтайн үзүүрээрээ үлээдэг модон бишгүүр. Хөгжимчин үлээх зуураа хоолойгоороо бүдүүн суурь авиа гаргадаг тул хоёр авиа зэрэг гарна.\n\nЛимбэ: хажуугаас үлээдэг бишгүүр. Хөгжимчид уртын дууны төгсгөлгүй мэт хэллэгийг сунгахын тулд битүү амьсгаа — үлээх зуураа хамраараа амьсгал авах аргыг хэрэглэдэг.\n\nШудрага: урт иштэй гурван утастай хөгжим. Ёочин: хоёр хөнгөн саваагаар цохиж тоглодог хөвч хөгжим. Хуучир: нумаар хөгжимддөг жижиг хуур.",
        ),
      ),
    ],
    media: [
      youtube("LHAe9LOY_Fs", bi("Traditional music of the Tsuur (UNESCO)", "Цуурын уламжлалт хөгжим (ЮНЕСКО)"), "UNESCO"),
      youtube("Sh73S0piXyA", bi("Limbe performances: circular breathing (UNESCO)", "Лимбэний битүү амьсгаа (ЮНЕСКО)"), "UNESCO"),
      youtube("WGl1DcC_kWQ", bi("Tovshuur demonstration by Nasaa", "Насаагийн товшуурын үзүүлэх тоглолт"), "Morin Huur"),
    ],
    quiz: quiz([
      q("o1", bi("Which flute is played while humming a drone in the throat?", "Аль бишгүүрийг хоолойгоор суурь авиа гаргангаа үлээдэг вэ?"), [bi("Tsuur", "Цуур"), bi("Limbe", "Лимбэ"), bi("Yoochin", "Ёочин")], 0),
      q("o2", bi("What is circular breathing used for on the limbe?", "Лимбэнд битүү амьсгааг юунд хэрэглэдэг вэ?"), [bi("Holding very long phrases", "Маш урт хэллэгийг сунгахад"), bi("Playing louder", "Чанга тоглоход"), bi("Tuning", "Хөглөхөд")], 0),
      q("o3", bi("How many strings does the tovshuur have?", "Товшуур хэдэн утастай вэ?"), [bi("Two", "Хоёр"), bi("Three", "Гурав"), bi("Seven", "Долоо")], 0),
    ]),
  },
);

const voice = lesson(
  "the-voice-khoomei-and-long-song",
  bi("The voice: khöömei and long song", "Хоолой: хөөмий ба уртын дуу"),
  bi("How throat singing works, a safe first exercise, and the art of the long song.", "Хөөмий хэрхэн гардаг, аюулгүй анхны дасгал, уртын дууны урлаг."),
  {
    minutes: 15,
    blocks: [
      text(
        bi("Khöömei", "Хөөмий"),
        bi(
          "In khöömei a singer produces a steady low note and, by shaping the mouth, tongue and throat, makes one of its overtones ring out as a clear second melody above it. Styles include isgeree (a high, whistling sound) and kharkhiraa (a deep, rumbling one). Western Mongolia, around Chandmani in Khovd province, is famous for its singers.",
          "Хөөмийд дуучин тогтвортой бүдүүн авиа гаргаж, ам, хэл, хоолойн хэлбэрээ өөрчлөн түүний дээд авиануудын нэгийг тод хоёр дахь аялгуу болгон эгшиглүүлдэг. Исгэрээ (өндөр, исгэрэх мэт), хархираа (бүдүүн, нүргэлсэн) зэрэг хэлбэр бий. Баруун Монгол, ялангуяа Ховд аймгийн Чандмань нутаг хөөмийчээрээ алдартай.",
        ),
      ),
      text(
        bi("A safe first exercise", "Аюулгүй анхны дасгал"),
        bi(
          "Hum a comfortable low note, then open it into a long “oo” sound. Keeping the note the same, slowly change the vowel from “oo” to “ee” and back, as if saying “oo-ee-oo” in slow motion. Listen carefully: you'll start to hear a faint whistle-like tone moving above your voice. That is an overtone — the raw material of khöömei.\n\nStay relaxed and stop if your throat feels strained. Real khöömei techniques should be learned from a teacher.",
          "Тав тухтай бүдүүн авиагаар хүнгэнээд урт «уу» авиа болгон нээ. Авиагаа өөрчлөхгүйгээр эгшгээ «уу»-аас «ий» рүү удаан шилжүүлж буцаа, «уу-ий-уу» гэж удаан хэлж буй мэт. Анхааралтай сонс: хоолойны чинь дээгүүр хөдлөх үл ялиг исгэрэх мэт авиа сонсогдож эхэлнэ. Энэ бол дээд авиа — хөөмийн түүхий эд.\n\nСуларч, хоолой чангарах мэт санагдвал зогсоорой. Жинхэнэ хөөмийн аргыг багшаас сурах хэрэгтэй.",
        ),
      ),
      text(
        bi("The long song", "Уртын дуу"),
        bi(
          "The long song (уртын дуу) is called “long” not because it has many verses but because each syllable is stretched out over long, richly ornamented phrases. Its songs are about horses, homeland, parents and love, and they are sung at weddings, festivals and Naadam. The limbe or morin khuur often accompanies the singer.",
          "Уртын дууг олон бадагтайдаа бус, үе бүрийг урт, баялаг чимэглэлтэй хэллэгээр сунгадагаараа «урт» гэдэг. Морь, нутаг ус, эцэг эх, хайр сэтгэлийн тухай эдгээр дууг хурим найр, баяр, наадамд дуулдаг. Дуучныг ихэвчлэн лимбэ эсвэл морин хуур дагалддаг.",
        ),
      ),
    ],
    media: [
      youtube("hV8EJOvvPvY", bi("The Mongolian traditional art of Khöömei (UNESCO)", "Монгол хөөмийн уламжлалт урлаг (ЮНЕСКО)"), "UNESCO"),
      youtube("5QLfj4Ydaj4", bi("N. Sengedorj demonstrates khöömei (Smithsonian Folklife Festival, 2002)", "Н. Сэнгэдорж хөөмий үзүүлж байна (Смитсоны ардын наадам, 2002)"), "Smithsonian Folkways"),
      youtube("CtVgE_iP694", bi("Urtiin Duu – traditional folk long song (UNESCO)", "Уртын дуу (ЮНЕСКО)"), "UNESCO"),
      commonsAudio(
        "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/df/Canto_arm%C3%B3nico.ogg/Canto_arm%C3%B3nico.ogg.mp3",
        bi("A short example of Mongolian chest-voice khöömei (tseejiin khöömii)", "Монгол цээжний хөөмийн богино жишээ"),
        "Lufke · CC BY-SA 4.0 · Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Canto_arm%C3%B3nico.ogg",
      ),
      commonsAudio(
        "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/38/Overtones.ogg/Overtones.ogg.mp3",
        bi("Hearing overtones: a simple demonstration (for the exercise above)", "Дээд авиаг сонсох: энгийн үзүүлэн (дээрх дасгалд)"),
        "Samuell · CC BY-SA 3.0 · Wikimedia Commons",
        "https://commons.wikimedia.org/wiki/File:Overtones.ogg",
      ),
    ],
    quiz: quiz([
      q("v1", bi("In khöömei, what rings out above the low note?", "Хөөмийд бүдүүн авианы дээгүүр юу эгшиглэдэг вэ?"), [bi("An overtone", "Дээд авиа"), bi("A second singer", "Хоёр дахь дуучин"), bi("An instrument", "Хөгжмийн зэмсэг")], 0),
      q("v2", bi("Why is the long song called “long”?", "Уртын дууг яагаад «урт» гэдэг вэ?"), [bi("Each syllable is stretched over long phrases", "Үе бүрийг урт хэллэгээр сунгадаг"), bi("It has hundreds of verses", "Хэдэн зуун бадагтай"), bi("It is sung all night", "Шөнөжин дуулдаг")], 0),
    ]),
  },
);

const practicePlan = lesson(
  "listening-and-practice-plan",
  bi("Listening and practice plan", "Сонсох ба дасгалын төлөвлөгөө"),
  bi("How to keep going: listening habits, practice, and finding a teacher.", "Хэрхэн үргэлжлүүлэх вэ: сонсох дадал, дасгал, багш олох."),
  {
    minutes: 8,
    blocks: [
      text(
        null,
        bi(
          "Listen every day: one morin khuur piece, one long song and one khöömei performance. For each, try to name the instrument, hear the drone, and notice the ornaments.\n\nIf you have an instrument, keep the exercises from this course short and regular — five to ten minutes a day is better than an hour once a week. To go further, learn with a teacher: in Ulaanbaatar many musicians teach visitors, and online lessons are widely available.",
          "Өдөр бүр сонс: нэг морин хуурын аялгуу, нэг уртын дуу, нэг хөөмийн тоглолт. Тус бүрд нь зэмсгийг нэрлэж, суурь авиаг сонсож, чимэглэлийг анзаар.\n\nЗэмсэгтэй бол энэ сургалтын дасгалыг богино, тогтмол хий — долоо хоногт нэг цаг тоглохоос өдөрт тав, арван минут нь дээр. Цааш ахихын тулд багштай суралц: Улаанбаатарт олон хөгжимчин зочдод хичээл заадаг бөгөөд онлайн хичээл ч өргөн бий.",
        ),
      ),
      note(
        bi(
          "Mongolian art — painting, calligraphy and photography — will have its own section on Steppeum Learn later.",
          "Монголын дүрслэх урлаг — уран зураг, уран бичлэг, гэрэл зураг — дараа нь Steppeum Learn-д тусдаа хэсэгтэй болно.",
        ),
      ),
    ],
    quiz: quiz([
      q("p1", bi("What is the best way to practise?", "Хамгийн зөв дасгалын арга аль вэ?"), [bi("Short and regular", "Богино, тогтмол"), bi("One long session a week", "Долоо хоногт нэг урт хичээл"), bi("Only before concerts", "Зөвхөн тоглолтын өмнө")], 0),
    ]),
  },
);

const modules: Module[] = [
  {
    slug: "instruments",
    number: 1,
    title: bi("Instruments", "Хөгжмийн зэмсэг"),
    summary: bi("The morin khuur, yatga and the rest of the ensemble.", "Морин хуур, ятга болон чуулгын бусад зэмсэг."),
    lessons: [soundOfSteppe, morinKhuur, yatga, otherInstruments],
  },
  {
    slug: "voice-and-practice",
    number: 2,
    title: bi("Voice and practice", "Хоолой ба дасгал"),
    summary: bi("Khöömei, the long song and how to keep going.", "Хөөмий, уртын дуу, цааш хэрхэн үргэлжлүүлэх вэ."),
    lessons: [voice, practicePlan],
  },
];

export const mongolianMusic: Course = {
  slug: "mongolian-music-and-arts",
  category: "arts",
  level: "Intro",
  status: "published",
  review: "draft",
  featured: false,
  title: bi("Mongolian Music: Traditional Instruments", "Монгол хөгжим: Уламжлалт зэмсэг"),
  subtitle: bi("The morin khuur, yatga, flutes and khöömei: how they work and your first steps.", "Морин хуур, ятга, лимбэ, хөөмий: хэрхэн эгшиглэдэг, анхны алхам."),
  description: bi(
    "Meet the instruments and voices of Mongolian music: the morin khuur and its legend, the yatga, the tovshuur, tsuur and limbe, and the arts of khöömei and the long song. Each lesson explains how the instrument works, gives a simple first exercise to try, and includes videos — many of them UNESCO's own films.",
    "Монгол хөгжмийн зэмсэг, хоолойтой танилц: морин хуур ба түүний домог, ятга, товшуур, цуур, лимбэ, хөөмий ба уртын дууны урлаг. Хичээл бүр зэмсэг хэрхэн эгшиглэдгийг тайлбарлаж, туршиж үзэх энгийн анхны дасгал өгөх бөгөөд видео — ихэнх нь ЮНЕСКО-гийн кино — агуулна.",
  ),
  image: "/images/naadam-musicians.jpg",
  imageAlt: bi("Musicians at Naadam", "Наадмын хөгжимчид"),
  teachingLanguages: ["en", "mn"],
  instructor: null,
  outcomes: [
    bi("Recognise the main Mongolian instruments and how each is played", "Монголын гол хөгжмийн зэмсгүүдийг таньж, хэрхэн тоглодгийг мэдэх"),
    bi("Take your first steps on the morin khuur and yatga", "Морин хуур, ятган дээр анхны алхмаа хийх"),
    bi("Understand how khöömei works and try a safe overtone exercise", "Хөөмий хэрхэн гардгийг ойлгож, аюулгүй дасгал хийх"),
    bi("Listen to Mongolian music with an informed ear", "Монгол хөгжмийг мэдлэгтэйгээр сонсох"),
  ],
  price: { usd: 30, mnt: 104000 },
  modules,
};

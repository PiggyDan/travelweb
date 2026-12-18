import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Elementary A2, modules 5–6 (restaurants and food; family and relationships). For Mongolian speakers. To be checked by a French teacher. */

const m5 = [
  FL(
    "fa2-booking-and-ordering",
    ["Booking a table and ordering", "Ширээ захиалах, хоол захиалах"],
    ["Reserve by phone, choose from the menu and order for a group.", "Утсаар захиалах, цэснээс сонгох, бүлгээрээ захиалах."],
    14,
    [
      T(
        "On the phone and at the table",
        "Утсаар ба ширээнд",
        "Booking: Bonjour, je voudrais réserver une table pour quatre personnes, samedi à vingt heures. — C'est à quel nom ? — Au nom de Dorj. — Très bien, c'est noté.\nOrdering: Vous avez choisi ? — Oui. Pour commencer, je vais prendre la salade de chèvre chaud. Ensuite, le magret de canard. — Et comme boisson ? — Une bouteille d'eau gazeuse (sparkling) / plate (still), et un verre de vin rouge.\nThe menu: le plat du jour (today's special), la formule (a set lunch, e.g. entrée + plat), le menu enfant. Végétarien(ne)? Ask: Vous avez des plats végétariens ? Je suis allergique aux noix.",
        "Захиалах: Bonjour, je voudrais réserver une table pour quatre personnes, samedi à vingt heures. (Бямба гарагийн 20 цагт дөрвөн хүний ширээ захиалмаар байна.) — C'est à quel nom ? (Хэний нэр дээр?) — Au nom de Dorj. — Très bien, c'est noté. (Сайн, тэмдэглэлээ.)\нЗахиалга: Vous avez choisi ? (Сонгосон уу?) — Oui. Pour commencer, je vais prendre la salade de chèvre chaud. Ensuite, le magret de canard. — Et comme boisson ? (Уух юм?) — Une bouteille d'eau gazeuse (хийтэй) / plate (хийгүй), et un verre de vin rouge.\нЦэс: le plat du jour (өнөөдрийн онцлох хоол), la formule (үдийн багц, жишээ нь зууш + үндсэн хоол), le menu enfant. Цагаан хоолтон уу? Асуу: Vous avez des plats végétariens ? Je suis allergique aux noix. (Би самарт харшилтай.)",
      ),
    ],
    [
      ["réserver", "рэзэрвэ", "to book", "захиалах"],
      ["le plat du jour", "лө пла дү жур", "today's special", "өнөөдрийн онцлох хоол"],
      ["la boisson", "ла буасон", "drink", "ундаа"],
      ["l'eau gazeuse / plate", "ло газөз / плат", "sparkling / still water", "хийтэй / хийгүй ус"],
      ["végétarien(ne)", "вэжэтарьен", "vegetarian", "цагаан хоолтон"],
      ["allergique à", "алэржик а", "allergic to", "…-д харшилтай"],
    ],
    [
      ["Je voudrais réserver une table pour deux, ce soir.", "жө вудрэ рэзэрвэ үн табль пур дө, сө суар", "I'd like to book a table for two this evening.", "Өнөө орой хоёр хүний ширээ захиалмаар байна."],
      ["Qu'est-ce que vous nous conseillez ?", "кэс кө ву ну консэйе", "What do you recommend?", "Та бидэнд юу санал болгох вэ?"],
      ["Je suis allergique aux arachides.", "жө сүи залэржик о зарашид", "I'm allergic to peanuts.", "Би газрын самарт харшилтай."],
    ],
    [
      ["“le plat du jour” is…", "“le plat du jour” бол…", [["today's special", "өнөөдрийн онцлох хоол"], ["breakfast", "өглөөний цай"], ["the bill", "тооцоо"]], 0],
      ["“C'est à quel nom ?” asks…", "“C'est à quel nom ?” гэдэг нь… асууж байна", [["the name for the booking", "захиалгын нэр"], ["the name of the dish", "хоолны нэр"], ["the waiter's name", "зөөгчийн нэр"]], 0],
      ["“de l'eau plate” is…", "“de l'eau plate” бол…", [["still water", "хийгүй ус"], ["sparkling water", "хийтэй ус"], ["hot water", "халуун ус"]], 0],
    ],
  ),
  FL(
    "fa2-the-pronoun-en",
    ["The pronoun en: some, of it", "En төлөөний үг: тэрнээс, хэдэн"],
    ["J'en veux deux, il y en a beaucoup, je n'en ai pas.", "J'en veux deux, il y en a beaucoup, je n'en ai pas."],
    15,
    [
      T(
        "Replacing a quantity",
        "Хэмжээг орлох",
        "En replaces a noun introduced by du, de la, des, de or a number/quantity. It goes before the verb:\n• Vous voulez du pain ? — Oui, j'en veux. (Yes, I want some.)\n• Tu as des frères ? — Oui, j'en ai deux. (Yes, I have two — keep the number!)\n• Il reste du lait ? — Non, il n'y en a plus. (No, there isn't any left.)\n• Combien de pommes ? — J'en prends un kilo.\nEn also replaces de + thing with verbs like parler de, avoir besoin de: Tu as besoin de ton passeport ? — Oui, j'en ai besoin.\nWith aller + infinitive: Je vais en acheter.",
        "En нь du, de la, des, de эсвэл тоо/хэмжээгээр эхэлсэн нэр үгийг орлоно. Үйл үгийн өмнө байрлана:\n• Vous voulez du pain ? — Oui, j'en veux. (Тийм, авъя.)\n• Tu as des frères ? — Oui, j'en ai deux. (Тийм, хоёр бий — тоог үлдээ!)\n• Il reste du lait ? — Non, il n'y en a plus. (Үгүй, үлдээгүй.)\n• Combien de pommes ? — J'en prends un kilo. (Нэг кило авъя.)\nEn мөн parler de, avoir besoin de зэрэг үйл үгтэй de + зүйлийг орлоно: Tu as besoin de ton passeport ? — Oui, j'en ai besoin. (Тийм, хэрэгтэй.)\naller + тодорхойгүй хэлбэртэй: Je vais en acheter. (Би авна.)",
      ),
    ],
    [
      ["en", "ан", "some, of it, of them", "тэрнээс, хэдэн"],
      ["il en reste", "иль ан рэст", "there's some left", "үлдсэн байна"],
      ["ne… plus", "нө… плю", "no more, no longer", "дахиж үгүй, үлдээгүй"],
      ["avoir besoin de", "авуар бөзуэн дө", "to need", "…хэрэгтэй"],
      ["combien de", "комбьен дө", "how many / how much", "хэчнээн"],
      ["une douzaine", "үн дузэн", "a dozen", "арван хоёр"],
    ],
    [
      ["Des œufs ? J'en voudrais une douzaine.", "дэ зө? жан вудрэ үн дузэн", "Eggs? I'd like a dozen.", "Өндөг үү? Арван хоёрыг авмаар байна."],
      ["Tu as des enfants ? — Oui, j'en ai trois.", "тү а дэ занфан — уи, жан нэ труа", "Do you have children? — Yes, I have three.", "Чи хүүхэдтэй юу? — Тийм, гурван хүүхэдтэй."],
      ["Il n'y a plus de fromage ? — Non, il n'y en a plus.", "иль нья плю дө фромаж — нон, иль нян на плю", "Is there no more cheese? — No, there isn't any left.", "Бяслаг дууссан уу? — Тийм, үлдээгүй."],
    ],
    [
      ["“Tu veux du café ?” — “Oui, j'___ veux bien.”", "“Tu veux du café ?” — “Oui, j'___ veux bien.”", ["en", "le", "y"], 0],
      ["“Tu as des sœurs ?” — “Oui, j'en ai ___.”", "“Tu as des sœurs ?” — “Oui, j'en ai ___.”", ["deux", "les", "des"], 0],
      ["“Il n'y en a plus” means…", "“Il n'y en a plus” гэдэг нь…", [["there's none left", "үлдээгүй"], ["there's more", "илүү байна"], ["he is not here", "тэр энд алга"]], 0],
      ["“I need it” (avoir besoin de) is…", "“Надад хэрэгтэй” (avoir besoin de) бол…", ["J'en ai besoin.", "Je l'ai besoin.", "J'ai besoin en."], 0],
    ],
  ),
  FL(
    "fa2-preferences-and-complaints",
    ["Tastes, preferences and polite complaints", "Амт, сонголт, эелдэг гомдол"],
    ["C'est trop salé, il manque une fourchette — and saying what you like.", "C'est trop salé, il manque une fourchette — мөн юунд дуртайгаа хэлэх."],
    13,
    [
      T(
        "Tastes",
        "Амт",
        "sucré (sweet), salé (salty), épicé / piquant (spicy), amer (bitter), acide (sour), gras (fatty), fade (bland), délicieux, savoureux.\nPreferences: J'adore / j'aime beaucoup / j'aime bien / je n'aime pas trop / je déteste + le, la, les (general taste): J'adore le chocolat. Je préfère le thé au café (I prefer tea to coffee).",
        "sucré (чихэрлэг), salé (давстай), épicé / piquant (халуун ногоотой), amer (гашуун), acide (исгэлэн), gras (тослог), fade (амтгүй), délicieux, savoureux (амттай).\нСонголт: J'adore / j'aime beaucoup / j'aime bien / je n'aime pas trop / je déteste + le, la, les (ерөнхий амт): J'adore le chocolat. Je préfère le thé au café (Би кофеноос цайг илүүд үздэг).",
      ),
      T(
        "Complaining politely",
        "Эелдгээр гомдол гаргах",
        "Start with Excusez-moi and stay calm — it works much better in France:\n• Excusez-moi, ma viande n'est pas assez cuite. (not cooked enough)\n• Excusez-moi, c'est un peu trop salé.\n• Il manque une fourchette / un couteau / une cuillère. (A fork / knife / spoon is missing.)\n• Je crois qu'il y a une erreur dans l'addition.\n• Nous attendons depuis quarante minutes.",
        "Excusez-moi-оор эхэлж тайван байгаарай — Францад ингэвэл хамаагүй илүү үр дүнтэй:\n• Excusez-moi, ma viande n'est pas assez cuite. (Миний мах хангалттай болоогүй байна.)\n• Excusez-moi, c'est un peu trop salé. (Жаахан хэт давстай байна.)\n• Il manque une fourchette / un couteau / une cuillère. (Сэрээ / хутга / халбага дутуу байна.)\n• Je crois qu'il y a une erreur dans l'addition. (Тооцоонд алдаа байх шиг байна.)\n• Nous attendons depuis quarante minutes. (Бид дөчин минут хүлээж байна.)",
      ),
    ],
    [
      ["sucré(e)", "сүкрэ", "sweet", "чихэрлэг"],
      ["salé(e)", "салэ", "salty", "давстай"],
      ["épicé(e)", "эписэ", "spicy", "халуун ногоотой"],
      ["la fourchette", "ла фуршэт", "fork", "сэрээ"],
      ["le couteau", "лө куто", "knife", "хутга"],
      ["une erreur", "үн нэрөр", "a mistake", "алдаа"],
    ],
    [
      ["Je préfère la cuisine salée à la cuisine sucrée.", "жө прэфэр ла кюизин салэ а ла кюизин сүкрэ", "I prefer savoury food to sweet food.", "Би чихэрлэгээс давслаг хоолыг илүүд үздэг."],
      ["Excusez-moi, il manque un couteau.", "экскүзэ муа, иль манк эн куто", "Excuse me, a knife is missing.", "Уучлаарай, хутга дутуу байна."],
      ["Je crois qu'il y a une erreur dans l'addition.", "жө круа киль и а үн нэрөр дан ладисьон", "I think there's a mistake in the bill.", "Тооцоонд алдаа байх шиг байна."],
    ],
    [
      ["“épicé” means…", "“épicé” гэдэг нь…", [["spicy", "халуун ногоотой"], ["sweet", "чихэрлэг"], ["cold", "хүйтэн"]], 0],
      ["“Il manque une cuillère” means…", "“Il manque une cuillère” гэдэг нь…", [["a spoon is missing", "халбага дутуу байна"], ["I want a spoon", "надад халбага хэрэгтэй"], ["the spoon is dirty", "халбага бохир байна"]], 0],
      ["“I prefer tea to coffee” is…", "“Би кофеноос цайг илүүд үздэг” бол…", ["Je préfère le thé au café.", "Je préfère le café au thé.", "Je préfère du thé que café."], 0],
    ],
  ),
  FL(
    "fa2-recipes-and-the-imperative",
    ["Recipes and the imperative", "Жор ба захирах хэлбэр"],
    ["Coupez, mélangez, faites cuire: give instructions and follow a recipe.", "Coupez, mélangez, faites cuire: заавар өгөх, жорыг дагах."],
    15,
    [
      T(
        "The imperative",
        "Захирах хэлбэр",
        "The imperative gives orders, advice and instructions. Take the present tense of tu, nous or vous and drop the pronoun:\n• tu: Mange ! (-er verbs lose the -s: tu manges → mange) Finis ! Prends !\n• nous: Mangeons ! (Let's eat!)\n• vous: Mangez ! Prenez ! Faites !\nIrregular: être → sois, soyez; avoir → aie, ayez; aller → va, allez.\nNegative: Ne mange pas ! Ne touchez pas !\nRecipes use the vous form or the infinitive: Éplucher les pommes de terre.",
        "Захирах хэлбэр тушаал, зөвлөгөө, заавар өгдөг. tu, nous эсвэл vous-ийн одоо цагийг аваад төлөөний үгийг хая:\n• tu: Mange ! (-er үйл үг -s-ээ гээнэ: tu manges → mange) Finis ! Prends !\n• nous: Mangeons ! (Идэцгээе!)\n• vous: Mangez ! Prenez ! Faites !\нДүрмийн бус: être → sois, soyez; avoir → aie, ayez; aller → va, allez.\нҮгүйсгэл: Ne mange pas ! (Бүү ид!) Ne touchez pas ! (Бүү хүр!)\нЖорд vous хэлбэр эсвэл тодорхойгүй хэлбэр хэрэглэнэ: Éplucher les pommes de terre. (Төмсөө хальслах.)",
      ),
      T(
        "Crêpes for four",
        "Дөрвөн хүний бин",
        "Ingrédients : 250 g de farine, 4 œufs, un demi-litre de lait, une pincée de sel, 2 cuillères à soupe de sucre, 50 g de beurre fondu.\n1. Mettez la farine dans un saladier et faites un puits.\n2. Ajoutez les œufs, le sel et le sucre.\n3. Versez le lait petit à petit et mélangez bien.\n4. Ajoutez le beurre fondu. Laissez reposer une heure.\n5. Faites cuire les crêpes dans une poêle chaude, une minute de chaque côté.\nBon appétit !",
        "Орц: 250 г гурил, 4 өндөг, хагас литр сүү, чимх давс, 2 хоолны халбага элсэн чихэр, 50 г хайлуулсан цөцгийн тос.\n1. Гурилаа саванд хийгээд голд нь хонхор гарга.\n2. Өндөг, давс, элсэн чихрээ нэм.\n3. Сүүгээ бага багаар хийж сайтар холь.\n4. Хайлуулсан тосоо нэм. Нэг цаг тавь.\n5. Халуун хайруулын тавган дээр биныг тал тус бүрийг нэг минут шарж болго.\нСайхан хооллоорой!",
      ),
    ],
    [
      ["la farine", "ла фарин", "flour", "гурил"],
      ["le beurre", "лө бөр", "butter", "цөцгийн тос"],
      ["mélanger", "мэланжэ", "to mix", "холих"],
      ["ajouter", "ажутэ", "to add", "нэмэх"],
      ["faire cuire", "фэр кюир", "to cook", "болгох, чанах, шарах"],
      ["la poêle", "ла пуаль", "frying pan", "хайруулын таваг"],
    ],
    [
      ["Mélangez bien la farine et les œufs.", "мэланжэ бьен ла фарин э лэ зө", "Mix the flour and eggs well.", "Гурил, өндгөө сайн холь."],
      ["Ne touche pas, c'est chaud !", "нө туш па, сэ шо", "Don't touch, it's hot!", "Бүү хүр, халуун байна!"],
      ["Allons au marché ce matin !", "алон зо маршэ сө матэн", "Let's go to the market this morning!", "Өнөө өглөө зах руу явцгаая!"],
    ],
    [
      ["The tu imperative of “manger” is…", "“manger”-ийн tu захирах хэлбэр…", ["Mange !", "Manges !", "Mangez-tu !"], 0],
      ["“Let's go!” is…", "“Явцгаая!” бол…", ["Allons-y !", "Allez-y nous !", "Va !"], 0],
      ["The vous imperative of “faire” is…", "“faire”-ийн vous захирах хэлбэр…", ["Faites !", "Faisez !", "Fais !"], 0],
      ["In the recipe, how long does the batter rest?", "Жорд зуурмагийг хэр удаан тавьдаг вэ?", [["one hour", "нэг цаг"], ["one minute", "нэг минут"], ["one day", "нэг өдөр"]], 0],
    ],
  ),
  FL(
    "fa2-reading-restaurant-review",
    ["Reading: a restaurant review", "Уншлага: рестораны шүүмж"],
    ["Read an online review and decide: would you go?", "Онлайн шүүмж уншаад шийд: та очих уу?"],
    15,
    [
      T(
        "Avis : Chez Mamie Rose ★★★★☆",
        "Сэтгэгдэл: «Эмээ Роузынд» ★★★★☆",
        "Nous avons dîné Chez Mamie Rose vendredi soir. Le restaurant est petit et chaleureux, avec des photos anciennes sur les murs. Il vaut mieux réserver : il y a seulement douze tables. Comme entrée, j'ai pris une soupe à l'oignon, très bonne. Mon mari a choisi les escargots : il les a adorés ! Ensuite, nous avons partagé un bœuf bourguignon, tendre et savoureux. Le seul problème : le service était un peu lent, nous avons attendu trente minutes pour le plat. Mais le serveur s'est excusé et il nous a offert le café. Le dessert, une tarte Tatin maison, était parfait. Prix : 32 € par personne avec le vin. Nous allons revenir !",
        "Бид Баасан гарагийн орой «Эмээ Роузынд» оройн хоол идсэн. Ресторан жижиг, дотно, хананд хуучин гэрэл зургууд бий. Урьдчилан захиалсан нь дээр: ердөө арван хоёр ширээтэй. Зуушинд би сонгины шөл авсан, маш амттай. Нөхөр маань эмгэн хумс сонгосон: тэр их таалагдсан! Дараа нь бид бёф бургиньон хуваалцсан, зөөлөн, амттай. Ганц асуудал: үйлчилгээ жаахан удаан байсан, үндсэн хоолыг гучин минут хүлээсэн. Гэхдээ зөөгч уучлал гуйж, бидэнд кофе дайлсан. Амттан — гэрийн тарт Татен — төгс байсан. Үнэ: нэг хүнд 32 € дарсны хамт. Бид дахин ирнэ!",
      ),
    ],
    [
      ["l'avis (m)", "лави", "review, opinion", "сэтгэгдэл, санал"],
      ["chaleureux / chaleureuse", "шалөрө / шалөрөз", "warm, friendly", "дотно, найрсаг"],
      ["il vaut mieux", "иль во мьө", "it's better to", "…нь дээр"],
      ["partager", "партажэ", "to share", "хуваалцах"],
      ["lent(e)", "лан / лант", "slow", "удаан"],
      ["offrir", "офрир", "to offer, to give for free", "дайлах, бэлэглэх"],
    ],
    [
      ["Il vaut mieux réserver le week-end.", "иль во мьө рэзэрвэ лө викэнд", "It's better to book at weekends.", "Амралтын өдрүүдэд урьдчилан захиалсан нь дээр."],
      ["Le serveur nous a offert le café.", "лө сэрвөр ну за офэр лө кафэ", "The waiter gave us the coffee on the house.", "Зөөгч бидэнд кофе дайлсан."],
      ["Nous avons partagé un dessert.", "ну завон партажэ эн дэсэр", "We shared a dessert.", "Бид нэг амттан хуваалцсан."],
    ],
    [
      ["Why is it better to book?", "Яагаад урьдчилан захиалсан нь дээр вэ?", [["there are only twelve tables", "ердөө арван хоёр ширээтэй"], ["it's very expensive", "маш үнэтэй"], ["it's closed on Fridays", "Баасан гарагт хаалттай"]], 0],
      ["What was the problem?", "Ямар асуудал гарсан бэ?", [["the service was slow", "үйлчилгээ удаан байсан"], ["the food was cold", "хоол хүйтэн байсан"], ["the bill was wrong", "тооцоо буруу байсан"]], 0],
      ["What did the waiter do?", "Зөөгч юу хийсэн бэ?", [["he apologised and offered the coffee", "уучлал гуйж, кофе дайлсан"], ["he gave a discount on the wine", "дарсанд хөнгөлөлт үзүүлсэн"], ["nothing", "юу ч хийгээгүй"]], 0],
      ["“il les a adorés” — what does “les” refer to?", "“il les a adorés” — “les” юуг заасан бэ?", [["the snails", "эмгэн хумсыг"], ["the photos", "зургуудыг"], ["the tables", "ширээнүүдийг"]], 0],
    ],
  ),
];

const m6 = [
  FL(
    "fa2-describing-people",
    ["Describing people: looks and character", "Хүнийг тодорхойлох: гадаад төрх, зан чанар"],
    ["Il est grand, elle a les yeux marron, il est drôle et généreux.", "Il est grand, elle a les yeux marron, il est drôle et généreux."],
    14,
    [
      T(
        "Appearance",
        "Гадаад төрх",
        "Use être for height and build: Il est grand / petit / mince (slim) / costaud (stocky). Elle est jeune / âgée.\nUse avoir for hair and eyes — and note the article les: Elle a les cheveux longs / courts / bruns / blonds / frisés (curly). Il a les yeux bleus / marron / noirs. Il a une barbe (a beard), des lunettes (glasses).\nIl ressemble à son père. — He looks like his father.",
        "Өндөр, бие галбирт être хэрэглэнэ: Il est grand / petit / mince (туранхай) / costaud (бамбагар). Elle est jeune / âgée (залуу / өндөр настай).\нҮс, нүдэнд avoir хэрэглэнэ — les тийн үгийг анхаар: Elle a les cheveux longs / courts / bruns / blonds / frisés (урт / богино / бор / шар / буржгар үстэй). Il a les yeux bleus / marron / noirs. Il a une barbe (сахалтай), des lunettes (нүдний шилтэй).\nIl ressemble à son père. — Тэр аавтайгаа адилхан.",
      ),
      T(
        "Character",
        "Зан чанар",
        "gentil(le) (kind), sympa (nice, friendly), drôle (funny), sérieux / sérieuse, timide (shy), bavard(e) (talkative), calme, généreux / généreuse, travailleur / travailleuse (hard-working), paresseux / paresseuse (lazy), têtu(e) (stubborn), patient(e).\nNote the -eux → -euse and -eur → -euse patterns.",
        "gentil(le) (эелдэг, сайхан сэтгэлтэй), sympa (найрсаг), drôle (хөгжилтэй), sérieux / sérieuse (нухацтай), timide (ичимхий), bavard(e) (яриа ихтэй), calme (тайван), généreux / généreuse (өгөөмөр), travailleur / travailleuse (хөдөлмөрч), paresseux / paresseuse (залхуу), têtu(e) (зөрүүд), patient(e) (тэвчээртэй).\n-eux → -euse, -eur → -euse хэв загварыг анхаар.",
      ),
    ],
    [
      ["les cheveux (m pl)", "лэ шөвө", "hair", "үс"],
      ["les yeux (m pl)", "лэ зьө", "eyes", "нүд"],
      ["mince", "мэнс", "slim", "туранхай, гуалиг"],
      ["gentil / gentille", "жанти / жантий", "kind", "эелдэг, сайхан сэтгэлтэй"],
      ["drôle", "дроль", "funny", "хөгжилтэй"],
      ["ressembler à", "рөсамблэ а", "to look like", "…-тэй адилхан байх"],
    ],
    [
      ["Ma sœur a les cheveux longs et les yeux noirs.", "ма сөр а лэ шөвө лон э лэ зьө нуар", "My sister has long hair and black eyes.", "Эгч маань урт үстэй, хар нүдтэй."],
      ["Il est très sympa, mais un peu timide.", "иль э трэ сэнпа, мэ зэн пө тимид", "He's very nice, but a bit shy.", "Тэр их найрсаг, гэхдээ жаахан ичимхий."],
      ["Tu ressembles beaucoup à ta mère.", "тү рөсамбль боку а та мэр", "You look a lot like your mother.", "Чи ээжтэйгээ их адилхан."],
    ],
    [
      ["“She has blue eyes” is…", "“Тэр цэнхэр нүдтэй” бол…", ["Elle a les yeux bleus.", "Elle est les yeux bleus.", "Elle a des bleus yeux."], 0],
      ["The feminine of “généreux” is…", "“généreux”-ийн эм хүйс…", ["généreuse", "généreuxe", "générelle"], 0],
      ["“bavard” means…", "“bavard” гэдэг нь…", [["talkative", "яриа ихтэй"], ["lazy", "залхуу"], ["shy", "ичимхий"]], 0],
      ["“He looks like his father” is…", "“Тэр аавтайгаа адилхан” бол…", ["Il ressemble à son père.", "Il regarde son père.", "Il est comme père son."], 0],
    ],
  ),
  FL(
    "fa2-relationships",
    ["Relationships: friends, couples, getting on", "Харилцаа: найз, хос, эв найртай байх"],
    ["Tomber amoureux, se marier, s'entendre avec, se disputer.", "Tomber amoureux, se marier, s'entendre avec, se disputer."],
    14,
    [
      T(
        "Words for relationships",
        "Харилцааны үгс",
        "un(e) ami(e) (friend), un copain / une copine (friend; also boyfriend / girlfriend), mon petit ami / ma petite amie (my boyfriend / girlfriend), le / la partenaire, le / la fiancé(e), le mari, la femme, l'ex.\nLife events: rencontrer quelqu'un (meet someone), tomber amoureux / amoureuse de (fall in love with), sortir avec (go out with), se fiancer, se marier avec (marry), se pacser (sign a PACS, a civil partnership common in France), se séparer, divorcer.\nGetting on: s'entendre bien / mal avec (get on well / badly with), se disputer (argue), se réconcilier (make up).",
        "un(e) ami(e) (найз), un copain / une copine (найз; мөн хайрт залуу / бүсгүй), mon petit ami / ma petite amie (миний хайрт залуу / бүсгүй), le / la partenaire (хамтрагч), le / la fiancé(e) (сүйт), le mari, la femme, l'ex (хуучин хайрт).\нАмьдралын үйл явдал: rencontrer quelqu'un (хэн нэгэнтэй танилцах), tomber amoureux / amoureuse de (…-д дурлах), sortir avec (…-тэй үерхэх), se fiancer (сүй тавих), se marier avec (гэрлэх), se pacser (Францад түгээмэл иргэний хамтын амьдралын гэрээ PACS байгуулах), se séparer (салах), divorcer (гэр бүл цуцлах).\нХарилцаа: s'entendre bien / mal avec (…-тэй сайн / муу таарах), se disputer (маргалдах), se réconcilier (эвлэрэх).",
      ),
    ],
    [
      ["le petit ami / la petite amie", "лө пөти тами / ла пөтит ами", "boyfriend / girlfriend", "хайрт залуу / бүсгүй"],
      ["tomber amoureux", "томбэ намурө", "to fall in love", "дурлах"],
      ["se marier", "сө марье", "to get married", "гэрлэх"],
      ["s'entendre avec", "сантандр авэк", "to get on with", "…-тэй таарах"],
      ["se disputer", "сө диспүтэ", "to argue", "маргалдах"],
      ["rencontrer", "ранконтрэ", "to meet (for the first time)", "танилцах, уулзах"],
    ],
    [
      ["Ils se sont rencontrés à l'université.", "иль сө сон ранконтрэ а люнивэрситэ", "They met at university.", "Тэд их сургуульд танилцсан."],
      ["Je m'entends très bien avec mes collègues.", "жө мантан трэ бьен авэк мэ колэг", "I get on very well with my colleagues.", "Би хамт олонтойгоо маш сайн таардаг."],
      ["Ils vont se marier l'été prochain.", "иль вон сө марье лэтэ прошэн", "They're going to get married next summer.", "Тэд ирэх зун гэрлэнэ."],
    ],
    [
      ["“se disputer” means…", "“se disputer” гэдэг нь…", [["to argue", "маргалдах"], ["to dance", "бүжиглэх"], ["to marry", "гэрлэх"]], 0],
      ["“They met in Paris” is…", "“Тэд Парист танилцсан” бол…", ["Ils se sont rencontrés à Paris.", "Ils ont rencontré à Paris.", "Ils se rencontrent à Paris hier."], 0],
      ["A PACS is…", "PACS бол…", [["a civil partnership", "иргэний хамтын амьдралын гэрээ"], ["a wedding cake", "хуримын бялуу"], ["a divorce", "гэр бүл цуцлалт"]], 0],
    ],
  ),
  FL(
    "fa2-indirect-object-pronouns",
    ["To him, to them: lui and leur", "Түүнд, тэдэнд: lui ба leur"],
    ["Téléphoner à, parler à, donner à — and the pronouns that replace à + person.", "Téléphoner à, parler à, donner à — à + хүнийг орлох төлөөний үгс."],
    15,
    [
      T(
        "Lui, leur",
        "Lui, leur",
        "Many verbs take à + a person: parler à, téléphoner à, écrire à, donner à, offrir à, demander à, répondre à, dire à, envoyer à.\nThe person is replaced by an indirect object pronoun before the verb:\n• lui = to him or to her: Je téléphone à Marie → Je lui téléphone.\n• leur = to them: J'écris à mes parents → Je leur écris.\n• me, te, nous, vous are the same as for direct objects: Tu me donnes ton numéro ?\nNegative and future as usual: Je ne lui parle pas. Je vais leur envoyer une carte.\nCompare: Je la vois (I see her — voir has no à) but Je lui parle (I speak to her).",
        "Олон үйл үг à + хүн авдаг: parler à (…-тэй ярих), téléphoner à (…-д утасдах), écrire à, donner à, offrir à, demander à, répondre à, dire à, envoyer à.\нХүнийг үйл үгийн өмнөх шууд бус тусагдахууны төлөөний үгээр орлоно:\n• lui = түүнд (эр ч, эм ч): Je téléphone à Marie → Je lui téléphone.\n• leur = тэдэнд: J'écris à mes parents → Je leur écris.\n• me, te, nous, vous нь шууд тусагдахуунтай адил: Tu me donnes ton numéro ? (Дугаараа өгөх үү?)\нҮгүйсгэл, ирээдүй ердийнх шиг: Je ne lui parle pas. Je vais leur envoyer une carte.\нХарьцуул: Je la vois (Би түүнийг харж байна — voir-д à байхгүй) харин Je lui parle (Би түүнтэй ярьж байна).",
      ),
    ],
    [
      ["lui", "люи", "(to) him, (to) her", "түүнд"],
      ["leur", "лөр", "(to) them", "тэдэнд"],
      ["téléphoner à", "тэлэфонэ а", "to phone", "…-д утасдах"],
      ["envoyer", "анвуайе", "to send", "илгээх"],
      ["offrir", "офрир", "to give (a present)", "бэлэглэх"],
      ["demander à", "дөмандэ а", "to ask (someone)", "…-аас асуух"],
    ],
    [
      ["C'est l'anniversaire de Paul : je lui offre un livre.", "сэ ланивэрсэр дө поль : жө люи офр эн ливр", "It's Paul's birthday: I'm giving him a book.", "Полын төрсөн өдөр: би түүнд ном бэлэглэнэ."],
      ["Mes parents ? Je leur téléphone tous les dimanches.", "мэ паран? жө лөр тэлэфон ту лэ диманш", "My parents? I call them every Sunday.", "Эцэг эх маань уу? Би тэдэнд Ням гараг бүр утасддаг."],
      ["Je ne lui ai pas encore répondu.", "жө нө люи э па занкор рэпондү", "I haven't answered him/her yet.", "Би түүнд хараахан хариулаагүй."],
    ],
    [
      ["“Je parle à mon frère” → “Je ___ parle.”", "“Je parle à mon frère” → “Je ___ parle.”", ["lui", "le", "leur"], 0],
      ["“J'écris à mes amis” → “Je ___ écris.”", "“J'écris à mes amis” → “Je ___ écris.”", ["leur", "les", "lui"], 0],
      ["“Je vois Anne” → “Je ___ vois.”", "“Je vois Anne” → “Je ___ vois.”", ["la", "lui", "leur"], 0],
      ["“I'm going to call her” is…", "“Би түүнд утасдана” бол…", ["Je vais lui téléphoner.", "Je lui vais téléphoner.", "Je vais la téléphoner."], 0],
    ],
  ),
  FL(
    "fa2-family-events-and-wishes",
    ["Family events and good wishes", "Гэр бүлийн үйл явдал ба ерөөл"],
    ["Births, weddings, birthdays and funerals: what to say.", "Төрөлт, хурим, төрсөн өдөр, оршуулга: юу хэлэх вэ."],
    13,
    [
      T(
        "What to say when",
        "Хэзээ юу хэлэх вэ",
        "• A birthday: Joyeux anniversaire ! / Bon anniversaire ! The French sing “Joyeux anniversaire” to the tune of Happy Birthday.\n• A birth: Félicitations pour la naissance de votre fille ! (Congratulations on the birth of your daughter!)\n• A wedding (le mariage): Tous mes vœux de bonheur ! (All my wishes for happiness!) In France the civil ceremony at the town hall (la mairie) is the legal one; a religious ceremony is optional.\n• Exams, a new job: Félicitations ! Bravo ! Bonne chance ! (Good luck!)\n• Illness: Bon rétablissement ! (Get well soon!)\n• A death: Toutes mes condoléances. / Je suis de tout cœur avec vous.",
        "• Төрсөн өдөр: Joyeux anniversaire ! / Bon anniversaire ! Францчууд «Joyeux anniversaire»-г Happy Birthday-гийн аяаар дуулдаг.\n• Төрөлт: Félicitations pour la naissance de votre fille ! (Охинтой болсонд тань баяр хүргэе!)\n• Хурим (le mariage): Tous mes vœux de bonheur ! (Аз жаргал ерөөе!) Францад хотын захиргаанд (la mairie) болох иргэний ёслол хууль ёсных; шашны ёслол сайн дурын.\n• Шалгалт, шинэ ажил: Félicitations ! Bravo ! Bonne chance ! (Амжилт хүсье!)\n• Өвчин: Bon rétablissement ! (Хурдан эдгээрэй!)\n• Нас баралт: Toutes mes condoléances. (Эмгэнэл илэрхийлье.) / Je suis de tout cœur avec vous. (Би бүх зүрхээрээ тантай хамт байна.)",
      ),
      N(
        "Mongolian customs such as offering a khadag have no direct French equivalent; in France a card (une carte) with a few warm words is the usual gesture.",
        "Хадаг барих зэрэг монгол заншил Францад шууд дүйцэхгүй; Францад хэдэн дулаан үгтэй ил захидал (une carte) өгөх нь түгээмэл.",
      ),
    ],
    [
      ["Félicitations !", "фэлиситасьон", "Congratulations!", "Баяр хүргэе!"],
      ["la naissance", "ла нэсанс", "birth", "төрөлт"],
      ["le mariage", "лө марьяж", "wedding; marriage", "хурим; гэрлэлт"],
      ["la mairie", "ла мэри", "town hall", "хотын захиргаа"],
      ["Bonne chance !", "бон шанс", "Good luck!", "Амжилт хүсье!"],
      ["les condoléances (f pl)", "лэ кондолэанс", "condolences", "эмгэнэл"],
    ],
    [
      ["Félicitations pour ton nouveau travail !", "фэлиситасьон пур тон нуво травай", "Congratulations on your new job!", "Шинэ ажилд орсонд чинь баяр хүргэе!"],
      ["Ils se sont mariés à la mairie de Nantes.", "иль сө сон марье а ла мэри дө нант", "They got married at Nantes town hall.", "Тэд Нантын хотын захиргаанд гэрлэсэн."],
      ["Bon rétablissement, à bientôt !", "бон рэтаблисман, а бьенто", "Get well soon, see you soon!", "Хурдан эдгээрэй, удахгүй уулзъя!"],
    ],
    [
      ["To someone who is ill you say…", "Өвчтэй хүнд…", ["Bon rétablissement !", "Bon anniversaire !", "Bon appétit !"], 0],
      ["In France the legal wedding ceremony takes place…", "Францад хууль ёсны хуримын ёслол… болдог", [["at the town hall", "хотын захиргаанд"], ["in a restaurant", "ресторанд"], ["at home", "гэртээ"]], 0],
      ["“Toutes mes condoléances” is said…", "“Toutes mes condoléances”-г… хэлнэ", [["after a death", "нас баралтын дараа"], ["at a birthday", "төрсөн өдөрт"], ["before an exam", "шалгалтын өмнө"]], 0],
    ],
  ),
  FL(
    "fa2-conversation-my-family",
    ["Conversation: talking about your family", "Яриа: гэр бүлийнхээ тухай ярих"],
    ["Listen to Enkhjin and Julie comparing their families.", "Энхжин, Жюли хоёр гэр бүлээ харьцуулж буйг сонс."],
    15,
    [
      T(
        "Deux familles",
        "Хоёр гэр бүл",
        "Julie : Tu as une grande famille, Enkhjin ?\nEnkhjin : Oui, assez grande ! J'ai deux frères et une sœur. Et mes grands-parents habitent avec mes parents, à Erdenet.\nJulie : Tes grands-parents habitent avec vous ? En France, c'est assez rare.\nEnkhjin : En Mongolie, c'est normal. Ma grand-mère s'occupe de mes petits cousins et elle fait les meilleurs buuz du monde !\nJulie : Moi, je suis fille unique. Mes parents sont divorcés : je vis avec ma mère et son compagnon, et je vois mon père un week-end sur deux.\nEnkhjin : Tu t'entends bien avec le compagnon de ta mère ?\nJulie : Oui, il est très drôle. Et tes frères, ils sont comment ?\nEnkhjin : L'aîné est sérieux et travailleur, il est médecin. Le cadet est bavard et un peu paresseux… mais très gentil !",
        "Жюли: Чи том гэр бүлтэй юу, Энхжин?\нЭнхжин: Тийм, нилээд том! Би хоёр эрэгтэй, нэг эмэгтэй ах дүүтэй. Өвөө эмээ маань эцэг эхтэйгээ Эрдэнэтэд хамт амьдардаг.\нЖюли: Өвөө эмээ чинь та нартай хамт амьдардаг юм уу? Францад энэ нэлээд ховор.\нЭнхжин: Монголд хэвийн зүйл. Эмээ маань бяцхан үеэлүүдээ харж, дэлхийн хамгийн амттай буузыг хийдэг!\нЖюли: Би ганц охин. Эцэг эх маань салсан: би ээж болон түүний хамтрагчтай амьдардаг, аавтайгаа хоёр долоо хоног тутмын амралтын өдрүүдэд уулздаг.\нЭнхжин: Чи ээжийнхээ хамтрагчтай сайн таардаг уу?\нЖюли: Тийм, тэр их хөгжилтэй. Харин ах дүүс чинь ямар хүмүүс вэ?\нЭнхжин: Ах маань нухацтай, хөдөлмөрч, эмч хүн. Дүү маань яриа ихтэй, жаахан залхуу… гэхдээ их сайхан сэтгэлтэй!",
      ),
    ],
    [
      ["fille unique / fils unique", "фий үник / фис үник", "only child (f / m)", "ганц охин / хүү"],
      ["s'occuper de", "сокүпэ дө", "to look after", "асрах, анхаарах"],
      ["le compagnon / la compagne", "лө компаньон / ла компань", "partner", "хамтрагч"],
      ["un week-end sur deux", "эн викэнд сүр дө", "every other weekend", "хоёр долоо хоног тутмын амралтын өдөр"],
      ["l'aîné(e)", "лэнэ", "the eldest", "ууган, хамгийн том"],
      ["le cadet / la cadette", "лө кадэ / ла кадэт", "the younger one", "бага нь, дүү"],
    ],
    [
      ["Mes grands-parents habitent avec nous.", "мэ гран-паран абит авэк ну", "My grandparents live with us.", "Өвөө эмээ маань бидэнтэй хамт амьдардаг."],
      ["Je suis fille unique.", "жө сүи фий үник", "I'm an only child (f).", "Би ганц охин."],
      ["L'aîné est médecin.", "лэнэ э мэдсэн", "The eldest is a doctor.", "Ахмад нь эмч."],
    ],
    [
      ["Where do Enkhjin's grandparents live?", "Энхжингийн өвөө эмээ хаана амьдардаг вэ?", [["with her parents in Erdenet", "Эрдэнэтэд эцэг эхтэй нь хамт"], ["in Paris", "Парист"], ["alone in the countryside", "хөдөө ганцаараа"]], 0],
      ["How often does Julie see her father?", "Жюли аавтайгаа хэр олон уулздаг вэ?", [["every other weekend", "хоёр долоо хоног тутмын амралтаар"], ["every day", "өдөр бүр"], ["never", "хэзээ ч"]], 0],
      ["What is Enkhjin's eldest brother like?", "Энхжингийн ах ямар хүн бэ?", [["serious and hard-working", "нухацтай, хөдөлмөрч"], ["talkative and lazy", "яриа ихтэй, залхуу"], ["shy", "ичимхий"]], 0],
      ["“fille unique” means…", "“fille unique” гэдэг нь…", [["an only child (girl)", "ганц охин"], ["a unique girl", "өвөрмөц охин"], ["the eldest girl", "ууган охин"]], 0],
    ],
  ),
];

export const frenchA2Part3: Module[] = [
  mod(5, "restaurants-and-food", ["Restaurants and food", "Ресторан ба хоол"], ["Booking and ordering, the pronoun en, complaints and recipes.", "Захиалга, en төлөөний үг, гомдол, жор."], m5),
  mod(6, "family-and-relationships", ["Family and relationships", "Гэр бүл ба харилцаа"], ["Describing people, relationships, lui and leur, family events.", "Хүнийг тодорхойлох, харилцаа, lui ба leur, гэр бүлийн үйл явдал."], m6),
];

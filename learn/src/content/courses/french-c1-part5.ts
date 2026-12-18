import type { Module } from "../types";
import { FL, mod, N, T } from "./french-common";

/* French — Advanced C1, modules 9–10 (society and ideas; review and assessment). For Mongolian speakers. To be checked by a French teacher. */

const m9 = [
  FL(
    "fc1-laicite",
    ["La laïcité", "Лаисите — шашин ба төрийн тусгаарлал"],
    ["The French principle of secularism: history, law and debates.", "Францын шашингүй байдлын зарчим: түүх, хууль, маргаан."],
    16,
    [
      T(
        "Une notion très française",
        "Маш франц ойлголт",
        "La laïcité is the separation of religions and the State, set by the law of 9 December 1905. Its three pillars: freedom of conscience, separation of public institutions and religious organisations, and equality of all citizens whatever their beliefs.\nThe State is neutral: it recognises, pays and subsidises no religion (except in Alsace-Moselle, which kept the older Concordat regime). Civil servants must be neutral; ordinary citizens are free to express their faith in public space, within the law.\nDebated questions: religious symbols at school (a 2004 law bans conspicuous signs in state schools), public holidays of Christian origin, school canteen menus. Words to know: laïque, la neutralité, le culte, l'espace public, le communautarisme, le vivre-ensemble.",
        "La laïcité бол 1905 оны 12-р сарын 9-ний хуулиар тогтоосон шашин ба төрийн тусгаарлал. Гурван тулгуур: ухамсрын эрх чөлөө, төрийн байгууллага ба шашны байгууллагын тусгаарлал, итгэл үнэмшлээс үл хамааран бүх иргэний тэгш эрх.\нТөр саармаг: ямар ч шашныг хүлээн зөвшөөрдөггүй, цалинждаггүй, санхүүжүүлдэггүй (Конкордатын хуучин дэглэмээ хадгалсан Эльзас-Мозелийг эс тооцвол). Төрийн албан хаагчид саармаг байх ёстой; энгийн иргэд хуулийн хүрээнд нийтийн орон зайд итгэл үнэмшлээ илэрхийлэх эрхтэй.\нМаргаантай асуудал: сургууль дахь шашны бэлгэ тэмдэг (2004 оны хууль улсын сургуульд илэрхий тэмдгийг хориглосон), Христийн гаралтай нийтийн амралтын өдрүүд, сургуулийн хоолны цэс. Мэдэх үгс: laïque (шашингүй), la neutralité (саармаг байдал), le culte (шүтлэг), l'espace public (нийтийн орон зай), le communautarisme (бүлэглэл), le vivre-ensemble (хамтдаа амьдрах).",
      ),
    ],
    [
      ["la laïcité", "ла лаиситэ", "secularism (French model)", "шашин ба төрийн тусгаарлал"],
      ["laïque", "лаик", "secular", "шашингүй"],
      ["la neutralité", "ла нөтралитэ", "neutrality", "саармаг байдал"],
      ["le culte", "лө кюльт", "worship, religion", "шүтлэг"],
      ["la liberté de conscience", "ла либэртэ дө консьянс", "freedom of conscience", "ухамсрын эрх чөлөө"],
      ["le vivre-ensemble", "лө вивр-ансамбль", "living together", "хамтдаа амьдрах"],
    ],
    [
      ["La République ne reconnaît, ne salarie ni ne subventionne aucun culte.", "ла рэпюблик нө рөконэ, нө салари ни нө сюбвансьон окэн кюльт", "The Republic neither recognises, pays nor subsidises any religion.", "Бүгд Найрамдах Улс ямар ч шүтлэгийг хүлээн зөвшөөрдөггүй, цалинждаггүй, санхүүжүүлдэггүй."],
      ["Les fonctionnaires sont tenus à la neutralité.", "лэ фонксьонэр сон төню а ла нөтралитэ", "Civil servants are bound to neutrality.", "Төрийн албан хаагчид саармаг байх үүрэгтэй."],
      ["La laïcité garantit la liberté de conscience.", "ла лаиситэ гарантэ ла либэртэ дө консьянс", "Secularism guarantees freedom of conscience.", "Лаисите ухамсрын эрх чөлөөг баталгаажуулдаг."],
    ],
    [
      ["The founding law of French laïcité dates from…", "Францын лаиситегийн үндсэн хууль… онд гарсан", ["1905", "1789", "1958"], 0],
      ["Who must remain neutral?", "Хэн саармаг байх ёстой вэ?", [["civil servants", "төрийн албан хаагчид"], ["all citizens in the street", "гудамжинд байгаа бүх иргэн"], ["tourists", "жуулчид"]], 0],
      ["Which region kept the Concordat regime?", "Аль бүс нутаг Конкордатын дэглэмээ хадгалсан бэ?", ["Alsace-Moselle", "Bretagne", "Provence"], 0],
    ],
  ),
  FL(
    "fc1-francophonie-and-language-policy",
    ["La francophonie and language policy", "Франкофони ба хэлний бодлого"],
    ["French in the world, the Toubon law and the guardians of the language.", "Дэлхий дэх франц хэл, Тубоны хууль ба хэлний хамгаалагчид."],
    16,
    [
      T(
        "Le français dans le monde",
        "Дэлхий дэх франц хэл",
        "About 320 million people speak French; most of them now live in Africa. The Organisation internationale de la Francophonie (OIF) brings together around 90 states and governments (members and observers).\nIn France, language is a political matter: Article 2 of the Constitution says « La langue de la République est le français ». The loi Toubon (1994) makes French compulsory in work contracts, advertising, product instructions and public services. Official commissions propose French terms for new technologies: courriel (email), mot-dièse (hashtag), divulgâcher (to spoil a plot, from Quebec).\nRegional languages (breton, occitan, alsacien, basque, corse…) were long discouraged; today they are taught in some schools. In Quebec, the Charte de la langue française (loi 101) strongly protects French.\nThe word « francophonie » itself was coined in 1880 by the geographer Onésime Reclus.",
        "320 орчим сая хүн франц хэлээр ярьдаг; тэдний ихэнх нь одоо Африкт амьдардаг. Франкофонийн олон улсын байгууллага (OIF) 90 орчим улс, засгийн газрыг (гишүүн ба ажиглагч) нэгтгэдэг.\нФранцад хэл бол улс төрийн асуудал: Үндсэн хуулийн 2-р зүйлд « Бүгд Найрамдах Улсын хэл бол франц хэл » гэжээ. Тубоны хууль (1994) хөдөлмөрийн гэрээ, сурталчилгаа, бүтээгдэхүүний заавар, төрийн үйлчилгээнд франц хэлийг заавал хэрэглэхийг шаарддаг. Албан ёсны комиссууд шинэ технологийн франц нэр томьёо санал болгодог: courriel (имэйл), mot-dièse (хаштаг), divulgâcher (зохиолын агуулгыг задлах, Квебекээс).\нБүс нутгийн хэлүүдийг (бретон, окситан, эльзас, баск, корсик…) удаан хугацаанд хавчиж байсан; өнөөдөр зарим сургуульд заадаг. Квебект Франц хэлний дүрэм (101-р хууль) франц хэлийг хүчтэй хамгаалдаг.\n« Francophonie » гэдэг үгийг 1880 онд газарзүйч Онезим Реклю зохиожээ.",
      ),
    ],
    [
      ["la francophonie", "ла франкофони", "the French-speaking world", "франц хэлтэн ертөнц"],
      ["francophone", "франкофон", "French-speaking", "франц хэлтэй"],
      ["la langue régionale", "ла ланг рэжьональ", "regional language", "бүс нутгийн хэл"],
      ["le courriel", "лө курьель", "email (official term)", "имэйл"],
      ["l'anglicisme (m)", "ланглисисм", "anglicism", "англи хэлний нөлөөтэй үг"],
      ["obligatoire", "облигатуар", "compulsory", "заавал"],
    ],
    [
      ["La langue de la République est le français.", "ла ланг дө ла рэпюблик э лө франсэ", "The language of the Republic is French.", "Бүгд Найрамдах Улсын хэл бол франц хэл."],
      ["La majorité des francophones vit en Afrique.", "ла мажоритэ дэ франкофон ви ан нафрик", "Most French speakers live in Africa.", "Франц хэлтнүүдийн ихэнх нь Африкт амьдардаг."],
      ["Au Québec, on dit « divulgâcher » plutôt que « spoiler ».", "о кэбэк, он ди дивюльгашэ плюто кө споалэ", "In Quebec they say “divulgâcher” rather than “spoiler”.", "Квебект «spoiler» биш «divulgâcher» гэдэг."],
    ],
    [
      ["Where do most French speakers live today?", "Өнөөдөр франц хэлтнүүдийн ихэнх нь хаана амьдардаг вэ?", [["in Africa", "Африкт"], ["in France", "Францад"], ["in Canada", "Канадад"]], 0],
      ["The loi Toubon (1994)…", "Тубоны хууль (1994)…", [["makes French compulsory in contracts, advertising and public services", "гэрээ, сурталчилгаа, төрийн үйлчилгээнд франц хэлийг заавал болгосон"], ["bans English in private conversation", "хувийн ярианд англи хэлийг хориглосон"], ["created the Académie française", "Францын академийг байгуулсан"]], 0],
      ["The official French term for “email” is…", "“Email”-ийн албан ёсны франц нэр томьёо…", ["courriel", "mél-poste", "lettre-web"], 0],
    ],
  ),
  FL(
    "fc1-french-political-system",
    ["The French political system", "Францын улс төрийн тогтолцоо"],
    ["The Fifth Republic, its institutions and the vocabulary of politics.", "Тав дахь Бүгд Найрамдах Улс, түүний байгууллагууд ба улс төрийн үгсийн сан."],
    16,
    [
      T(
        "La Ve République",
        "Тав дахь Бүгд Найрамдах Улс",
        "The current Constitution dates from 1958 (Charles de Gaulle). It is often called semi-presidential:\n• Le président de la République: elected by direct universal suffrage for five years (le quinquennat), appoints the Prime Minister, can dissolve the Assemblée nationale, leads foreign policy and the army.\n• Le Premier ministre and le gouvernement: run national policy; responsible to Parliament.\n• Le Parlement: l'Assemblée nationale (577 députés, elected directly) and le Sénat (348 sénateurs, elected indirectly). The Assembly can overthrow the government by a motion de censure.\n• Le Conseil constitutionnel checks that laws respect the Constitution.\nKey vocabulary: la cohabitation (president and PM from opposing camps), un projet de loi (government bill) vs une proposition de loi (MPs' bill), l'article 49.3 (passing a bill without a vote, unless a censure motion succeeds), le scrutin à deux tours (two-round vote).",
        "Одоогийн Үндсэн хууль 1958 оных (Шарль де Голль). Үүнийг ихэвчлэн хагас ерөнхийлөгчийн засаглал гэдэг:\n• Le président de la République: шууд бүх нийтийн сонгуулиар таван жилээр (le quinquennat) сонгогдож, Ерөнхий сайдыг томилж, Үндэсний ассамблейг тарааж чадах, гадаад бодлого, армийг удирддаг.\n• Le Premier ministre ба le gouvernement: үндэсний бодлогыг хэрэгжүүлдэг; парламентын өмнө хариуцлагатай.\n• Le Parlement: l'Assemblée nationale (577 депутат, шууд сонгогддог) ба le Sénat (348 сенатор, шууд бусаар сонгогддог). Ассамблей motion de censure (итгэл үзүүлэхгүй байх санал)-аар засгийн газрыг огцруулж чадна.\n• Le Conseil constitutionnel хуулиуд Үндсэн хуульд нийцэж буйг хянадаг.\нГол үгс: la cohabitation (ерөнхийлөгч, Ерөнхий сайд эсрэг лагерийнх), un projet de loi (засгийн газрын хуулийн төсөл) ба une proposition de loi (депутатуудын хуулийн санал), l'article 49.3 (итгэл үзүүлэхгүй байх санал амжилтгүй бол хуулийг санал хураалтгүй батлах), le scrutin à deux tours (хоёр шатны сонгууль).",
      ),
    ],
    [
      ["le quinquennat", "лө кэнкэна", "five-year term", "таван жилийн бүрэн эрх"],
      ["le député", "лө дэпютэ", "member of the National Assembly", "депутат"],
      ["la motion de censure", "ла мосьон дө сансюр", "censure (no-confidence) motion", "итгэл үзүүлэхгүй байх санал"],
      ["la cohabitation", "ла коабитасьон", "cohabitation", "хамтын засаглал"],
      ["le projet de loi", "лө прожэ дө луа", "government bill", "хуулийн төсөл"],
      ["le scrutin", "лө скрютэн", "ballot, vote", "сонгууль, санал хураалт"],
    ],
    [
      ["Le président est élu au suffrage universel direct.", "лө прэзидан э тэлю о сюфраж юнивэрсэль дирэкт", "The president is elected by direct universal suffrage.", "Ерөнхийлөгчийг шууд бүх нийтийн сонгуулиар сонгодог."],
      ["Le gouvernement a engagé sa responsabilité avec le 49.3.", "лө гувэрнөман а ангажэ са рэспонсабилитэ авэк лө каран-нөф труа", "The government staked its responsibility using 49.3.", "Засгийн газар 49.3-ыг ашиглан хариуцлагаа тавьсан."],
      ["La motion de censure a été rejetée.", "ла мосьон дө сансюр а этэ рөжөтэ", "The censure motion was rejected.", "Итгэл үзүүлэхгүй байх санал унасан."],
    ],
    [
      ["How long is the French president's term?", "Францын ерөнхийлөгчийн бүрэн эрхийн хугацаа хэд вэ?", [["five years", "таван жил"], ["seven years", "долоон жил"], ["four years", "дөрвөн жил"]], 0],
      ["“La cohabitation” means…", "“La cohabitation” гэдэг нь…", [["president and PM from opposing camps", "ерөнхийлөгч, Ерөнхий сайд эсрэг лагерийнх"], ["two parties merging", "хоёр нам нэгдэх"], ["living with flatmates", "хамт байрлагчтай амьдрах"]], 0],
      ["Which body checks that laws respect the Constitution?", "Аль байгууллага хууль Үндсэн хуульд нийцэж буйг хянадаг вэ?", ["le Conseil constitutionnel", "le Sénat", "la Cour des comptes"], 0],
    ],
  ),
  FL(
    "fc1-work-and-social-model",
    ["Work and the French social model", "Хөдөлмөр ба Францын нийгмийн загвар"],
    ["Social security, strikes, the 35-hour week and pension debates.", "Нийгмийн даатгал, ажил хаялт, 35 цагийн долоо хоног, тэтгэврийн маргаан."],
    16,
    [
      T(
        "Le modèle social français",
        "Францын нийгмийн загвар",
        "Created in 1945, la Sécurité sociale (« la Sécu ») covers health, family, pensions and workplace accidents, financed mainly by social contributions (les cotisations) on salaries. The French speak of l'État-providence (welfare state) and are attached to les acquis sociaux (social gains).\nThe legal working week is 35 hours (lois Aubry, 2000); extra hours are heures supplémentaires. Employees have five weeks of paid holidays (congés payés, first two weeks won in 1936 under the Front populaire).\nUnions (les syndicats: CGT, CFDT, FO…) are few in members but influential; la grève and la manifestation are common forms of protest. Major debates: raising the retirement age (l'âge de départ à la retraite), unemployment insurance (l'assurance chômage), le télétravail.\nUseful: le dialogue social, les partenaires sociaux, un préavis de grève, un mouvement social, réformer / la réforme.",
        "1945 онд байгуулагдсан la Sécurité sociale (« la Sécu ») эрүүл мэнд, гэр бүл, тэтгэвэр, үйлдвэрлэлийн осолыг хамардаг бөгөөд гол төлөв цалингийн нийгмийн шимтгэлээр (les cotisations) санхүүждэг. Францчууд l'État-providence (халамжийн төр)-ийн тухай ярьж, les acquis sociaux (нийгмийн ололт)-доо үнэнч байдаг.\нХуулиар тогтоосон ажлын долоо хоног 35 цаг (Обригийн хуулиуд, 2000); илүү цаг нь heures supplémentaires. Ажилчид таван долоо хоногийн цалинтай амралттай (congés payés, эхний хоёр долоо хоногийг 1936 онд Ардын фронтын үед ялж авсан).\нҮйлдвэрчний эвлэлүүд (les syndicats: CGT, CFDT, FO…) гишүүн цөөнтэй боловч нөлөөтэй; la grève (ажил хаялт) ба la manifestation (жагсаал) нь эсэргүүцлийн түгээмэл хэлбэр. Томоохон маргаан: тэтгэвэрт гарах насыг нэмэх (l'âge de départ à la retraite), ажилгүйдлийн даатгал (l'assurance chômage), le télétravail (зайнаас ажиллах).\нХэрэгтэй: le dialogue social (нийгмийн яриа хэлэлцээ), les partenaires sociaux (нийгмийн түншүүд), un préavis de grève (ажил хаялтын урьдчилсан мэдэгдэл), un mouvement social (нийгмийн хөдөлгөөн), réformer / la réforme.",
      ),
    ],
    [
      ["la Sécurité sociale", "ла сэкюритэ сосьяль", "social security", "нийгмийн даатгал"],
      ["les cotisations (f)", "лэ котизасьон", "social contributions", "шимтгэл"],
      ["la grève", "ла грэв", "strike", "ажил хаялт"],
      ["le syndicat", "лө сэндика", "trade union", "үйлдвэрчний эвлэл"],
      ["la retraite", "ла рөтрэт", "retirement, pension", "тэтгэвэр"],
      ["les congés payés", "лэ конжэ пэйэ", "paid holidays", "цалинтай амралт"],
    ],
    [
      ["Les syndicats ont déposé un préavis de grève.", "лэ сэндика зон дэпозэ эн прэави дө грэв", "The unions have filed a strike notice.", "Үйлдвэрчний эвлэлүүд ажил хаялтын урьдчилсан мэдэгдэл хүргүүлсэн."],
      ["La réforme repousse l'âge de départ à la retraite.", "ла рэформ рөпус лаж дө дэпар а ла рөтрэт", "The reform pushes back the retirement age.", "Шинэчлэл тэтгэвэрт гарах насыг хойшлуулж байна."],
      ["Les Français sont attachés à leurs acquis sociaux.", "лэ франсэ сон таташэ а лөр закиж сосьё", "The French are attached to their social gains.", "Францчууд нийгмийн ололтдоо үнэнч байдаг."],
    ],
    [
      ["The legal working week in France is…", "Францын хуулиар тогтоосон ажлын долоо хоног…", [["35 hours", "35 цаг"], ["40 hours", "40 цаг"], ["32 hours", "32 цаг"]], 0],
      ["“un préavis de grève” is…", "“un préavis de grève” бол…", [["a strike notice", "ажил хаялтын урьдчилсан мэдэгдэл"], ["a pay rise", "цалингийн нэмэгдэл"], ["a holiday", "амралт"]], 0],
      ["“l'État-providence” means…", "“l'État-providence” гэдэг нь…", [["the welfare state", "халамжийн төр"], ["a religious state", "шашны төр"], ["a small state", "жижиг улс"]], 0],
    ],
  ),
  FL(
    "fc1-ecology-debate",
    ["The ecology debate", "Экологийн маргаан"],
    ["Climate, energy and transition: vocabulary and arguments.", "Уур амьсгал, эрчим хүч, шилжилт: үгсийн сан ба үндэслэл."],
    16,
    [
      T(
        "La transition écologique",
        "Экологийн шилжилт",
        "Key notions: le réchauffement climatique, les émissions de gaz à effet de serre, la neutralité carbone (net zero), la sobriété énergétique (energy restraint), les énergies renouvelables, le nucléaire (about two thirds of French electricity), la biodiversité, l'artificialisation des sols (land take).\nPositions in the debate:\n• Croissance verte: technology and investment can reconcile growth and ecology.\n• Décroissance: we must produce and consume less.\n• Justice climatique / fin du monde, fin du mois: the transition must not hit the poorest (the gilets jaunes movement of 2018 started with a fuel tax).\nIn Mongolia: le surpâturage (overgrazing), la désertification, la pollution de l'air à Oulan-Bator en hiver, les dzuds — useful topics for a C1 oral.\nNuance your claims: Il serait illusoire de croire que… / Encore faut-il que… (It remains to be seen whether…) / Ce n'est pas tant… que… (It is not so much… as…).",
        "Гол ойлголт: le réchauffement climatique (дэлхийн дулаарал), les émissions de gaz à effet de serre (хүлэмжийн хийн ялгарал), la neutralité carbone (нүүрстөрөгчийн тэнцвэр), la sobriété énergétique (эрчим хүчний хэмнэлт), les énergies renouvelables (сэргээгдэх эрчим хүч), le nucléaire (Францын цахилгааны гуравны хоёр орчим), la biodiversité, l'artificialisation des sols (газрыг барилгажуулах).\нМаргаан дахь байр суурь:\n• Croissance verte (ногоон өсөлт): технологи, хөрөнгө оруулалт өсөлт ба экологийг эвлэрүүлж чадна.\n• Décroissance (бууралт): бид бага үйлдвэрлэж, бага хэрэглэх ёстой.\n• Уур амьсгалын шударга ёс / fin du monde, fin du mois (дэлхийн төгсгөл, сарын төгсгөл): шилжилт хамгийн ядуу хүмүүст цохилт өгөх ёсгүй (2018 оны «шар хантаазтнууд»-ын хөдөлгөөн шатахууны татвараас эхэлсэн).\нМонголд: le surpâturage (хэт бэлчээрлэлт), la désertification (цөлжилт), өвөл Улаанбаатарын агаарын бохирдол, зуд — C1 амаар шалгалтад тохиромжтой сэдвүүд.\нМэдэгдлээ зөөлрүүл: Il serait illusoire de croire que… (… гэж бодох нь хуурмаг болно) / Encore faut-il que… (Гэхдээ … байх хэрэгтэй) / Ce n'est pas tant… que… (… гэхээсээ илүү … юм).",
      ),
    ],
    [
      ["le réchauffement climatique", "лө рэшофман климатик", "global warming", "дэлхийн дулаарал"],
      ["la neutralité carbone", "ла нөтралитэ карбон", "carbon neutrality", "нүүрстөрөгчийн тэнцвэр"],
      ["la sobriété", "ла собриэтэ", "restraint, moderation", "хэмнэлт"],
      ["la décroissance", "ла дэкруасанс", "degrowth", "бууралт"],
      ["le surpâturage", "лө сюрпатюраж", "overgrazing", "хэт бэлчээрлэлт"],
      ["la désertification", "ла дэзэртификасьон", "desertification", "цөлжилт"],
    ],
    [
      ["Il serait illusoire de croire que la technologie suffira.", "иль сөрэ илюзуар дө круар кө ла тэкноложи сюфира", "It would be naive to believe technology will be enough.", "Технологи хангалттай гэж бодох нь хуурмаг болно."],
      ["Encore faut-il que la transition soit juste.", "анкор фо-тиль кө ла трансизьон суа жюст", "But the transition still has to be fair.", "Гэхдээ шилжилт шударга байх хэрэгтэй."],
      ["Le surpâturage accélère la désertification.", "лө сюрпатюраж аксэлэр ла дэзэртификасьон", "Overgrazing speeds up desertification.", "Хэт бэлчээрлэлт цөлжилтийг хурдасгадаг."],
    ],
    [
      ["“Fin du monde, fin du mois” refers to…", "“Fin du monde, fin du mois” нь… -ийг хэлдэг", [["the tension between climate action and social justice", "уур амьсгалын арга хэмжээ ба нийгмийн шударга ёсны зөрчил"], ["a film title", "киноны нэр"], ["the end of the year", "оны төгсгөл"]], 0],
      ["“la décroissance” is the idea that we should…", "“la décroissance” бол бид… ёстой гэсэн санаа", [["produce and consume less", "бага үйлдвэрлэж, бага хэрэглэх"], ["grow faster", "илүү хурдан өсөх"], ["build more nuclear plants", "илүү олон атомын станц барих"]], 0],
      ["“Encore faut-il que…” is used to…", "“Encore faut-il que…”-г… хэрэглэнэ", [["add a condition or reservation", "нөхцөл эсвэл тайлбар нэмэх"], ["repeat an idea", "санааг давтах"], ["agree completely", "бүрэн санал нийлэх"]], 0],
    ],
  ),
];

const m10 = [
  FL(
    "fc1-review-grammar",
    ["Review: C1 grammar", "Давталт: C1 дүрэм"],
    ["Past subjunctive, ne explétif, inversion, agreement and causatives.", "Өнгөрсөн subjonctif, ne explétif, урвуу дараалал, зохицол, үйлдүүлэх хэв."],
    18,
    [
      T(
        "L'essentiel",
        "Гол зүйл",
        "• Past subjunctive (avoir/être in the subjunctive + participle): Je suis content que tu sois venu. Bien qu'il ait échoué…\n• Subjunctive in relative clauses after a superlative or a search: C'est le meilleur livre que j'aie lu. Je cherche quelqu'un qui puisse m'aider.\n• Ne explétif (no negative meaning, formal): avant qu'il ne parte, à moins qu'il ne pleuve, je crains qu'il ne soit trop tard.\n• Inversion after peut-être, sans doute, aussi (= therefore), à peine: Peut-être viendra-t-il. À peine était-il arrivé qu'il repartit.\n• Participle agreement with avoir when the direct object comes before: la lettre que j'ai écrite; with pronominal verbs: elles se sont lavées / elles se sont lavé les mains.\n• Causative faire / laisser + infinitive: Je fais construire une maison. Il s'est fait voler son portefeuille.",
        "• Өнгөрсөн subjonctif (subjonctif-т avoir/être + үйлт нэр): Je suis content que tu sois venu. (Чамайг ирсэнд баяртай байна.) Bien qu'il ait échoué… (Тэр бүтэлгүйтсэн ч…)\n• Давамгайлах зэрэг эсвэл хайлтын дараах харьцангуй өгүүлбэрт subjonctif: C'est le meilleur livre que j'aie lu. (Миний уншсан хамгийн сайн ном.) Je cherche quelqu'un qui puisse m'aider. (Надад тусалж чадах хүн хайж байна.)\n• Ne explétif (үгүйсгэх утгагүй, албан): avant qu'il ne parte, à moins qu'il ne pleuve, je crains qu'il ne soit trop tard.\n• peut-être, sans doute, aussi (= тиймээс), à peine-ийн дараа урвуу дараалал: Peut-être viendra-t-il. À peine était-il arrivé qu'il repartit.\n• Шууд тусагдахуун өмнө нь ирвэл avoir-тэй үйлт нэрийн зохицол: la lettre que j'ai écrite; өөртөө чиглэсэн үйл үгтэй: elles se sont lavées / elles se sont lavé les mains.\n• Үйлдүүлэх faire / laisser + үйлт нэр: Je fais construire une maison. (Би байшин бариулж байна.) Il s'est fait voler son portefeuille. (Тэр түрийвчээ хулгайлуулсан.)",
      ),
    ],
    [
      ["le subjonctif passé", "лө сюбжонктиф пасэ", "past subjunctive", "өнгөрсөн subjonctif"],
      ["le ne explétif", "лө нө экспэлэтиф", "expletive ne", "утгагүй ne"],
      ["l'inversion (f)", "лэнвэрсьон", "inversion", "урвуу дараалал"],
      ["l'accord (m)", "лакор", "agreement", "зохицол"],
      ["le factitif", "лө фактитиф", "causative", "үйлдүүлэх хэв"],
      ["à peine", "а пэн", "hardly, barely", "арай гэж, дөнгөж"],
    ],
    [
      ["C'est le meilleur film que j'aie jamais vu.", "сэ лө мэйөр филм кө жэ жамэ вю", "It's the best film I've ever seen.", "Миний үзсэн хамгийн сайн кино."],
      ["Partons avant qu'il ne pleuve.", "партон аван киль нө плөв", "Let's leave before it rains.", "Бороо орохоос өмнө явцгаая."],
      ["À peine était-il arrivé qu'il est reparti.", "а пэн этэ-тиль ариве киль э рөпарти", "No sooner had he arrived than he left again.", "Тэр ирмэгцээ буцаад явчихсан."],
    ],
    [
      ["“Je suis content que tu ___ venu.”", "“Je suis content que tu ___ venu.”", ["sois", "es", "seras"], 0],
      ["“la lettre que j'ai ___”", "“la lettre que j'ai ___”", ["écrite", "écrit", "écrits"], 0],
      ["“Peut-être ___ demain.”", "“Peut-être ___ demain.”", ["viendra-t-il", "il viendra-t-il", "vient-il pas"], 0],
      ["“I'm having a house built” is…", "“Би байшин бариулж байна” бол…", ["Je fais construire une maison.", "Je construis faire une maison.", "Je me fais une maison construite."], 0],
    ],
  ),
  FL(
    "fc1-review-vocabulary-and-nuance",
    ["Review: vocabulary and nuance", "Давталт: үгсийн сан ба нарийн утга"],
    ["Precise verbs, collocations, hedging, emphasis and connotation.", "Нарийн үйл үг, хэвшмэл хослол, зөөлрүүлэлт, онцлолт, дагалдах утга."],
    16,
    [
      T(
        "Dire juste",
        "Оновчтой хэлэх",
        "• Replace weak verbs: faire une enquête → mener une enquête; dire son avis → exprimer / émettre un avis; avoir un rôle → jouer / tenir un rôle.\n• Collocations: prendre une décision, poser une question, remporter un succès, soulever un problème, nourrir un espoir.\n• Hedging: il semblerait que, dans une certaine mesure, a priori, sous réserve de.\n• Intensity and understatement: c'est loin d'être idéal (= bad), ce n'est pas rien (= important), un tant soit peu.\n• Emphasis: Ce qui me frappe, c'est… / C'est lui qui… / Cette idée, je la trouve…\n• False friends: actuellement (currently), éventuellement (possibly), librairie (bookshop), sensible (sensitive).\n• Connotation: mélioratif vs péjoratif (un régime / un gouvernement).",
        "• Сул үйл үгийг соль: faire une enquête → mener une enquête (мөрдөн шалгалт явуулах); dire son avis → exprimer / émettre un avis (санал илэрхийлэх); avoir un rôle → jouer / tenir un rôle (үүрэг гүйцэтгэх).\n• Хэвшмэл хослол: prendre une décision, poser une question, remporter un succès, soulever un problème, nourrir un espoir.\n• Зөөлрүүлэлт: il semblerait que, dans une certaine mesure, a priori, sous réserve de.\n• Эрч ба дутуу хэлэлт: c'est loin d'être idéal (= муу), ce n'est pas rien (= чухал), un tant soit peu (бага ч гэсэн).\n• Онцлолт: Ce qui me frappe, c'est… / C'est lui qui… / Cette idée, je la trouve…\n• Хуурамч найз: actuellement (одоогоор), éventuellement (магадгүй), librairie (номын дэлгүүр), sensible (мэдрэмтгий).\n• Дагалдах утга: эерэг ба сөрөг (un régime / un gouvernement).",
      ),
    ],
    [
      ["mener", "мөнэ", "to conduct, lead", "явуулах, удирдах"],
      ["émettre", "эмэтр", "to express, issue", "гаргах, илэрхийлэх"],
      ["soulever", "сулөвэ", "to raise (an issue)", "хөндөх"],
      ["remporter", "рампортэ", "to win", "ялах, олох"],
      ["actuellement", "актюэльман", "currently", "одоогоор"],
      ["éventuellement", "эвантюэльман", "possibly, if need be", "магадгүй, шаардлагатай бол"],
    ],
    [
      ["La police mène une enquête.", "ла полис мэн үн анкэт", "The police are conducting an investigation.", "Цагдаа мөрдөн шалгалт явуулж байна."],
      ["Ce rapport soulève un problème majeur.", "сө рапор сулэв эн проблэм мажөр", "This report raises a major problem.", "Энэ тайлан томоохон асуудлыг хөндөж байна."],
      ["Ce n'est pas rien, quand même !", "сө нэ па рьен, кан мэм", "That's no small thing, all the same!", "Энэ ч гэсэн жижиг зүйл биш шүү!"],
    ],
    [
      ["Which verb collocates with “un succès”?", "Аль үйл үг “un succès”-тэй хослодог вэ?", ["remporter", "faire", "donner"], 0],
      ["“actuellement” means…", "“actuellement” гэдэг нь…", [["currently", "одоогоор"], ["actually", "үнэндээ"], ["exactly", "яг"]], 0],
      ["“C'est loin d'être idéal” suggests that it is…", "“C'est loin d'être idéal” нь… гэдгийг илэрхийлдэг", [["rather bad", "нэлээд муу"], ["perfect", "төгс"], ["far away", "хол"]], 0],
    ],
  ),
  FL(
    "fc1-listening-practice",
    ["Listening practice: a round table", "Сонсголын дадлага: дугуй ширээний ярилцлага"],
    ["Follow a discussion with several speakers on remote work.", "Зайнаас ажиллах тухай олон оролцогчтой хэлэлцүүлгийг дагах."],
    16,
    [
      T(
        "Table ronde : le télétravail",
        "Дугуй ширээ: зайнаас ажиллах",
        "Animatrice : Le télétravail est-il un progrès ou un piège ? Claire Morel, vous êtes sociologue.\nClaire Morel : Disons que c'est une avancée ambivalente. Les salariés gagnent du temps et de l'autonomie, c'est indéniable. En revanche, la frontière entre vie privée et vie professionnelle tend à s'effacer.\nAnimatrice : Marc Dupuis, vous dirigez une PME…\nMarc Dupuis : Je ne partage pas tout à fait ce pessimisme. Chez nous, la productivité n'a pas baissé, au contraire. Encore faut-il fixer des règles claires : un droit à la déconnexion, des journées communes au bureau.\nClaire Morel : Je vous rejoins sur les règles. Mais tous les métiers ne sont pas télétravaillables : on risque de creuser un fossé entre cadres et ouvriers.\nAnimatrice : Merci à tous les deux.",
        "Хөтлөгч: Зайнаас ажиллах нь дэвшил үү, урхи юу? Клэр Морель, та социологич.\нКлэр Морель: Энэ бол хоёрдмол дэвшил гэж хэлье. Ажилчид цаг хугацаа, бие даасан байдал олж авдаг нь маргаангүй. Харин хувийн амьдрал ба ажлын амьдралын хоорондох хил арилах хандлагатай.\нХөтлөгч: Марк Дюпюи, та жижиг дунд үйлдвэр удирддаг…\нМарк Дюпюи: Би энэ гутранглыг бүрэн хуваалцахгүй. Манайд бүтээмж буураагүй, харин ч эсрэгээрээ. Гэхдээ тодорхой дүрэм тогтоох хэрэгтэй: холбоо таслах эрх, оффист хамт байх өдрүүд.\нКлэр Морель: Дүрмийн талаар тантай санал нэг байна. Гэвч бүх мэргэжил зайнаас хийгдэх боломжгүй: удирдах ажилтан ба ажилчдын хооронд ангал гүнзгийрэх эрсдэлтэй.\нХөтлөгч: Хоёуланд нь баярлалаа.",
      ),
      N(
        "Listen with the audio button first, without reading. Note each speaker's position and the expressions used to agree and disagree (je ne partage pas tout à fait…, je vous rejoins sur…).",
        "Эхлээд уншилгүйгээр аудио товчоор сонс. Оролцогч бүрийн байр суурь болон санал нийлэх, үл нийлэх хэллэгүүдийг (je ne partage pas tout à fait…, je vous rejoins sur…) тэмдэглэ.",
      ),
    ],
    [
      ["ambivalent(e)", "амбивалан(т)", "ambivalent, mixed", "хоёрдмол"],
      ["indéniable", "эндэньябль", "undeniable", "маргаангүй"],
      ["s'effacer", "сэфасэ", "to fade, disappear", "арилах"],
      ["la PME", "ла пэ-эм-ө", "small or medium-sized business", "жижиг дунд үйлдвэр"],
      ["le droit à la déconnexion", "лө друа а ла дэконэксьон", "right to disconnect", "холбоо таслах эрх"],
      ["creuser un fossé", "крөзэ эн фосэ", "to widen a gap", "ангал гүнзгийрүүлэх"],
    ],
    [
      ["Je ne partage pas tout à fait ce pessimisme.", "жө нө партаж па ту та фэ сө пэсимисм", "I don't entirely share this pessimism.", "Би энэ гутранглыг бүрэн хуваалцахгүй."],
      ["Je vous rejoins sur ce point.", "жө ву рөжуэн сюр сө пуэн", "I agree with you on that point.", "Энэ талаар тантай санал нэг байна."],
      ["On risque de creuser un fossé entre cadres et ouvriers.", "он риск дө крөзэ эн фосэ антр кадр э зувриэ", "We risk widening the gap between managers and workers.", "Удирдах ажилтан ба ажилчдын хооронд ангал гүнзгийрэх эрсдэлтэй."],
    ],
    [
      ["What does Claire Morel see as the main downside?", "Клэр Морель гол сул талыг юу гэж үздэг вэ?", [["the boundary between private and work life fades", "хувийн ба ажлын амьдралын хил арилдаг"], ["productivity collapses", "бүтээмж унадаг"], ["offices become too expensive", "оффис хэт үнэтэй болдог"]], 0],
      ["What has happened to productivity in Marc Dupuis's company?", "Марк Дюпюигийн компанид бүтээмж юу болсон бэ?", [["it has not fallen", "буураагүй"], ["it has fallen sharply", "огцом буурсан"], ["he doesn't know", "тэр мэдэхгүй"]], 0],
      ["On what do both speakers agree?", "Хоёр оролцогч юун дээр санал нийлдэг вэ?", [["the need for clear rules", "тодорхой дүрмийн хэрэгцээ"], ["remote work should be banned", "зайнаас ажиллахыг хориглох ёстой"], ["everyone can work from home", "хүн бүр гэрээсээ ажиллаж чадна"]], 0],
      ["What risk does the sociologist raise at the end?", "Социологич төгсгөлд ямар эрсдэлийг хөндсөн бэ?", [["a wider gap between managers and workers", "удирдах ажилтан ба ажилчдын ангал гүнзгийрэх"], ["more traffic jams", "илүү их түгжрэл"], ["fewer holidays", "цөөн амралт"]], 0],
    ],
  ),
  FL(
    "fc1-reading-practice",
    ["Reading practice: an opinion column", "Уншлагын дадлага: үзэл бодлын булан"],
    ["A column on cities and nomadism, with questions on thesis and style.", "Хот ба нүүдлийн тухай нийтлэл, гол санаа ба хэв маягийн асуултуудтай."],
    16,
    [
      T(
        "Sommes-nous tous devenus nomades ?",
        "Бид бүгд нүүдэлчин болсон уу?",
        "On n'a jamais autant parlé de « nomadisme ». Les « nomades numériques » travaillent depuis Lisbonne ou Bali, les entreprises vantent les « bureaux nomades ». Le mot est à la mode — et c'est bien là le problème.\nCar le nomadisme véritable, celui que pratiquent encore des dizaines de milliers de familles d'éleveurs en Mongolie, n'a rien d'un caprice. Il repose sur une connaissance intime du terrain, des saisons, des pâturages ; il suppose une solidarité sans laquelle l'hiver serait fatal. Le nomade ne fuit pas : il revient.\nLe « nomade numérique », lui, ne revient nulle part. Il change de décor, non de mode de vie. Certes, sa liberté est réelle. Mais confondre mobilité et nomadisme, c'est vider un mot de sa substance — et oublier ceux qui le vivent.",
        "« Нүүдэл »-ийн тухай хэзээ ч ийм их ярьж байгаагүй. « Дижитал нүүдэлчид » Лиссабон эсвэл Балигаас ажилладаг, компаниуд « нүүдлийн оффис »-оо магтдаг. Энэ үг моод болсон — асуудал ч яг тэнд байгаа юм.\нУчир нь Монголд одоо ч хэдэн арван мянган малчин өрх эрхэлж буй жинхэнэ нүүдэл огт дур зоргийн зүйл биш. Энэ нь газар нутаг, улирал, бэлчээрийн гүн мэдлэгт тулгуурладаг; түүнгүйгээр өвөл үхэлд хүргэх эв санааны нэгдлийг шаарддаг. Нүүдэлчин зугтдаггүй: тэр буцаж ирдэг.\нХарин « дижитал нүүдэлчин » хаашаа ч буцаж ирдэггүй. Тэр амьдралын хэв маягаа биш, орчноо л сольдог. Мэдээж түүний эрх чөлөө бодит. Гэвч хөдөлгөөнт байдлыг нүүдэлтэй хольж хутгах нь үгийн агуулгыг хоосолж — түүгээр амьдарч буй хүмүүсийг мартах явдал юм.",
      ),
    ],
    [
      ["vanter", "вантэ", "to praise, boast about", "магтах"],
      ["le caprice", "лө каприс", "whim", "дур зоргийн зүйл"],
      ["intime", "энтим", "intimate, deep", "гүн, дотно"],
      ["l'éleveur (m)", "лэлөвөр", "herder, breeder", "малчин"],
      ["le pâturage", "лө патюраж", "pasture", "бэлчээр"],
      ["vider de sa substance", "видэ дө са сюбстанс", "to empty of meaning", "агуулгыг хоослох"],
    ],
    [
      ["Le mot est à la mode — et c'est bien là le problème.", "лө мо э та ла мод — э сэ бьен ла лө проблэм", "The word is fashionable — and that's exactly the problem.", "Энэ үг моод болсон — асуудал ч яг тэнд байгаа юм."],
      ["Le nomade ne fuit pas : il revient.", "лө номад нө фюи па : иль рөвьен", "The nomad doesn't flee: he comes back.", "Нүүдэлчин зугтдаггүй: тэр буцаж ирдэг."],
      ["Il change de décor, non de mode de vie.", "иль шанж дө дэкор, нон дө мод дө ви", "He changes scenery, not way of life.", "Тэр амьдралын хэв маягаа биш, орчноо л сольдог."],
    ],
    [
      ["What is the author's thesis?", "Зохиогчийн гол санаа юу вэ?", [["mobility should not be confused with true nomadism", "хөдөлгөөнт байдлыг жинхэнэ нүүдэлтэй хольж болохгүй"], ["digital nomads are the new herders", "дижитал нүүдэлчид бол шинэ малчид"], ["everyone should become nomadic", "хүн бүр нүүдэлчин болох ёстой"]], 0],
      ["According to the text, true nomadism relies on…", "Эхийн дагуу жинхэнэ нүүдэл… -д тулгуурладаг", [["deep knowledge of land, seasons and pastures", "газар нутаг, улирал, бэлчээрийн гүн мэдлэг"], ["fast internet", "хурдан интернэт"], ["tourism", "аялал жуулчлал"]], 0],
      ["Which word introduces the author's concession?", "Аль үг зохиогчийн буултыг оруулдаг вэ?", ["Certes", "Car", "Lui"], 0],
      ["“Le nomade ne fuit pas : il revient.” is an example of…", "“Le nomade ne fuit pas : il revient.” нь… -ийн жишээ", [["a short, striking antithesis", "богино, хурц эсрэгцүүлэл"], ["a statistic", "статистик"], ["a quotation", "ишлэл"]], 0],
    ],
  ),
  FL(
    "c1-assessment",
    ["C1 assessment", "C1 шалгалт"],
    ["Fifteen questions on the whole level. Pass with 70%.", "Түвшний бүх агуулгаар арван таван асуулт. 70%-иар тэнцэнэ."],
    30,
    [
      T(
        "Before you start",
        "Эхлэхийн өмнө",
        "This assessment covers precise vocabulary, collocations and false friends; nuance, hedging and emphasis; the past subjunctive, the ne explétif, inversion, participle agreement and causatives; academic and formal writing; presentations; listening and critical reading; and French society and ideas. You can retake it as many times as you like. A score of 70% or more shows you are ready for C2.",
        "Энэ шалгалт нарийн үгсийн сан, хэвшмэл хослол, хуурамч найз; нарийн утга, зөөлрүүлэлт, онцлолт; өнгөрсөн subjonctif, ne explétif, урвуу дараалал, үйлт нэрийн зохицол, үйлдүүлэх хэв; эрдэм шинжилгээний ба албан бичиг; илтгэл; сонсгол ба шүүмжлэлтэй уншлага; Францын нийгэм ба санааг хамарна. Хэдэн ч удаа дахин өгч болно. 70% ба түүнээс дээш оноо нь та C2-д бэлэн гэдгийг харуулна.",
      ),
    ],
    [],
    [],
    [
      ["“C'est le seul ami qui ___ venu me voir.” (être)", "“C'est le seul ami qui ___ venu me voir.” (être)", ["soit", "est été", "serait été"], 0],
      ["“Partez avant qu'il ___ trop tard.”", "“Partez avant qu'il ___ trop tard.”", ["ne soit", "n'est pas", "ne sera"], 0],
      ["“À peine ___ arrivé qu'il a commencé à pleuvoir.”", "“À peine ___ arrivé qu'il a commencé à pleuvoir.”", ["étais-je", "j'étais-je", "je n'étais"], 0],
      ["“Les fleurs qu'il m'a ___ étaient magnifiques.” (offrir)", "“Les fleurs qu'il m'a ___ étaient magnifiques.” (offrir)", ["offertes", "offert", "offerts"], 0],
      ["“Elle s'est ___ les cheveux.” (couper)", "“Elle s'est ___ les cheveux.” (couper)", ["coupé", "coupée", "coupés"], 0],
      ["“He had his phone stolen” is…", "“Тэр утсаа хулгайлуулсан” бол…", ["Il s'est fait voler son téléphone.", "Il a été volé son téléphone.", "Il a fait voler son téléphone par lui."], 0],
      ["Best verb: “___ une enquête”", "Хамгийн тохирох үйл үг: “___ une enquête”", ["mener", "faire passer", "donner"], 0],
      ["“éventuellement” means…", "“éventuellement” гэдэг нь…", [["possibly, if need be", "магадгүй, шаардлагатай бол"], ["eventually, in the end", "эцэст нь"], ["immediately", "даруй"]], 0],
      ["Which phrase hedges a claim?", "Аль хэллэг мэдэгдлийг зөөлрүүлдэг вэ?", ["Il semblerait que…", "Il est évident que…", "Sans aucun doute…"], 0],
      ["“Ce qui me frappe, c'est…” is a structure of…", "“Ce qui me frappe, c'est…” бол… -ийн бүтэц", [["emphasis", "онцлолт"], ["concession", "буулт"], ["negation", "үгүйсгэл"]], 0],
      ["In a DALF synthesis, you must not…", "DALF синтезд та… ёсгүй", [["give your personal opinion", "хувийн санаагаа хэлэх"], ["give a title", "гарчиг тавих"], ["compare the documents", "баримт бичгүүдийг харьцуулах"]], 0],
      ["“Je vous saurais gré de bien vouloir…” belongs to…", "“Je vous saurais gré de bien vouloir…” нь… -д хамаарна", [["formal letters", "албан захидал"], ["text messages to friends", "найз нарт бичих мессеж"], ["song lyrics", "дууны үг"]], 0],
      ["“Des erreurs ont été commises” is criticised because it…", "“Des erreurs ont été commises”-г… учраас шүүмжилдэг", [["hides who made the mistakes", "алдааг хэн гаргасныг нуудаг"], ["is grammatically wrong", "дүрмийн хувьд буруу"], ["is too informal", "хэт дотно"]], 0],
      ["“La laïcité” in France is defined by the law of…", "Францад “la laïcité”-г… оны хуулиар тодорхойлсон", ["1905", "1945", "1994"], 0],
      ["“Je ne partage pas tout à fait votre avis” expresses…", "“Je ne partage pas tout à fait votre avis” нь… -ийг илэрхийлдэг", [["polite partial disagreement", "эелдэг хэсэгчилсэн үл нийцэл"], ["total agreement", "бүрэн санал нийлэл"], ["anger", "уур"]], 0],
    ],
  ),
];

export const frenchC1Part5: Module[] = [
  mod(9, "society-and-ideas", ["Society and ideas", "Нийгэм ба санаа"], ["Laïcité, la francophonie, the political system, the social model and ecology.", "Лаисите, франкофони, улс төрийн тогтолцоо, нийгмийн загвар, экологи."], m9),
  mod(10, "c1-review-and-assessment", ["C1 review and assessment", "C1 давталт ба шалгалт"], ["Review grammar and vocabulary, practise listening and reading, then take the C1 assessment.", "Дүрэм, үгсийн сангаа давтаж, сонсгол, уншлагаа дадлагажуулаад C1 шалгалт өгнө."], m10),
];

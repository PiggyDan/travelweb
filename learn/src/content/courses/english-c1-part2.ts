import type { Lesson, Module, Bi } from "../types";
import { bi, ex, lesson, note, q, quiz, text, w } from "./build";

/* English — C1 (Advanced), for Mongolian speakers. Modules 6–10. DRAFT, unpublished until reviewed by an English teacher. */

const mod = (number: number, slug: string, title: Bi, summary: Bi, lessons: Lesson[]): Module => ({ slug, number, title, summary, lessons });
/** An option that is the same in both languages (English answer text). */
const o = (s: string): Bi => bi(s, s);

/* ───────────── Module 6: Cities and the future ───────────── */

const m6: Lesson[] = [
  lesson(
    "c1x-urban-planning-vocabulary",
    bi("Urban planning and sustainability", "Хот төлөвлөлт ба тогтвортой байдал"),
    bi("Precise vocabulary and collocations for discussing how cities grow, and how they can be made greener.", "Хотууд хэрхэн өсөж, хэрхэн илүү ногоон болж болох талаар ярихад хэрэгтэй үг, хэллэг."),
    {
      minutes: 25,
      blocks: [
        text(
          bi("The language of the built environment", "Барилгажсан орчны үг хэллэг"),
          bi(
            "At C1 you are expected to move beyond city and traffic. Planners talk about urban sprawl (a city spreading outwards in an unplanned way), densification (building more homes on the same land), gentrification (a poorer area becoming wealthier, often pushing out long-term residents) and infrastructure (roads, pipes, power lines, public transport). A mixed-use development combines homes, shops and offices, so fewer journeys are needed.\n\nSustainability has its own collocations: reduce the carbon footprint, cut emissions, retrofit buildings (improve old ones), promote active travel (walking and cycling), green space, a car-free zone, renewable energy. Notice the verbs: we curb congestion, tackle pollution, rehabilitate a district, revitalise a city centre.",
            "C1 түвшинд city, traffic гэх энгийн үгээс цааш гарах шаардлагатай. Төлөвлөгчид urban sprawl (хот төлөвлөлтгүйгээр гадагш тархах), densification (нэг газарт илүү олон орон сууц барих), gentrification (ядуу хороолол баян болж, олон жил амьдарсан оршин суугчдыг шахан гаргах), infrastructure (зам, шугам хоолой, цахилгаан, нийтийн тээвэр) гэж ярьдаг. Mixed-use development нь орон сууц, дэлгүүр, оффисыг хослуулдаг тул зорчих хэрэг цөөрнө.\n\nТогтвортой байдлын өөрийн хэллэгүүд бий: reduce the carbon footprint (нүүрсхүчлийн хийн ул мөрийг бууруулах), cut emissions (хаягдал утаа багасгах), retrofit buildings (хуучин барилгыг шинэчлэх), promote active travel (алхах, дугуй унахыг дэмжих), green space (ногоон байгууламж), a car-free zone (машингүй бүс), renewable energy (сэргээгдэх эрчим хүч). Үйл үгсийг анхаар: curb congestion (түгжрэлийг хязгаарлах), tackle pollution (бохирдолтой тэмцэх), rehabilitate a district (хорооллыг сэргээн засах), revitalise a city centre (хотын төвийг сэргээх).",
          ),
        ),
        text(
          bi("Arguing about cities", "Хотын тухай маргах нь"),
          bi(
            "Academic and journalistic English prefers precise, evaluative words. A policy can be ambitious, short-sighted, far-reaching or piecemeal (done in small unconnected parts). A neighbourhood can be thriving, run-down or deprived. Compare: The council's piecemeal approach has failed to address the housing shortage. / A far-reaching plan to pedestrianise the centre has revitalised local trade.\n\nUseful frames: there is a pressing need for…, the long-term viability of…, at the expense of…, a trade-off between X and Y.",
            "Эрдэм шинжилгээ, сэтгүүлзүйн англи хэл нарийн, үнэлгээний үгийг илүүд үздэг. Бодлого нь ambitious (өргөн хүрээтэй, зоримог), short-sighted (ойрын хараатай), far-reaching (өргөн хүрээнд нөлөөлөх), piecemeal (тасархай, хэсэг хэсгээр хийгдсэн) байж болно. Хороолол нь thriving (цэцэглэсэн), run-down (муудсан), deprived (хомсдолд орсон) байж болно. Харьцуул: The council's piecemeal approach has failed to address the housing shortage. (Захиргааны тасархай арга барил орон сууцны хомсдолыг шийдэж чадсангүй.) / A far-reaching plan to pedestrianise the centre has revitalised local trade. (Төвийг явган хүний бүс болгох өргөн хүрээтэй төлөвлөгөө орон нутгийн худалдааг сэргээсэн.)\n\nХэрэгтэй хэв маяг: there is a pressing need for… (яаралтай хэрэгцээ байна), the long-term viability of… (урт хугацааны чадамж), at the expense of… (...ийн хохирлоор), a trade-off between X and Y (X ба Y-ийн хоорондох буулт).",
          ),
        ),
        note(bi("Do not say 'ecological city' for every green idea. Use sustainable for something that can continue without damaging resources, and eco-friendly for a product or habit.", "Ногоон санаа болгоныг 'ecological city' гэж хэлж болохгүй. Нөөцөд хохирол учруулалгүй үргэлжилж болох зүйлд sustainable, бүтээгдэхүүн эсвэл зуршилд eco-friendly гэж хэрэглэ.")),
      ],
      vocabulary: [
        w("urban sprawl", "ёрбэн спрол", "unplanned outward growth of a city", "хотын төлөвлөлтгүй тархалт"),
        w("gentrification", "жэнтрификэйшн", "wealthier people moving into a poorer area, raising prices", "хорооллын баяжилт, оршин суугчдыг шахах үзэгдэл"),
        w("infrastructure", "инфрастрактчэр", "basic systems such as roads and power", "дэд бүтэц"),
        w("retrofit", "ретрофит", "to add new technology to an old building", "хуучин барилгад шинэчлэл хийх"),
        w("congestion", "кэнжэстчэн", "too much traffic in one place", "түгжрэл"),
        w("piecemeal", "пийсмийл", "done slowly in small, unconnected parts", "тасархай, хэсэг хэсгээр"),
        w("deprived", "дипрайвд", "lacking basic needs or opportunities", "хомсдолтой, нийгмийн дэмжлэг дутсан"),
        w("viability", "вайэбилити", "the ability to work or survive over time", "чадамж, үр өгөөжтэй байх чанар"),
        w("pedestrianise", "пидэстрианайз", "to make an area for walkers only", "явган хүний бүс болгох"),
      ],
      examples: [
        ex("Urban sprawl has swallowed much of the farmland around the capital.", "ёрбэн спрол хэз сволоуд мач ов зэ фармлэнд эраунд зэ кэпитл", "Хотын тархалт нийслэлийг тойрсон тариалангийн газрын ихэнхийг залгисан."),
        ex("Gentrification has priced many long-term residents out of the area.", "жэнтрификэйшн хэз прайст мэни лонг-тёрм рэзидэнтс аут ов зи эриа", "Хорооллын баяжилт олон жил амьдарсан оршин суугчдыг гаргаж орхисон."),
        ex("The scheme promotes active travel at the expense of private cars.", "зэ скийм промоутс эктив трэвл эт зи икспэнс ов прайвэт карз", "Төсөл хувийн машины хохирлоор алхах, дугуй унахыг дэмжиж байна."),
        ex("There is a pressing need to retrofit older housing.", "зэр из э прэсинг нийд ту ретрофит оулдэр хаузинг", "Хуучин орон сууцыг шинэчлэх яаралтай хэрэгцээ байна."),
        ex("A piecemeal approach will never curb congestion.", "э пийсмийл эпроуч уил нэвэр кёрб кэнжэстчэн", "Тасархай арга барил түгжрэлийг хэзээ ч бууруулахгүй."),
      ],
      quiz: quiz([
        q("q1", bi("An unplanned, outward spread of a city is called…", "Хотын төлөвлөлтгүй, гадагш тархалтыг юу гэх вэ?"), [o("densification"), o("urban sprawl"), o("retrofitting"), o("pedestrianisation")], 1),
        q("q2", bi("Choose the best word: 'A ___ approach, done in small unconnected steps, will not solve the problem.'", "Хамгийн тохирох үгийг сонго: 'A ___ approach, done in small unconnected steps, will not solve the problem.'"), [o("far-reaching"), o("thriving"), o("sustainable"), o("piecemeal")], 3),
        q("q3", bi("Which verb collocates naturally with 'congestion'?", "Аль үйл үг 'congestion'-тэй зүй ёсоор хослох вэ?"), [o("curb"), o("bake"), o("deposit"), o("inherit")], 0),
        q("q4", bi("'Gentrification' most often leads to…", "'Gentrification' ихэвчлэн юунд хүргэдэг вэ?"), [o("lower rents everywhere"), o("fewer shops"), o("existing residents being pushed out by rising costs"), o("less public transport")], 2),
      ]),
    },
  ),
  lesson(
    "c1x-future-in-the-past",
    bi("The future in the past", "Өнгөрсөн дэх ирээдүй"),
    bi("Talk about plans, expectations and events that were still in the future from a past point of view.", "Өнгөрсөн цагийн үүднээс харахад ирээдүй байсан төлөвлөгөө, хүлээлт, үйл явдлын тухай ярих."),
    {
      minutes: 25,
      blocks: [
        text(
          bi("Was going to, was about to, would", "Was going to, was about to, would"),
          bi(
            "When we tell a story, we sometimes need to describe something that was still in the future at that moment. English has several forms.\n\n• was / were going to + base verb: the plan or intention, often not carried out. The council was going to build a tram line, but the money ran out.\n• was / were about to + base verb: the action was just going to happen. I was about to sign when the phone rang.\n• would + base verb: a neutral, narrative future, common in written history and fiction. She did not know that this decision would change the city for ever.\n• was / were to + base verb: formal; a destined or arranged event. The mayor was to open the park the following week. (Also: He was never to see the finished tower.)\n• was / were due to: scheduled. The report was due to be published in May.",
            "Түүх ярихдаа тухайн мөчид ирээдүй байсан зүйлийг тодорхойлох хэрэгтэй болдог. Англи хэлэнд хэд хэдэн хэлбэр бий.\n\n• was / were going to + үндсэн хэлбэр: төлөвлөгөө, санаа зорилго; ихэвчлэн хэрэгжээгүй. The council was going to build a tram line, but the money ran out. (Захиргаа трамвайн шугам барих гэж байсан ч мөнгө дууссан.)\n• was / were about to + үндсэн хэлбэр: үйлдэл болохын өмнөхөн байсан. I was about to sign when the phone rang. (Гарын үсэг зурах гэж байтал утас дуугарсан.)\n• would + үндсэн хэлбэр: төвийг сахисан, өгүүлэмжийн ирээдүй; түүх, зохиолд элбэг. She did not know that this decision would change the city for ever. (Энэ шийдвэр хотыг мөнхөд өөрчилнө гэдгийг тэр мэдээгүй.)\n• was / were to + үндсэн хэлбэр: албан, тавилан эсвэл зохион байгуулалттай үйл явдал. The mayor was to open the park the following week. (Захирагч дараагийн долоо хоногт цэцэрлэгт хүрээлэнг нээх байсан.) He was never to see the finished tower. (Тэр дуусгасан цамхгийг хэзээ ч харахгүй байх тавилантай байсан.)\n• was / were due to: товлогдсон. The report was due to be published in May.",
          ),
        ),
        text(
          bi("Past perfect and unfulfilled plans", "Дууссан өнгөрсөн цаг ба биелээгүй төлөвлөгөө"),
          bi(
            "To say that a plan was made earlier and not carried out, combine the forms: We had been going to renovate the station, but the budget was cut. A plan or hope that did not happen can also be shown with was going to + perfect infinitive: The festival was to have taken place in June. (It did not.)\n\nFuture continuous and future perfect also shift back: By the time they opened the metro, they would have been planning it for twenty years. I knew that by Friday they would have finished the survey.\n\nWatch the reporting link: He said he would call (not will call) once he had checked the plans.",
            "Төлөвлөгөө өмнө гарсан ч хэрэгжээгүйг хэлэхдээ хэлбэрүүдийг хослуул: We had been going to renovate the station, but the budget was cut. (Бид буудлыг шинэчлэх гэж байсан ч төсвийг танасан.) Болоогүй төлөвлөгөө, найдварыг was going to + төгс хэлбэрийн to-үйл үгээр харуулж болно: The festival was to have taken place in June. (Наадам зургаадугаар сард болох байсан — болоогүй.)\n\nҮргэлжилж буй ирээдүй ба төгссөн ирээдүй ч мөн өнгөрсөнд шилждэг: By the time they opened the metro, they would have been planning it for twenty years. (Метро нээх үед тэд хорин жил төлөвлөсөн байх байсан.) I knew that by Friday they would have finished the survey. (Баасан гаригт тэд судалгааг дуусгасан байх болно гэдгийг би мэдэж байсан.)\n\nДамжуулсан ярианд анхаар: He said he would call (will call биш) once he had checked the plans.",
          ),
        ),
        note(bi("Was going to + 'but…' usually signals a plan that failed. Would does not carry that meaning; it simply looks forward from the past.", "Was going to + 'but…' нь ихэвчлэн бүтэлгүйтсэн төлөвлөгөөг заадаг. Would ийм утгагүй; зүгээр л өнгөрснөөс ирээдүй рүү харна.")),
      ],
      vocabulary: [
        w("run out", "ран аут", "to be used up completely", "дуусах, барагдах"),
        w("renovate", "рэновэйт", "to repair and improve a building", "засан шинэчлэх"),
        w("scheme", "скийм", "an official plan or programme", "төсөл, хөтөлбөр"),
        w("be due to", "би дью ту", "to be expected or scheduled to happen", "товлогдсон, хүлээгдэж буй"),
        w("fall through", "фол сру", "to fail to happen", "бүтэлгүйтэх"),
        w("shelve", "шэлв", "to decide not to continue with a plan for now", "хойш тавих"),
        w("destined", "дэстинд", "intended by fate", "тавилантай"),
        w("budget cut", "бажит кат", "a reduction in the money available", "төсвийн таналт"),
      ],
      examples: [
        ex("We were going to move to the suburbs, but house prices rose.", "уи уэр гоуинг ту мүв ту зэ сабёрбз бат хаус прайсиз роуз", "Бид хотын захад нүүх гэж байсан ч байшингийн үнэ өссөн."),
        ex("I was about to leave when the planning officer arrived.", "ай воз эбаут ту лийв уэн зэ плэнинг офисэр эрайвд", "Би явах гэж байтал төлөвлөлтийн ажилтан ирлээ."),
        ex("Little did she know that the project would take fifteen years.", "литл дид ши ноу зэт зэ проджэкт вуд тэйк фифтийн йирз", "Төсөл арван таван жил үргэлжилнэ гэдгийг тэр мэдээгүй."),
        ex("The bridge was due to open in May, but the plan fell through.", "зэ бриж воз дью ту оуп ин мэй бат зэ плэн фэл сру", "Гүүр тавдугаар сард нээгдэх байсан ч төлөвлөгөө бүтэлгүйтсэн."),
        ex("The festival was to have taken place in the old square.", "зэ фэстивл воз ту хэв тэйкн плэйс ин зи оулд сквэр", "Наадам хуучин талбайд болох байсан."),
      ],
      quiz: quiz([
        q("q1", bi("'The council ___ build a tram, but the money ran out.' The plan was not carried out.", "'The council ___ build a tram, but the money ran out.' Төлөвлөгөө хэрэгжээгүй."), [o("would"), o("was going to"), o("is going to"), o("will")], 1),
        q("q2", bi("Which sentence is a neutral narrative future in the past?", "Аль өгүүлбэр өнгөрсөн дэх төвийг сахисан өгүүлэмжийн ирээдүй вэ?"), [o("He knew that the road would divide the village."), o("He knows that the road will divide the village."), o("He was knowing the road divide the village."), o("He had known the road dividing the village.")], 0),
        q("q3", bi("'The mayor ___ open the park the following week' (formal arrangement).", "'The mayor ___ open the park the following week' (албан зохион байгуулалт)."), [o("is to"), o("was to"), o("has to"), o("will to")], 1),
        q("q4", bi("Choose the correct report: 'I'll call you when I have checked the plans.' → He said…", "Зөв дамжуулсан хэлбэрийг сонго: 'I'll call you when I have checked the plans.' → He said…"), [o("he will call me once he has checked them."), o("he would call me once he had checked them."), o("he is calling me once he checked them."), o("he would have called me once he checks them.")], 1),
      ]),
    },
  ),
  lesson(
    "c1x-negative-inversion",
    bi("Inversion after negative adverbials", "Үгүйсгэх үг эхэлсэн үеийн inversion"),
    bi("Use Never have I…, Not until…, Hardly… when… for formal, dramatic emphasis.", "Never have I…, Not until…, Hardly… when… бүтцээр албан, онцлосон хэлбэр хэрэглэх."),
    {
      minutes: 25,
      blocks: [
        text(
          bi("The rule: negative adverbial first, then auxiliary + subject", "Дүрэм: эхлээд үгүйсгэх үг, дараа нь туслах үйл үг + эзэн"),
          bi(
            "In formal writing and speeches we can put a negative or restrictive adverbial at the start of the sentence for emphasis. The word order then changes, as in a question: auxiliary verb + subject + main verb.\n\n• Never have planners faced such a challenge. (= Planners have never faced such a challenge.)\n• Rarely do residents complain about parks.\n• Seldom has a city changed so fast.\n• Under no circumstances should the old market be demolished.\n• At no time did the council consult residents.\n• Little did they realise how serious it was.\n\nIf there is no auxiliary, add do / does / did: Rarely does the committee agree.",
            "Албан бичиг, хурлын үгэнд үгүйсгэх эсвэл хязгаарласан үгийг өгүүлбэрийн эхэнд тавьж онцолдог. Үгийн дараалал асуултын адил өөрчлөгдөнө: туслах үйл үг + эзэн + гол үйл үг.\n\n• Never have planners faced such a challenge. (Төлөвлөгчид урьд хэзээ ч ийм сорилттой тулж байгаагүй.)\n• Rarely do residents complain about parks. (Оршин суугчид цэцэрлэгт хүрээлэнгийн талаар ховор гомддог.)\n• Seldom has a city changed so fast. (Хот ийм хурдан өөрчлөгдөх нь ховор.)\n• Under no circumstances should the old market be demolished. (Ямар ч тохиолдолд хуучин зах зээлийг нураах ёсгүй.)\n• At no time did the council consult residents. (Захиргаа оршин суугчидтай хэзээ ч зөвлөлдөөгүй.)\n• Little did they realise how serious it was.\n\nТуслах үйл үг байхгүй бол do / does / did нэм: Rarely does the committee agree.",
          ),
        ),
        text(
          bi("Not until, only, no sooner, hardly", "Not until, only, no sooner, hardly"),
          bi(
            "Time structures need care.\n• Not until the report was published did the public learn the truth. (Inversion is in the main clause, not the not until clause.)\n• Only after years of protest did the government act.\n• Only when the river flooded did they build a barrier.\n• No sooner had the work begun than funding was withdrawn. (No sooner… than)\n• Hardly had the work begun when funding was withdrawn. (Hardly / scarcely… when)\n• Not only did the scheme save money, but it also cut emissions.\n\nSo + adjective can also invert: So severe was the pollution that schools closed. Such was the demand that new lines were added.",
            "Цагийн бүтцэд болгоомжтой хандах хэрэгтэй.\n• Not until the report was published did the public learn the truth. (Inversion нь not until хэсэгт биш, гол өгүүлбэрт орно.) (Тайлан хэвлэгдсэний дараа л олон нийт үнэнийг мэдсэн.)\n• Only after years of protest did the government act. (Олон жилийн эсэргүүцлийн дараа л засгийн газар арга хэмжээ авсан.)\n• Only when the river flooded did they build a barrier.\n• No sooner had the work begun than funding was withdrawn. (Ажил эхлэнгүүт санхүүжилт цуцлагдсан.) (No sooner… than)\n• Hardly had the work begun when funding was withdrawn. (Hardly / scarcely… when)\n• Not only did the scheme save money, but it also cut emissions. (Төсөл мөнгө хэмнээд зогсохгүй утаа ч бууруулсан.)\n\nSo + тэмдэг нэр ч мөн inversion авна: So severe was the pollution that schools closed. (Бохирдол маш хүнд байсан тул сургуулиуд хаагдсан.) Such was the demand that new lines were added.",
          ),
        ),
        note(bi("Inversion is formal and a little dramatic. In a casual chat, say I've never seen it so crowded, not Never have I seen it so crowded.", "Inversion нь албан бөгөөд бага зэрэг драмын өнгө аястай. Энгийн яриад Never have I seen it so crowded биш I've never seen it so crowded гэж хэл.")),
      ],
      vocabulary: [
        w("rarely", "рэрли", "not often", "ховор"),
        w("seldom", "сэлдэм", "not often (formal)", "ховор (албан)"),
        w("demolish", "димолиш", "to knock down a building", "нураах"),
        w("consult", "кэнсалт", "to ask for opinions before deciding", "зөвлөлдөх"),
        w("withdraw", "уиздро", "to take back or remove", "цуцлах, татах"),
        w("under no circumstances", "андэр ноу сёркэмстэнсиз", "never, whatever happens", "ямар ч тохиолдолд"),
        w("flood", "флад", "to cover land with water", "үерлэх"),
        w("barrier", "бэриэр", "something that blocks the way", "хаалт, саад"),
      ],
      examples: [
        ex("Never have so many people lived in so small an area.", "нэвэр хэв соу мэни пипл ливд ин соу смол эн эриа", "Ийм жижиг газарт ийм олон хүн урьд хэзээ ч амьдарч байгаагүй."),
        ex("Not until the road was built did the village grow.", "нот антил зэ роуд воз билт дид зэ вилидж гроу", "Зам баригдсаны дараа л тосгон өссөн."),
        ex("No sooner had the park opened than it became crowded.", "ноу сүнэр хэд зэ парк оупнд зэн ит бикэйм краудид", "Цэцэрлэгт хүрээлэн нээгдэнгүүт хүн дүүрсэн."),
        ex("Under no circumstances should the old library be demolished.", "андэр ноу сёркэмстэнсиз шуд зи оулд лайбрэри би димолишт", "Хуучин номын санг ямар ч тохиолдолд нураах ёсгүй."),
        ex("Only after the flood did the council invest in defences.", "оунли афтэр зэ флад дид зэ каунсл инвэст ин дифэнсиз", "Үерийн дараа л захиргаа хамгаалалтад хөрөнгө оруулсан."),
      ],
      quiz: quiz([
        q("q1", bi("Complete: 'Rarely ___ a city change so fast.'", "Нөх: 'Rarely ___ a city change so fast.'"), [o("a city does"), o("does a city"), o("a city is"), o("is a city")], 1),
        q("q2", bi("Which sentence is correct?", "Аль өгүүлбэр зөв бэ?"), [o("Not until the law changed the firm paid the fine."), o("Not until did the law change the firm paid the fine."), o("Not until the law changed did the firm pay the fine."), o("Not until the law changed, the firm did pay the fine.")], 2),
        q("q3", bi("'No sooner had the work begun ___ funding was withdrawn.'", "'No sooner had the work begun ___ funding was withdrawn.'"), [o("when"), o("than"), o("then"), o("as")], 1),
        q("q4", bi("'Under no circumstances ___ the old market be demolished.'", "'Under no circumstances ___ the old market be demolished.'"), [o("the old market should"), o("is"), o("should"), o("it should")], 2),
      ]),
    },
  ),
  lesson(
    "c1x-fronting-and-emphasis",
    bi("Fronting for style and focus", "Өгүүлбэрийн эхэнд гарган онцлох"),
    bi("Move information to the front for contrast, flow and literary effect, beyond negative inversion.", "Урвуу утгагүйгээр мэдээллийг эхэнд гаргаж, зөрүүлэл, урсгал, уран найруулгын нөлөө бий болгох."),
    {
      minutes: 22,
      blocks: [
        text(
          bi("Fronting objects, complements and adverbials", "Тусагдахуун, нөхцөл, нөхцөл байдлыг эхэнд гаргах"),
          bi(
            "Normal English order is subject – verb – object. We can place another element first to link with the previous sentence or to create contrast. This is called fronting.\n\n• Object: Parks the council funded; roads it ignored. (Contrast; literary.)\n• Complement: Remarkable was the speed with which the tower rose. Gone are the days when the city ended at the river.\n• Adverbial of place with inversion: On the hill stands an old observatory. Beyond the ring road lie the new estates. (Verb before subject when the verb is a state or movement verb.)\n• Participle: Built in 1962, the stadium is now a protected monument. Standing in the square is a statue of the founder.\n\nThe effect is a more elegant, written style. The key rule: the new first element should be linked to what came before, and the more important or heavier information goes to the end.",
            "Англи хэлний энгийн дараалал нь эзэн – үйл үг – тусагдахуун. Өмнөх өгүүлбэртэй холбох эсвэл зөрүүлэхийн тулд өөр элементийг эхэнд тавьж болно. Үүнийг fronting гэнэ.\n\n• Тусагдахуун: Parks the council funded; roads it ignored. (Цэцэрлэгт хүрээлэнг захиргаа санхүүжүүлсэн; замыг үл ойшоосон.) (Зөрүүлэл; уран зохиолын.)\n• Нөхцөл: Remarkable was the speed with which the tower rose. (Цамхаг босох хурд гайхалтай байлаа.) Gone are the days when the city ended at the river. (Хот голоор дуусдаг байсан цаг өнгөрсөн.)\n• Байршлын нөхцөл + inversion: On the hill stands an old observatory. (Толгой дээр хуучин одон оронын газар зогсоно.) Beyond the ring road lie the new estates. (Эргэлтийн замын цаана шинэ хороолол байрлана.) (Үйл үг төлөв, хөдөлгөөний утгатай үед үйл үг эзнээс өмнө орно.)\n• Үйлт нэр: Built in 1962, the stadium is now a protected monument. (1962 онд баригдсан цэнгэлдэх хүрээлэн одоо хамгаалагдсан дурсгал.) Standing in the square is a statue of the founder.\n\nҮр дүн нь илүү дэгжин, бичгийн хэв маяг. Гол дүрэм: шинэ эхний элемент өмнөх мэдээлэлтэй холбогдох ёстой, чухал буюу урт мэдээлэл төгсгөлд очно.",
          ),
        ),
        text(
          bi("Cleft and focus structures for planners' prose", "Онцлох бүтэц"),
          bi(
            "Fronting works with the focus structures you may know from B2. What the city needs is not more roads but better buses. It was the lack of homes that drove prices up. All the council did was publish a report. The thing that worries me is the cost.\n\nAvoid overuse. One or two fronted structures per paragraph add style; ten make a text artificial. In speaking, fronting sounds theatrical unless you are giving a speech.",
            "Fronting нь B2-оос мэдэх онцлох бүтэцтэй хамт ажилладаг. What the city needs is not more roads but better buses. (Хотод хэрэгтэй зүйл бол илүү олон зам биш, илүү сайн автобус.) It was the lack of homes that drove prices up. (Үнийг өсгөсөн нь орон сууцны хомсдол байсан.) All the council did was publish a report. (Захиргаа зөвхөн тайлан гаргасан.) The thing that worries me is the cost.\n\nХэтрүүлж болохгүй. Нэг догол мөрөнд нэг, хоёр бүтэц хэв маяг нэмдэг; арав бол бичвэрийг зохиомол болгоно. Ярианд, илтгэл тавьж байгаагүй бол fronting жүжигчилсэн сонсогдоно.",
          ),
        ),
      ],
      vocabulary: [
        w("estate", "истэйт", "an area of planned housing", "орон сууцны хороолол"),
        w("observatory", "эбзёрвэтри", "a building for watching the stars", "одон орны ажиглалтын газар"),
        w("monument", "монюмэнт", "a building or statue of historical importance", "дурсгалт цогцолбор, хөшөө"),
        w("remarkable", "римаркэбл", "worth noticing; extraordinary", "гайхалтай"),
        w("ring road", "ринг роуд", "a road that goes around a town", "тойрч өнгөрөх зам"),
        w("founder", "фаундэр", "a person who starts something", "үндэслэгч"),
        w("artificial", "артифишл", "not natural; forced", "зохиомол"),
        w("drive up", "драйв ап", "to cause to rise", "өсгөх"),
      ],
      examples: [
        ex("Gone are the days when everyone commuted by car.", "гон ар зэ дэйз уэн эвриуан комюитид бай кар", "Бүгд машинаар ажилдаа явдаг байсан цаг өнгөрлөө."),
        ex("Beyond the ring road lie the newest estates.", "бийонд зэ ринг роуд лай зэ нюист истэйтс", "Тойрч өнгөрөх замын цаана хамгийн шинэ хороолол байрлана."),
        ex("Remarkable was the speed with which the tower rose.", "римаркэбл воз зэ спийд уиз уич зэ таузэр роуз", "Цамхаг босох хурд гайхалтай байлаа."),
        ex("What the city needs is better buses, not wider roads.", "уот зэ сити нийдз из бэтэр басиз нот уайдэр роудз", "Хотод хэрэгтэй зүйл бол өргөн зам биш, илүү сайн автобус."),
      ],
      quiz: quiz([
        q("q1", bi("Which sentence uses fronting with inversion correctly?", "Аль өгүүлбэр fronting + inversion-ийг зөв хэрэглэсэн бэ?"), [o("On the hill an old observatory stands."), o("On the hill stands an old observatory."), o("On the hill does stand an old observatory."), o("Stands on the hill an old observatory.")], 1),
        q("q2", bi("'Gone are the days…' fronts the…", "'Gone are the days…' нь аль элементийг эхэнд гаргасан бэ?"), [o("object"), o("complement"), o("question word"), o("conjunction")], 1),
        q("q3", bi("Which version is most suitable for a casual chat?", "Энгийн ярианд аль хувилбар хамгийн тохиромжтой вэ?"), [o("Seldom had she felt so tired."), o("Remarkable was her tiredness."), o("I've rarely felt so tired."), o("Gone was her energy.")], 2),
        q("q4", bi("In 'It was the lack of homes that drove prices up', the focus is on…", "'It was the lack of homes that drove prices up' өгүүлбэрийн онцлол…"), [o("prices"), o("the lack of homes"), o("drove"), o("up")], 1),
      ]),
    },
  ),
  lesson(
    "c1x-city-of-tomorrow-reading",
    bi("Reading: The city of tomorrow", "Унших: Маргаашийн хот"),
    bi("Read an authentic-style feature article on urban futures and study how its language works.", "Хотын ирээдүйн тухай жинхэнэ хэв маягийн нийтлэлийг уншиж, хэл найруулгыг нь судлах."),
    {
      minutes: 30,
      blocks: [
        text(
          bi("Article: Rethinking the street", "Нийтлэл: Гудамжийг дахин бодох нь"),
          bi(
            "Twenty years ago, nobody on the council of a mid-sized European town was going to suggest closing its main street to cars. Traders would have rebelled; drivers would have protested. Yet when the street was eventually pedestrianised, it was not the disaster many had predicted. Footfall rose by a fifth within a year, and rarely has a policy won so much quiet approval.\n\nThe lesson is not that cars are the villain, but that streets are a scarce resource. Hardly had the first cafe tables appeared than neighbouring shops began to petition for the same treatment. Not until the planners measured air quality, however, did the full benefit become clear: nitrogen dioxide fell by almost a third.\n\nCritics argue that such schemes simply displace traffic and favour the wealthy, whose rents rise as the area becomes fashionable. They have a point. Gentrification is the shadow of almost every successful regeneration. Were councils to ignore it, the result would be a handsome centre that ordinary families could no longer afford. Some cities now cap rents near new parks, though such measures remain controversial.\n\nWhat the next generation of planners will need is humility. The city they inherit was shaped by decisions that seemed obvious at the time. Little did the designers of the motorway era imagine that their ring roads would one day be seen as scars. Tomorrow's city will be judged, in turn, by how well it adapts to what we cannot yet foresee.",
            "Хорин жилийн өмнө Европын дунд зэргийн хотын зөвлөлд гудамжаа машинд хаах санал тавих хүн байсангүй. Худалдаачид бослого гаргах, жолооч нар эсэргүүцэх байсан. Гэвч гудамжийг эцэст нь явган хүний бүс болгоход олон хүний таамагласан гай болсонгүй. Нэг жилийн дотор зорчигчдын тоо таван хувь өссөн бөгөөд ийм чимээгүй дэмжлэг хүлээсэн бодлого ховор байлаа.\n\nСургамж нь машин муу гэсэн үг биш, гудамж бол хомс нөөц гэдэгт оршино. Анхны кафены ширээ гарч ирэнгүүт хөрш дэлгүүрүүд ижил эмчилгээ хүсч өргөдөл гаргаж эхэлсэн. Гэвч төлөвлөгчид агаарын чанарыг хэмжсэний дараа л бүх ашиг тус тодорсон: азотын давхар исэл бараг гуравны нэгээр буурсан.\n\nШүүмжлэгчид ийм төслүүд замын хөдөлгөөнийг зөвхөн шилжүүлж, баячуудад ашигтай гэж маргадаг; бүс моданд орох тусам түрээс өсдөг. Тэд зөв. Gentrification бол бараг бүх амжилттай сэргээн босголтын сүүдэр юм. Хэрэв зөвлөлүүд үүнийг үл тоовол үр дүн нь жирийн айлууд төлж чадахгүй сайхан төв болно. Зарим хот одоо шинэ цэцэрлэгт хүрээлэнгийн ойролцоо түрээсийн дээд хязгаар тогтоож байгаа ч ийм арга хэмжээ маргаантай хэвээр.\n\nДараагийн үеийн төлөвлөгчдөд хэрэгтэй зүйл бол даруу байдал. Тэдний өвлөх хот тухайн үедээ илэрхий санагдсан шийдвэрүүдээр хэлбэржсэн. Хурдны замын эриний зураач нар тойрог замуудыг нэг л өдөр сорви гэж үзэх болно гэж төсөөлөөгүй. Маргаашийн хотыг мөн л бидний урьдчилан харж чадахгүй зүйлд хэр зохицсоноор нь дүгнэх болно.",
          ),
        ),
        text(
          bi("Language study", "Хэл найруулгын шинжилгээ"),
          bi(
            "Find these features in the text:\n• Future in the past: nobody was going to suggest; Traders would have rebelled.\n• Negative inversion: rarely has a policy won; Hardly had… than (note: formal usage prefers when, but than appears in print); Not until the planners measured… did…; Little did the designers… imagine.\n• Conditional inversion (module 7): Were councils to ignore it.\n• Focus: What the next generation of planners will need is humility.\n• Evaluative vocabulary: scarce resource, controversial, handsome, scars.\n\nTask: rewrite one paragraph in simpler English without inversion, then compare the effect.",
            "Бичвэрээс эдгээр шинжийг ол:\n• Өнгөрсөн дэх ирээдүй: nobody was going to suggest; Traders would have rebelled.\n• Үгүйсгэх үгийн inversion: rarely has a policy won; Hardly had… than (албан хэрэглээнд when илүү зөв боловч than хэвлэлд тохиолддог); Not until the planners measured… did…; Little did the designers… imagine.\n• Нөхцөлт inversion (7-р бүлэг): Were councils to ignore it.\n• Онцлох бүтэц: What the next generation of planners will need is humility.\n• Үнэлгээний үг: scarce resource, controversial, handsome, scars.\n\nДасгал: нэг догол мөрийг inversion-гүй, энгийн англиар дахин бичээд нөлөөг нь харьцуул.",
          ),
        ),
        note(bi("Note the writer's balance: a claim, a counter-view ('Critics argue…'), a concession ('They have a point'), then a conclusion. You will practise this in module 9.", "Зохиогчийн тэнцвэрийг анхаар: мэдэгдэл, эсрэг үзэл ('Critics argue…'), хүлээн зөвшөөрөлт ('They have a point'), дараа нь дүгнэлт. Үүнийг 9-р бүлэгт дадлагажуулна.")),
      ],
      vocabulary: [
        w("footfall", "футфол", "the number of people visiting a place", "зочдын урсгал, хүний тоо"),
        w("displace", "дисплэйс", "to move something from its place", "шилжүүлэх, нүүлгэх"),
        w("regeneration", "риженэрэйшн", "the improvement of a run-down area", "сэргээн босголт"),
        w("cap", "кэп", "to set an upper limit", "дээд хязгаар тогтоох"),
        w("petition", "питишн", "to formally ask authorities for something", "өргөдөл гаргах"),
        w("humility", "хюмилити", "not thinking you are better than others", "даруу байдал"),
        w("inherit", "инхэрит", "to receive from earlier generations", "өвлөх"),
        w("foresee", "форсий", "to know in advance", "урьдчилан харах"),
        w("handsome", "хэнсэм", "attractive and impressive", "сайхан, үзэмжтэй"),
      ],
      examples: [
        ex("Rarely has a policy won so much quiet approval.", "рэрли хэз э полиси уон соу мач куайэт эпрүвл", "Ийм чимээгүй дэмжлэг хүлээсэн бодлого ховор."),
        ex("Were councils to ignore gentrification, families would be priced out.", "уёр каунслз ту игнор жэнтрификэйшн фэмилиз вуд би прайст аут", "Хэрэв захиргаа gentrification-ийг үл тоовол айлууд гарахад хүрнэ."),
        ex("Little did they imagine that the ring road would become a scar.", "литл дид зэй имэджин зэт зэ ринг роуд вуд бикам э скар", "Тэд тойрог зам сорви болно гэж төсөөлөөгүй."),
        ex("What planners need is humility, not certainty.", "уот плэнэрз нийд из хюмилити нот сёртэнти", "Төлөвлөгчдөд хэрэгтэй зүйл бол итгэлтэй байдал биш, даруу байдал."),
      ],
      quiz: quiz([
        q("q1", bi("According to the article, the pedestrianised street…", "Нийтлэлийн дагуу явган хүний бүс болсон гудамж…"), [o("caused the disaster that traders predicted"), o("increased footfall and improved air quality"), o("was closed again after a year"), o("lowered rents near the park")], 1),
        q("q2", bi("What is the writer's attitude to the critics?", "Зохиогч шүүмжлэгчдэд ямар хандлагатай вэ?"), [o("Completely dismissive"), o("Mocking"), o("Partly accepting: 'They have a point'"), o("Uninterested")], 2),
        q("q3", bi("'Were councils to ignore it' means…", "'Were councils to ignore it' гэдэг нь…"), [o("If councils ignored it (hypothetical)"), o("Councils were ignoring it"), o("Councils had ignored it"), o("Councils want to ignore it")], 0),
        q("q4", bi("The final paragraph's message is that…", "Сүүлийн догол мөрийн гол санаа…"), [o("planners should copy motorway designs"), o("past decisions can look mistaken later, so adaptability matters"), o("future cities cannot be planned"), o("ring roads should be built again")], 1),
      ]),
    },
  ),
];

/* ───────────── Module 7: Mind and behaviour ───────────── */

const m7: Lesson[] = [
  lesson(
    "c1x-psychology-vocabulary",
    bi("Psychology and decision-making", "Сэтгэл судлал ба шийдвэр гаргалт"),
    bi("Words and collocations for talking about how people think, choose and are influenced.", "Хүмүүс хэрхэн бодож, сонгож, нөлөөлөлд автахыг ярихад хэрэгтэй үг, хэллэг."),
    {
      minutes: 25,
      blocks: [
        text(
          bi("How the mind shortcuts", "Оюун ухаан хэрхэн товчилдог вэ"),
          bi(
            "Psychologists describe a cognitive bias as a systematic error in thinking. Confirmation bias is our tendency to notice evidence that supports what we already believe. The anchoring effect means a first number (a price, for example) influences later judgements. Heuristics are mental shortcuts: quick, usually useful, sometimes misleading. People who rely on gut instinct (an immediate feeling, without analysis) may reach a decision faster, but not always a better one.\n\nUseful verbs: weigh up the options, jump to conclusions, second-guess yourself (doubt your own decision afterwards), rationalise a choice (find reasons after deciding), procrastinate (delay for no good reason), overthink.",
            "Сэтгэл судлаачид cognitive bias-ыг сэтгэлгээний системтэй алдаа гэж тодорхойлдог. Confirmation bias нь бидний аль хэдийн итгэдэг зүйлээ батлах баримтыг л анзаарах хандлага. Anchoring effect гэдэг нь эхний тоо (жишээ нь үнэ) дараагийн дүгнэлтэд нөлөөлөхийг хэлнэ. Heuristics бол оюуны товчлол: хурдан, ихэвчлэн хэрэгтэй, заримдаа төөрөгдүүлдэг. gut instinct (шинжилгээгүй шууд мэдрэмж)-д найддаг хүмүүс хурдан шийдэж болох ч үргэлж илүү сайн шийдвэр гаргадаггүй.\n\nХэрэгтэй үйл үгс: weigh up the options (сонголтуудыг жишиж үзэх), jump to conclusions (яаран дүгнэх), second-guess yourself (шийдсэнийхээ дараа өөрийгөө эргэлзэх), rationalise a choice (шийдсэнийхээ дараа шалтгаан олох), procrastinate (учир шалтгаангүй хойшлуулах), overthink (хэт боддог).",
          ),
        ),
        text(
          bi("Behaviour and motivation", "Зан үйл ба урам зориг"),
          bi(
            "Behaviour can be impulsive (acting without thinking), habitual (done from habit) or deliberate (carefully planned). Motivation is intrinsic when it comes from interest in the task itself, and extrinsic when it comes from rewards or pressure. A nudge is a small change in how choices are presented that gently steers behaviour: making the healthy meal the default option, for instance.\n\nNote the difference: sympathy is feeling sorry for someone, empathy is sharing or understanding their feelings. A person can be resilient (recovers well from difficulty) or vulnerable (easily harmed).",
            "Зан үйл нь impulsive (бодохгүй үйлдэх), habitual (зуршлаас үүдсэн), deliberate (сайтар төлөвлөсөн) байж болно. Motivation нь даалгаврын сонирхлоос гарвал intrinsic (дотоод), шагнал, дарамтаас гарвал extrinsic (гадаад). Nudge гэдэг нь сонголтыг танилцуулах арга барилыг бага зэрэг өөрчилж зан үйлийг зөөлөн чиглүүлэх арга: жишээ нь эрүүл хоолыг үндсэн сонголт болгох.\n\nЯлгааг анхаар: sympathy бол хэн нэгэнд харамсах, empathy бол тэдний мэдрэмжийг хуваалцах эсвэл ойлгох. Хүн resilient (хүндрэлээс сайн сэргэдэг) эсвэл vulnerable (амархан гомдож болох) байж болно.",
          ),
        ),
        note(bi("'Psychological' describes the mind (psychological stress); 'psychiatric' relates to medical treatment of mental illness. Do not use them as synonyms.", "'Psychological' оюун санааг тодорхойлно (psychological stress); 'psychiatric' нь сэтгэцийн өвчний эмнэлгийн эмчилгээтэй холбоотой. Тэдгээрийг ижил утгатай гэж хэрэглэж болохгүй.")),
      ],
      vocabulary: [
        w("cognitive bias", "когнитив байэс", "a systematic error in thinking", "танин мэдэхүйн хазайлт"),
        w("confirmation bias", "конфёмэйшн байэс", "noticing only evidence that agrees with you", "баталгаажуулах хазайлт"),
        w("heuristic", "хьюристик", "a mental shortcut for quick judgement", "оюуны товчлол"),
        w("procrastinate", "проукрэстинэйт", "to delay doing something", "хойшлуулах"),
        w("impulsive", "импалсив", "acting suddenly without thinking", "урьдчилан бодолгүй үйлдэгч"),
        w("intrinsic", "интринсик", "coming from inside; natural", "дотоод, угийн"),
        w("nudge", "наж", "a gentle push towards a choice", "зөөлөн чиглүүлэг"),
        w("resilient", "ризилиэнт", "able to recover quickly after difficulty", "тэсвэр хатуужилтай"),
        w("second-guess", "сэкэнд-гэс", "to doubt your own decision afterwards", "шийдсэнийхээ дараа эргэлзэх"),
      ],
      examples: [
        ex("Confirmation bias makes us ignore evidence we dislike.", "конфёмэйшн байэс мэйкс ас игнор эвидэнс уи дислайк", "Баталгаажуулах хазайлт биднийг дургүй баримтаа үл тоодог болгодог."),
        ex("She weighed up the options before jumping to conclusions.", "ши уэйд ап зи опшнз бифор джампинг ту кэнклүжнз", "Тэр яаран дүгнэхээсээ өмнө сонголтуудыг жишиж үзсэн."),
        ex("Making healthy food the default is a classic nudge.", "мэйкинг хэлси фүд зэ дифолт из э клэсик наж", "Эрүүл хоолыг үндсэн сонголт болгох нь сонгодог nudge юм."),
        ex("Resilient people tend to recover quickly from setbacks.", "ризилиэнт пипл тэнд ту рикавэр квикли фром сэтбэкс", "Тэсвэр хатуужилтай хүмүүс бэрхшээлээс хурдан сэргэх хандлагатай."),
      ],
      quiz: quiz([
        q("q1", bi("Reading only articles that agree with your opinion is an example of…", "Зөвхөн өөрийн санаатай нийцэх нийтлэл уншихыг юу гэх вэ?"), [o("empathy"), o("procrastination"), o("confirmation bias"), o("resilience")], 2),
        q("q2", bi("Motivation from enjoying the task itself is…", "Даалгаврыг өөрөөр нь таашаахаас үүдсэн урам зориг бол…"), [o("extrinsic"), o("intrinsic"), o("impulsive"), o("habitual")], 1),
        q("q3", bi("'Second-guess yourself' means…", "'Second-guess yourself' гэдэг нь…"), [o("to doubt a decision you have made"), o("to guess twice for fun"), o("to copy someone"), o("to decide quickly")], 0),
        q("q4", bi("Which word describes feeling what another person feels?", "Аль үг өөр хүний мэдэрч буйг мэдрэхийг тодорхойлох вэ?"), [o("sympathy"), o("heuristic"), o("nudge"), o("empathy")], 3),
      ]),
    },
  ),
  lesson(
    "c1x-advanced-conditionals",
    bi("Advanced conditionals: were to, should you, but for", "Нарийвчилсан нөхцөлт өгүүлбэр"),
    bi("Express hypothetical situations formally with inversion and with alternatives to if.", "Inversion болон if-ийн орлуулагчаар таамаглал нөхцөлийг албан ёсоор илэрхийлэх."),
    {
      minutes: 25,
      blocks: [
        text(
          bi("Inversion replaces if", "Inversion нь if-ийг орлоно"),
          bi(
            "In formal English we can drop if and invert the subject and auxiliary.\n\n• Were + subject + to + base verb (unlikely or imaginary future): Were the government to ban cars, people would protest. = If the government banned cars… Were I in your position, I would accept. = If I were in your position…\n• Should + subject + base verb (a possible but not very likely future, often in instructions): Should you need any help, please contact reception. = If you should need…\n• Had + subject + past participle (unreal past): Had they researched the market, they would not have lost so much. = If they had researched…\n\nNegative: Had it not been for her advice, we would have failed. (not 'Hadn't it been'.) For present negative: Were it not for the grant, the clinic would close.",
            "Албан англи хэлэнд if-ийг орхиж, эзэн ба туслах үйл үгийг сэлгэж болно.\n\n• Were + эзэн + to + үндсэн хэлбэр (магадлал багатай, төсөөллийн ирээдүй): Were the government to ban cars, people would protest. (Засгийн газар машиныг хориглоё гэвэл хүмүүс эсэргүүцнэ.) Were I in your position, I would accept. (Би таны байранд байсан бол зөвшөөрөх байсан.)\n• Should + эзэн + үндсэн хэлбэр (боломжтой ч магадлал багатай ирээдүй; зааварт элбэг): Should you need any help, please contact reception. (Хэрэв танд тусламж хэрэгтэй болбол хүлээн авалтад хандана уу.)\n• Had + эзэн + 3-р хэлбэр (бодит бус өнгөрсөн): Had they researched the market, they would not have lost so much. (Тэд зах зээлийг судалсан бол ийм их алдахгүй байсан.)\n\nҮгүйсгэл: Had it not been for her advice, we would have failed. (Түүний зөвлөгөө байгаагүй бол бид бүтэлгүйтэх байсан.) ('Hadn't it been' биш.) Одоогийн үгүйсгэл: Were it not for the grant, the clinic would close.",
          ),
        ),
        text(
          bi("But for, otherwise, provided, unless and mixed forms", "But for, otherwise, provided, unless ба холимог хэлбэр"),
          bi(
            "• But for + noun = if it had not been for: But for the volunteers, the event would have collapsed.\n• Otherwise = if not: Take notes; otherwise you'll forget the details.\n• Provided / providing (that), as long as: condition that must be met. I'll accept provided that the terms are fair.\n• Unless = if not: Unless we act now, the damage will be permanent.\n• Supposing / suppose / what if: Supposing she refused, what would you do?\n• Mixed conditionals: past condition, present result: If she had taken the job, she would be living in Seoul now. Present condition, past result: If he weren't so cautious, he would have invested years ago.\n• If it were not for… (present) vs. If it had not been for… (past).",
            "• But for + нэр үг = if it had not been for: But for the volunteers, the event would have collapsed. (Сайн дурынхан байгаагүй бол арга хэмжээ бүтэлгүйтэх байсан.)\n• Otherwise = if not: Take notes; otherwise you'll forget the details. (Тэмдэглэл хий, эс бөгөөс нарийн зүйлийг мартана.)\n• Provided / providing (that), as long as: заавал биелэх нөхцөл. I'll accept provided that the terms are fair. (Нөхцөл шударга байвал би зөвшөөрнө.)\n• Unless = if not: Unless we act now, the damage will be permanent. (Одоо арга хэмжээ авахгүй бол хохирол мөнхийн болно.)\n• Supposing / suppose / what if: Supposing she refused, what would you do? (Хэрэв тэр татгалзвал чи яах вэ?)\n• Холимог нөхцөл: өнгөрсөн нөхцөл, одоогийн үр дүн: If she had taken the job, she would be living in Seoul now. (Тэр тэр ажлыг авсан бол одоо Сөүлд амьдарч байх байсан.) Одоогийн нөхцөл, өнгөрсөн үр дүн: If he weren't so cautious, he would have invested years ago. (Тэр ийм болгоомжтой биш бол хэдэн жилийн өмнө хөрөнгө оруулах байсан.)",
          ),
        ),
        note(bi("Do not use will or would in the if-clause itself (If you will help me… is only polite or insistent). 'Were to' is stronger than 'were': it suggests a hypothetical event rather than a state.", "If-ийн хэсэгт will, would хэрэглэж болохгүй (If you will help me… нь зөвхөн эелдэг эсвэл шахсан хэлбэр). 'Were to' нь 'were'-ээс хүчтэй: төлөв биш төсөөллийн үйл явдлыг заадаг.")),
      ],
      vocabulary: [
        w("hypothetical", "хайпотэтикл", "imagined; not real", "таамаглалын, төсөөллийн"),
        w("collapse", "кэлэпс", "to fall down or fail suddenly", "унах, нуран унах"),
        w("terms", "тёрмз", "the conditions of an agreement", "гэрээний нөхцөл"),
        w("grant", "грант", "money given for a purpose, not repaid", "буцалтгүй тусламж"),
        w("reception", "рисэпшн", "the desk that welcomes visitors", "хүлээн авалт"),
        w("cautious", "кошэс", "careful to avoid risk", "болгоомжтой"),
        w("invest", "инвэст", "to put money into something to earn more", "хөрөнгө оруулах"),
        w("permanent", "пёрмэнэнт", "lasting for ever", "байнгын, мөнхийн"),
      ],
      examples: [
        ex("Were the company to relocate, hundreds of jobs would be lost.", "уёр зэ кампэни ту рилоукэйт хандрэдз ов джобз вуд би лост", "Компани нүүх юм бол олон зуун ажлын байр алдагдана."),
        ex("Should you have any questions, do not hesitate to contact us.", "шуд ю хэв эни квэсчнз ду нот хэзитэйт ту кэнтэкт ас", "Асуулт гарвал бидэнтэй чөлөөтэй холбоо бариарай."),
        ex("Had it not been for the grant, the project would never have started.", "хэд ит нот бин фор зэ грант зэ проджэкт вуд нэвэр хэв стартид", "Буцалтгүй тусламж байгаагүй бол төсөл хэзээ ч эхлэхгүй байсан."),
        ex("But for her patience, the negotiation would have failed.", "бат фор хёр пэйшнс зэ нигоушиэйшн вуд хэв фэйлд", "Түүний тэвчээр байгаагүй бол хэлэлцээр бүтэлгүйтэх байсан."),
        ex("If he had studied economics, he would be an analyst now.", "иф хи хэд стадид икэномикс хи вуд би эн энэлист нау", "Тэр эдийн засгийг сурсан бол одоо шинжээч байх байсан."),
      ],
      quiz: quiz([
        q("q1", bi("Rewrite: 'If they had listened, they would have avoided the error.' → ___ they listened, they would have avoided the error.", "Дахин бич: 'If they had listened…' → ___ they listened…"), [o("Had"), o("Were"), o("Should"), o("Unless")], 0),
        q("q2", bi("'___ you need further information, please call.'", "'___ you need further information, please call.'"), [o("Were"), o("Should"), o("Had"), o("But for")], 1),
        q("q3", bi("'___ the volunteers, the festival would have been cancelled.'", "'___ the volunteers, the festival would have been cancelled.'"), [o("Unless"), o("Provided"), o("Otherwise"), o("But for")], 3),
        q("q4", bi("Which is a correct mixed conditional?", "Аль нь зөв холимог нөхцөл вэ?"), [o("If I had saved more, I would be able to buy a flat now."), o("If I saved more, I would have bought a flat."), o("If I would have saved more, I buy a flat."), o("If I have saved more, I would buy a flat.")], 0),
      ]),
    },
  ),
  lesson(
    "c1x-subjunctive",
    bi("The subjunctive and suggestion verbs", "Subjunctive ба санал, шаардлагын үйл үгс"),
    bi("Use I suggest that he be…, It is vital that she go…, and fixed expressions like if need be.", "I suggest that he be…, It is vital that she go… бүтэц ба тогтсон хэллэгийг хэрэглэх."),
    {
      minutes: 22,
      blocks: [
        text(
          bi("The present subjunctive", "Одоогийн subjunctive"),
          bi(
            "After verbs and adjectives of recommendation, demand and necessity, formal English uses the base form of the verb in the that-clause, with no -s in the third person and no auxiliary.\n\n• Verbs: suggest, recommend, propose, insist, demand, require, request, urge, advise (in formal style). The committee recommended that he resign. The doctor insisted that she rest.\n• Adjectives and nouns: essential, vital, imperative, important, desirable; a requirement, a proposal. It is imperative that the report be submitted by noon.\n• Negative: put not before the verb: We suggest that she not travel alone.\n• Passive: be + past participle: The judge demanded that the evidence be presented.\n\nBritish English often replaces this by should: The committee recommended that he should resign. Both are correct; the subjunctive is more common in American English and in formal writing.",
            "Зөвлөмж, шаардлага, зайлшгүй байдлын үйл үг, тэмдэг нэрийн дараа албан англи хэлэнд that-өгүүлбэрт үйл үгийн үндсэн хэлбэрийг хэрэглэнэ: гуравдагч биед -s байхгүй, туслах үйл үггүй.\n\n• Үйл үгс: suggest, recommend, propose, insist, demand, require, request, urge, advise (албан хэв маягт). The committee recommended that he resign. (Хороо түүнийг огцрохыг зөвлөсөн.) The doctor insisted that she rest. (Эмч түүнийг амрахыг шаардсан.)\n• Тэмдэг ба нэр үг: essential, vital, imperative, important, desirable; a requirement, a proposal. It is imperative that the report be submitted by noon. (Тайланг үд хүртэл заавал ирүүлэх ёстой.)\n• Үгүйсгэл: not-ыг үйл үгийн өмнө тавина: We suggest that she not travel alone. (Бид түүнийг ганцаараа аялахгүй байхыг зөвлөж байна.)\n• Идэвхгүй: be + 3-р хэлбэр: The judge demanded that the evidence be presented.\n\nБританийн англид үүнийг ихэвчлэн should-оор солино: The committee recommended that he should resign. Хоёулаа зөв; subjunctive нь Америк англи болон албан бичигт илүү тохиолддог.",
          ),
        ),
        text(
          bi("Were, fixed phrases and other uses", "Were, тогтсон хэллэг, бусад хэрэглээ"),
          bi(
            "The past subjunctive is were for all persons after wish, if only, as if, as though, and in unreal conditions: I wish she were here. He talks as though he were the manager. If I were you…\n\nFixed expressions keep an old subjunctive: God save the Queen; Long live the republic; Be that as it may (whatever the truth); Suffice it to say (I will only say that…); Come what may (whatever happens); If need be (if necessary); So be it (let it happen); Far be it from me to criticise (I do not wish to criticise).\n\nSuggest has two meanings: suggest that + subjunctive (recommend) and suggest that + indicative (imply): The data suggest that stress affects memory (= the data indicate).",
            "Өнгөрсөн цагийн subjunctive нь wish, if only, as if, as though-ийн дараа болон бодит бус нөхцөлд бүх биед were байна: I wish she were here. (Тэр энд байсан бол.) He talks as though he were the manager. (Тэр менежер юм шиг ярьдаг.) If I were you… (Би чиний оронд байсан бол…)\n\nТогтсон хэллэгүүд хуучин subjunctive-ийг хадгалсан: God save the Queen; Long live the republic; Be that as it may (ямар ч байсан); Suffice it to say (зөвхөн хэлэхэд…); Come what may (юу ч болсон); If need be (шаардлагатай бол); So be it (тэгэх нь тэр); Far be it from me to criticise (би шүүмжлэх санаагүй).\n\nSuggest-д хоёр утга бий: suggest that + subjunctive (зөвлөх) ба suggest that + indicative (илтгэх): The data suggest that stress affects memory (өгөгдөл нь стресс ой тогтоолтод нөлөөлдгийг илтгэж байна).",
          ),
        ),
      ],
      vocabulary: [
        w("imperative", "импэративь", "absolutely necessary", "зайлшгүй шаардлагатай"),
        w("resign", "ризайн", "to leave a job officially", "огцрох"),
        w("insist", "инсист", "to demand firmly", "шаардах, зүтгэх"),
        w("urge", "ёрж", "to strongly advise", "уриалах, шаардах"),
        w("submit", "сабмит", "to hand in for judgement", "ирүүлэх, хүргүүлэх"),
        w("come what may", "кам уот мэй", "whatever happens", "юу ч болсон"),
        w("suffice it to say", "сафайс ит ту сэй", "I will only say that", "зөвхөн хэлэхэд"),
        w("if need be", "иф нийд би", "if it is necessary", "шаардлагатай бол"),
      ],
      examples: [
        ex("I suggest that he be given more time.", "ай сэджэст зэт хи би гивн мор тайм", "Түүнд илүү хугацаа өгөхийг санал болгож байна."),
        ex("It is essential that everyone attend the meeting.", "ит из исэншл зэт эвриуан этэнд зэ мийтинг", "Бүгд уулзалтад оролцох нь чухал."),
        ex("The doctor insisted that she not work overnight.", "зэ доктэр инсистид зэт ши нот уёрк оувэрнайт", "Эмч түүнийг шөнийн ээлжээр ажиллахгүй байхыг шаардсан."),
        ex("Suffice it to say that the project failed.", "сафайс ит ту сэй зэт зэ проджэкт фэйлд", "Төсөл бүтэлгүйтсэн гэж хэлэхэд хангалттай."),
      ],
      quiz: quiz([
        q("q1", bi("'The board demanded that the director ___ immediately.'", "'The board demanded that the director ___ immediately.'"), [o("resigns"), o("resigned"), o("resign"), o("will resign")], 2),
        q("q2", bi("Which sentence uses the subjunctive correctly?", "Аль өгүүлбэр subjunctive-ийг зөв хэрэглэсэн бэ?"), [o("It is vital that she is informed."), o("It is vital that she be informed."), o("It is vital that she being informed."), o("It is vital that she informs.")], 1),
        q("q3", bi("'I wish he ___ here now.'", "'I wish he ___ here now.'"), [o("was being"), o("will be"), o("were"), o("is")], 2),
        q("q4", bi("'Come what may' means…", "'Come what may' гэдэг нь…"), [o("whatever happens"), o("if you come"), o("what may come tomorrow only"), o("do not come")], 0),
      ]),
    },
  ),
  lesson(
    "c1x-choices-and-regret",
    bi("Choices, regrets and wishes", "Сонголт, харамсал, хүсэл"),
    bi("Talk about decisions and their consequences using wish, if only, would rather and it's time.", "Wish, if only, would rather, it's time ашиглан шийдвэр ба үр дагаврын тухай ярих."),
    {
      minutes: 22,
      blocks: [
        text(
          bi("Wish, if only and regret", "Wish, if only ба харамсал"),
          bi(
            "Wish and if only express regret or dissatisfaction. The tense moves one step back.\n• Present situation: I wish I had more time. If only I knew the answer. (Past simple for present.)\n• Past situation: I wish I had chosen another course. If only we had listened. (Past perfect.)\n• Annoyance about someone's behaviour or a future change: I wish you would stop interrupting. If only the weather would improve. (would + base verb; not used with I for your own actions.)\n• Wish + were: I wish I were taller.\n\nOther regret structures: I should have…, I ought to have…, Looking back, I regret not taking…, I regret to say (formal news).",
            "Wish, if only нь харамсал, сэтгэл хангалуун бус байдлыг илэрхийлнэ. Цаг нэг шат ухарна.\n• Одоогийн нөхцөл: I wish I had more time. (Надад илүү цаг байсан болоосой.) If only I knew the answer. (Өнгөрсөн энгийн цаг одоог заана.)\n• Өнгөрсөн нөхцөл: I wish I had chosen another course. (Би өөр курс сонгосон бол.) If only we had listened. (Өнгөрсөн төгс цаг.)\n• Хэн нэгний зан авираас дургүйцэх эсвэл ирээдүйн өөрчлөлт: I wish you would stop interrupting. (Чи таслахаа болиоч.) If only the weather would improve. (would + үндсэн хэлбэр; өөрийн үйлдэлд I-тэй хамт хэрэглэхгүй.)\n• Wish + were: I wish I were taller.\n\nБусад харамслын бүтэц: I should have…, I ought to have…, Looking back, I regret not taking…, I regret to say (албан мэдээ).",
          ),
        ),
        text(
          bi("Would rather, it's time, had better", "Would rather, it's time, had better"),
          bi(
            "• would rather + base verb (same subject): I'd rather decide alone.\n• would rather + subject + past simple (different subject, present or future): I'd rather you didn't tell her. (past form, present meaning)\n• would rather + subject + past perfect (regret about the past): I'd rather you had told me earlier.\n• It's (high) time + subject + past simple: It's high time we reviewed the policy. (We should have already.)\n• had better + base verb: You'd better double-check the figures. (a warning; unlike should, it implies a bad result otherwise.)\n• supposing, as if / as though + past: He behaves as if he owned the place.",
            "• would rather + үндсэн хэлбэр (ижил эзэн): I'd rather decide alone. (Би ганцаараа шийдэхийг илүүд үздэг.)\n• would rather + эзэн + өнгөрсөн энгийн (өөр эзэн, одоо эсвэл ирээдүй): I'd rather you didn't tell her. (Чи түүнд хэлэхгүй байсан нь дээр.) (өнгөрсөн хэлбэр, одоогийн утга)\n• would rather + эзэн + өнгөрсөн төгс (өнгөрсөнд харамсах): I'd rather you had told me earlier. (Чи надад эрт хэлсэн бол дээр байсан.)\n• It's (high) time + эзэн + өнгөрсөн энгийн: It's high time we reviewed the policy. (Бодлогоо эргэн харах цаг аль хэдийн болсон.) (Бид өмнө нь хийх ёстой байсан.)\n• had better + үндсэн хэлбэр: You'd better double-check the figures. (анхааруулга; should-оос ялгаатай нь үгүй бол муу үр дагавар гарна гэсэн санаа.)\n• as if / as though + өнгөрсөн: He behaves as if he owned the place. (Тэр өөрийн газар шиг аашилдаг.)",
          ),
        ),
        note(bi("It's time we left is about now, but the verb looks past. This is the same 'unreal past' as in I wish I knew.", "It's time we left нь одоо тухай боловч үйл үг нь өнгөрсөн хэлбэртэй. Энэ нь I wish I knew-тэй ижил 'бодит бус өнгөрсөн' юм.")),
      ],
      vocabulary: [
        w("regret", "ригрэт", "to feel sorry about something you did or did not do", "харамсах"),
        w("interrupt", "интэрапт", "to speak while someone else is speaking", "таслах"),
        w("hindsight", "хайндсайт", "understanding something after it has happened", "дараа нь ойлгох байдал"),
        w("dilemma", "дилэмэ", "a difficult choice between two options", "хоёр сонголтын хоорондох хүндрэл"),
        w("take a gamble", "тэйк э гэмбл", "to take a risk", "эрсдэл хийх"),
        w("settle for", "сэтл фор", "to accept less than you wanted", "бага зүйлээр хангалуун байх"),
        w("overlook", "оуверлук", "to fail to notice or consider", "анзааралгүй өнгөрөөх"),
        w("double-check", "дабл-чэк", "to check again carefully", "дахин нягтлах"),
      ],
      examples: [
        ex("I wish I had taken the other job offer.", "ай уиш ай хэд тэйкн зи азэр джоб оффэр", "Тэр нөгөө ажлын саналыг авсан бол гэж боддог."),
        ex("If only people would think before they spend.", "иф оунли пипл вуд синк бифор зэй спэнд", "Хүмүүс зарцуулахаасаа өмнө бодсон болоосой."),
        ex("I'd rather you hadn't mentioned it to her.", "айд разэр ю хэднт мэншнд ит ту хёр", "Чи түүнд үүнийг дурдаагүй бол дээр байсан."),
        ex("It's high time we made a decision.", "итс хай тайм уи мэйд э дисижн", "Шийдвэр гаргах цаг аль хэдийн болсон."),
      ],
      quiz: quiz([
        q("q1", bi("'I wish I ___ more careful with the contract last year.'", "'I wish I ___ more careful with the contract last year.'"), [o("am"), o("had been"), o("would be"), o("have been")], 1),
        q("q2", bi("'It's high time we ___ the problem.'", "'It's high time we ___ the problem.'"), [o("address"), o("will address"), o("addressed"), o("are addressing")], 2),
        q("q3", bi("'I'd rather you ___ smoke here.' (present request)", "'I'd rather you ___ smoke here.' (одоогийн хүсэлт)"), [o("don't"), o("didn't"), o("wouldn't"), o("haven't")], 1),
        q("q4", bi("'I wish you would stop interrupting' expresses…", "'I wish you would stop interrupting' нь…"), [o("regret about the past"), o("a polite offer"), o("a plan"), o("annoyance at someone's present behaviour")], 3),
      ]),
    },
  ),
  lesson(
    "c1x-decision-dialogue",
    bi("Dialogue: A decision under pressure", "Харилцан яриа: Шахалтын дор гаргах шийдвэр"),
    bi("Follow a realistic conversation between a manager and a psychologist and notice conditionals and subjunctive in use.", "Менежер ба сэтгэл судлаачийн бодит яриаг уншиж, нөхцөлт өгүүлбэр ба subjunctive-ийг ажигла."),
    {
      minutes: 28,
      blocks: [
        text(
          bi("Dialogue: Should we close the factory?", "Яриа: Үйлдвэрээ хаах уу?"),
          bi(
            "Anna (operations director): I'll be honest, Dr Hale. We have until Friday, and I keep going round in circles. Were we to close the northern plant, we would save a fortune. But had I known two years ago how the market would turn, I would never have expanded it.\n\nDr Hale: That sounds like the sunk-cost fallacy: you have invested so much that stopping feels like admitting defeat. The question is not what you have already spent, but what is best from here.\n\nAnna: My board insists that the decision be made unanimously. Some of them are already rationalising it either way.\n\nDr Hale: That is natural. I would suggest that each member write down their reasoning separately before the meeting, so nobody is anchored by the first speaker. Should the discussion become heated, take a short break.\n\nAnna: And if we get it wrong? I wish I had a crystal ball.\n\nDr Hale: Every decision under uncertainty can look wrong in hindsight. Had you waited another year, you might have lost more. It is imperative that you judge the decision by the quality of your process, not only by the outcome. And it's high time you stopped second-guessing yourself.\n\nAnna: Provided the figures hold up, I'll recommend closure. If need be, we can retrain the staff. Come what may, I'd rather face it than put it off.",
            "Анна (үйл ажиллагааны захирал): Шударгаар хэлэхэд, доктор Хэйл, бидэнд баасан гариг хүртэл хугацаа байна, би эргэлдэж л байна. Хойд үйлдвэрээ хаавал асар их мөнгө хэмнэнэ. Гэхдээ зах зээл ингэж эргэнэ гэдгийг хоёр жилийн өмнө мэдсэн бол би үүнийг хэзээ ч өргөжүүлэхгүй байсан.\n\nДоктор Хэйл: Энэ нь нэгэнт зарцуулсан зардлын төөрөгдөл сонсогдож байна: та маш их хөрөнгө оруулсан тул зогсоох нь ялагдлаа хүлээн зөвшөөрөх мэт санагддаг. Асуулт нь аль хэдийн зарцуулсан зүйл биш, одооноос юу хамгийн сайн нь вэ гэдэг.\n\nАнна: Манай удирдах зөвлөл шийдвэрийг санал нэгтэйгээр гаргахыг шаардаж байна. Зарим нь аль хэдийн аль ч талд шалтаг хайж эхэлсэн.\n\nДоктор Хэйл: Энэ нь ердийн зүйл. Би гишүүн бүр хуралдахаас өмнө дангаараа үндэслэлээ бичихийг санал болгоно, ингэвэл хэн ч эхний үг хэлэгчээс хамаарахгүй. Хэрэв хэлэлцүүлэг хурцдвал богино завсарлага аваарай.\n\nАнна: Хэрэв бид алдвал яах вэ? Надад булангийн шил байсан болоосой.\n\nДоктор Хэйл: Тодорхойгүй байдлын дор гаргасан шийдвэр бүр дараа нь буруу мэт харагдаж болно. Та дахин нэг жил хүлээсэн бол илүү их алдах байсан байж магадгүй. Шийдвэрийг зөвхөн үр дүнгээр биш, үйл явцынхаа чанараар үнэлэх нь зайлшгүй чухал. Өөрийгөө эргэлзэх цаг аль хэдийн болсон.\n\nАнна: Тоо баримт тогтвортой бол би хаахыг зөвлөнө. Шаардлагатай бол ажилтнуудыг дахин сургана. Юу ч болсон хойшлуулахаасаа илүү тулгарахыг илүүд үзнэ.",
          ),
        ),
        text(
          bi("What to notice", "Юуг анхаарах вэ"),
          bi(
            "Find: Were we to close (hypothetical future), had I known… would never have expanded (unreal past), insists that the decision be made (subjunctive), Should the discussion become heated (should-inversion), Had you waited (past inversion), I wish I had (present wish), it is imperative that you judge (subjunctive), it's high time you stopped (unreal past), provided, if need be, come what may (fixed phrases), I'd rather face it (preference).\n\nPsychological ideas: sunk-cost fallacy (continuing because of past investment), anchoring (the first speaker influences others), hindsight (judging a decision by its result).",
            "Ол: Were we to close (таамаглалын ирээдүй), had I known… would never have expanded (бодит бус өнгөрсөн), insists that the decision be made (subjunctive), Should the discussion become heated (should-inversion), Had you waited (өнгөрсөн inversion), I wish I had (одоогийн хүсэл), it is imperative that you judge (subjunctive), it's high time you stopped (бодит бус өнгөрсөн), provided, if need be, come what may (тогтсон хэллэг), I'd rather face it (давуу сонголт).\n\nСэтгэл судлалын ойлголтууд: sunk-cost fallacy (өмнөх хөрөнгө оруулалтаас болж үргэлжлүүлэх), anchoring (эхний ярьсан хүн бусдад нөлөөлөх), hindsight (шийдвэрийг үр дүнгээр нь дүгнэх).",
          ),
        ),
      ],
      vocabulary: [
        w("sunk cost", "сангк кост", "money already spent that cannot be recovered", "буцаан авч болохгүй зарцуулсан зардал"),
        w("fallacy", "фэлэси", "a mistaken belief based on faulty reasoning", "төөрөгдөл, буруу логик"),
        w("unanimously", "юнэнимэсли", "with everyone agreeing", "санал нэгтэйгээр"),
        w("heated", "хийтид", "angry or intense", "халуун, хурц"),
        w("go round in circles", "гоу раунд ин сёрклз", "to discuss without making progress", "урагшлалгүй эргэлдэх"),
        w("put off", "пут оф", "to delay", "хойшлуулах"),
        w("retrain", "ритрэйн", "to teach new job skills", "дахин сургах"),
        w("under uncertainty", "андэр ансёртэнти", "without knowing what will happen", "тодорхойгүй нөхцөлд"),
        w("crystal ball", "кристл бол", "an imagined object for seeing the future", "ирээдүйг үзэх шидэт бөмбөлөг"),
      ],
      examples: [
        ex("Were we to close the plant, we would save a fortune.", "уёр уи ту клоуз зэ плант уи вуд сэйв э фортьюн", "Бид үйлдвэрээ хаавал асар их мөнгө хэмнэнэ."),
        ex("The board insists that the decision be unanimous.", "зэ борд инсистс зэт зэ дисижн би юнэнимэс", "Удирдах зөвлөл шийдвэр санал нэгтэй байхыг шаардаж байна."),
        ex("Should the discussion become heated, take a break.", "шуд зэ дискашн бикам хийтид тэйк э брэйк", "Хэлэлцүүлэг хурцдвал завсарла."),
        ex("Come what may, I'd rather face it than put it off.", "кам уот мэй айд разэр фэйс ит зэн пут ит оф", "Юу ч болсон хойшлуулахаасаа тулгарахыг илүүд үзнэ."),
      ],
      quiz: quiz([
        q("q1", bi("Dr Hale suggests that board members…", "Доктор Хэйл удирдах зөвлөлийн гишүүдэд юу зөвлөж байна вэ?"), [o("vote in public first"), o("write down reasoning separately before the meeting"), o("let the director speak first"), o("wait another year")], 1),
        q("q2", bi("The 'sunk-cost fallacy' means…", "'Sunk-cost fallacy' гэдэг нь…"), [o("continuing because of what has already been spent"), o("saving money by closing"), o("ignoring all past data"), o("deciding quickly")], 0),
        q("q3", bi("'Had I known two years ago…' is equivalent to…", "'Had I known two years ago…' нь…-тэй дүйнэ."), [o("If I know…"), o("If I would know…"), o("If I knew…"), o("If I had known…")], 3),
        q("q4", bi("Which sentence from the dialogue shows the subjunctive?", "Харилцан яриаг дундаас аль өгүүлбэр subjunctive-ийг харуулж байна вэ?"), [o("The board insists that the decision be made unanimously."), o("We have until Friday."), o("I'll recommend closure."), o("I keep going round in circles.")], 0),
      ]),
    },
  ),
];

export const englishC1Part2: Module[] = [
  mod(6, "cities-and-the-future", bi("Cities and the future", "Хот ба ирээдүй"), bi("Urban planning and sustainability, the future in the past, negative inversion, fronting for emphasis, and a reading on the city of tomorrow.", "Хот төлөвлөлт ба тогтвортой байдал, өнгөрсөн дэх ирээдүй, үгүйсгэлийн урвуу эрэмбэ, онцлох бүтэц, ирээдүйн хотын тухай уншлага."), m6),
  mod(7, "mind-and-behaviour", bi("Mind and behaviour", "Оюун ухаан ба зан төлөв"), bi("Psychology vocabulary, advanced conditionals, the subjunctive, choices and regret, and a dialogue about a difficult decision.", "Сэтгэл судлалын үгс, ахисан нөхцөл, subjunctive, сонголт ба харамсал, хэцүү шийдвэрийн тухай яриа."), m7),
];

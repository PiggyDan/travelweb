import type { Module } from "../types";
import { bi } from "./build";
import { L, mod, N, T } from "./adv-common";

/*
 * Spanish — Mastery C2, modules 7–8, for Mongolian speakers. To be checked by a Spanish teacher.
 */

/* ───────────── Module 7: Legal, economic and administrative Spanish ───────────── */

const m7 = [
  L(
    "sc2-lenguaje-juridico",
    ["Legal Spanish", "Хуулийн испани хэл"],
    ["A tenor de lo dispuesto, sin perjuicio de, and Latin phrases.", "A tenor de lo dispuesto, sin perjuicio de ба латин хэллэг."],
    24,
    [
      T(
        "Fixed formulas",
        "Тогтсон томьёо",
        "Legal Spanish is conservative and formulaic:\n• de conformidad con / a tenor de lo dispuesto en el artículo 5 — in accordance with article 5.\n• en virtud de — by virtue of.\n• sin perjuicio de — without prejudice to (the other rule still applies).\n• el que suscribe — the undersigned.\n• Expone… Solicita… — the two parts of a formal petition (instancia).\n• Latin: de facto, ad hoc, in dubio pro reo (if in doubt, for the accused), ex officio.\n\nCourt vocabulary: el demandante / el demandado (claimant / defendant in civil cases), el acusado (criminal), la sentencia, el fallo (the ruling), el recurso (appeal), el juzgado (court), el tribunal, la fiscalía (prosecution).\n\nA growing movement for lenguaje claro asks courts and governments to write so that citizens can understand.",
        "Хуулийн испани хэл консерватив, тогтсон томьёотой:\n• de conformidad con / a tenor de lo dispuesto en el artículo 5 — 5 дугаар зүйлд заасны дагуу.\n• en virtud de — … үндэслэн.\n• sin perjuicio de — … -г хөндөхгүйгээр (нөгөө дүрэм мөн хэрэгжинэ).\n• el que suscribe — доор гарын үсэг зурсан.\n• Expone… Solicita… — албан өргөдлийн (instancia) хоёр хэсэг: тайлбарлах… хүсэх…\n• Латин: de facto, ad hoc, in dubio pro reo (эргэлзээтэй бол яллагдагчийн талд), ex officio.\n\nШүүхийн үгс: el demandante / el demandado (иргэний хэрэгт нэхэмжлэгч / хариуцагч), el acusado (эрүүгийн хэрэгт яллагдагч), la sentencia (шийдвэр), el fallo (шийдвэрийн тогтоох хэсэг), el recurso (давж заалдах), el juzgado (шүүх), el tribunal, la fiscalía (прокурор).\n\nLenguaje claro (ойлгомжтой хэл) хөдөлгөөн шүүх, засгийн газрыг иргэд ойлгохуйц бичихийг шаардаж байна.",
      ),
    ],
    [
      ["a tenor de", "а тэнор дэ", "in accordance with", "… -ын дагуу"],
      ["sin perjuicio de", "син пэрхуисио дэ", "without prejudice to", "… -г хөндөхгүйгээр"],
      ["el demandante", "эль дэмандантэ", "claimant, plaintiff", "нэхэмжлэгч"],
      ["la sentencia", "ла сэнтэнсиа", "judgment", "шүүхийн шийдвэр"],
      ["el recurso", "эль рэкурсо", "appeal", "давж заалдах гомдол"],
      ["el lenguaje claro", "эль лэнгуахэ кларо", "plain language", "ойлгомжтой хэл"],
    ],
    [
      ["De conformidad con el artículo 5, se concede el permiso.", "дэ конформидад кон эль артикуло синко, сэ консэдэ эль пэрмисо", "5 дугаар зүйлийн дагуу зөвшөөрөл олгоно."],
      ["El demandado presentó un recurso contra la sentencia.", "эль дэмандадо прэсэнто ун рэкурсо контра ла сэнтэнсиа", "Хариуцагч шийдвэрийн эсрэг давж заалдах гомдол гаргасан."],
      ["In dubio pro reo: en caso de duda, a favor del acusado.", "ин дубио про рэо: эн касо дэ дуда, а фавор дэль акусадо", "Эргэлзээтэй бол яллагдагчийн талд."],
    ],
    [
      ["“A tenor de lo dispuesto en” means…", "«A tenor de lo dispuesto en» гэдэг нь…", ["in accordance with", "against", "in spite of", "instead of"], 0],
      ["In a civil case, the person who sues is…", "Иргэний хэрэгт нэхэмжлэл гаргагч…", ["el demandante", "el demandado", "el fiscal", "el juez"], 0],
      ["In dubio pro reo means…", "In dubio pro reo гэдэг нь…", ["if in doubt, decide for the accused", "the king is above the law", "by default", "for this purpose"], 0],
      ["El recurso is…", "El recurso бол…", ["an appeal", "a lawyer", "a fine", "a prison"], 0],
    ],
  ),
  L(
    "sc2-contratos",
    ["Reading a contract", "Гэрээ унших"],
    ["Las partes, cláusulas, rescindir, prórroga.", "Талууд, заалт, цуцлах, сунгах."],
    22,
    [
      T(
        "Anatomy of a contract",
        "Гэрээний бүтэц",
        "A Spanish contract (for example a contrato de arrendamiento, a rental contract) usually has:\n• Reunidos — who the parties are: De una parte, D. … (arrendador / landlord); de otra parte, D.ª … (arrendataria / tenant).\n• Exponen — the background.\n• Cláusulas — numbered clauses: Primera. Objeto. Segunda. Duración. Tercera. Renta…\n• Signatures: firman por duplicado y a un solo efecto (two copies with the same effect).\n\nKey verbs and nouns: rescindir / resolver el contrato (terminate), la prórroga (extension), prorrogarse tácitamente (renew automatically), la fianza (deposit), el preaviso (notice), el incumplimiento (breach), la penalización.\n\nWatch the future in clauses: El arrendatario deberá abonar la renta… = must pay. Abonar here means to pay.",
        "Испани гэрээ (жишээ нь contrato de arrendamiento, түрээсийн гэрээ) ихэвчлэн:\n• Reunidos — талууд хэн бэ: De una parte, D. … (arrendador / түрээслүүлэгч); de otra parte, D.ª … (arrendataria / түрээслэгч).\n• Exponen — суурь нөхцөл.\n• Cláusulas — дугаарласан заалт: Primera. Objeto (зүйл). Segunda. Duración (хугацаа). Tercera. Renta (түрээсийн төлбөр)…\n• Гарын үсэг: firman por duplicado y a un solo efecto (ижил хүчинтэй хоёр хувь).\n\nГол үйл үг, нэр үг: rescindir / resolver el contrato (цуцлах), la prórroga (сунгалт), prorrogarse tácitamente (автоматаар сунгагдах), la fianza (барьцаа), el preaviso (урьдчилсан мэдэгдэл), el incumplimiento (зөрчил), la penalización (торгууль).\n\nЗаалт дахь ирээдүй цагийг анхаар: El arrendatario deberá abonar la renta… = төлөх ёстой. Энд abonar нь төлөх гэсэн утгатай.",
      ),
      N("Before signing anything in a foreign language, ask for time to read it and, for important contracts, consult a lawyer. Mediation of contracts is a real C2 skill.", "Гадаад хэл дээрх юуг ч гарын үсэг зурахаас өмнө унших хугацаа хүс, чухал гэрээний хувьд хуульчтай зөвлөлдөөрэй. Гэрээг зуучлах нь C2-ийн бодит ур чадвар."),
    ],
    [
      ["la cláusula", "ла клаусула", "clause", "заалт"],
      ["rescindir", "рэсиндир", "to terminate", "цуцлах"],
      ["la prórroga", "ла пророга", "extension", "сунгалт"],
      ["el preaviso", "эль прэависо", "notice period", "урьдчилсан мэдэгдэл"],
      ["el incumplimiento", "эль инкумплимиэнто", "breach", "зөрчил"],
      ["abonar", "абонар", "to pay (formal)", "төлөх (албан)"],
    ],
    [
      ["El contrato se prorrogará tácitamente por un año.", "эль контрато сэ проррогара таситамэнтэ пор ун аньо", "Гэрээ нэг жилээр автоматаар сунгагдана."],
      ["Cualquiera de las partes podrá rescindirlo con un mes de preaviso.", "куалькиэра дэ лас партэс подра рэсиндирло кон ун мэс дэ прэависо", "Талуудын аль нь ч нэг сарын урьдчилсан мэдэгдэлтэйгээр цуцалж болно."],
      ["El arrendatario deberá abonar la renta antes del día cinco.", "эль аррэндатарио дэбэра абонар ла рэнта антэс дэль диа синко", "Түрээслэгч түрээсийн төлбөрийг таван хоногоос өмнө төлөх ёстой."],
    ],
    [
      ["Rescindir el contrato means…", "Rescindir el contrato гэдэг нь…", ["to terminate the contract", "to sign it", "to copy it", "to extend it"], 0],
      ["La prórroga is…", "La prórroga бол…", ["an extension", "a penalty", "a deposit", "a signature"], 0],
      ["“Firman por duplicado” means they sign…", "«Firman por duplicado» гэдэг нь… гарын үсэг зурна", ["two copies", "twice the price", "with two lawyers", "a fake copy"], 0],
      ["In contracts, abonar means…", "Гэрээнд abonar гэдэг нь…", ["to pay", "to fertilise", "to subscribe to a magazine", "to cancel"], 0],
    ],
  ),
  L(
    "sc2-economia",
    ["Economic Spanish across countries", "Орон орны эдийн засгийн испани хэл"],
    ["Tipo or tasa de interés, inflación, dolarización.", "Tipo эсвэл tasa de interés, инфляц, долларжилт."],
    23,
    [
      T(
        "Same idea, different words",
        "Нэг санаа, өөр үг",
        "• Interest rate: el tipo de interés (Spain) / la tasa de interés (Latin America).\n• GDP: el PIB (producto interior bruto in Spain, producto interno bruto in Latin America).\n• Inflation: la inflación; hyperinflation: la hiperinflación (Venezuela and Argentina have suffered very high inflation in recent decades).\n• la deuda pública, el déficit, el superávit, la recesión, la recuperación.\n• Central banks: el Banco Central Europeo (Spain uses the euro), el Banco de México, el Banco Central de la República Argentina.\n• Dolarización: Ecuador (2000) and El Salvador (2001) adopted the US dollar as their currency.\n\nExpressing figures: El PIB creció un 2,5 % (Spain writes a comma for decimals and a space before %; Mexico and some countries use a decimal point). Miles de millones = billions (English), not “billones” (= a million million).",
        "• Хүүгийн түвшин: el tipo de interés (Испани) / la tasa de interés (Латин Америк).\n• ДНБ: el PIB (Испанид producto interior bruto, Латин Америкт producto interno bruto).\n• Инфляц: la inflación; хэт инфляц: la hiperinflación (Венесуэл, Аргентин сүүлийн хэдэн арван жилд маш өндөр инфляцад нэрвэгдсэн).\n• la deuda pública (улсын өр), el déficit, el superávit (ашиг), la recesión, la recuperación (сэргэлт).\n• Төв банкууд: el Banco Central Europeo (Испани евро хэрэглэдэг), el Banco de México, el Banco Central de la República Argentina.\n• Dolarización (долларжилт): Эквадор (2000), Эль Сальвадор (2001) АНУ-ын долларыг мөнгөн тэмдэгтээ болгосон.\n\nТоо илэрхийлэх: El PIB creció un 2,5 % (Испанид аравтын бутархайд таслал, %-ийн өмнө зай тавина; Мексик болон зарим оронд цэг хэрэглэдэг). Miles de millones = англи «billion», «billones» биш (= сая сая).",
      ),
    ],
    [
      ["el tipo de interés", "эль типо дэ интэрэс", "interest rate (Spain)", "хүүгийн түвшин (Испани)"],
      ["el PIB", "эль пиб", "GDP", "ДНБ"],
      ["la deuda pública", "ла дэуда публика", "public debt", "улсын өр"],
      ["la recesión", "ла рэсэсион", "recession", "уналт"],
      ["la dolarización", "ла доларисасион", "dollarisation", "долларжилт"],
      ["miles de millones", "милэс дэ мильонэс", "billions", "тэрбум"],
    ],
    [
      ["El Banco Central subió la tasa de interés.", "эль банко сэнтраль субио ла таса дэ интэрэс", "Төв банк хүүгийн түвшинг өсгөсөн."],
      ["Ecuador adoptó el dólar en el año 2000.", "экуадор адопто эль долар эн эль аньо дос миль", "Эквадор 2000 онд долларыг нэвтрүүлсэн."],
      ["La deuda supera los diez mil millones de dólares.", "ла дэуда супэра лос диэс миль мильонэс дэ доларэс", "Өр арван тэрбум доллараас давж байна."],
    ],
    [
      ["In Latin America, “interest rate” is usually…", "Латин Америкт «хүүгийн түвшин» ихэвчлэн…", ["la tasa de interés", "el tipo de interés", "la renta", "la cuota"], 0],
      ["Which countries use the US dollar as currency?", "Аль орнууд АНУ-ын долларыг мөнгөн тэмдэгт болгодог вэ?", ["Ecuador and El Salvador", "Mexico and Chile", "Spain and Peru", "Cuba and Bolivia"], 0],
      ["English “one billion” in Spanish is…", "Англи «one billion» испаниар…", ["mil millones", "un billón", "un millón", "cien millones"], 0],
      ["La recesión is…", "La recesión бол…", ["an economic downturn", "a holiday", "a tax", "a bank"], 0],
    ],
  ),
  L(
    "sc2-negociacion",
    ["Negotiation and business culture", "Хэлэлцээ ба бизнесийн соёл"],
    ["Relationships first, la sobremesa and tú or usted at work.", "Эхлээд харилцаа, la sobremesa ба ажил дээр tú эсвэл usted."],
    22,
    [
      T(
        "Language of negotiation",
        "Хэлэлцээний хэл",
        "• Opening positions: Nuestra propuesta es… / Estaríamos dispuestos a… / Partimos de la base de que…\n• Conditions: Siempre y cuando…, A cambio de…, Con la condición de que… (+ subjunctive).\n• Softening a refusal: Lamentablemente, eso queda fuera de nuestras posibilidades. / Nos resultaría difícil aceptar…\n• Closing: Entonces, ¿cerramos el trato? / Lo dejamos por escrito.\n\nCulture: in much of Latin America and Spain, business relationships are personal; small talk, shared meals and la sobremesa (staying at the table talking after a meal) build trust. Usted is safe at first; in Spain, tú becomes common quickly, even with managers. Directness varies: Spaniards are often more direct than Mexicans or Colombians, who may avoid a blunt “no”.",
        "• Анхны байр суурь: Nuestra propuesta es… / Estaríamos dispuestos a… / Partimos de la base de que…\n• Нөхцөл: Siempre y cuando…, A cambio de…, Con la condición de que… (+ subjuntivo).\n• Татгалзлыг зөөлрүүлэх: Lamentablemente, eso queda fuera de nuestras posibilidades. / Nos resultaría difícil aceptar…\n• Хаах: Entonces, ¿cerramos el trato? / Lo dejamos por escrito.\n\nСоёл: Латин Америк, Испанийн ихэнх хэсэгт бизнесийн харилцаа хувийн шинжтэй; жижиг яриа, хамтын хоол, la sobremesa (хоолны дараа ширээндээ үлдэж ярилцах) итгэлцэл бий болгодог. Эхэндээ usted найдвартай; Испанид менежертэй ч tú хурдан түгээмэл болдог. Шулуун байдал өөр өөр: испаничууд мексик, колумб хүмүүсээс ихэвчлэн шулуун байдаг бөгөөд сүүлийнхүүд шууд «үгүй» гэхээс зайлсхийж болно.",
      ),
    ],
    [
      ["la propuesta", "ла пропуэста", "proposal", "санал"],
      ["a cambio de", "а камбио дэ", "in exchange for", "… -ын оронд"],
      ["cerrar un trato", "сэррар ун трато", "to close a deal", "хэлэлцээр хийх"],
      ["la sobremesa", "ла собрэмэса", "after-meal conversation", "хоолны дараах яриа"],
      ["dispuesto a", "диспуэсто а", "willing to", "… -д бэлэн"],
      ["la confianza", "ла конфианса", "trust", "итгэлцэл"],
    ],
    [
      ["Estaríamos dispuestos a bajar el precio a cambio de un contrato más largo.", "эстариамос диспуэстос а бахар эль прэсио а камбио дэ ун контрато мас ларго", "Урт хугацааны гэрээний оронд үнээ буулгахад бэлэн байна."],
      ["Lamentablemente, eso queda fuera de nuestras posibilidades.", "ламэнтаблэмэнтэ, эсо кэда фуэра дэ нуэстрас посибилидадэс", "Харамсалтай нь, энэ бидний боломжоос гадна."],
      ["Durante la sobremesa se cerró el trato.", "дурантэ ла собрэмэса сэ сэрро эль трато", "Хоолны дараах ярианы үеэр хэлэлцээр хийгдсэн."],
    ],
    [
      ["La sobremesa is…", "La sobremesa бол…", ["conversation at the table after a meal", "a dessert", "a meeting room", "a tablecloth"], 0],
      ["Con la condición de que is followed by…", "Con la condición de que-ийн дараа…", ["the subjunctive", "the indicative", "an infinitive", "a noun"], 0],
      ["A soft refusal is…", "Зөөлөн татгалзал…", ["Nos resultaría difícil aceptar…", "¡No!", "Imposible, adiós.", "Eso es ridículo."], 0],
      ["Cerrar un trato means…", "Cerrar un trato гэдэг нь…", ["to close a deal", "to close a shop", "to break a promise", "to end a friendship"], 0],
    ],
  ),
  L(
    "sc2-tramites",
    ["Bureaucracy: trámites and formal requests", "Хүнд суртал: бичиг баримтын ажил ба албан хүсэлт"],
    ["Cita previa, empadronarse, silencio administrativo.", "Cita previa, empadronarse, silencio administrativo."],
    22,
    [
      T(
        "Dealing with the administration",
        "Захиргаатай харьцах",
        "• hacer un trámite / hacer gestiones — do paperwork.\n• pedir cita previa — book an appointment (often obligatory in Spain).\n• empadronarse — register your address with the town hall (el padrón) in Spain.\n• el NIE (número de identidad de extranjero) — a foreigner's identification number in Spain.\n• la ventanilla, el formulario, la instancia (formal request), el justificante (proof), compulsar / la copia compulsada (certified copy), el plazo (deadline).\n• el silencio administrativo — when the administration does not answer within the legal period; depending on the case, it counts as a yes (positivo) or a no (negativo).\n\nA formal request: D./D.ª [nombre], con NIE …, y domicilio en …, EXPONE: que… SOLICITA: que… En Madrid, a 3 de marzo de 2027.",
        "• hacer un trámite / hacer gestiones — бичиг баримтын ажил хийх.\n• pedir cita previa — цаг захиалах (Испанид ихэвчлэн заавал).\n• empadronarse — Испанид хотын захиргааны бүртгэл (el padrón)-д хаягаа бүртгүүлэх.\n• el NIE (número de identidad de extranjero) — Испани дахь гадаадын иргэний бүртгэлийн дугаар.\n• la ventanilla (цонх), el formulario (маягт), la instancia (албан хүсэлт), el justificante (нотлох баримт), compulsar / la copia compulsada (баталгаат хуулбар), el plazo (хугацаа).\n• el silencio administrativo — захиргаа хуулийн хугацаанд хариулаагүй тохиолдол; хэргээс хамааран зөвшөөрсөнд (positivo) эсвэл татгалзсанд (negativo) тооцогдоно.\n\nАлбан хүсэлт: D./D.ª [нэр], con NIE …, y domicilio en …, EXPONE: que… SOLICITA: que… En Madrid, a 3 de marzo de 2027.",
      ),
    ],
    [
      ["el trámite", "эль трамитэ", "procedure, paperwork", "бичиг баримтын ажил"],
      ["la cita previa", "ла сита прэвиа", "appointment", "урьдчилсан цаг"],
      ["empadronarse", "эмпадронарсэ", "to register one's address", "хаягаа бүртгүүлэх"],
      ["el justificante", "эль хустификантэ", "proof, receipt", "нотлох баримт"],
      ["el plazo", "эль пласо", "deadline, period", "хугацаа"],
      ["la ventanilla", "ла вэнтанилья", "service window", "үйлчилгээний цонх"],
    ],
    [
      ["Para empadronarte necesitas cita previa.", "пара эмпадронартэ нэсэситас сита прэвиа", "Хаягаа бүртгүүлэхэд урьдчилсан цаг хэрэгтэй."],
      ["El plazo para presentar la solicitud termina el viernes.", "эль пласо пара прэсэнтар ла солиситуд тэрмина эль виэрнэс", "Хүсэлт гаргах хугацаа баасан гарагт дуусна."],
      ["Guarde el justificante de pago.", "гуардэ эль хустификантэ дэ паго", "Төлбөрийн баримтаа хадгална уу."],
    ],
    [
      ["Empadronarse means…", "Empadronarse гэдэг нь…", ["to register your address with the town hall", "to get married", "to pay taxes", "to get a passport"], 0],
      ["Silencio administrativo is…", "Silencio administrativo бол…", ["no answer from the administration within the legal period", "a quiet office", "a secret file", "a strike"], 0],
      ["El justificante is…", "El justificante бол…", ["a proof or receipt", "a judge", "a lawyer", "an excuse"], 0],
      ["In a formal request, SOLICITA introduces…", "Албан хүсэлтэд SOLICITA нь… -г эхлүүлнэ", ["what you are asking for", "your name", "the date", "the background"], 0],
    ],
  ),
];

/* ───────────── Module 8: Variation and sociolinguistics ───────────── */

const m8 = [
  L(
    "sc2-lenguas-de-espana",
    ["The languages of Spain", "Испанийн хэлнүүд"],
    ["Catalan, Galician, Basque and co-official status.", "Каталан, галиси, баск ба хамтын албан ёсны статус."],
    23,
    [
      T(
        "A multilingual country",
        "Олон хэлтэй улс",
        "Article 3 of the Spanish Constitution makes Castilian the official language of the State and allows other languages to be co-official in their autonomous communities:\n• Catalan (català) — Catalonia, the Balearic Islands and, as valenciano, the Valencian Community.\n• Galician (galego) — Galicia; close to Portuguese.\n• Basque (euskera) — the Basque Country and part of Navarre; not related to any other known language.\n• Aranese (aranés), a variety of Occitan, in the Val d'Aran.\n\nAsturian and Aragonese have recognition but are not co-official. Language policy in schools is often politically sensitive. In these regions, many people switch between languages every day, and Spanish there shows local features — for example, some Catalan speakers' Spanish has a typical l and vowel quality.",
        "Испанийн Үндсэн хуулийн 3 дугаар зүйл кастиль хэлийг Төрийн албан ёсны хэл болгож, бусад хэлийг өөрийн автономит нутагт хамтын албан ёсны хэл байхыг зөвшөөрдөг:\n• Каталан (català) — Каталони, Балеарын арлууд, valenciano нэрээр Валенсийн нутаг.\n• Галиси (galego) — Галиси; португал хэлтэй ойр.\n• Баск (euskera) — Баскийн нутаг, Наваррын хэсэг; өөр ямар ч мэдэгдэх хэлтэй хамааралгүй.\n• Аран (aranés), окситан хэлний хувилбар, Валь д'Аранд.\n\nАстури, арагон хэл хүлээн зөвшөөрөгдсөн ч хамтын албан ёсны биш. Сургуулийн хэлний бодлого ихэвчлэн улс төрийн эмзэг асуудал. Эдгээр нутагт олон хүн өдөр бүр хэл сольж ярьдаг бөгөөд тэндхийн испани хэл нутгийн онцлогтой.",
      ),
      N("Mongolia also has linguistic diversity: Kazakh in Bayan-Ölgii, Buryat, Oirat dialects and others. Compare the idea of co-official languages.", "Монголд ч хэлний олон янз байдал бий: Баян-Өлгийд казах, буриад, ойрд аялга гэх мэт. Хамтын албан ёсны хэлний санааг харьцуулаарай."),
    ],
    [
      ["cooficial", "коофисиаль", "co-official", "хамтын албан ёсны"],
      ["la comunidad autónoma", "ла комунидад аутонома", "autonomous community", "автономит нутаг"],
      ["el euskera", "эль эускэра", "Basque", "баск хэл"],
      ["el gallego", "эль гальего", "Galician", "галиси хэл"],
      ["el catalán", "эль каталан", "Catalan", "каталан хэл"],
      ["bilingüe", "билингуэ", "bilingual", "хоёр хэлтэй"],
    ],
    [
      ["El euskera no está emparentado con ninguna otra lengua conocida.", "эль эускэра но эста эмпарэнтадо кон нингуна отра лэнгуа коносида", "Баск хэл ямар ч мэдэгдэх хэлтэй хамааралгүй."],
      ["En Galicia, el gallego es lengua cooficial.", "эн галисиа, эль гальего эс лэнгуа коофисиаль", "Галисид галиси хэл хамтын албан ёсны хэл."],
      ["Muchos catalanes son bilingües.", "мучос каталанэс сон билингуэс", "Олон каталан хүн хоёр хэлтэй."],
    ],
    [
      ["Which language of Spain is not related to any other known language?", "Испанийн аль хэл ямар ч мэдэгдэх хэлтэй хамааралгүй вэ?", ["Basque", "Catalan", "Galician", "Aranese"], 0],
      ["Galician is close to…", "Галиси хэл… -тай ойр", ["Portuguese", "French", "Basque", "Arabic"], 0],
      ["Co-official languages are established by the Constitution's…", "Хамтын албан ёсны хэлийг Үндсэн хуулийн… тогтоодог", ["Article 3", "Article 1", "Article 99", "preamble only"], 0],
      ["Valenciano is a name for the variety of…", "Valenciano бол… -ын хувилбарын нэр", ["Catalan", "Basque", "Galician", "Castilian"], 0],
    ],
  ),
  L(
    "sc2-lenguas-indigenas",
    ["Indigenous languages of the Americas", "Америкийн уугуул хэлнүүд"],
    ["Guaraní, Quechua, Aymara, Náhuatl and Maya languages.", "Гуарани, кечуа, аймара, нахуатль, майя хэлнүүд."],
    23,
    [
      T(
        "Living languages",
        "Амьд хэлнүүд",
        "Hundreds of indigenous languages are still spoken in Latin America:\n• Guaraní — official in Paraguay alongside Spanish, and spoken by most of the population; Paraguayans often mix the two (jopara).\n• Quechua — the language of the Inca state, with millions of speakers in Peru, Bolivia and Ecuador; official alongside Spanish in Peru and Bolivia.\n• Aymara — around Lake Titicaca (Bolivia and Peru).\n• Náhuatl — the most spoken indigenous language of Mexico; Mexico recognises dozens of indigenous language groups as national languages.\n• Maya languages — Yucatec Maya in Mexico, K'iche' and many others in Guatemala.\n\nMany are endangered, because children grow up speaking only Spanish. Bilingual intercultural education tries to protect them.\n\nThe situation of Mongolian in Inner Mongolia, and debates about the Mongolian script in Mongolia, raise similar questions of language and identity.",
        "Латин Америкт хэдэн зуун уугуул хэл одоо ч хэрэглэгддэг:\n• Гуарани — Парагвайд испани хэлтэй хамт албан ёсны хэл, хүн амын дийлэнх нь ярьдаг; парагвайчууд ихэвчлэн хоёрыг хольдог (jopara).\n• Кечуа — Инкийн улсын хэл, Перу, Боливи, Эквадорт сая сая хүн ярьдаг; Перу, Боливид испани хэлтэй хамт албан ёсны.\n• Аймара — Титикака нуурын орчим (Боливи, Перу).\n• Нахуатль — Мексикийн хамгийн олон хүний ярьдаг уугуул хэл; Мексик олон арван уугуул хэлний бүлгийг үндэсний хэл хэмээн хүлээн зөвшөөрдөг.\n• Майя хэлнүүд — Мексикийн юкатан майя, Гватемалын киче болон бусад олон.\n\nОлонх нь устах аюулд орсон, учир нь хүүхдүүд зөвхөн испаниар ярьж өсдөг. Хоёр хэлт соёл хоорондын боловсрол тэдгээрийг хамгаалахыг зорьдог.\n\nӨвөр Монгол дахь монгол хэлний байдал, Монголд монгол бичгийн тухай маргаан ч хэл, өвөрмөц байдлын ижил асуултыг дэвшүүлдэг.",
      ),
    ],
    [
      ["la lengua indígena", "ла лэнгуа индихэна", "indigenous language", "уугуул хэл"],
      ["en peligro", "эн пэлигро", "endangered", "устах аюулд"],
      ["el guaraní", "эль гуарани", "Guaraní", "гуарани хэл"],
      ["la educación intercultural bilingüe", "ла эдукасион интэркультураль билингуэ", "bilingual intercultural education", "хоёр хэлт соёл хоорондын боловсрол"],
      ["el hablante", "эль аблантэ", "speaker", "хэлэгч"],
      ["revitalizar", "рэвиталисар", "to revitalise", "сэргээх"],
    ],
    [
      ["En Paraguay, el guaraní y el español son oficiales.", "эн парагуай, эль гуарани и эль эспаньоль сон офисиалэс", "Парагвайд гуарани, испани хэл албан ёсны."],
      ["Muchas lenguas indígenas están en peligro de desaparecer.", "мучас лэнгуас индихэнас эстан эн пэлигро дэ дэсапарэсэр", "Олон уугуул хэл устах аюулд байна."],
      ["El quechua fue la lengua del Imperio inca.", "эль кэчуа фуэ ла лэнгуа дэль импэрио инка", "Кечуа бол Инкийн эзэнт гүрний хэл байсан."],
    ],
    [
      ["Guaraní is official in…", "Гуарани… -д албан ёсны хэл", ["Paraguay", "Mexico", "Chile", "Spain"], 0],
      ["Quechua was the language of…", "Кечуа бол… -ын хэл байсан", ["the Inca state", "the Aztecs", "the Maya", "the Visigoths"], 0],
      ["Jopara is…", "Jopara бол…", ["a mix of Guaraní and Spanish", "a dance", "a Mexican dish", "a Maya city"], 0],
      ["Many indigenous languages are endangered because…", "Олон уугуул хэл устах аюулд байгаа нь…", ["children grow up speaking only Spanish", "they have no grammar", "they are too new", "no adults speak them"], 0],
    ],
  ),
  L(
    "sc2-espanol-en-estados-unidos",
    ["Spanish in the United States", "АНУ дахь испани хэл"],
    ["Code-switching, troca, llamar para atrás and a North American academy.", "Хэл солих, troca, llamar para atrás ба Хойд Америкийн академи."],
    22,
    [
      T(
        "A second home for Spanish",
        "Испани хэлний хоёр дахь гэр",
        "More than 40 million people in the United States speak Spanish at home. Spanish was there before English in places like Florida, Texas, California and New Mexico — city names like Los Ángeles, San Francisco and Santa Fe show it. The Academia Norteamericana de la Lengua Española (1973) is a member of ASALE.\n\nContact phenomena (often called Spanglish):\n• Code-switching (cambio de código): Voy a la tienda, but I'll be right back.\n• Loanwords adapted to Spanish: troca (truck), parquear (to park), lonche (lunch), marqueta (market).\n• Calques (calcos): llamar para atrás (call back), aplicar para (apply for).\n\nLinguists see these as normal results of bilingualism, though they are avoided in formal Spanish. Many heritage speakers (hablantes de herencia) understand Spanish perfectly but write it less confidently.",
        "АНУ-д 40 гаруй сая хүн гэртээ испаниар ярьдаг. Флорида, Техас, Калифорни, Нью-Мексико зэрэг газарт испани хэл англи хэлээс өмнө байсан — Лос-Анжелес, Сан-Франциско, Санта-Фе зэрэг хотын нэр үүнийг харуулдаг. Academia Norteamericana de la Lengua Española (1973) ASALE-ийн гишүүн.\n\nХэлний харилцааны үзэгдэл (ихэвчлэн Spanglish гэдэг):\n• Хэл солих (cambio de código): Voy a la tienda, but I'll be right back.\n• Испани хэлэнд тохируулсан зээл үг: troca (ачааны машин), parquear (зогсоох), lonche (өдрийн хоол), marqueta (зах).\n• Хуулбар орчуулга (calcos): llamar para atrás (буцаж залгах), aplicar para (хүсэлт гаргах).\n\nХэл судлаачид эдгээрийг хоёр хэлтэй байдлын хэвийн үр дүн гэж үздэг ч албан испани хэлэнд зайлсхийдэг. Олон өвлөсөн хэлтэн (hablantes de herencia) испани хэлийг төгс ойлгодог ч бичихдээ итгэл багатай байдаг.",
      ),
    ],
    [
      ["el cambio de código", "эль камбио дэ кодиго", "code-switching", "хэл солих"],
      ["el calco", "эль калько", "calque", "хуулбар орчуулга"],
      ["el hablante de herencia", "эль аблантэ дэ эрэнсиа", "heritage speaker", "өвлөсөн хэлтэн"],
      ["la troca", "ла трока", "truck (US Spanish)", "ачааны машин (АНУ-ын испани)"],
      ["el bilingüismo", "эль билингуисмо", "bilingualism", "хоёр хэлтэй байдал"],
      ["hispano", "испано", "Hispanic", "испани хэлтэн"],
    ],
    [
      ["Más de cuarenta millones de personas hablan español en casa en EE. UU.", "мас дэ куарэнта мильонэс дэ пэрсонас аблан эспаньоль эн каса эн эстадос унидос", "АНУ-д дөчин гаруй сая хүн гэртээ испаниар ярьдаг."],
      ["Te llamo para atrás es un calco del inglés.", "тэ льямо пара атрас эс ун калько дэль инглэс", "«Te llamo para atrás» бол англи хэлний хуулбар орчуулга."],
      ["El cambio de código es normal entre bilingües.", "эль камбио дэ кодиго эс нормаль энтрэ билингуэс", "Хэл солих нь хоёр хэлтнүүдийн дунд хэвийн."],
    ],
    [
      ["Llamar para atrás is…", "Llamar para atrás бол…", ["a calque of English “call back”", "standard Castilian", "an Arabic word", "a Quechua expression"], 0],
      ["Troca comes from…", "Troca… -аас гаралтай", ["English “truck”", "Latin", "Náhuatl", "French"], 0],
      ["The Academia Norteamericana de la Lengua Española was founded in…", "Хойд Америкийн испани хэлний академи… онд байгуулагдсан", ["1973", "1713", "1492", "2010"], 0],
      ["A heritage speaker…", "Өвлөсөн хэлтэн…", ["grew up with Spanish at home in another country", "learned Spanish at 40", "is a professor", "only reads Spanish"], 0],
    ],
  ),
  L(
    "sc2-lenguaje-inclusivo",
    ["The debate on inclusive language", "Оролцоог хангасан хэлний маргаан"],
    ["Todos y todas, todes and the generic masculine.", "Todos y todas, todes ба ерөнхий эр хүйс."],
    22,
    [
      T(
        "Positions in the debate",
        "Маргаан дахь байр суурь",
        "Spanish grammatical gender makes the plural masculine the generic form: los alumnos can include girls. Several proposals respond to this:\n• Desdoblamiento (doubling): todos y todas, los alumnos y las alumnas — common in political speeches and official documents; the RAE considers it grammatically correct but unnecessary when the masculine is understood as generic, and tiring if repeated.\n• Collective nouns: el alumnado, la ciudadanía, el profesorado — widely accepted and recommended by many style guides as an elegant solution.\n• New forms: todes, elle (with -e), and in writing todxs or tod@s. These are used by some groups, especially young people in Argentina, Chile, Mexico and Spain; the RAE does not accept them in the standard language, and some governments have restricted them in schools while others promote them.\n\nAt C2 you should be able to explain the positions neutrally, recognise the forms, and choose a register suitable for each text.",
        "Испани хэлний хүйсийн ангилал олон тооны эр хүйсийг ерөнхий хэлбэр болгодог: los alumnos нь охидыг ч багтааж болно. Үүнд хэд хэдэн санал гарсан:\n• Desdoblamiento (давхарлах): todos y todas, los alumnos y las alumnas — улс төрийн илтгэл, албан баримтад түгээмэл; RAE дүрмийн хувьд зөв ч эр хүйсийг ерөнхий гэж ойлгох үед шаардлагагүй, давтвал залхаамаар гэж үздэг.\n• Хамтын нэр үг: el alumnado, la ciudadanía, el profesorado — өргөн хүлээн зөвшөөрөгдсөн, олон гарын авлага гоё шийдэл хэмээн зөвлөдөг.\n• Шинэ хэлбэр: todes, elle (-e-тэй), бичигт todxs эсвэл tod@s. Зарим бүлэг, ялангуяа Аргентин, Чили, Мексик, Испанийн залуус хэрэглэдэг; RAE стандарт хэлэнд хүлээн зөвшөөрдөггүй бөгөөд зарим засгийн газар сургуульд хязгаарласан, зарим нь дэмждэг.\n\nC2 түвшинд та байр суурийг төвийг сахин тайлбарлаж, хэлбэрүүдийг таньж, бичвэр бүрт тохирох хэв маягийг сонгож чаддаг байх ёстой.",
      ),
    ],
    [
      ["el masculino genérico", "эль маскулино хэнэрико", "generic masculine", "ерөнхий эр хүйс"],
      ["el desdoblamiento", "эль дэсдобламиэнто", "doubling (todos y todas)", "давхарлах"],
      ["el sustantivo colectivo", "эль сустантиво колэктиво", "collective noun", "хамтын нэр үг"],
      ["la ciudadanía", "ла сиудаданиа", "citizens, citizenship", "иргэд"],
      ["el profesorado", "эль профэсорадо", "teaching staff", "багш нар"],
      ["neutral", "нэутраль", "neutral", "төвийг сахисан"],
    ],
    [
      ["Queridos ciudadanos y queridas ciudadanas…", "кэридос сиудаданос и кэридас сиудаданас", "Эрхэм иргэд ээ (эрэгтэй, эмэгтэй)…"],
      ["El profesorado se reunirá el lunes.", "эль профэсорадо сэ рэунира эль лунэс", "Багш нар даваа гарагт хуралдана."],
      ["La RAE no acepta la forma todes en la lengua estándar.", "ла раэ но асэпта ла форма тодэс эн ла лэнгуа эстандар", "RAE стандарт хэлэнд todes хэлбэрийг хүлээн зөвшөөрдөггүй."],
    ],
    [
      ["El alumnado is an example of…", "El alumnado бол… -ын жишээ", ["a collective noun", "doubling", "the -e form", "a calque"], 0],
      ["The RAE's view of todes in standard Spanish is that…", "Стандарт испани хэлэнд todes-ийн талаарх RAE-ийн байр суурь…", ["it is not accepted", "it is required", "it is the only correct form", "it is old-fashioned"], 0],
      ["“Todos y todas” is called…", "«Todos y todas»-г… гэдэг", ["desdoblamiento", "dequeísmo", "seseo", "voseo"], 0],
      ["At C2 you should be able to…", "C2 түвшинд та… чаддаг байх ёстой", ["explain the positions neutrally and choose a suitable register", "use only one form everywhere", "ignore the debate", "insult the other side"], 0],
    ],
  ),
  L(
    "sc2-registros-y-jergas",
    ["Registers and urban slangs", "Хэв маяг ба хотын жаргон"],
    ["Lunfardo, cheli, parlache — and switching register.", "Лунфардо, чели, парлаче — хэв маяг солих."],
    22,
    [
      T(
        "From formal to street",
        "Албанаас гудамж хүртэл",
        "Linguists distinguish registers: culto (educated, formal writing), estándar, coloquial and vulgar, and jergas (slangs) of groups and professions.\n\nFamous urban slangs:\n• Lunfardo (Buenos Aires) — born around 1900 among immigrants and the poor, spread by tango. Words: laburo (work), mina (woman), bondi (bus), morfar (to eat), pibe (kid). It also uses vesre — reversing syllables: café → feca, amigo → gomía.\n• Cheli (Madrid, 1970s–80s, linked to the Movida) — chachi (great), tronco (mate), mogollón (a lot).\n• Parlache (Medellín) — from the poor neighbourhoods; some words entered general Colombian speech.\n\nC2 mastery is not using slang constantly but knowing when it fits: the same person writes a contract in the morning and jokes in lunfardo at night.",
        "Хэл судлаачид хэв маягийг ялгадаг: culto (боловсролтой, албан бичиг), estándar, coloquial (ярианы), vulgar (бүдүүлэг), мөн бүлэг, мэргэжлийн jergas (жаргон).\n\nАлдартай хотын жаргон:\n• Лунфардо (Буэнос-Айрес) — 1900 оны орчим цагаачид, ядуучуудын дунд үүсч, тангогоор тархсан. Үгс: laburo (ажил), mina (эмэгтэй), bondi (автобус), morfar (идэх), pibe (хүүхэд). Мөн vesre — үеийг урвуулах: café → feca, amigo → gomía.\n• Чели (Мадрид, 1970–80-аад он, Movida-тай холбоотой) — chachi (гоё), tronco (найз), mogollón (их).\n• Парлаче (Медельин) — ядуу хорооллоос; зарим үг Колумбын ерөнхий ярианд орсон.\n\nC2 эзэмшил гэдэг нь жаргоныг байнга хэрэглэх биш, хэзээ тохирохыг мэдэх: нэг хүн өглөө гэрээ бичиж, орой лунфардогоор хошигнодог.",
      ),
    ],
    [
      ["el registro", "эль рэхистро", "register", "хэв маяг"],
      ["la jerga", "ла хэрга", "slang, jargon", "жаргон"],
      ["el lunfardo", "эль лунфардо", "Buenos Aires slang", "Буэнос-Айресын жаргон"],
      ["el vesre", "эль вэсрэ", "syllable reversal", "үе урвуулах"],
      ["el laburo", "эль лабуро", "work (Argentina)", "ажил (Аргентин)"],
      ["adecuado", "адэкуадо", "appropriate", "тохирох"],
    ],
    [
      ["Mañana tengo mucho laburo.", "маньяна тэнго мучо лабуро", "Маргааш ажил их байна."],
      ["En vesre, café se dice feca.", "эн вэсрэ, кафэ сэ дисэ фэка", "Vesre-ээр café-г feca гэдэг."],
      ["Hay que elegir el registro adecuado a cada situación.", "ай кэ элэхир эль рэхистро адэкуадо а када ситуасион", "Нөхцөл бүрт тохирох хэв маягийг сонгох хэрэгтэй."],
    ],
    [
      ["Lunfardo comes from…", "Лунфардо… -аас гаралтай", ["Buenos Aires", "Madrid", "Mexico City", "Lima"], 0],
      ["In vesre, amigo becomes…", "Vesre-ээр amigo нь… болно", ["gomía", "migoa", "ogima", "amiguito"], 0],
      ["Bondi in Argentina is…", "Аргентинд bondi бол…", ["a bus", "a bridge", "a friend", "money"], 0],
      ["C2 mastery of slang means…", "Жаргоныг C2 түвшинд эзэмших гэдэг нь…", ["knowing when it fits", "using it in every text", "never understanding it", "replacing formal Spanish"], 0],
    ],
  ),
];

export const spanishC2Part4: Module[] = [
  mod(7, "espanol-juridico-y-economico", bi("Legal, economic and administrative Spanish", "Хууль, эдийн засаг, захиргааны испани хэл"), bi("Legal formulas, contracts, economic Spanish across countries, negotiation and bureaucracy.", "Хуулийн томьёо, гэрээ, орон орны эдийн засгийн хэл, хэлэлцээ, хүнд суртал."), m7),
  mod(8, "variacion-y-sociolinguistica", bi("Variation and sociolinguistics", "Хэлний хувилбар ба нийгэм хэл шинжлэл"), bi("The languages of Spain, indigenous languages, Spanish in the US, inclusive language and urban slangs.", "Испанийн хэлнүүд, уугуул хэл, АНУ дахь испани хэл, оролцоог хангасан хэл, хотын жаргон."), m8),
];

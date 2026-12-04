import { bi } from "./build";
import { dutchB1Part1 } from "./dutch-b1-part1";
import { dutchB1Part2 } from "./dutch-b1-part2";
import { levelCourse } from "./level-common";

export const dutchB1 = levelCourse({
  slug: "dutch-intermediate-b1",
  category: "dutch",
  subject: "nl",
  level: "B1",
  language: bi("Dutch", "Голланд"),
  subtitle: bi(
    "Tell stories, argue your point and handle work, health, housing and daily problems in the Netherlands and Belgium.",
    "Түүх ярих, үзэл бодлоо хамгаалах, Нидерланд, Бельгид ажил, эрүүл мэнд, орон сууц, өдөр тутмын асуудлаа шийдэх.",
  ),
  description: bi(
    "Ten modules for the Staatsexamen NT2 programme I level. You learn the imperfectum and plusquamperfectum, the passive, the conditional, relative and subordinate clauses, indirect speech, er and fixed prepositions, and practise them in reading, dialogues and writing tasks. Explanations are in English and Mongolian.",
    "Staatsexamen NT2 I түвшний хөтөлбөрт зориулсан арван модуль. Imperfectum, plusquamperfectum, үйлдэгдэх хэв, нөхцөлт хэлбэр, харьцангуй ба дагавар өгүүлбэр, шууд бус яриа, er, тогтмол угтвар үгийг сурч, унших, харилцан яриа, бичих даалгавраар дадлагажна. Тайлбар англи, монгол хэлээр.",
  ),
  outcomes: [
    bi("Tell a story about the past with the imperfectum, perfectum and plusquamperfectum.", "Imperfectum, perfectum, plusquamperfectum ашиглан өнгөрсөн түүх ярих."),
    bi("Write a cover letter and a formal complaint, and take part in a job interview.", "Хүсэлтийн захидал, албан гомдол бичиж, ажлын ярилцлагад оролцох."),
    bi("Describe health and housing problems and ask for help politely with zou / zouden.", "Эрүүл мэнд, орон сууцны асуудлаа тайлбарлаж, zou / zouden-ээр эелдэгээр тусламж хүсэх."),
    bi("Use subordinate clauses, relative clauses, the passive and er correctly.", "Дагавар, харьцангуй өгүүлбэр, үйлдэгдэх хэв, er-ийг зөв хэрэглэх."),
    bi("Give opinions and report what others said or asked.", "Үзэл бодлоо илэрхийлж, бусдын хэлсэн, асуусныг дамжуулах."),
  ],
  image: "/images/dutch/tulips-monet.jpg",
  imageAlt: bi("Tulip fields in Holland, painted by Claude Monet", "Клод Монегийн зурсан Голландын алтанзулын талбай"),
  modules: [...dutchB1Part1, ...dutchB1Part2],
});

// 30-day challenge pool: one entry per day; only the entries that carry an image are shown.
import img_p046 from '../assets/p046.jpg';
import img_c_maqas_3 from '../assets/c_maqas_3.png';
import img_c_kiyas_1 from '../assets/c_kiyas_1.png';
import img_c_kiyas_2 from '../assets/c_kiyas_2.png';
import img_c_kiyas_3 from '../assets/c_kiyas_3.png';
import img_c_kiyas_4 from '../assets/c_kiyas_4.png';
import img_c_kiyas_5 from '../assets/c_kiyas_5.png';
import img_c_kiyas_6 from '../assets/c_kiyas_6.png';
import img_c_tea_06_final from '../assets/c_tea_06-final.jpg';
import img_c_tea_fb_cover from '../assets/c_tea_fb-cover.jpg';

const challengePool = [
  {
    img: null,
    title: "Day 1 · «Habba»",
    line: "Specialty coffee brand identity: the pack and six stages - grid, mark, type, colour, composition, application.",
    date: "٢ ديسمبر",
    badge: "",
    note: "الصور الأصلية مش محفوظة عندنا؛ النسخة الوحيدة في ثريد الشات وعلى تليفونك.",
  },
  {
    img: null,
    title: "Day 2 · «Echo Protocol»",
    line: "Poster for an invented science-fiction film about AI: half a face, black and ice blue, seven stages from frame to poster.",
    date: "٣ ديسمبر",
    badge: "",
    note: "الصور الأصلية مش محفوظة عندنا.",
  },
  {
    img: null,
    title: "Day 3 · «Sanad»",
    line: "Red berry soda can, eleven frames. The name and the idea came from the client; the slogan was «it'll cool you down in the heat».",
    date: "٤ ديسمبر",
    badge: "",
    note: "الصور الأصلية مش محفوظة عندنا.",
  },
  {
    img: null,
    title: "Day 4 · «Saltana»",
    line: "Hibiscus can with a tent pattern, headline «drink like a sultan»: hook, eight stages and the final.",
    date: "٥ ديسمبر",
    badge: "",
    note: "الصور الأصلية مش محفوظة عندنا.",
  },
  {
    img: img_p046,
    title: "Day 6 · «Aman»",
    line: "Perfume bottle on a car seat at night with the seatbelt buckled around it: six layers, each adding something, and the hook.",
    date: "٧ ديسمبر",
    badge: "",
    note: "الطبقات والهوك محفوظين على درايف.",
  },
  {
    img: null,
    title: "«Last Bag» · Big Chips",
    line: "Ad for Big Chips (Egypt Foods): a hand holding the last bag on an empty shelf, with «remember when we used to look for it?» and «the last one standing isn't alone».",
    date: "٨ ديسمبر",
    badge: "",
    note: "النسخة النهائية اتقبلت ٩ من ١٠. الطبقات الستة اللي طلبتها فشلت في التصدير، والنشر مش موثق عندنا.",
  },
  {
    img: img_c_maqas_3,
    title: "«Miqyas» · the Nilometer",
    line: "Poster for the Nilometer on Roda Island: a nineteen-cubit gauge with a gold waterline at sixteen.",
    date: "٧ ديسمبر",
    badge: "",
    note: "الاسكتش والنسخة الأولى والنهائي محفوظين في صفحة التصميم.",
  },
  {
    img: img_c_kiyas_1,
    title: "«Bag of Bags» · cover",
    line: "Six designs for a plastic bag treated as a brand: the name in gold on black, the bag carried behind the word.",
    date: "٧ ديسمبر",
    badge: "",
    note: "اتعرضت ست تصاميم في سلسلة واحدة، ومفيش رد مسجل عليها، واتبدلت بعدها بعطر AMAN.",
  },
  {
    img: img_c_kiyas_2,
    title: "«Bag of Bags» · card",
    line: "Gold card set at an angle on deep green, one line beneath it.",
    date: "٧ ديسمبر",
    badge: "",
  },
  {
    img: img_c_kiyas_3,
    title: "«Bag of Bags» · receipt",
    line: "Supermarket receipt: a bag of bags at 0.00, endless storage, 0% interest, 100% nostalgia.",
    date: "٧ ديسمبر",
    badge: "",
  },
  {
    img: img_c_kiyas_4,
    title: "«Bag of Bags» · mama will know",
    line: "Heavy red and white: «mama will know» set at full page size, the bag throwing itself into the corner.",
    date: "٧ ديسمبر",
    badge: "",
  },
  {
    img: img_c_kiyas_5,
    title: "«Bag of Bags» · the museum",
    line: "The bag shown in a museum: a spotlight and a gold plaque with its name, material, year and catalogue number.",
    date: "٧ ديسمبر",
    badge: "",
  },
  {
    img: img_c_kiyas_6,
    title: "«Bag of Bags» · the closer",
    line: "Edition number set huge: 001 of 999, closing on «every Egyptian home has a legend in it».",
    date: "٧ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«Kobaya»",
    line: "An Egyptian tea glass shot like a luxury perfume ad: dark studio, a single light, steam, gold on the rim.",
    date: "٧ ديسمبر",
    badge: "",
    note: "الكباية اللي اتجابت كانت مج بمقبض مش كوباية شاي مصري، فالتصميم اترفض. الصور اتحلت مكانها بنسخة «شاي العروسة».",
  },
  {
    img: img_c_tea_06_final,
    title: "«El Arosa tea»",
    line: "Built on the real El Arosa tea tin: cream paper, a ring in the brand's red, six layers.",
    date: "٧ ديسمبر",
    badge: "",
    note: "اتعملت بعد ما الكوباية اترفضت، ومفيش رد مسجل عليها، ومفيش دليل إنها نزلت.",
  },
  {
    img: img_c_tea_fb_cover,
    title: "«El Arosa tea» · pack",
    line: "Cover version at 1640x856 from the same work, with clear space for a profile photo.",
    date: "٧ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«Misk» · perfume",
    line: "Perfume ad.",
    date: "٤ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«Wasla» · home internet",
    line: "Home internet ad with a mother in the frame.",
    date: "٤ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "Orange juice · sunrise",
    line: "Orange juice ad built around a sunrise.",
    date: "٤ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«Wagt» · futuristic Pharaonic",
    line: "Futuristic Pharaonic identity.",
    date: "٤ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "Tea glass on a Cairo rooftop",
    line: "Tea glass ad on a rooftop.",
    date: "٤ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«Gahina» · can",
    line: "Tahini can ad.",
    date: "٤ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«Orange»",
    line: "Juice brand ad.",
    date: "٤ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«EgyptAir»",
    line: "Airline ad.",
    date: "٤ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«El Negma» · foul and falafel",
    line: "Foul and falafel shop identity built around a sixtieth birthday: a matchbox and a cup.",
    date: "٥ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "Jazz poster «Sahra»",
    line: "Jazz night poster.",
    date: "٥ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«Gar» soap",
    line: "Laurel soap ad.",
    date: "٥ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«Raseed» · fictional bank",
    line: "Ad for a fictional bank, from a written brief.",
    date: "٥ ديسمبر",
    badge: "",
  },
  {
    img: null,
    title: "«Night Market»",
    line: "Typographic poster for the El Moez Street market, dusk to dawn, eight stages.",
    date: "٦ ديسمبر",
    badge: "",
  },
];

export default challengePool;

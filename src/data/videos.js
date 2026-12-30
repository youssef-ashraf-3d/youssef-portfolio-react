// Video Editing section: 27 entries, each opening the video itself.
const videos = [
  {
    "title": "رصيد العداد عندك بيخلص في كام يوم؟",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7712845307540802817",
    "note": "9,942 views and 131 likes · 29 Nov"
  },
  {
    "title": "أول يوم لسند على تيك توك",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7710769003500817685"
  },
  {
    "title": "شكراً يوسف أشرف، أول إنسان سابني أفكر براحتي",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7710778556187512085"
  },
  {
    "title": "نهاية Instinct رسمياً علي واتساب من يوم ١٤ القادم",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7718189112531881224"
  },
  {
    "title": "فاتورة الكهربا مش سعر واحد",
    "note": "93 views · 11 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7717653482328640789"
  },
  {
    "title": "أسعار البنزين اتغيرت",
    "note": "135 views · 10 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7717612170376121652"
  },
  {
    "title": "فليه بتقفلها قبل ما تنام؟",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7717465905654926612"
  },
  {
    "title": "فإنت بتعمل إيه في التفويلة اللي راحت عليك دي؟",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7717558260248694036"
  },
  {
    "title": "وأنت بتنزل في نفس الوقفة",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7717306306561887508"
  },
  {
    "title": "وأنا اللي بدفع الإيجار",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7717304826022923540"
  },
  {
    "title": "مش كل حاجة ليها معنى",
    "note": "95 views · 8 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7716788662964342036"
  },
  {
    "title": "الفكهاني بيحب يختار عنك",
    "note": "109 views · 8 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7716609751181774101"
  },
  {
    "title": "الحلاق بيفهم حاجة تانية خالص",
    "note": "136 views · 8 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7716391916408982785"
  },
  {
    "title": "الأجرة بتلف على الكل وفي الآخر مفيش حد فاكر دفع كام",
    "note": "88 views · 6 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7716187398769478932"
  },
  {
    "title": "البواب عارف عنك أكتر من أمك",
    "note": "93 views · 6 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7716176260648504596"
  },
  {
    "title": "جروب العيلة والفويس نوت",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7715897102253018388"
  },
  {
    "title": "ناول يا اسطى!",
    "note": "82 views · 5 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7715819555632712980"
  },
  {
    "title": "المدير قالي براڤو.. اجري",
    "note": "257 views · 5 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7715695379777375489"
  },
  {
    "title": "فيلم وثائقي عن المصري الصبح",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7715540424869399829"
  },
  {
    "title": "السخان باظ والدنيا ساقعة",
    "note": "441 views · 4 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7715449287223676180"
  },
  {
    "title": "حاجات تدفّي بيهم بيتك من غير دفاية",
    "note": "266 views · 4 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7715324300839980289"
  },
  {
    "title": "اختبار سريع.. انت مصري بجد ولا لأ؟",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7715155189648477461"
  },
  {
    "title": "نسي محفظته في محل الكشري",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7715078165323877640"
  },
  {
    "title": "ليه العيش البلدي بيطلع منفوخ؟",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7714954295841443080"
  },
  {
    "title": "كل اللي في الفيديو ده حقيقي. مفيش فيه ولا حاجة مني.",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7718544856632757524"
  },
  {
    "title": "لو جابو روبوت مكانك في الشغل هتعمل اي",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7719040443970784520"
  },
  {
    "title": "كلنا واخدين دور برد ومحدش واخد أوفر تايم",
    "note": "91 views and 4 likes after 24 hours · 15 Dec",
    "href": "https://www.tiktok.com/@sanad.byt3alam.ai/video/7719627043809316104"
  }
];

export default videos;

import { useState, type MouseEvent } from "react";

type LangCode =
  | "tk"
  | "en"
  | "ru"
  | "tr"
  | "de"
  | "fr"
  | "es"
  | "it"
  | "pt"
  | "nl"
  | "pl"
  | "uk"
  | "uz"
  | "kk"
  | "az"
  | "fa"
  | "ar"
  | "hi"
  | "bn"
  | "ur"
  | "id"
  | "ms"
  | "th"
  | "vi"
  | "ja"
  | "ko"
  | "zh"
  | "sv"
  | "no"
  | "da"
  | "fi"
  | "cs"
  | "el";

interface LanguageOption {
  code: LangCode;
  flag: string;
  nativeName: string;
  englishName: string;
  rtl?: boolean;
}

interface BioTranslation {
  badge: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix: string;
  aboutMeTitle: string;
  aboutMeText: string;
  achievedTitle: string;
  achievedList: string[];
  goalsTitle: string;
  goalsList: string[];
  santaQuote: string;
}

interface ProjectItem {
  id: string;
  repoName: string;
  title: string;
  category: "AI & Mobile" | "EdTech Lab" | "Open Source & Logs" | "New Year 2026";
  stack: string;
  description: string;
  githubUrl: string;
  tag: string;
}

interface ToolItem {
  name: string;
  role: string;
  group: "Kod & Git" | "Dil & UI" | "3D, Mobil & Gündelik";
}

const languages: LanguageOption[] = [
  { code: "tk", flag: "🇹🇲", nativeName: "Türkmençe", englishName: "Turkmen" },
  { code: "en", flag: "🇺🇸", nativeName: "English", englishName: "English" },
  { code: "ru", flag: "🇷🇺", nativeName: "Русский", englishName: "Russian" },
  { code: "tr", flag: "🇹🇷", nativeName: "Türkçe", englishName: "Turkish" },
  { code: "de", flag: "🇩🇪", nativeName: "Deutsch", englishName: "German" },
  { code: "fr", flag: "🇫🇷", nativeName: "Français", englishName: "French" },
  { code: "es", flag: "🇪🇸", nativeName: "Español", englishName: "Spanish" },
  { code: "it", flag: "🇮🇹", nativeName: "Italiano", englishName: "Italian" },
  { code: "pt", flag: "🇧🇷", nativeName: "Português", englishName: "Portuguese" },
  { code: "nl", flag: "🇳🇱", nativeName: "Nederlands", englishName: "Dutch" },
  { code: "pl", flag: "🇵🇱", nativeName: "Polski", englishName: "Polish" },
  { code: "uk", flag: "🇺🇦", nativeName: "Українська", englishName: "Ukrainian" },
  { code: "uz", flag: "🇺🇿", nativeName: "Oʻzbekcha", englishName: "Uzbek" },
  { code: "kk", flag: "🇰🇿", nativeName: "Қазақша", englishName: "Kazakh" },
  { code: "az", flag: "🇦🇿", nativeName: "Azərbaycanca", englishName: "Azerbaijani" },
  { code: "fa", flag: "🇮🇷", nativeName: "فارسی", englishName: "Persian", rtl: true },
  { code: "ar", flag: "🇸🇦", nativeName: "العربية", englishName: "Arabic", rtl: true },
  { code: "hi", flag: "🇮🇳", nativeName: "हिन्दी", englishName: "Hindi" },
  { code: "bn", flag: "🇧🇩", nativeName: "বাংলা", englishName: "Bengali" },
  { code: "ur", flag: "🇵🇰", nativeName: "اردو", englishName: "Urdu", rtl: true },
  { code: "id", flag: "🇮🇩", nativeName: "Bahasa Indonesia", englishName: "Indonesian" },
  { code: "ms", flag: "🇲🇾", nativeName: "Bahasa Melayu", englishName: "Malay" },
  { code: "th", flag: "🇹🇭", nativeName: "ไทย", englishName: "Thai" },
  { code: "vi", flag: "🇻🇳", nativeName: "Tiếng Việt", englishName: "Vietnamese" },
  { code: "ja", flag: "🇯🇵", nativeName: "日本語", englishName: "Japanese" },
  { code: "ko", flag: "🇰🇷", nativeName: "한국어", englishName: "Korean" },
  { code: "zh", flag: "🇨🇳", nativeName: "中文", englishName: "Chinese" },
  { code: "sv", flag: "🇸🇪", nativeName: "Svenska", englishName: "Swedish" },
  { code: "no", flag: "🇳🇴", nativeName: "Norsk", englishName: "Norwegian" },
  { code: "da", flag: "🇩🇰", nativeName: "Dansk", englishName: "Danish" },
  { code: "fi", flag: "🇫🇮", nativeName: "Suomi", englishName: "Finnish" },
  { code: "cs", flag: "🇨🇿", nativeName: "Čeština", englishName: "Czech" },
  { code: "el", flag: "🇬🇷", nativeName: "Ελληνικά", englishName: "Greek" },
];

const baseEnBio: BioTranslation = {
  badge: "New Year • Santa 3D • Age 17",
  headlinePrefix: "I'm ",
  headlineHighlight: "Alparslan Myradow",
  headlineSuffix: ", Turkmenistan, Mary City.",
  aboutMeTitle: "About Me",
  aboutMeText:
    "I am Alparslan Myradow from Turkmenistan, Mary City — my achievements at 17 and the milestones still awaiting me, God willing.",
  achievedTitle: "Achievements at 17",
  achievedList: [
    "Building web applications with JavaScript, TypeScript, React, and Tailwind CSS",
    "Creating virtual chemistry labs for schools (index10.html and index.html)",
    "Managing repositories and contributing to open source on GitHub (@pp2561291-oss)",
    "Modeling 3D robots in Blender and testing mobile interfaces with Expo Go",
  ],
  goalsTitle: "Milestones Ahead (God Willing)",
  goalsList: [
    "Advancing the My_Ai_Robo companion and mobile game project",
    "Growing into larger software engineering and remote opportunities",
    "Shipping more 3D, web, and mobile products",
    "Turning my 17-year-old foundation into major achievements, God willing",
  ],
  santaQuote:
    "I am Alparslan Myradow from Mary City, Turkmenistan — at 17, my achievements so far and my future milestones await ahead, God willing.",
};

const translations: Record<LangCode, BioTranslation> = {
  tk: {
    badge: "Täze Ýyl • Aýzbaba 3D • 17 Ýaş",
    headlinePrefix: "Men ",
    headlineHighlight: "Alparslan Myradow",
    headlineSuffix: ", Türkmenistan, Mary şäheri.",
    aboutMeTitle: "Men Barada",
    aboutMeText:
      "Men Alparslan Myradow, Türkmenistan, Mary şäheri we 17 ýaşymda eden üstünliklerim we ýenede ýetmeli üstünlikler maňa garaşýar, nesip bolsa.",
    achievedTitle: "17 Ýaşymda Eden Üstünliklerim",
    achievedList: [
      "JavaScript, TypeScript, React we Tailwind CSS bilen web taslamalar gurmak",
      "Mekdepler üçin wirtual himiýa laboratoriýasyny (index10.html we index.html) döretmek",
      "GitHub-da (@pp2561291-oss) repozitoriýalary dolandyrmak we açyk çeşmä goşant goşmak",
      "Blender-de 3D robot modellemek we Expo Go bilen mobil interfeýsleri synagdan geçirmek",
    ],
    goalsTitle: "Ýenede Ýetmeli Üstünliklerim (Nesip Bolsa)",
    goalsList: [
      "My_Ai_Robo taslamasyny has-da kämilleşdirip, täze derejelere çykarmak",
      "Uly IT taslamalarynda we uzak aralykdan işleýän mümkinçiliklerde ösmek",
      "Täze 3D, web we mobil önümler döretmek",
      "17 ýaşymda başlan zähmetimi uly üstünliklere ýetirmek, nesip bolsa",
    ],
    santaQuote:
      "Men Alparslan Myradow, Türkmenistan, Mary şäheri we 17 ýaşymda eden üstünliklerim we ýenede ýetmeli üstünlikler maňa garaşýar, nesip bolsa.",
  },
  en: baseEnBio,
  ru: {
    badge: "Новый год • Дед Мороз 3D • 17 лет",
    headlinePrefix: "Я — ",
    headlineHighlight: "Алпарслан Мырадов",
    headlineSuffix: ", Туркменистан, город Мары.",
    aboutMeTitle: "Обо мне",
    aboutMeText:
      "Я Алпарслан Мырадов из Туркменистана, город Мары — мои достижения в 17 лет и новые победы, которые ждут меня впереди, даст Бог.",
    achievedTitle: "Достижения в 17 лет",
    achievedList: [
      "Создание веб-проектов на JavaScript, TypeScript, React и Tailwind CSS",
      "Разработка виртуальных химических лабораторий для школ (index10.html и index.html)",
      "Работа с репозиториями и open-source на GitHub (@pp2561291-oss)",
      "3D-моделирование роботов в Blender и тестирование мобильных экранов в Expo Go",
    ],
    goalsTitle: "Будущие достижения (Даст Бог)",
    goalsList: [
      "Развитие проекта My_Ai_Robo и интерактивных мобильных решений",
      "Рост в крупных IT-проектах и удалённой разработке",
      "Создание новых 3D-, веб- и мобильных приложений",
      "Превратить старт в 17 лет в большие успехи, даст Бог",
    ],
    santaQuote:
      "Я Алпарслан Мырадов, Туркменистан, город Мары: мои достижения в 17 лет и будущие успехи ждут меня впереди, даст Бог.",
  },
  tr: {
    badge: "Yeni Yıl • Noel Baba 3D • 17 Yaş",
    headlinePrefix: "Ben ",
    headlineHighlight: "Alparslan Myradow",
    headlineSuffix: ", Türkmenistan, Mary Şehri.",
    aboutMeTitle: "Hakkımda",
    aboutMeText:
      "Ben Alparslan Myradow, Türkmenistan, Mary şehri; 17 yaşımda elde ettiğim başarılar ve ulaşacağım yeni başarılar beni bekliyor, kısmetse.",
    achievedTitle: "17 Yaşımda Yaptığım Başarılar",
    achievedList: [
      "JavaScript, TypeScript, React ve Tailwind CSS ile web projeleri geliştirmek",
      "Okullar için sanal kimya laboratuvarları (index10.html ve index.html) üretmek",
      "GitHub'da (@pp2561291-oss) depoları yönetmek ve açık kaynağa katkı sağlamak",
      "Blender'da 3D robot modellemek ve Expo Go ile mobil arayüzleri test etmek",
    ],
    goalsTitle: "Ulaşacağım Başarılar (Kısmetse)",
    goalsList: [
      "My_Ai_Robo projesini ve mobil deneyimleri daha ileri taşımak",
      "Büyük yazılım projelerinde ve uzaktan çalışmalarda kendimi geliştirmek",
      "Yeni 3D, web ve mobil ürünler ortaya koymak",
      "17 yaşımda attığım adımları büyük başarılara ulaştırmak, kısmetse",
    ],
    santaQuote:
      "Ben Alparslan Myradow, Türkmenistan, Mary şehri; 17 yaşımdaki başarılarım ve ulaşacağım yeni başarılar beni bekliyor, kısmetse.",
  },
  de: {
    ...baseEnBio,
    badge: "Neujahr • Weihnachtsmann 3D • 17",
    headlinePrefix: "Ich bin ",
    headlineSuffix: ", Turkmenistan, Stadt Mary.",
    aboutMeTitle: "Über mich",
    aboutMeText:
      "Ich bin Alparslan Myradow aus Mary, Turkmenistan — meine Erfolge mit 17 und die Ziele, die vor mir liegen, so Gott will.",
    achievedTitle: "Erfolge mit 17",
    goalsTitle: "Kommende Ziele (So Gott will)",
  },
  fr: {
    ...baseEnBio,
    badge: "Nouvel An • Père Noël 3D • 17 ans",
    headlinePrefix: "Je suis ",
    headlineSuffix: ", Turkménistan, ville de Mary.",
    aboutMeTitle: "À propos de moi",
    aboutMeText:
      "Je suis Alparslan Myradow de Mary au Turkménistan — mes réussites à 17 ans et les objectifs qui m'attendent, si Dieu le veut.",
    achievedTitle: "Réalisations à 17 ans",
    goalsTitle: "Objectifs à venir (Si Dieu le veut)",
  },
  es: {
    ...baseEnBio,
    badge: "Año Nuevo • Santa 3D • 17 años",
    headlinePrefix: "Soy ",
    headlineSuffix: ", Turkmenistán, ciudad de Mary.",
    aboutMeTitle: "Sobre mí",
    aboutMeText:
      "Soy Alparslan Myradow de Mary, Turkmenistán — mis logros a los 17 años y las metas que me esperan, si Dios quiere.",
    achievedTitle: "Logros a los 17 años",
    goalsTitle: "Próximas metas (Si Dios quiere)",
  },
  it: {
    ...baseEnBio,
    badge: "Capodanno • Babbo Natale 3D • 17 anni",
    headlinePrefix: "Sono ",
    headlineSuffix: ", Turkmenistan, città di Mary.",
    aboutMeTitle: "Chi sono",
    aboutMeText:
      "Sono Alparslan Myradow di Mary, Turkmenistan — i miei traguardi a 17 anni e i successi che mi attendono, a Dio piacendo.",
    achievedTitle: "Traguardi a 17 anni",
    goalsTitle: "Prossimi obiettivi (A Dio piacendo)",
  },
  pt: {
    ...baseEnBio,
    badge: "Ano Novo • Noel 3D • 17 anos",
    headlinePrefix: "Sou ",
    headlineSuffix: ", Turcomenistão, cidade de Mary.",
    aboutMeTitle: "Sobre mim",
    aboutMeText:
      "Sou Alparslan Myradow de Mary, Turcomenistão — minhas conquistas aos 17 anos e as metas que me aguardam, se Deus quiser.",
    achievedTitle: "Conquistas aos 17 anos",
    goalsTitle: "Próximas conquistas (Se Deus quiser)",
  },
  nl: {
    ...baseEnBio,
    badge: "Nieuwjaar • Kerstman 3D • 17 jaar",
    headlinePrefix: "Ik ben ",
    headlineSuffix: ", Turkmenistan, stad Mary.",
    aboutMeTitle: "Over mij",
    aboutMeText:
      "Ik ben Alparslan Myradow uit Mary, Turkmenistan — mijn prestaties op 17-jarige leeftijd en toekomstige doelen, als God het wil.",
    achievedTitle: "Prestaties op 17",
    goalsTitle: "Toekomstige doelen",
  },
  pl: {
    ...baseEnBio,
    badge: "Nowy Rok • Mikołaj 3D • 17 lat",
    headlinePrefix: "Jestem ",
    headlineSuffix: ", Turkmenistan, miasto Mary.",
    aboutMeTitle: "O mnie",
    aboutMeText:
      "Jestem Alparslan Myradow z Mary w Turkmenistanie — moje osiągnięcia w wieku 17 lat i cele, które czekają mnie dalej, da Bóg.",
    achievedTitle: "Osiągnięcia w wieku 17 lat",
    goalsTitle: "Kolejne cele (Da Bóg)",
  },
  uk: {
    ...baseEnBio,
    badge: "Новий рік • Санта 3D • 17 років",
    headlinePrefix: "Я — ",
    headlineHighlight: "Алпарслан Мирадов",
    headlineSuffix: ", Туркменістан, місто Мари.",
    aboutMeTitle: "Про мене",
    aboutMeText:
      "Я Алпарслан Мирадов із міста Мари, Туркменістан — мої досягнення у 17 років і нові звершення попереду, дасть Бог.",
    achievedTitle: "Досягнення у 17 років",
    goalsTitle: "Майбутні цілі (Дасть Бог)",
  },
  uz: {
    ...baseEnBio,
    badge: "Yangi Yil • Qorbobo 3D • 17 yosh",
    headlinePrefix: "Men ",
    headlineSuffix: ", Turkmaniston, Mari shahri.",
    aboutMeTitle: "Men haqimda",
    aboutMeText:
      "Men Alparslan Myradow, Turkmaniston, Mari shahri — 17 yoshimda erishgan yutuqlarim va oldinda kutayotgan yutuqlar, nasib bo‘lsa.",
    achievedTitle: "17 Yoshimdagi Yutuqlarim",
    goalsTitle: "Kelajakdagi Yutuqlarim (Nasib Bo‘lsa)",
  },
  kk: {
    ...baseEnBio,
    badge: "Жаңа жыл • Аяз Ата 3D • 17 жас",
    headlinePrefix: "Мен ",
    headlineSuffix: ", Түркіменстан, Мары қаласы.",
    aboutMeTitle: "Мен туралы",
    aboutMeText:
      "Мен Алпарслан Мырадов, Түркіменстан, Мары қаласы — 17 жасымдағы жетістіктерім және алда күтіп тұрған жетістіктер, бұйырса.",
    achievedTitle: "17 Жастағы Жетістіктерім",
    goalsTitle: "Алдағы Жетістіктер (Бұйырса)",
  },
  az: {
    ...baseEnBio,
    badge: "Yeni İl • Şaxta Baba 3D • 17 yaş",
    headlinePrefix: "Mən ",
    headlineSuffix: ", Türkmənistan, Mary şəhəri.",
    aboutMeTitle: "Haqqımda",
    aboutMeText:
      "Mən Alparslan Myradow, Türkmənistan, Mary şəhəri — 17 yaşımda qazandığım uğurlar və qarşıda gözləyən uğurlar, qismət olsa.",
    achievedTitle: "17 Yaşımdakı Uğurlarım",
    goalsTitle: "Gələcək Uğurlarım (Qismət Olsa)",
  },
  fa: {
    ...baseEnBio,
    badge: "سال نو • بابانوئل ۳D • ۱۷ سال",
    headlinePrefix: "من ",
    headlineHighlight: "آلپ ارسلان مرادوف",
    headlineSuffix: " هستم، ترکمنستان، شهر ماری.",
    aboutMeTitle: "درباره من",
    aboutMeText:
      "من آلپ ارسلان مرادوف از شهر ماری در ترکمنستان هستم؛ موفقیت‌هایم در ۱۷ سالگی و دستاوردهای پیش رو ان‌شاءالله.",
    achievedTitle: "موفقیت‌ها در ۱۷ سالگی",
    goalsTitle: "موفقیت‌های آینده (ان‌شاءالله)",
  },
  ar: {
    badge: "عام جديد • بابا نويل 3D • 17 سنة",
    headlinePrefix: "أنا ",
    headlineHighlight: "ألبارسلان مرادوف",
    headlineSuffix: "، تركمانستان، مدينة ماري.",
    aboutMeTitle: "نبذة عني",
    aboutMeText:
      "أنا ألبارسلان مرادوف من مدينة ماري في تركمانستان؛ إنجازاتي في سن 17 والنجاحات القادمة التي تنتظرني بإذن الله.",
    achievedTitle: "إنجازاتي في سن 17",
    achievedList: [
      "بناء مشاريع ويب باستخدام JavaScript و TypeScript و React و Tailwind CSS",
      "إنشاء مختبرات كيمياء افتراضية للمدارس (index10.html و index.html)",
      "إدارة المستودعات والمساهمة في المصادر المفتوحة على GitHub (@pp2561291-oss)",
      "تصميم روبوتات ثلاثية الأبعاد في Blender واختبار واجهات الهاتف عبر Expo Go",
    ],
    goalsTitle: "أهدافي القادمة (بإذن الله)",
    goalsList: [
      "تطوير مشروع My_Ai_Robo نحو مستويات أعلى",
      "التوسع في مشاريع برمجية أكبر والعمل عن بُعد",
      "إطلاق مشاريع جديدة ثلاثية الأبعاد ويب وموبايل",
      "تحويل بدايتي في سن 17 إلى نجاحات كبيرة بإذن الله",
    ],
    santaQuote:
      "أنا ألبارسلان مرادوف من مدينة ماري في تركمانستان؛ إنجازاتي في سن 17 ونجاحاتي القادمة بانتظاري بإذن الله.",
  },
  hi: {
    ...baseEnBio,
    badge: "नया साल • सांता 3D • 17 वर्ष",
    headlinePrefix: "मैं ",
    headlineHighlight: "अल्परस्लान मुरादोव",
    headlineSuffix: " हूँ, तुर्कमेनिस्तान, मैरी शहर।",
    aboutMeTitle: "मेरे बारे में",
    aboutMeText:
      "मैं तुर्कमेनिस्तान के मैरी शहर से अल्परस्लान मुरादोव हूँ — 17 वर्ष की उम्र में मेरी उपलब्धियाँ और आगे आने वाले लक्ष्य।",
    achievedTitle: "17 की उम्र में उपलब्धियाँ",
    goalsTitle: "आगे के लक्ष्य",
  },
  bn: {
    ...baseEnBio,
    badge: "নতুন বছর • সান্তা 3D • ১৭ বছর",
    headlinePrefix: "আমি ",
    headlineHighlight: "আলপারসলান মুরাদভ",
    headlineSuffix: "، তুর্কমেনিস্তান, মেরি শহর।",
    aboutMeTitle: "আমার সম্পর্কে",
    aboutMeText:
      "আমি তুর্কমেনিস্তানের মেরি শহরের আলপারসলান মুরাদভ — ১৭ বছর বয়সে আমার অর্জন এবং সামনের লক্ষ্যসমূহ।",
    achievedTitle: "১৭ বছরে অর্জন",
    goalsTitle: "সামনের লক্ষ্য",
  },
  ur: {
    ...baseEnBio,
    badge: "نیا سال • سانتا 3D • 17 سال",
    headlinePrefix: "میں ",
    headlineHighlight: "آلپ ارسلان مرادوف",
    headlineSuffix: " ہوں، ترکمانستان، میری شہر۔",
    aboutMeTitle: "میرے بارے میں",
    aboutMeText:
      "میں ترکمانستان کے شہر میری سے آلپ ارسلان مرادوف ہوں — 17 سال کی عمر میں میری کامیابیاں اور آگے آنے والی منزلیں، ان شاء اللہ۔",
    achievedTitle: "17 سال کی عمر میں کامیابیاں",
    goalsTitle: "آگے کی منزلیں (ان شاء اللہ)",
  },
  id: {
    ...baseEnBio,
    badge: "Tahun Baru • Santa 3D • 17 Tahun",
    headlinePrefix: "Saya ",
    headlineSuffix: ", Turkmenistan, Kota Mary.",
    aboutMeTitle: "Tentang Saya",
    aboutMeText:
      "Saya Alparslan Myradow dari Kota Mary, Turkmenistan — pencapaian saya di usia 17 dan target berikutnya, insyaallah.",
    achievedTitle: "Pencapaian di Usia 17",
    goalsTitle: "Target Berikutnya (Insyaallah)",
  },
  ms: {
    ...baseEnBio,
    badge: "Tahun Baru • Santa 3D • 17 Tahun",
    headlinePrefix: "Saya ",
    headlineSuffix: ", Turkmenistan, Bandar Mary.",
    aboutMeTitle: "Tentang Saya",
    aboutMeText:
      "Saya Alparslan Myradow dari Mary, Turkmenistan — pencapaian pada usia 17 dan matlamat yang menanti, insya-Allah.",
    achievedTitle: "Pencapaian pada Usia 17",
    goalsTitle: "Matlamat Seterusnya (Insya-Allah)",
  },
  th: {
    ...baseEnBio,
    badge: "ปีใหม่ • ซานต้า 3D • อายุ 17",
    headlinePrefix: "ผมคือ ",
    headlineHighlight: "อัลปาร์สลาน มูราดอฟ",
    headlineSuffix: " เติร์กเมนิสถาน เมืองมารี",
    aboutMeTitle: "เกี่ยวกับฉัน",
    aboutMeText:
      "ผมอัลปาร์สลาน มูราดอฟ จากเมืองมารี เติร์กเมนิสถาน — ผลงานในวัย 17 ปี และเป้าหมายที่รออยู่ข้างหน้า",
    achievedTitle: "ผลงานในวัย 17 ปี",
    goalsTitle: "เป้าหมายต่อไป",
  },
  vi: {
    ...baseEnBio,
    badge: "Năm Mới • Ông Già Noel 3D • 17 tuổi",
    headlinePrefix: "Tôi là ",
    headlineSuffix: ", Turkmenistan, thành phố Mary.",
    aboutMeTitle: "Về tôi",
    aboutMeText:
      "Tôi là Alparslan Myradow đến từ thành phố Mary, Turkmenistan — thành tựu ở tuổi 17 và những cột mốc phía trước.",
    achievedTitle: "Thành tựu ở tuổi 17",
    goalsTitle: "Mục tiêu sắp tới",
  },
  ja: {
    badge: "新年 • サンタ3D • 17歳",
    headlinePrefix: "",
    headlineHighlight: "アルパルスラン・ムラドフ",
    headlineSuffix: " — トルクメニスタン・マル市",
    aboutMeTitle: "自己紹介",
    aboutMeText:
      "トルクメニスタン・マル市のアルパルスラン・ムラドフです。17歳で築いた成果と、これから待っている目標に向かって進みます。",
    achievedTitle: "17歳での成果",
    achievedList: [
      "JavaScript / TypeScript / React / Tailwind CSS でのWeb開発",
      "学校向けバーチャル化学実験室（index10.html / index.html）の制作",
      "GitHub（@pp2561291-oss）でのリポジトリ管理とオープンソース活動",
      "Blenderでの3Dロボット制作とExpo Goでのモバイル検証",
    ],
    goalsTitle: "これからの目標",
    goalsList: [
      "My_Ai_Robo プロジェクトのさらなる発展",
      "より大規模な開発やリモート案件への挑戦",
      "3D・Web・モバイルの新規プロダクト公開",
      "17歳の歩みを大きな成果につなげること",
    ],
    santaQuote:
      "トルクメニスタン・マル市のアルパルスラン・ムラドフです。17歳の成果とこれからの目標が待っています。",
  },
  ko: {
    badge: "새해 • 산타 3D • 17세",
    headlinePrefix: "",
    headlineHighlight: "알파르슬란 무라도프",
    headlineSuffix: " — 투르크메니스탄 마리 시",
    aboutMeTitle: "소개",
    aboutMeText:
      "투르크메니스탄 마리 시 출신 알파르슬란 무라도프입니다. 17세에 이룬 성과와 앞으로 다가올 목표를 향해 나아갑니다.",
    achievedTitle: "17세의 성과",
    achievedList: [
      "JavaScript, TypeScript, React, Tailwind CSS 기반 웹 프로젝트 제작",
      "학교용 가상 화학 실험실(index10.html, index.html) 개발",
      "GitHub(@pp2561291-oss) 저장소 관리 및 오픈소스 기여",
      "Blender 3D 로봇 모델링 및 Expo Go 모바일 테스트",
    ],
    goalsTitle: "앞으로의 목표",
    goalsList: [
      "My_Ai_Robo 프로젝트 고도화",
      "더 큰 소프트웨어 프로젝트 및 원격 협업 경험 확장",
      "새로운 3D, 웹, 모바일 서비스 출시",
      "17세의 도전을 큰 성취로 이어가기",
    ],
    santaQuote:
      "투르크메니스탄 마리 시 알파르슬란 무라도프입니다. 17세의 성과와 앞으로의 목표가 기다리고 있습니다.",
  },
  zh: {
    badge: "新年 • 圣诞老人 3D • 17岁",
    headlinePrefix: "我是 ",
    headlineHighlight: "Alparslan Myradow",
    headlineSuffix: "，土库曼斯坦马雷市。",
    aboutMeTitle: "关于我",
    aboutMeText:
      "我是来自土库曼斯坦马雷市的 Alparslan Myradow，记录我在17岁取得的成绩以及未来等待我的目标。",
    achievedTitle: "17岁取得的成绩",
    achievedList: [
      "使用 JavaScript、TypeScript、React 和 Tailwind CSS 构建网页项目",
      "开发面向学校的虚拟化学实验室（index10.html 与 index.html）",
      "在 GitHub（@pp2561291-oss）管理仓库并参与开源贡献",
      "使用 Blender 建模 3D 机器人并通过 Expo Go 测试移动端界面",
    ],
    goalsTitle: "未来的目标",
    goalsList: [
      "持续完善 My_Ai_Robo 项目",
      "参与更大的软件项目与远程开发协作",
      "打造更多 3D、Web 与移动端作品",
      "把17岁的起点转化为更大的成功",
    ],
    santaQuote:
      "我是土库曼斯坦马雷市的 Alparslan Myradow，17岁的成绩与未来的目标都在前方等着我。",
  },
  sv: {
    ...baseEnBio,
    badge: "Nyår • Tomten 3D • 17 år",
    headlinePrefix: "Jag är ",
    headlineSuffix: ", Turkmenistan, staden Mary.",
    aboutMeTitle: "Om mig",
    aboutMeText:
      "Jag är Alparslan Myradow från Mary i Turkmenistan — mina prestationer vid 17 och målen som väntar, om Gud vill.",
    achievedTitle: "Prestationer vid 17",
    goalsTitle: "Framtida mål (Om Gud vill)",
  },
  no: {
    ...baseEnBio,
    badge: "Nyttår • Julenissen 3D • 17 år",
    headlinePrefix: "Jeg er ",
    headlineSuffix: ", Turkmenistan, Mary by.",
    aboutMeTitle: "Om meg",
    aboutMeText:
      "Jeg er Alparslan Myradow fra Mary i Turkmenistan — prestasjoner som 17-åring og mål som venter, om Gud vil.",
    achievedTitle: "Prestasjoner som 17-åring",
    goalsTitle: "Mål fremover (Om Gud vil)",
  },
  da: {
    ...baseEnBio,
    badge: "Nytår • Julemanden 3D • 17 år",
    headlinePrefix: "Jeg er ",
    headlineSuffix: ", Turkmenistan, Mary by.",
    aboutMeTitle: "Om mig",
    aboutMeText:
      "Jeg er Alparslan Myradow fra Mary i Turkmenistan — resultater som 17-årig og mål forude, om Gud vil.",
    achievedTitle: "Resultater som 17-årig",
    goalsTitle: "Mål forude (Om Gud vil)",
  },
  fi: {
    ...baseEnBio,
    badge: "Uusi vuosi • Joulupukki 3D • 17 v",
    headlinePrefix: "Olen ",
    headlineSuffix: ", Turkmenistan, Maryn kaupunki.",
    aboutMeTitle: "Minusta",
    aboutMeText:
      "Olen Alparslan Myradow Turkmenistanin Marysta — saavutukseni 17-vuotiaana ja tulevat tavoitteet, jos Luoja suo.",
    achievedTitle: "Saavutukset 17-vuotiaana",
    goalsTitle: "Tulevat tavoitteet",
  },
  cs: {
    ...baseEnBio,
    badge: "Nový rok • Santa 3D • 17 let",
    headlinePrefix: "Jsem ",
    headlineSuffix: ", Turkmenistán, město Mary.",
    aboutMeTitle: "O mně",
    aboutMeText:
      "Jsem Alparslan Myradow z Mary v Turkmenistánu — úspěchy v 17 letech a cíle, které mě čekají, dá-li Bůh.",
    achievedTitle: "Úspěchy v 17 letech",
    goalsTitle: "Cíle před námi (Dá-li Bůh)",
  },
  el: {
    ...baseEnBio,
    badge: "Νέα Χρονιά • Άγιος Βασίλης 3D • 17 ετών",
    headlinePrefix: "Είμαι ο ",
    headlineHighlight: "Αλπαρσλάν Μυράντοφ",
    headlineSuffix: ", Τουρκμενιστάν, πόλη Μαίρη.",
    aboutMeTitle: "Σχετικά με εμένα",
    aboutMeText:
      "Είμαι ο Αλπαρσλάν Μυράντοφ από τη Μαίρη του Τουρκμενιστάν — τα επιτεύγματά μου στα 17 και οι στόχοι που έρχονται, αν θέλει ο Θεός.",
    achievedTitle: "Επιτεύγματα στα 17",
    goalsTitle: "Επόμενοι στόχοι",
  },
};

const snowflakes = [
  { left: "3%", size: "6px", duration: "10s", delay: "0s", opacity: 0.7 },
  { left: "8%", size: "9px", duration: "13s", delay: "-2s", opacity: 0.9 },
  { left: "13%", size: "5px", duration: "12s", delay: "-5s", opacity: 0.6 },
  { left: "18%", size: "8px", duration: "11s", delay: "-7s", opacity: 0.85 },
  { left: "23%", size: "6px", duration: "14s", delay: "-3s", opacity: 0.75 },
  { left: "28%", size: "10px", duration: "12s", delay: "-9s", opacity: 0.95 },
  { left: "33%", size: "5px", duration: "15s", delay: "-4s", opacity: 0.65 },
  { left: "38%", size: "8px", duration: "11s", delay: "-6s", opacity: 0.85 },
  { left: "43%", size: "7px", duration: "13s", delay: "-1s", opacity: 0.8 },
  { left: "48%", size: "9px", duration: "12s", delay: "-8s", opacity: 0.9 },
  { left: "53%", size: "5px", duration: "14s", delay: "-5s", opacity: 0.65 },
  { left: "58%", size: "8px", duration: "10s", delay: "-2s", opacity: 0.85 },
  { left: "63%", size: "6px", duration: "13s", delay: "-7s", opacity: 0.75 },
  { left: "68%", size: "9px", duration: "12s", delay: "-4s", opacity: 0.9 },
  { left: "73%", size: "5px", duration: "15s", delay: "-9s", opacity: 0.6 },
  { left: "78%", size: "8px", duration: "11s", delay: "-3s", opacity: 0.85 },
  { left: "83%", size: "7px", duration: "13s", delay: "-6s", opacity: 0.8 },
  { left: "88%", size: "9px", duration: "12s", delay: "-1s", opacity: 0.9 },
  { left: "93%", size: "6px", duration: "14s", delay: "-8s", opacity: 0.75 },
  { left: "97%", size: "8px", duration: "11s", delay: "-5s", opacity: 0.85 },
];

const projects: ProjectItem[] = [
  {
    id: "alpy-portfolio-ny",
    repoName: "alpy-portfolio",
    title: "Alpy Täze Ýyl & Aýzbaba 3D Portfolio",
    category: "New Year 2026",
    stack: "React • TypeScript • Tailwind CSS • Vite",
    description:
      "Täze ýyl ruhunda, arkada oba ýagýan gar, Aýzbaba 3D kartasy we köp dilli tanyşdyryş bilen gurlan portfolio.",
    githubUrl: "https://github.com/pp2561291-oss/alpy-portfolio",
    tag: "2026 / 2027 Edition",
  },
  {
    id: "my-ai-robo",
    repoName: "My_Ai_Robo",
    title: "My AI Robot — AI Robot & Mobil Oýun",
    category: "AI & Mobile",
    stack: "React Native • TypeScript • AI APIs • C# (Fork)",
    description:
      "Bahram2006/My_Ai_Robo repozitoriýasyndan fork edilen, akylly robot ýoldaşy we mobil oýun taslamasy.",
    githubUrl: "https://github.com/pp2561291-oss/My_Ai_Robo",
    tag: "AI Companion",
  },
  {
    id: "index10-chem",
    repoName: "index10.html",
    title: "Mekdepler Üçin Wirtual Himiýa Laboratoriýasy",
    category: "EdTech Lab",
    stack: "HTML5 • CSS3 • JavaScript",
    description:
      "Mekdep sapaklarynda himiki formulalary we tejribeleri wirtual görnüşde öwrenmäge niýetlenen saýt.",
    githubUrl: "https://github.com/pp2561291-oss/index10.html",
    tag: "School Lab",
  },
  {
    id: "index-chem",
    repoName: "index.html",
    title: "Interactive Virtual Chemistry Simulator",
    category: "EdTech Lab",
    stack: "HTML5 • CSS3 • JavaScript",
    description:
      "Himiki reaksiýalary simulýasiýa edýän wirtual laboratoriýa taslamasy.",
    githubUrl: "https://github.com/pp2561291-oss/index.html",
    tag: "Simulator",
  },
  {
    id: "daily-routine-log",
    repoName: "daily-routine-log",
    title: "Daily Routine Log & Study Plans",
    category: "Open Source & Logs",
    stack: "Daily Logs • Study Plans • Practice",
    description:
      "Gündelik iş tertibini, okuw rejesini we kod maşklaryny hasaba alýan taslama.",
    githubUrl: "https://github.com/pp2561291-oss/daily-routine-log",
    tag: "Daily Log",
  },
  {
    id: "moksh-oss",
    repoName: "Moksh",
    title: "Moksh — Açyk Çeşme Goşandy",
    category: "Open Source & Logs",
    stack: "HTML • Open Source Fork",
    description:
      "akshitagupta15june/Moksh repozitoriýasyndan fork edilen açyk çeşme taslamasy.",
    githubUrl: "https://github.com/pp2561291-oss/Moksh",
    tag: "Open Source",
  },
];

const tools: ToolItem[] = [
  {
    name: "Visual Studio Code",
    role: "Esasy kod redaktory (türkmençe interfeýs, daşky CMD bilen işlenilýär)",
    group: "Kod & Git",
  },
  {
    name: "Git & GitHub (@pp2561291-oss)",
    role: "Wersiýa dolandyryşy, fork, commit, push we açyk çeşme goşantlary",
    group: "Kod & Git",
  },
  {
    name: "Windows CMD & Notepad",
    role: "npm, Vite we Git buýruklaryny işletmek, çalt bellikler we kod synaglary",
    group: "Kod & Git",
  },
  {
    name: "JavaScript & TypeScript",
    role: "Web logikasy, React / React Native interfeýsleri we tiplendirilen kod",
    group: "Dil & UI",
  },
  {
    name: "React, Vite & Tailwind CSS",
    role: "Çalt ýygnalýan komponentler, 3D hereketler we döwrebap dizaýn",
    group: "Dil & UI",
  },
  {
    name: "HTML5 & CSS3",
    role: "Wirtual himiýa sahypalary, animasiýalar we uýgunlaşdyrylan gurluş",
    group: "Dil & UI",
  },
  {
    name: "Blender",
    role: "3D robot gahrymanlaryny we giňişlik modellerini döretmek",
    group: "3D, Mobil & Gündelik",
  },
  {
    name: "Expo Go & Redmi Note 14 4G",
    role: "Mobil sahypalary we interfeýsleri hakyky telefonda synagdan geçirmek",
    group: "3D, Mobil & Gündelik",
  },
  {
    name: "Canva AI, Opera & IDM",
    role: "Wizual ideýalar, brauzerde synag we faýllary tiz göçürmek",
    group: "3D, Mobil & Gündelik",
  },
];

const categories: ("Ählisi" | ProjectItem["category"])[] = [
  "Ählisi",
  "New Year 2026",
  "AI & Mobile",
  "EdTech Lab",
  "Open Source & Logs",
];

export function App() {
  const [selectedLang, setSelectedLang] = useState<LangCode>("tk");
  const [langOpen, setLangOpen] = useState<boolean>(false);
  const [langCardTilt, setLangCardTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [selectedCategory, setSelectedCategory] = useState<
    "Ählisi" | ProjectItem["category"]
  >("Ählisi");
  const [santaTilt, setSantaTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [cardTilts, setCardTilts] = useState<
    Record<string, { rotateX: number; rotateY: number }>
  >({});

  const currentLang =
    languages.find((l) => l.code === selectedLang) || languages[0];
  const content = translations[selectedLang];

  const handleSantaMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setSantaTilt({
      rotateX: Number((-y * 16).toFixed(2)),
      rotateY: Number((x * 18).toFixed(2)),
    });
  };

  const resetSantaTilt = () => {
    setSantaTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleLangCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setLangCardTilt({
      rotateX: Number((-y * 8).toFixed(2)),
      rotateY: Number((x * 10).toFixed(2)),
    });
  };

  const resetLangCardTilt = () => {
    setLangCardTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleCardMove = (id: string, e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilts((prev) => ({
      ...prev,
      [id]: {
        rotateX: Number((-y * 12).toFixed(2)),
        rotateY: Number((x * 14).toFixed(2)),
      },
    }));
  };

  const resetCardTilt = (id: string) => {
    setCardTilts((prev) => ({
      ...prev,
      [id]: { rotateX: 0, rotateY: 0 },
    }));
  };

  const visibleProjects =
    selectedCategory === "Ählisi"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div
      dir={currentLang.rtl ? "rtl" : "ltr"}
      className="min-h-screen bg-[#040814] text-slate-100 relative overflow-x-hidden selection:bg-emerald-400 selection:text-slate-950"
    >
      {/* Arkada oba ýagýan gar gatlagy (öňüne päsgel bermeýär) */}
      <div className="village-snow-layer" aria-hidden="true">
        {snowflakes.map((flake, idx) => (
          <span
            key={idx}
            className="snowflake"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
          />
        ))}
      </div>

      {/* Arka fon ýagtylyk halkalary */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px] animate-pulse-glow" />
        <div className="absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full bg-emerald-500/20 blur-[130px] animate-float-santa" />
        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-sky-400/15 blur-[110px] animate-pulse-glow" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-7 sm:px-8">
        {/* Ýokarky panel */}
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-500/20 bg-slate-900/65 px-5 py-4 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="text-2xl animate-float-santa" aria-hidden="true">
              ❄️
            </span>
            <div>
              <p className="text-sm font-extrabold tracking-wide text-white sm:text-base">
                Alparslan Myradow{" "}
                <span className="text-emerald-400 font-semibold">/ Alpy</span>
              </p>
              <p className="text-[11px] text-cyan-300/85">
                Türkmenistan, Mary şäheri • 17 ýaş • @pp2561291-oss
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium">
            <a
              href="#about-section"
              className="rounded-lg px-3 py-1.5 text-slate-300 transition hover:bg-slate-800/80 hover:text-cyan-300"
            >
              {content.aboutMeTitle}
            </a>
            <a
              href="#projects"
              className="rounded-lg px-3 py-1.5 text-slate-300 transition hover:bg-slate-800/80 hover:text-emerald-300"
            >
              Eden İşlerim ({projects.length})
            </a>
            <a
              href="#tools"
              className="rounded-lg px-3 py-1.5 text-slate-300 transition hover:bg-slate-800/80 hover:text-cyan-300"
            >
              Gurallarym ({tools.length})
            </a>
          </nav>
        </header>

        {/* Baş sahypa: Ýazgynyň aşagynda merkezde "Languages" we 3D kart sanawy */}
        <section className="mt-11 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              <span>{currentLang.flag}</span>
              <span>{content.badge}</span>
            </div>

            <h1 className="text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl">
              {content.headlinePrefix}
              <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-sky-200 bg-clip-text text-transparent">
                {content.headlineHighlight}
              </span>
              {content.headlineSuffix}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200">
              {content.aboutMeText}
            </p>

            {/* Göni ýazgynyň aşagynda merkezde "Languages" düwmesi we 3D kart sanawy */}
            <div className="flex flex-col items-center pt-1">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#projects"
                  className="rounded-xl bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/25 transition duration-300 hover:-translate-y-1"
                >
                  Eden İşlerimi Gör
                </a>

                <button
                  type="button"
                  onClick={() => setLangOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/45 bg-slate-900/90 px-5 py-3 text-sm font-extrabold text-cyan-200 shadow-lg shadow-cyan-950/50 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-white cursor-pointer"
                  aria-expanded={langOpen}
                >
                  <span className="text-base leading-none">{currentLang.flag}</span>
                  <span>Languages</span>
                  <span className="rounded-md bg-emerald-400/20 px-1.5 py-0.5 text-[11px] text-emerald-300">
                    {languages.length}
                  </span>
                </button>
              </div>

              {langOpen && (
                <div
                  className="mt-4 w-full max-w-xl scene-3d"
                  onMouseMove={handleLangCardMove}
                  onMouseLeave={resetLangCardTilt}
                >
                  <div
                    className="card-3d rounded-3xl border border-cyan-400/35 bg-gradient-to-br from-slate-900/95 via-sky-950/75 to-emerald-950/70 p-4 shadow-2xl shadow-cyan-950/70 backdrop-blur-xl"
                    style={{
                      transform: `rotateX(${langCardTilt.rotateX}deg) rotateY(${langCardTilt.rotateY}deg)`,
                    }}
                  >
                    <div className="layer-3d-front flex items-center justify-between border-b border-slate-800/90 pb-2.5 px-1">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                        Languages • 3D Card Selector
                      </span>
                      <span className="text-[11px] text-cyan-300">
                        {currentLang.flag} {currentLang.nativeName}
                      </span>
                    </div>

                    <div className="layer-3d-deep mt-3 grid max-h-64 grid-cols-2 sm:grid-cols-3 gap-2 overflow-y-auto pr-1">
                      {languages.map((lang) => {
                        const isSelected = lang.code === selectedLang;
                        return (
                          <button
                            key={lang.code}
                            type="button"
                            onClick={() => {
                              setSelectedLang(lang.code);
                              setLangOpen(false);
                            }}
                            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer ${
                              isSelected
                                ? "border-emerald-400 bg-emerald-400/20 text-white font-extrabold shadow-md shadow-emerald-500/15"
                                : "border-slate-800/90 bg-slate-950/75 text-slate-200 hover:border-cyan-400/50 hover:bg-slate-900"
                            }`}
                          >
                            <span className="text-base leading-none shrink-0">
                              {lang.flag}
                            </span>
                            <span className="truncate">{lang.nativeName}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Aýzbaba 3D Karta */}
          <div
            className="lg:col-span-5 scene-3d"
            onMouseMove={handleSantaMove}
            onMouseLeave={resetSantaTilt}
          >
            <div
              className="card-3d relative rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-slate-900/95 via-sky-950/60 to-emerald-950/60 p-6 shadow-2xl shadow-cyan-950/60 backdrop-blur-xl"
              style={{
                transform: `rotateX(${santaTilt.rotateX}deg) rotateY(${santaTilt.rotateY}deg)`,
              }}
            >
              <div className="layer-3d-front flex items-center justify-between border-b border-slate-800/90 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                    Aýzbaba 3D • {currentLang.englishName}
                  </span>
                  <h2 className="text-lg font-extrabold text-white">
                    17 Ýaş • Mary, Türkmenistan
                  </h2>
                </div>
                <span className="text-3xl animate-float-santa" aria-hidden="true">
                  🎅
                </span>
              </div>

              <div className="layer-3d-deep mt-5 space-y-4">
                <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/80 p-4">
                  <div className="flex items-center justify-between text-xs text-cyan-300 mb-2">
                    <span>
                      {currentLang.flag} {currentLang.nativeName}
                    </span>
                    <span>❄️ 3D Card</span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    “{content.santaQuote}”
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-xs">
                  <span className="text-slate-400">3D burç</span>
                  <span className="font-bold text-emerald-300">
                    X: {santaTilt.rotateX}° • Y: {santaTilt.rotateY}°
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Saýlanan dilde 17 ýaşly üstünlikler we maksatlar */}
        <section id="about-section" className="mt-20">
          <div className="border-b border-slate-800/80 pb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              {currentLang.flag} {currentLang.nativeName} • {content.aboutMeTitle}
            </span>
            <h2 className="mt-1 text-3xl font-black text-white">
              {content.achievedTitle} & {content.goalsTitle}
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-400/30 bg-slate-900/70 p-6 backdrop-blur-md">
              <span className="inline-block rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-extrabold text-emerald-300">
                {content.achievedTitle}
              </span>
              <ul className="mt-4 space-y-3">
                {content.achievedList.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-sm text-slate-200"
                  >
                    ✦ {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-cyan-400/30 bg-slate-900/70 p-6 backdrop-blur-md">
              <span className="inline-block rounded-lg bg-cyan-500/15 px-3 py-1 text-xs font-extrabold text-cyan-300">
                {content.goalsTitle}
              </span>
              <ul className="mt-4 space-y-3">
                {content.goalsList.map((goal) => (
                  <li
                    key={goal}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-sm text-slate-200"
                  >
                    ❄️ {goal}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Ähli Eden İşlerim */}
        <section id="projects" className="mt-20">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                All My Works • GitHub Sync
              </span>
              <h2 className="mt-1 text-3xl font-black text-white">
                Ähli Eden İşlerim
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                GitHub profiliňizdäki (@pp2561291-oss) we Täze ýyl taslamaňyzdaky
                ähli işler.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition duration-200 cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950"
                        : "border border-slate-800 bg-slate-900/75 text-slate-300 hover:border-cyan-400/50"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {visibleProjects.map((project) => {
              const tilt = cardTilts[project.id] || { rotateX: 0, rotateY: 0 };
              return (
                <div
                  key={project.id}
                  className="scene-3d"
                  onMouseMove={(e) => handleCardMove(project.id, e)}
                  onMouseLeave={() => resetCardTilt(project.id)}
                >
                  <article
                    className="card-3d flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/70 p-6 backdrop-blur-md hover:border-emerald-400/50"
                    style={{
                      transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                    }}
                  >
                    <div>
                      <div className="layer-3d-front flex items-center justify-between gap-2">
                        <span className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-300">
                          {project.category}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {project.repoName}
                        </span>
                      </div>

                      <h3 className="layer-3d-front mt-4 text-xl font-extrabold text-white">
                        {project.title}
                      </h3>

                      <p className="layer-3d-front mt-1.5 text-xs font-semibold text-emerald-400">
                        {project.stack}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-3">
                      <span className="text-xs font-semibold text-emerald-300">
                        ✦ {project.tag}
                      </span>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold text-cyan-300 transition hover:bg-cyan-400/20"
                      >
                        GitHub-da Gör →
                      </a>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </section>

        {/* Ulanyýan Gurallarym */}
        <section id="tools" className="mt-24">
          <div className="border-b border-slate-800/80 pb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Open Toolkit Breakdown
            </span>
            <h2 className="mt-1 text-3xl font-black text-white">
              Ulanyýan Gurallarym
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Kod ýazmakda, 3D modellemekde, mobil synagda we gündelik işde
              ulanyp ýören gurallarymyň açyk sanawy.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/45"
              >
                <span className="inline-block rounded-md bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                  {tool.group}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-white">
                  {tool.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {tool.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>
            <strong className="text-slate-200">Alparslan Myradow</strong> •
            Türkmenistan, Mary şäheri • 17 ýaş • Nesip bolsa
          </p>
          <p className="text-emerald-400 font-semibold">
            {currentLang.flag} {currentLang.nativeName} • React + TS + Tailwind
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
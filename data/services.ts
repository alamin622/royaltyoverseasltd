import type { Service } from "./types";

/**
 * Services. Only `active: true` ones are shown.
 * The active ones are part of the licensed overseas-recruitment work (RL-2827).
 * Turn the others on only after the client confirms they offer them.
 */
export const services: Service[] = [
  {
    slug: "overseas-recruitment",
    icon: "briefcase",
    title: { bn: "বিদেশে চাকরি ও রিক্রুটমেন্ট", en: "Overseas Recruitment", ar: "التوظيف في الخارج", ms: "Pengambilan Pekerja Luar Negara" },
    short: {
      bn: "বিদেশি নিয়োগকর্তার চাহিদা অনুযায়ী যোগ্য কর্মী বাছাই ও বৈধ উপায়ে নিয়োগ।",
      en: "Selecting qualified workers for overseas employers and placing them through legal channels.", ar: "اختيار العمّال المؤهلين لأصحاب العمل في الخارج وتوظيفهم عبر القنوات القانونية.", ms: "Memilih pekerja berkelayakan untuk majikan luar negara dan menempatkan mereka melalui saluran sah.",
    },
    body: {
      bn: "সরকার অনুমোদিত রিক্রুটিং এজেন্সি (RL-2827) হিসেবে আমরা বিদেশি নিয়োগকর্তার চাহিদাপত্র অনুযায়ী কর্মী বাছাই করি এবং আবেদন থেকে ফ্লাইট পর্যন্ত পুরো প্রক্রিয়ায় পাশে থাকি।",
      en: "As a government-licensed recruiting agency (RL-2827), we select workers against overseas employers' demand letters and stay with you from application to flight.", ar: "بصفتنا وكالة توظيف مرخّصة من الحكومة (RL-2827)، نختار العمّال وفق خطابات طلب أصحاب العمل في الخارج ونبقى معك من التقديم حتى السفر.", ms: "Sebagai agensi pengambilan berlesen kerajaan (RL-2827), kami memilih pekerja berdasarkan surat permintaan majikan luar negara dan bersama anda dari permohonan hingga penerbangan.",
    },
    steps: [
      { bn: "চলমান চাকরি দেখে আবেদন", en: "Apply for a current job", ar: "قدّم على وظيفة متاحة", ms: "Mohon jawatan semasa" },
      { bn: "যোগ্যতা যাচাই ও বাছাই", en: "Eligibility check and selection", ar: "التحقق من الأهلية والاختيار", ms: "Semakan kelayakan dan pemilihan" },
      { bn: "মেডিকেল, ভিসা ও কাগজপত্র", en: "Medical, visa and paperwork", ar: "الفحص الطبي والتأشيرة والأوراق", ms: "Perubatan, visa dan dokumen" },
      { bn: "বিএমইটি ছাড়পত্র ও ফ্লাইট", en: "BMET clearance and flight", ar: "تصريح BMET والسفر", ms: "Pelepasan BMET dan penerbangan" },
    ],
    documents: [
      { bn: "বৈধ পাসপোর্ট", en: "Valid passport", ar: "جواز سفر ساري المفعول", ms: "Pasport yang sah" },
      { bn: "জাতীয় পরিচয়পত্র", en: "National ID card", ar: "بطاقة الهوية الوطنية", ms: "Kad pengenalan negara" },
      { bn: "পাসপোর্ট সাইজের ছবি", en: "Passport-size photos", ar: "صور بحجم جواز السفر", ms: "Gambar saiz pasport" },
    ],
    active: true,
  },
  {
    slug: "visa-processing",
    icon: "stamp",
    title: { bn: "ওয়ার্ক ভিসা প্রসেসিং", en: "Work Visa Processing", ar: "معالجة تأشيرة العمل", ms: "Pemprosesan Visa Kerja" },
    short: {
      bn: "নিয়োগ নিশ্চিত হওয়ার পর ভিসার আবেদন ও প্রয়োজনীয় কাগজপত্র প্রস্তুত।",
      en: "Preparing the visa application and paperwork once your job is confirmed.", ar: "تجهيز طلب التأشيرة والأوراق بعد تأكيد وظيفتك.", ms: "Menyediakan permohonan visa dan dokumen setelah pekerjaan anda disahkan.",
    },
    body: {
      bn: "নিয়োগ চূড়ান্ত হওয়ার পর সংশ্লিষ্ট দেশের নিয়ম অনুযায়ী ওয়ার্ক ভিসার আবেদন, কাগজপত্র যাচাই ও জমা দেওয়ার কাজে আমরা সহায়তা করি।",
      en: "Once you are selected, we help with the work visa application, checking and submitting documents according to the destination country's rules.", ar: "بعد اختيارك، نساعدك في طلب تأشيرة العمل والتحقق من المستندات وتقديمها وفق أنظمة بلد الوجهة.", ms: "Setelah anda dipilih, kami membantu permohonan visa kerja, menyemak dan menghantar dokumen mengikut peraturan negara destinasi.",
    },
    active: true,
  },
  {
    slug: "medical-documentation",
    icon: "stethoscope",
    title: { bn: "মেডিকেল ও কাগজপত্র", en: "Medical & Documentation", ar: "الفحص الطبي والمستندات", ms: "Perubatan & Dokumentasi" },
    short: {
      bn: "প্রয়োজনীয় মেডিকেল টেস্ট ও কাগজপত্র তৈরিতে ধাপে ধাপে দিকনির্দেশনা।",
      en: "Step-by-step guidance for the required medical tests and documents.", ar: "إرشاد خطوة بخطوة للفحوصات الطبية والمستندات المطلوبة.", ms: "Panduan langkah demi langkah untuk ujian perubatan dan dokumen yang diperlukan.",
    },
    body: {
      bn: "গন্তব্য দেশ যে মেডিকেল পরীক্ষা ও কাগজপত্র চায়, সেগুলো কোথায় ও কীভাবে করবেন, তা আমরা পরিষ্কারভাবে জানিয়ে দিই।",
      en: "We tell you clearly where and how to complete the medical tests and documents your destination country requires.", ar: "نوضّح لك أين وكيف تُجري الفحوصات الطبية وتُكمل المستندات التي يطلبها بلد الوجهة.", ms: "Kami terangkan dengan jelas di mana dan bagaimana melengkapkan ujian perubatan dan dokumen yang diperlukan negara destinasi.",
    },
    active: true,
  },
  {
    slug: "bmet-clearance",
    icon: "shield-check",
    title: { bn: "বিএমইটি ছাড়পত্র ও ব্রিফিং", en: "BMET Clearance & Briefing", ar: "تصريح BMET والإحاطة", ms: "Pelepasan BMET & Taklimat" },
    short: {
      bn: "বিদেশ যাত্রার আগে সরকারি ছাড়পত্র ও প্রি-ডিপারচার ব্রিফিংয়ে সহায়তা।",
      en: "Help with government emigration clearance and the pre-departure briefing.", ar: "المساعدة في تصريح الهجرة الحكومي والإحاطة قبل السفر.", ms: "Bantuan untuk pelepasan emigresen kerajaan dan taklimat sebelum berlepas.",
    },
    body: {
      bn: "বাংলাদেশ থেকে বৈধভাবে কাজে যেতে বিএমইটি ছাড়পত্র (স্মার্ট কার্ড) প্রয়োজন। এই প্রক্রিয়া ও প্রি-ডিপারচার ব্রিফিংয়ে আমরা আপনাকে গাইড করি।",
      en: "Working abroad legally from Bangladesh requires BMET emigration clearance (smart card). We guide you through it and the pre-departure briefing.", ar: "يتطلب العمل في الخارج بشكل قانوني من بنغلاديش الحصول على تصريح الهجرة من BMET (البطاقة الذكية). نرشدك خلاله وخلال الإحاطة قبل السفر.", ms: "Bekerja di luar negara secara sah dari Bangladesh memerlukan pelepasan emigresen BMET (kad pintar). Kami membimbing anda melaluinya dan taklimat sebelum berlepas.",
    },
    active: true,
  },
  {
    slug: "air-ticketing",
    icon: "plane",
    title: { bn: "এয়ার টিকেট", en: "Air Ticketing", ar: "حجز تذاكر الطيران", ms: "Tiket Penerbangan" },
    short: { bn: "বিদেশগামী কর্মী ও যাত্রীদের জন্য ফ্লাইট বুকিং।", en: "Flight booking for overseas workers and travellers.", ar: "حجز رحلات الطيران للعمّال والمسافرين.", ms: "Tempahan penerbangan untuk pekerja dan pengembara." },
    body: {
      bn: "ভিসা হয়ে গেলে আপনার ফ্লাইটের টিকেট বুকিংয়েও আমরা সাহায্য করি। টিকেটের দাম ও সময় জানতে অফিসে বা WhatsApp-এ যোগাযোগ করুন।",
      en: "Once your visa is ready, we also help book your flight. Contact the office or WhatsApp for fares and schedules.",
      ar: "بعد جاهزية تأشيرتك نساعدك أيضًا في حجز رحلتك. تواصل مع المكتب أو عبر واتساب لمعرفة الأسعار والمواعيد.",
      ms: "Setelah visa anda siap, kami juga membantu menempah penerbangan anda. Hubungi pejabat atau WhatsApp untuk tambang dan jadual.",
    },
    active: true,
  },
  {
    slug: "umrah-hajj",
    icon: "moon-star",
    title: { bn: "উমরাহ ও হজ", en: "Umrah & Hajj", ar: "العمرة والحج", ms: "Umrah & Haji" },
    short: { bn: "উমরাহ ও হজ প্যাকেজ", en: "Umrah & Hajj packages", ar: "باقات العمرة والحج", ms: "Pakej Umrah & Haji" },
    body: { bn: "", en: "" },
    active: false, // TODO: confirm with client
  },
  {
    slug: "visit-visa",
    icon: "map",
    title: { bn: "ভিজিট ভিসা", en: "Visit Visa", ar: "تأشيرة زيارة", ms: "Visa Lawatan" },
    short: { bn: "ভ্রমণ ভিসা", en: "Tourist visas", ar: "تأشيرات سياحية", ms: "Visa pelancong" },
    body: { bn: "", en: "" },
    active: false, // TODO: confirm with client
  },
];

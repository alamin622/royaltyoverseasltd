import type { Country } from "./types";

/** Destinations. Only `active: true` are shown — turn others on when the client confirms demand. */
export const countries: Country[] = [
  {
    slug: "saudi-arabia",
    code: "sa",
    name: { bn: "সৌদি আরব", en: "Saudi Arabia", ar: "المملكة العربية السعودية", ms: "Arab Saudi" },
    capital: { bn: "রিয়াদ", en: "Riyadh", ar: "الرياض", ms: "Riyadh" },
    description: {
      bn: "বাংলাদেশি কর্মীদের অন্যতম প্রধান গন্তব্য। বর্তমানে সৌদি নাস রিক্রুটমেন্ট সার্ভিস কোম্পানি ও SINOPEC-এ নিয়োগ চলছে।",
      en: "One of the main destinations for Bangladeshi workers. Hiring is open now — Saudi NAS Recruitment Service Company and SINOPEC.", ar: "من أهم وجهات العمّال البنغاليين. التوظيف مفتوح حاليًا لدى شركة ناس السعودية لخدمات الاستقدام وسينوبك.", ms: "Salah satu destinasi utama pekerja Bangladesh. Pengambilan kini dibuka dengan Saudi NAS Recruitment Service Company dan SINOPEC.",
    },
    active: true,
  },
  {
    slug: "singapore",
    code: "sg",
    name: { bn: "সিঙ্গাপুর", en: "Singapore", ar: "سنغافورة", ms: "Singapura" },
    capital: { bn: "সিঙ্গাপুর", en: "Singapore", ar: "سنغافورة", ms: "Singapura" },
    description: {
      bn: "নিরাপদ ও উন্নত দেশ। বর্তমানে হোটেল হাউসকিপিং / ক্লিনিং স্টাফ নিয়োগ চলছে — বেতন SGD 1,400।",
      en: "A safe, developed country. Hotel housekeeping / cleaning staff are being hired now — salary SGD 1,400.",
      ar: "بلد آمن ومتقدم. يجري حاليًا توظيف موظفي تدبير فندقي / نظافة — الراتب 1,400 دولار سنغافوري.",
      ms: "Negara yang selamat dan maju. Kakitangan pengemasan hotel / pembersihan sedang diambil — gaji SGD 1,400.",
    },
    active: true,
  },
  {
    slug: "italy",
    code: "it",
    name: { bn: "ইতালি", en: "Italy", ar: "إيطاليا", ms: "Itali" },
    capital: { bn: "রোম", en: "Rome", ar: "روما", ms: "Rom" },
    description: {
      bn: "সিজনাল এগ্রিকালচার ভিসায় ইতালি যাওয়ার সুযোগ — মাসিক বেতন €1,000–€1,700। রেজিস্ট্রেশন সীমিত সময়ের জন্য।",
      en: "Seasonal agriculture visa for Italy — monthly salary €1,000–€1,700. Registration is open for a limited time.",
      ar: "تأشيرة زراعية موسمية إلى إيطاليا — راتب شهري 1,000–1,700 يورو. التسجيل لفترة محدودة.",
      ms: "Visa pertanian bermusim ke Itali — gaji bulanan €1,000–€1,700. Pendaftaran untuk masa terhad.",
    },
    active: true,
  },
  {
    slug: "greece",
    code: "gr",
    name: { bn: "গ্রিস", en: "Greece", ar: "اليونان", ms: "Greece" },
    capital: { bn: "এথেন্স", en: "Athens", ar: "أثينا", ms: "Athens" },
    description: {
      bn: "গ্রিসে কাজের সুযোগ সম্পর্কে জানতে আমাদের সাথে যোগাযোগ করুন।",
      en: "Contact us about current work opportunities in Greece.",
      ar: "تواصل معنا لمعرفة فرص العمل الحالية في اليونان.",
      ms: "Hubungi kami tentang peluang kerja semasa di Greece.",
    },
    active: true,
  },
  { slug: "uae", code: "ae", name: { bn: "সংযুক্ত আরব আমিরাত", en: "United Arab Emirates", ar: "الإمارات العربية المتحدة", ms: "Emiriah Arab Bersatu" }, capital: { bn: "আবুধাবি", en: "Abu Dhabi", ar: "أبوظبي", ms: "Abu Dhabi" }, description: { bn: "দুবাইসহ সংযুক্ত আরব আমিরাতে জব ভিসায় কাজের সুযোগ। চলমান নিয়োগের খবর জানতে যোগাযোগ করুন।", en: "Job-visa opportunities in the UAE, including Dubai. Contact us for current openings.", ar: "فرص عمل بتأشيرة عمل في الإمارات بما فيها دبي. تواصل معنا لمعرفة الوظائف المتاحة.", ms: "Peluang visa kerja di UAE, termasuk Dubai. Hubungi kami untuk jawatan semasa." }, active: true },
  { slug: "qatar", code: "qa", name: { bn: "কাতার", en: "Qatar", ar: "قطر", ms: "Qatar" }, capital: { bn: "দোহা", en: "Doha", ar: "الدوحة", ms: "Doha" }, description: { bn: "", en: "" }, active: false },
  { slug: "oman", code: "om", name: { bn: "ওমান", en: "Oman", ar: "عُمان", ms: "Oman" }, capital: { bn: "মাস্কাট", en: "Muscat", ar: "مسقط", ms: "Muscat" }, description: { bn: "", en: "" }, active: false },
  { slug: "kuwait", code: "kw", name: { bn: "কুয়েত", en: "Kuwait", ar: "الكويت", ms: "Kuwait" }, capital: { bn: "কুয়েত সিটি", en: "Kuwait City", ar: "مدينة الكويت", ms: "Bandar Kuwait" }, description: { bn: "কুয়েতে জব ভিসায় কাজের সুযোগ। চলমান নিয়োগের খবর জানতে আমাদের সাথে যোগাযোগ করুন।", en: "Job-visa opportunities in Kuwait. Contact us for current openings.", ar: "فرص عمل بتأشيرة عمل في الكويت. تواصل معنا لمعرفة الوظائف المتاحة.", ms: "Peluang visa kerja di Kuwait. Hubungi kami untuk jawatan semasa." }, active: true },
  { slug: "bahrain", code: "bh", name: { bn: "বাহরাইন", en: "Bahrain", ar: "البحرين", ms: "Bahrain" }, capital: { bn: "মানামা", en: "Manama", ar: "المنامة", ms: "Manama" }, description: { bn: "", en: "" }, active: false },
  { slug: "malaysia", code: "my", name: { bn: "মালয়েশিয়া", en: "Malaysia", ar: "ماليزيا", ms: "Malaysia" }, capital: { bn: "কুয়ালালামপুর", en: "Kuala Lumpur", ar: "كوالالمبور", ms: "Kuala Lumpur" }, description: { bn: "মালয়েশিয়ায় জব ভিসায় কাজের সুযোগ। চলমান নিয়োগের খবর জানতে যোগাযোগ করুন।", en: "Job-visa opportunities in Malaysia. Contact us for current openings.", ar: "فرص عمل بتأشيرة عمل في ماليزيا. تواصل معنا لمعرفة الوظائف المتاحة.", ms: "Peluang visa kerja di Malaysia. Hubungi kami untuk jawatan semasa." }, active: true },
  { slug: "romania", code: "ro", name: { bn: "রোমানিয়া", en: "Romania", ar: "رومانيا", ms: "Romania" }, capital: { bn: "বুখারেস্ট", en: "Bucharest", ar: "بوخارست", ms: "Bucharest" }, description: { bn: "", en: "" }, active: false },
];

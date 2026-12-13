import type { Country } from "./types";

/** Destinations. Only `active: true` are shown — turn others on when the client confirms demand. */
export const countries: Country[] = [
  {
    slug: "saudi-arabia",
    code: "sa",
    name: { bn: "সৌদি আরব", en: "Saudi Arabia", ar: "المملكة العربية السعودية", ms: "Arab Saudi" },
    capital: { bn: "রিয়াদ", en: "Riyadh", ar: "الرياض", ms: "Riyadh" },
    description: {
      bn: "বাংলাদেশি কর্মীদের অন্যতম প্রধান গন্তব্য। বর্তমানে সৌদি নাস রিক্রুটমেন্ট সার্ভিস কোম্পানিতে নিয়োগ চলছে।",
      en: "One of the main destinations for Bangladeshi workers. Hiring is currently open with Saudi NAS Recruitment Service Company.", ar: "من أهم وجهات العمّال البنغاليين. التوظيف مفتوح حاليًا لدى شركة ناس السعودية لخدمات الاستقدام.", ms: "Salah satu destinasi utama pekerja Bangladesh. Pengambilan kini dibuka dengan Saudi NAS Recruitment Service Company.",
    },
    active: true,
  },
  { slug: "uae", code: "ae", name: { bn: "সংযুক্ত আরব আমিরাত", en: "United Arab Emirates", ar: "الإمارات العربية المتحدة", ms: "Emiriah Arab Bersatu" }, capital: { bn: "আবুধাবি", en: "Abu Dhabi", ar: "أبوظبي", ms: "Abu Dhabi" }, description: { bn: "", en: "" }, active: false },
  { slug: "qatar", code: "qa", name: { bn: "কাতার", en: "Qatar", ar: "قطر", ms: "Qatar" }, capital: { bn: "দোহা", en: "Doha", ar: "الدوحة", ms: "Doha" }, description: { bn: "", en: "" }, active: false },
  { slug: "oman", code: "om", name: { bn: "ওমান", en: "Oman", ar: "عُمان", ms: "Oman" }, capital: { bn: "মাস্কাট", en: "Muscat", ar: "مسقط", ms: "Muscat" }, description: { bn: "", en: "" }, active: false },
  { slug: "kuwait", code: "kw", name: { bn: "কুয়েত", en: "Kuwait", ar: "الكويت", ms: "Kuwait" }, capital: { bn: "কুয়েত সিটি", en: "Kuwait City", ar: "مدينة الكويت", ms: "Bandar Kuwait" }, description: { bn: "", en: "" }, active: false },
  { slug: "bahrain", code: "bh", name: { bn: "বাহরাইন", en: "Bahrain", ar: "البحرين", ms: "Bahrain" }, capital: { bn: "মানামা", en: "Manama", ar: "المنامة", ms: "Manama" }, description: { bn: "", en: "" }, active: false },
  { slug: "malaysia", code: "my", name: { bn: "মালয়েশিয়া", en: "Malaysia", ar: "ماليزيا", ms: "Malaysia" }, capital: { bn: "কুয়ালালামপুর", en: "Kuala Lumpur", ar: "كوالالمبور", ms: "Kuala Lumpur" }, description: { bn: "", en: "" }, active: false },
  { slug: "romania", code: "ro", name: { bn: "রোমানিয়া", en: "Romania", ar: "رومانيا", ms: "Romania" }, capital: { bn: "বুখারেস্ট", en: "Bucharest", ar: "بوخارست", ms: "Bucharest" }, description: { bn: "", en: "" }, active: false },
];

import type { L } from "./types";

/**
 * Extra destinations an applicant can pick in the application form, besides the active
 * countries in data/countries.ts. This only records the applicant's preference — it does not
 * say there is a current job there.
 */
export const formCountries: { slug: string; name: L }[] = [
  { slug: "any", name: { bn: "যেকোনো দেশ", en: "Any country", ar: "أي دولة", ms: "Mana-mana negara" } },
  { slug: "qatar", name: { bn: "কাতার", en: "Qatar", ar: "قطر", ms: "Qatar" } },
  { slug: "oman", name: { bn: "ওমান", en: "Oman", ar: "عُمان", ms: "Oman" } },
  { slug: "bahrain", name: { bn: "বাহরাইন", en: "Bahrain", ar: "البحرين", ms: "Bahrain" } },
  { slug: "jordan", name: { bn: "জর্ডান", en: "Jordan", ar: "الأردن", ms: "Jordan" } },
  { slug: "maldives", name: { bn: "মালদ্বীপ", en: "Maldives", ar: "جزر المالديف", ms: "Maldives" } },
  { slug: "brunei", name: { bn: "ব্রুনাই", en: "Brunei", ar: "بروناي", ms: "Brunei" } },
  { slug: "japan", name: { bn: "জাপান", en: "Japan", ar: "اليابان", ms: "Jepun" } },
  { slug: "south-korea", name: { bn: "দক্ষিণ কোরিয়া", en: "South Korea", ar: "كوريا الجنوبية", ms: "Korea Selatan" } },
  { slug: "mauritius", name: { bn: "মরিশাস", en: "Mauritius", ar: "موريشيوس", ms: "Mauritius" } },
  { slug: "romania", name: { bn: "রোমানিয়া", en: "Romania", ar: "رومانيا", ms: "Romania" } },
  { slug: "poland", name: { bn: "পোল্যান্ড", en: "Poland", ar: "بولندا", ms: "Poland" } },
  { slug: "croatia", name: { bn: "ক্রোয়েশিয়া", en: "Croatia", ar: "كرواتيا", ms: "Croatia" } },
  { slug: "serbia", name: { bn: "সার্বিয়া", en: "Serbia", ar: "صربيا", ms: "Serbia" } },
  { slug: "hungary", name: { bn: "হাঙ্গেরি", en: "Hungary", ar: "المجر", ms: "Hungary" } },
  { slug: "portugal", name: { bn: "পর্তুগাল", en: "Portugal", ar: "البرتغال", ms: "Portugal" } },
  { slug: "cyprus", name: { bn: "সাইপ্রাস", en: "Cyprus", ar: "قبرص", ms: "Cyprus" } },
  { slug: "malta", name: { bn: "মাল্টা", en: "Malta", ar: "مالطا", ms: "Malta" } },
  { slug: "other", name: { bn: "অন্য দেশ", en: "Other", ar: "دولة أخرى", ms: "Lain-lain" } },
];

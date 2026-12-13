import type { L } from "./types";

/** The general legal route for workers going abroad from Bangladesh. */
export const process: { icon: string; title: L; text: L }[] = [
  {
    icon: "clipboard-list",
    title: { bn: "আবেদন ও রেজিস্ট্রেশন", en: "Apply & Register", ar: "التقديم والتسجيل", ms: "Mohon & Daftar" },
    text: {
      bn: "ওয়েবসাইটের ফর্ম, WhatsApp বা সরাসরি অফিসে এসে চলমান চাকরির জন্য আবেদন করুন।",
      en: "Apply for a current job through the website form, WhatsApp or at our office.", ar: "قدّم على وظيفة متاحة عبر نموذج الموقع أو واتساب أو في مكتبنا.", ms: "Mohon jawatan semasa melalui borang laman web, WhatsApp atau di pejabat kami.",
    },
  },
  {
    icon: "user-check",
    title: { bn: "বাছাই", en: "Selection", ar: "الاختيار", ms: "Pemilihan" },
    text: {
      bn: "নিয়োগকর্তার চাহিদা অনুযায়ী যোগ্যতা, বয়স ও অভিজ্ঞতা যাচাই করে বাছাই।",
      en: "Selection based on the employer's requirements for skills, age and experience.", ar: "الاختيار وفق متطلبات صاحب العمل من حيث المهارات والعمر والخبرة.", ms: "Pemilihan berdasarkan keperluan majikan untuk kemahiran, umur dan pengalaman.",
    },
  },
  {
    icon: "stethoscope",
    title: { bn: "মেডিকেল", en: "Medical", ar: "الفحص الطبي", ms: "Perubatan" },
    text: {
      bn: "গন্তব্য দেশের নির্ধারিত মেডিকেল সেন্টারে স্বাস্থ্য পরীক্ষা।",
      en: "Health check at a medical centre approved for the destination country.", ar: "فحص صحي في مركز طبي معتمد لبلد الوجهة.", ms: "Pemeriksaan kesihatan di pusat perubatan yang diluluskan untuk negara destinasi.",
    },
  },
  {
    icon: "stamp",
    title: { bn: "ভিসা", en: "Visa", ar: "التأشيرة", ms: "Visa" },
    text: {
      bn: "কাগজপত্র জমা দিয়ে ওয়ার্ক ভিসা প্রসেসিং।",
      en: "Work visa processing with your documents.", ar: "معالجة تأشيرة العمل بمستنداتك.", ms: "Pemprosesan visa kerja dengan dokumen anda.",
    },
  },
  {
    icon: "shield-check",
    title: { bn: "বিএমইটি ছাড়পত্র ও ব্রিফিং", en: "BMET Clearance & Briefing", ar: "تصريح BMET والإحاطة", ms: "Pelepasan BMET & Taklimat" },
    text: {
      bn: "সরকারি বহির্গমন ছাড়পত্র (স্মার্ট কার্ড) ও প্রি-ডিপারচার ব্রিফিং।",
      en: "Government emigration clearance (smart card) and pre-departure briefing.", ar: "تصريح الهجرة الحكومي (البطاقة الذكية) والإحاطة قبل السفر.", ms: "Pelepasan emigresen kerajaan (kad pintar) dan taklimat sebelum berlepas.",
    },
  },
  {
    icon: "plane",
    title: { bn: "ফ্লাইট", en: "Flight", ar: "السفر", ms: "Penerbangan" },
    text: {
      bn: "সব প্রস্তুতি শেষে নতুন কর্মস্থলের উদ্দেশে যাত্রা।",
      en: "With everything ready, you fly to your new workplace.", ar: "بعد اكتمال كل شيء، تسافر إلى مكان عملك الجديد.", ms: "Setelah semuanya sedia, anda terbang ke tempat kerja baharu.",
    },
  },
];

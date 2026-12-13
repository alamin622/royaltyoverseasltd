import type { Job } from "./types";

/**
 * Job circulars. To add one, copy a block, change the fields, and redeploy.
 * - `deadline` passed  → hidden from lists/sitemap, page shows "closed", no JobPosting schema.
 * - `datePosted` empty → no JobPosting schema (Google requires it; never invent a date).
 */
export const jobs: Job[] = [
  {
    slug: "saudi-nas-indoor-cleaner",
    title: { bn: "ইনডোর ক্লিনার", en: "Indoor Cleaner", ar: "عامل نظافة داخلية", ms: "Pembersih Dalaman" },
    company: { bn: "সৌদি নাস রিক্রুটমেন্ট সার্ভিস কোম্পানি", en: "Saudi NAS Recruitment Service Company", ar: "شركة ناس السعودية لخدمات الاستقدام", ms: "Saudi NAS Recruitment Service Company" },
    country: "saudi-arabia",
    category: { bn: "ক্লিনিং", en: "Cleaning", ar: "تنظيف", ms: "Pembersihan" },
    salary: "800",
    currency: "", // TODO: confirm currency with the client (circular shows "800" only)
    accommodation: { bn: "ফ্রি", en: "Free", ar: "مجاني", ms: "Percuma" },
    food: { bn: "নিজ খরচে", en: "Self", ar: "على حساب العامل", ms: "Sendiri" },
    duty: { bn: "৮ ঘণ্টা + ওভারটাইম", en: "8 hours + overtime", ar: "8 ساعات + عمل إضافي", ms: "8 jam + kerja lebih masa" },
    poster: "/images/jobs/saudi-nas-indoor-cleaner.webp",
    datePosted: undefined, // TODO: set the circular date, e.g. "2026-12-10"
    deadline: undefined, // TODO: set the last date to apply
    featured: true,
    urgent: true,
    active: true,
  },
];

import type { GalleryItem } from "./types";

/**
 * Real company photos only (office, flight send-offs, training, events).
 * Put files in public/images/gallery/ (WebP, ≤1600px wide) and add them here.
 * Empty → gallery sections show a "coming soon" state / hide on the home page.
 */
export const gallery: GalleryItem[] = [
  { src: "/images/gallery/airport-departure.webp", width: 526, height: 701, category: "send-off", caption: { bn: "বিমানবন্দরে বিদায় — নতুন কর্মজীবনের পথে", en: "Send-off at Dhaka airport — on the way to a new job", ar: "وداع في مطار دكا — في الطريق إلى عمل جديد", ms: "Lepas pergi di lapangan terbang Dhaka — menuju kerja baharu" } },
  { src: "/images/gallery/office-visa-handover.webp", width: 503, height: 565, category: "office", caption: { bn: "আমাদের অফিসে ভিসা হস্তান্তর", en: "Visa handover at our office", ar: "تسليم التأشيرة في مكتبنا", ms: "Penyerahan visa di pejabat kami" } },
  { src: "/images/gallery/visa-handover-1.webp", width: 960, height: 540, category: "office", caption: { bn: "ভিসা হাতে পেলেন — বিদেশযাত্রার প্রস্তুতি", en: "Visa handed over — ready to fly", ar: "تسليم التأشيرة — جاهز للسفر", ms: "Visa diserahkan — sedia untuk terbang" } },
  { src: "/images/gallery/visa-handover-3.webp", width: 526, height: 700, category: "office", caption: { bn: "ভিসা হাতে পেলেন — বিদেশযাত্রার প্রস্তুতি", en: "Visa handed over — ready to fly", ar: "تسليم التأشيرة — جاهز للسفر", ms: "Visa diserahkan — sedia untuk terbang" } },
  { src: "/images/gallery/visa-handover-4.webp", width: 590, height: 332, category: "office", caption: { bn: "ভিসা হাতে পেলেন — বিদেশযাত্রার প্রস্তুতি", en: "Visa handed over — ready to fly", ar: "تسليم التأشيرة — جاهز للسفر", ms: "Visa diserahkan — sedia untuk terbang" } },
  { src: "/images/gallery/visa-handover-2.webp", width: 444, height: 590, category: "office", caption: { bn: "ভিসা হাতে পেলেন — বিদেশযাত্রার প্রস্তুতি", en: "Visa handed over — ready to fly", ar: "تسليم التأشيرة — جاهز للسفر", ms: "Visa diserahkan — sedia untuk terbang" } },
];

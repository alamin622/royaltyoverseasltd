import type { L, Stat } from "./types";

/**
 * Company facts. Only real, client-supplied information goes here.
 * Sources: Facebook page, logo, Saudi NAS circular, and the client (Dec 2026).
 */
export const site = {
  /** TODO: replace with the real domain before launch (used by sitemap, robots, SEO). */
  siteUrl: "https://www.example.com",
  name: "Royalty Overseas Service Ltd.",
  shortName: "Royalty Overseas",
  license: "RL-2827",
  licenseLabel: { bn: "সরকার অনুমোদিত রিক্রুটিং লাইসেন্স", en: "Govt. Approved Recruiting License", ar: "ترخيص توظيف معتمد من الحكومة", ms: "Lesen Pengambilan Diluluskan Kerajaan" } as L,
  slogan: { bn: "আপনার বৈশ্বিক ক্যারিয়ার, আমাদের অঙ্গীকার", en: "Your Global Career, Our Commitment", ar: "مسيرتك المهنية العالمية، التزامنا", ms: "Kerjaya Global Anda, Komitmen Kami" } as L,
  tagline: { bn: "উন্নত ভবিষ্যৎ শুরু এখান থেকেই", en: "Better Future Starts Here", ar: "المستقبل الأفضل يبدأ هنا", ms: "Masa Depan Lebih Baik Bermula Di Sini" } as L,
  phone: "+880 1622-274446",
  phoneHref: "tel:+8801622274446",
  /** Second number printed on the Singapore and Italy circulars. */
  phone2: "+880 1885-565159",
  phone2Href: "tel:+8801885565159",
  /** Digits only, with country code, no plus — used for wa.me links. */
  whatsapp: "8801622274446",
  email: "royaltyoverseas@gmail.com",
  address: {
    bn: "শতাব্দী সেন্টার, ১৯২ ইনার সার্কুলার রোড, ১৪ তলা, রুম নং-ই, ফকিরাপুল, মতিঝিল, ঢাকা-১০০০, বাংলাদেশ",
    en: "Shotabdhi Center, 192 Inner Circular Road, 14th Floor, Room No-E, Fakirapool, Motijheel, Dhaka-1000, Bangladesh", ar: "مركز شتابدي، 192 طريق إنر سيركيولار، الطابق 14، الغرفة E، فكيرابول، موتيجيل، دكا 1000، بنغلاديش", ms: "Shotabdhi Center, 192 Inner Circular Road, Tingkat 14, Bilik No-E, Fakirapool, Motijheel, Dhaka-1000, Bangladesh",
  } as L,
  addressShort: { bn: "ফকিরাপুল, মতিঝিল, ঢাকা", en: "Fakirapool, Motijheel, Dhaka", ar: "فكيرابول، موتيجيل، دكا", ms: "Fakirapool, Motijheel, Dhaka" } as L,
  mapQuery: "Shotabdi Center, 192 Inner Circular Road, Fakirapool, Motijheel, Dhaka 1000",
  /** TODO: add office hours when the client confirms them, e.g. { bn: "শনি–বৃহস্পতি, সকাল ১০টা – সন্ধ্যা ৭টা", en: "Sat–Thu, 10am – 7pm" } */
  hours: undefined as L | undefined,
  social: {
    facebook: "https://www.facebook.com/royaltyoverseasltd/",
    messenger: "https://m.me/royaltyoverseasltd",
    instagram: "https://www.instagram.com/royaltyoverseasltdrl2827",
    youtube: "https://www.youtube.com/@RoyaltyoverseasLtdRL-2827",
  },
  /** Official BMET website where anyone can look up a recruiting agency themselves. */
  bmetUrl: "https://bmet.gov.bd",
  /**
   * Company statistics. Leave EMPTY until the client gives real numbers —
   * the stats strip hides itself when this is empty.
   * Example: { value: 12, suffix: "+", label: { bn: "বছরের অভিজ্ঞতা", en: "Years of experience" } }
   */
  stats: [] as Stat[],
};

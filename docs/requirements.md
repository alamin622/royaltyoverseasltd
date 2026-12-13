# Royalty Overseas Service Ltd. (RL-2827) — Website Full Requirement Script

সংস্করণ ১.২ · ১৩ ডিসেম্বর ২০২৬ · **শুধু Frontend (কোনো backend বা database নেই)**

---

## ০. কোম্পানির তথ্য (সব page-এ একই থাকবে)

| বিষয় | তথ্য |
|---|---|
| নাম | **Royalty Overseas Service Ltd.** |
| License | **RL-2827** (Govt. Recruiting License) |
| Slogan | "Your Global Career, Our Commitment" · "Better Future Starts Here" |
| ফোন / WhatsApp | **+880 1622-274446** |
| Email | **royaltyoverseas@gmail.com** |
| ঠিকানা | Shotabdhi Center, 192 Inner Circular Road, 14th Floor, Room No-E, Fakirapool, Motijheel, Dhaka-1000, Bangladesh |
| Facebook | https://www.facebook.com/royaltyoverseasltd/ |
| Messenger | https://m.me/royaltyoverseasltd |
| Instagram | https://www.instagram.com/royaltyoverseasltdrl2827 |
| YouTube | https://www.youtube.com/@RoyaltyoverseasLtdRL-2827 |
| WhatsApp link | https://wa.me/8801622274446 |

---

## ১. লক্ষ্য

1. বিদেশে চাকরি-প্রার্থীরা যেন সহজে job দেখে **এক click-এ WhatsApp-এ আবেদন** করতে পারেন।
2. License, certificate ও আসল ছবি/ভিডিও দেখিয়ে **বিশ্বাস** তৈরি করা।
3. কোনো backend বা database ছাড়া, শুধু frontend — খরচ শূন্য, hosting ফ্রি, কিছু নষ্ট হওয়ার ভয় নেই।
4. Mobile-এ দ্রুত ও সুন্দর (৮০%+ ভিজিটর ফোন থেকে আসবে)।
5. Google-এ "Saudi job from Bangladesh", "RL 2827" ইত্যাদি খুঁজলে আসা।

---

## ২. Design System (Premium লুক)

### ২.১ রং
| নাম | কোড | কোথায় |
|---|---|---|
| Royal Navy | `#0A1F5C` | মূল background, heading |
| Deep Navy | `#06143D` | footer, dark section |
| Royal Blue | `#1E4FD8` | link, hover |
| Orange | `#F39C1F` | মূল button (Apply, WhatsApp CTA) |
| Gold | `#E8C46A` | RL badge, certificate frame, বিশেষ লাইন |
| Light | `#F5F7FC` | হালকা section background |
| WhatsApp Green | `#25D366` | শুধু WhatsApp button |

### ২.২ Font
- Heading: **Sora** (600–800)
- Body: **Inter** (400–500)
- বাংলা: **Hind Siliguri**

### ২.৩ Style নিয়ম
- Rounded corner 16–24px, নরম shadow
- Glass card (স্বচ্ছ সাদা/নেভি + blur) dark section-এ
- Gold পাতলা border শুধু বিশেষ জিনিসে (license, certificate)
- Animation: scroll-এ fade-up, সংখ্যা count-up, hover-এ card উঠবে — সব ০.৩–০.৬ সেকেন্ড, অতিরিক্ত নয়
- Icon: Lucide (একই ধরনের line icon সব জায়গায়)
- Signature: logo-র **কমলা arc + বিমান** hero-তে animated

---

## ৩. Responsive নিয়ম (সব page-এ বাধ্যতামূলক)

| Device | প্রস্থ | Layout |
|---|---|---|
| Mobile | ৩২০–৬৩৯px | ১ column, hamburger menu, নিচে sticky "WhatsApp / Call" bar |
| Tablet | ৬৪০–১০২৩px | ২ column grid |
| Laptop | ১০২৪–১২৭৯px | ৩ column grid |
| Desktop | ১২৮০px+ | ৪ column grid, সর্বোচ্চ content প্রস্থ ১২৮০px |

- Button ও link কমপক্ষে ৪৪×৪৪px (আঙুলে চাপতে সহজ)
- Mobile-এ লেখা কমপক্ষে ১৬px
- কোনো page-এ পাশে scroll (horizontal scroll) হবে না
- ছবি `srcset` দিয়ে device অনুযায়ী ছোট/বড় load হবে
- টেস্ট: iPhone SE, Android ৩৬০px, iPad, ১৩৬৬px laptop, ১৯২০px desktop

---

## ৪. Hero Banner (আমি বানাব)

### ৪.১ Desktop (১৯২০×৮৫০ / ১০০vh)
- **Background:** গাঢ় navy gradient (`#06143D → #0A1F5C → #1E4FD8`), উপরে ধীরে ভাসমান তারা/কণা (logo-র মতো), নিচে হালকা ঢেউ-রেখা
- **Animation:** কমলা arc আঁকা হবে, তার মাথায় সাদা বিমান উড়ে যাবে (SVG animation, ২ সেকেন্ড, একবার)
- **বাম দিকে লেখা:**
  - ছোট gold badge: `🛡 Govt. Licensed · RL-2827`
  - Heading: **Your Global Career,** / **Our Commitment** (দ্বিতীয় লাইন orange-gold gradient)
  - Sub-text: "সৌদি আরব, UAE, কাতার সহ বিশ্বের বিভিন্ন দেশে বৈধ ও নিরাপদ উপায়ে চাকরির সুযোগ।"
  - Button ১ (orange): **চাকরি দেখুন →**
  - Button ২ (WhatsApp green outline): **WhatsApp করুন**
  - নিচে ছোট ৩টা trust লাইন: ✓ সরকারি লাইসেন্সপ্রাপ্ত ✓ BMET প্রক্রিয়া ✓ মতিঝিল, ঢাকা অফিস
- **ডান দিকে:** কাচের (glass) card-এ "আজকের জরুরি নিয়োগ" — দেশের পতাকা + কাজ + বেতন (যেমন 🇸🇦 Indoor Cleaner · 800 SAR · থাকা ফ্রি), নিচে "আবেদন করুন" button। `data/jobs.ts` ফাইলে `featured: true` দেওয়া job এখানে দেখাবে।
- নিচে মাঝখানে scroll indicator

### ৪.২ Tablet
- লেখা উপরে, job card নিচে; heading ৪৮px

### ৪.৩ Mobile (৩৬০–৪৩০px)
- উচ্চতা স্বয়ংক্রিয় (কমপক্ষে ৬০০px)
- লেখা মাঝখানে, heading ৩২–৩৬px
- Button দুইটা পুরো প্রস্থে, একটার নিচে আরেকটা
- Job card লুকানো, তার বদলে ছোট scroll-করা job chip
- তারা/কণা কম (ফোন দ্রুত থাকবে)

### ৪.৪ Social Media banner (এক সেটে)
- Facebook cover ১৬৪০×৮৫৬ (মোবাইলে মাঝের ১০০০px নিরাপদ)
- YouTube banner ২৫৬০×১৪৪০ (মাঝের ১৫৪৬×৪২৩ নিরাপদ)
- Website OG image ১২০০×৬৩০ (link share করলে দেখাবে)

---

## ৫. Sitemap (সব page)

```
/                     Home
/about                About Us
/services             Services (সব)
/services/[slug]      প্রতিটা service
/jobs                 Job Circular (filter সহ)
/jobs/[slug]          প্রতিটা job
/countries            Countries
/countries/[slug]     প্রতিটা দেশ
/process              কীভাবে আবেদন করবেন
/gallery              Photo Gallery
/videos               Video Gallery
/certificates         License ও Certificate
/apply                আবেদন form
/contact              Contact
/faq                  FAQ
/privacy, /terms      নীতিমালা
```

---

## ৬. Global অংশ (সব page-এ)

### ৬.১ Top bar (শুধু desktop)
📞 +880 1622-274446 · ✉ royaltyoverseas@gmail.com · 🕘 শনি–বৃহঃ ১০টা–৭টা | ডানে social icon (FB, IG, YT, WhatsApp)

### ৬.২ Navbar
- বামে logo (navy background-এ সাদা লেখা ভার্সন)
- মাঝে: Home · About · Services ▾ · Jobs · Countries · Gallery ▾ (Photos, Videos) · Certificates · Contact
- ডানে: বাংলা/EN toggle · **Apply Now** (orange)
- Scroll করলে glass হবে, ছোট হবে
- Mobile: hamburger → পুরো screen menu, নিচে Call + WhatsApp button

### ৬.৩ Floating button
- ডান-নিচে WhatsApp (green, হালকা pulse) — click-এ ছোট popup: "WhatsApp" / "Messenger" / "Call"
- Mobile-এ নিচে sticky bar: **📞 Call | 💬 WhatsApp | 📝 Apply**

### ৬.৪ Footer (Deep Navy)
- Col ১: logo, ছোট পরিচিতি, gold **RL-2827** badge
- Col ২: Quick links
- Col ৩: Services
- Col ৪: ঠিকানা, ফোন, email, social icon
- নিচে: Google Map (ছোট), ⚠ সতর্কবার্তা: "আমাদের নামে কেউ টাকা চাইলে অফিসে যোগাযোগ করে যাচাই করুন।" · © 2026 Royalty Overseas Service Ltd. · Privacy · Terms

---

## ৭. Page অনুযায়ী Requirement

### ৭.১ Home
1. Hero banner (অংশ ৪)
2. **Trust strip** — ৪টা count-up: বছরের অভিজ্ঞতা · কর্মী পাঠানো · দেশ · সন্তুষ্ট ক্লায়েন্ট (আসল সংখ্যা ক্লায়েন্ট দেবেন)
3. **Latest Jobs** — slider, ৪টা card; প্রতিটায় poster ছবি, পতাকা, কাজ, বেতন, থাকা/খাওয়া, deadline, "WhatsApp-এ আবেদন" button; নিচে "সব চাকরি দেখুন"
4. **Services** — ৬ card: Work Visa/Manpower · Visit Visa · Air Ticket · Umrah/Hajj · Medical & Document · Student Visa
5. **Countries** — পতাকা grid: Saudi Arabia, UAE, Qatar, Oman, Kuwait, Bahrain, Malaysia, (ইউরোপ — ক্লায়েন্ট যেগুলো দেবেন)
6. **কাজের ধাপ** — ৬ ধাপ timeline: Registration → Medical → Visa → BMET Clearance → Training/Briefing → Flight
7. **Why Choose Us** — বাম পাশে অফিসের ছবি, ডানে ৬টা কারণ
8. **Certificates preview** — ৪টা frame + "সব দেখুন"
9. **Photo Gallery preview** — ৮টা ছবি
10. **Video Gallery preview** — ৩টা ভিডিও
11. **Testimonials** — আসল কর্মীদের ছবি/ভিডিও মতামত (slider)
12. **FAQ** — ৬টা প্রশ্ন (accordion)
13. **CTA + WhatsApp form** — navy background, পাশে form
14. Footer

### ৭.২ About
- Hero (ছোট): "About Royalty Overseas"
- কোম্পানির গল্প, mission, vision
- MD/Chairman-এর বার্তা (ছবি সহ)
- License box (RL-2827) + "Verify on BMET"
- Team (ছবি, নাম, পদ)
- অফিসের ছবি ও Google Map

### ৭.৩ Services / Service details
- প্রতিটায়: banner, বিবরণ, কী কী লাগবে (document list), প্রক্রিয়া, সময়, FAQ, ডানে sticky WhatsApp form (service আগে থেকে selected)

### ৭.৪ Jobs (`/jobs`)
- উপরে search box + filter: দেশ · কাজের ধরন · বেতন সীমা · পুরুষ/মহিলা
- Grid card (desktop ৩, tablet ২, mobile ১)
- Card: poster, 🇸🇦 দেশ, পদ, বেতন, থাকা, খাওয়া, ডিউটি, deadline, "নতুন" / "জরুরি" ট্যাগ
- কোনো job না থাকলে: "এই মুহূর্তে কোনো চাকরি নেই — WhatsApp করে জানুন"

### ৭.৫ Job details (`/jobs/[slug]`)
- বামে: পুরো poster (click-এ zoom)
- ডানে: তথ্য টেবিল — কোম্পানি, দেশ, পদ, বেতন, থাকা, খাওয়া, ডিউটি, overtime, বয়স, যোগ্যতা, কত জন, deadline
- কী কী কাগজ লাগবে
- বড় button: **"WhatsApp-এ আবেদন করুন"** (job-এর নাম সহ বার্তা যাবে)
- Share button (Facebook, WhatsApp, link copy)
- নিচে "আরও চাকরি"
- Google Job schema (JSON-LD) — Google Jobs-এ দেখাবে

### ৭.৬ Countries
- প্রতিটা দেশ: পতাকা, ছবি, কোন কাজের চাহিদা, গড় বেতন, ওই দেশের চলমান job list

### ৭.৭ Photo Gallery (`/gallery`)
- উপরে category tab: সব · Flight Send-off · Office · Medical & Training · Events · Client Visit
- **Masonry grid** (desktop ৪, tablet ৩, mobile ২ column)
- Hover-এ caption + zoom icon
- Click → **Lightbox**: পুরো screen, swipe/তীর/keyboard, নিচে caption ও তারিখ, ছবির সংখ্যা (৩/২৪)
- Lazy load + "আরও দেখুন" button (একবারে ২০টা)
- সব ছবি WebP, সর্বোচ্চ ২০০KB

### ৭.৮ Video Gallery (`/videos`)
- ২টা tab: **Videos** (16:9) · **Shorts/Reels** (9:16)
- ভিডিও থাকবে YouTube/Facebook-এ; site-এ শুধু thumbnail + gold play button
- Click → popup player (autoplay), বন্ধ করলে থামবে
- Shorts: পাশাপাশি scroll-করা খাড়া card
- নিচে "YouTube channel subscribe করুন" button
- `data/videos.ts` ফাইলে শুধু YouTube link বসালে thumbnail নিজে থেকে আসবে

### ৭.৯ Certificates & License (`/certificates`)
- Navy background, gold frame card (দেয়ালে বাঁধানো সার্টিফিকেটের মতো)
- কাগজ: RL-2827 Recruiting License · Trade License · BAIRA Membership · TIN/BIN · Incorporation Certificate · Partner/Demand letter (অনুমতি সাপেক্ষে)
- প্রতিটায়: শিরোনাম, নম্বর, মেয়াদ, ছবি
- Click → zoom lightbox; PDF হলে "Download"
- বড় button: **"Verify License on BMET"** (BMET-এর অফিসিয়াল সাইটের link)
- স্পর্শকাতর তথ্য (NID, ব্যক্তিগত নম্বর) ঝাপসা করে দিতে হবে

### ৭.১০ Apply / Custom WhatsApp Form (`/apply` + সব জায়গায়)

**Field:**
| Field | ধরন | বাধ্যতামূলক |
|---|---|---|
| পূর্ণ নাম | text | ✅ |
| মোবাইল নম্বর | tel (০১ দিয়ে ১১ সংখ্যা যাচাই) | ✅ |
| WhatsApp নম্বর | tel ("মোবাইলই WhatsApp" checkbox) | ❌ |
| বয়স | number (১৮–৫৫) | ✅ |
| জেলা | dropdown (৬৪ জেলা) | ✅ |
| Service | dropdown | ✅ |
| কোন দেশে যেতে চান | dropdown | ✅ |
| কোন চাকরি | dropdown (চলমান job থেকে) / text | ❌ |
| পাসপোর্ট আছে? | হ্যাঁ / না | ✅ |
| অভিজ্ঞতা | dropdown (নেই / ১–২ বছর / ৩+ বছর) | ❌ |
| বার্তা | textarea | ❌ |

**Submit-এ যা হবে:**
1. Field যাচাই (ভুল হলে লাল লেখায় বলবে)
2. Browser-এই একটা reference নম্বর তৈরি হবে তারিখ-সময় থেকে (যেমন `RO-261213-1945`) — কোনো server লাগে না
3. WhatsApp খুলবে, বার্তা আগে থেকে লেখা:

```
আসসালামু আলাইকুম, Royalty Overseas
আমি আবেদন করতে চাই। (Ref: RO-2026-0145)
নাম: ...
মোবাইল: ...
বয়স: ... | জেলা: ...
সার্ভিস: ...
দেশ: ... | চাকরি: ...
পাসপোর্ট: ...
অভিজ্ঞতা: ...
বার্তা: ...
```
→ `https://wa.me/8801622274446?text=<encoded message>`

4. Screen-এ "ধন্যবাদ! WhatsApp-এ Send চাপুন" বার্তা
- Spam রোধ: honeypot field + submit button ৩০ সেকেন্ড বন্ধ
- ⚠ কোনো database নেই, তাই সব আবেদন **শুধু WhatsApp chat-এই** থাকবে। WhatsApp Business-এ label (নতুন / যোগাযোগ হয়েছে / সম্পন্ন) দিয়ে হিসাব রাখার পরামর্শ।
- Mobile-এ WhatsApp app খুলবে, desktop-এ WhatsApp Web

### ৭.১১ Contact
- ফোন, WhatsApp, Messenger, email — প্রতিটা click করা যায় এমন card
- অফিস সময়
- বড় Google Map (Shotabdhi Center)
- ছোট contact form (একই WhatsApp ব্যবস্থা)

### ৭.১২ FAQ
- ক্যাটাগরি: আবেদন · খরচ ও পেমেন্ট · কাগজপত্র · মেডিকেল · ভিসা ও ফ্লাইট
- Accordion + search
- FAQ schema (Google-এ প্রশ্ন দেখাবে)

---

## ৮. Content কীভাবে বদলাবে (Admin panel ছাড়া)

সব লেখা, job, ছবি ও ভিডিও থাকবে project-এর `data/` folder-এর সহজ ফাইলে। নতুন job বা ছবি দিতে হলে ফাইলে একটা লাইন যোগ করে আবার deploy করতে হবে (GitHub-এ push করলে Vercel নিজে থেকে ১–২ মিনিটে site আপডেট করে)।

| ফাইল | কী থাকে |
|---|---|
| `data/site.ts` | নাম, RL, ফোন, WhatsApp, email, ঠিকানা, social link, hero লেখা, count-up সংখ্যা |
| `data/jobs.ts` | সব job (পদ, দেশ, বেতন, থাকা, খাওয়া, ডিউটি, deadline, poster, featured, urgent, active) |
| `data/services.ts` | service-এর লেখা ও কাগজের তালিকা |
| `data/countries.ts` | দেশ, পতাকা, ছবি, বিবরণ |
| `data/gallery.ts` | ছবির path, category, caption |
| `data/videos.ts` | YouTube/FB link, type (video/short), title |
| `data/certificates.ts` | certificate-এর নাম, নম্বর, মেয়াদ, ছবি/PDF |
| `data/testimonials.ts` | কর্মীর নাম, দেশ, ছবি, মতামত |
| `data/faqs.ts` | প্রশ্ন-উত্তর (বাংলা + English) |

ছবি ও PDF থাকবে `public/images/` ও `public/docs/` folder-এ।

নমুনা (`data/jobs.ts`):
```ts
{
  slug: "saudi-nas-indoor-cleaner",
  title: "Indoor Cleaner",
  company: "Saudi NAS Recruitment Service Company",
  country: "saudi-arabia",
  salary: "800 SAR",
  accommodation: "ফ্রি",
  food: "নিজ খরচে",
  duty: "৮ ঘণ্টা + ওভারটাইম",
  deadline: "2027-01-15",
  poster: "/images/jobs/saudi-nas-cleaner.webp",
  featured: true,
  urgent: true,
  active: true,
}
```

> চাইলে পরে **Decap CMS** (ফ্রি) যোগ করা যায় — browser থেকে form-এ এই ফাইলগুলোই বদলানো যাবে, তবুও কোনো database লাগবে না।

---

## ১০. Technology

| অংশ | Tool |
|---|---|
| Framework | Next.js 15 + TypeScript, **Static Export** (`output: "export"`) — শুধু HTML/CSS/JS ফাইল তৈরি হবে |
| UI | Tailwind CSS + shadcn/ui + Lucide icons |
| Animation | Framer Motion |
| Slider / Lightbox | Embla Carousel · yet-another-react-lightbox |
| Form | React Hook Form + Zod |
| Backend / Database | **নেই** |
| ভাষা | next-intl — English (ডিফল্ট), বাংলা, العربية (RTL), Bahasa Melayu |
| Hosting | Vercel / Netlify / Cloudflare Pages (সব ফ্রি) বা যেকোনো সাধারণ cPanel hosting + নিজস্ব domain (যেমন royaltyoverseas.com / .com.bd) |
| Analytics | Google Analytics 4 · Facebook Pixel · Search Console |

---

## ১১. SEO

- প্রতিটা page-এ আলাদা title ও description (বাংলা + English)
- Keyword: "Saudi job visa Bangladesh", "RL 2827", "Royalty Overseas", "Motijheel recruiting agency", "cleaner job Saudi Arabia"
- Schema: Organization, LocalBusiness (ঠিকানা, ফোন), JobPosting, FAQPage, VideoObject
- sitemap.xml, robots.txt
- OG image (link share করলে সুন্দর card)
- Google Business Profile-এর সাথে link
- সব ছবিতে alt text

---

## ১২. Performance ও Security

- Google PageSpeed (mobile) ৯০+
- প্রথম দেখা (LCP) ২.৫ সেকেন্ডের কম
- ছবি WebP/AVIF, lazy load; ভিডিও শুধু click-এ load
- HTTPS
- কোনো server/database নেই → hack হওয়ার জায়গা প্রায় নেই
- Form-এর তথ্য কোথাও জমা হয় না, সরাসরি WhatsApp-এ যায়
- পুরো project GitHub-এ থাকবে (সেটাই backup)
- Privacy Policy-তে লেখা থাকবে আবেদনকারীর তথ্য কীভাবে ব্যবহার হয়

---

## ১৩. Accessibility

- লেখা ও background-এর contrast পর্যাপ্ত (WCAG AA)
- Keyboard দিয়ে পুরো site চালানো যায়
- ছবিতে alt, button-এ লেবেল
- Animation কমানোর setting থাকলে animation বন্ধ

---

## ১৪. ক্লায়েন্টের কাছ থেকে যা লাগবে

| জিনিস | অবস্থা |
|---|---|
| Logo (PNG/SVG, transparent) | ⏳ (বর্তমানে শুধু navy background-এর JPG আছে) |
| License ও certificate-এর scan | ⏳ |
| অফিস, team, flight send-off-এর আসল ছবি | ⏳ |
| YouTube/FB ভিডিও link | ⏳ (channel link আছে) |
| কর্মীদের আসল মতামত (অনুমতি সহ) | ⏳ |
| চলমান job-এর তথ্য ও poster | ✅ ১টা আছে (Saudi NAS Indoor Cleaner) |
| দেশ ও service-এর চূড়ান্ত তালিকা | ⏳ |
| অভিজ্ঞতা, কর্মী পাঠানো ইত্যাদি আসল সংখ্যা | ⏳ |
| MD-র ছবি ও বার্তা | ⏳ |
| Domain নাম | ⏳ |
| অফিস সময় | ⏳ |

> নিয়ম: site-এ শুধু **আসল** তথ্য, ছবি, সংখ্যা ও মতামত থাকবে। নমুনা ছবি শুধু তৈরির সময় থাকবে, চালুর আগে বদলানো হবে।

---

## ১৫. কাজের ধাপ (Timeline)

| ধাপ | কাজ | সময় |
|---|---|---|
| ১ | Design: Hero banner + Home page (desktop ও mobile) — অনুমোদন | ২–৩ দিন |
| ২ | Home, About, Services, Contact, Apply (WhatsApp form) | ৩–৪ দিন |
| ৩ | Jobs, Countries, Gallery, Videos, Certificates | ৩–৪ দিন |
| ৪ | ৪ ভাষা (EN/বাংলা/عربي/Melayu), SEO, Analytics | ২ দিন |
| ৫ | সব device-এ টেস্ট, গতি ঠিক করা | ২ দিন |
| ৬ | Domain + Vercel-এ চালু, Search Console জমা | ১ দিন |

---

## ১৬. চালুর আগে চেকলিস্ট

- [ ] সব page mobile/tablet/desktop-এ ঠিক দেখাচ্ছে
- [ ] WhatsApp form Android, iPhone ও desktop-এ ঠিক বার্তা পাঠাচ্ছে
- [ ] ফোন, email, Messenger, social link সব কাজ করছে
- [ ] সব নমুনা ছবি/লেখা বদলানো হয়েছে
- [ ] RL-2827 ও নাম সব জায়গায় একই
- [ ] PageSpeed mobile ৯০+
- [ ] Google Map ঠিক ঠিকানায়
- [ ] `data/` ফাইলে job যোগ করে deploy করলে site-এ আসছে

---

## ১৭. Technical Refinements (v1.2)

### ১৭.১ Static export ও dynamic route
- `next.config.ts`: `output: "export"`, `trailingSlash: true` (সাধারণ hosting-এ `/jobs/` → `jobs/index.html`)
- প্রতিটা dynamic route-এ `generateStaticParams()` + `export const dynamicParams = false`:
  - `[locale]` → `bn`, `en`
  - `[locale]/jobs/[slug]` → `data/jobs.ts`-এর সব job (মেয়াদোত্তীর্ণসহ, যাতে পুরনো link ভাঙে না)
  - `[locale]/services/[slug]` → active service
  - `[locale]/countries/[slug]` → active দেশ
- কোনো middleware, API route, server action, `cookies()`/`headers()` নেই (static export-এ চলে না)

### ১৭.২ Images
- `images: { unoptimized: true }` — static hosting-এ Next-এর image server নেই
- ছবি আগে থেকেই WebP ও ছোট আকারে `public/images/`-এ রাখা হবে
- `next/image`-এ সবসময় `width`/`height` বা `fill` + `sizes`, hero ছাড়া সব lazy
- ছবি load না হওয়া পর্যন্ত **Skeleton** দেখাবে

### ১৭.৩ ভাষা (next-intl, middleware ছাড়া)
- URL: `/en/...` (ডিফল্ট), `/bn/...`, `/ar/...` (ডান থেকে বামে, `dir="rtl"`, Cairo font), `/ms/...`
- Header-এ ভাষা বাছাইয়ের dropdown: English · বাংলা · العربية · Bahasa Melayu
- data/ ফাইলে প্রতিটা লেখায় `bn` ও `en` বাধ্যতামূলক; `ar`/`ms` না থাকলে English দেখাবে
- WhatsApp বার্তা অফিসের জন্য: বাংলা page থেকে বাংলায়, বাকি সব ভাষা থেকে English-এ যাবে
- `/` → static redirect `/en/`
- প্রতিটা layout/page-এ `setRequestLocale(locale)` (static rendering-এর জন্য বাধ্যতামূলক)
- UI লেখা `messages/bn.json`, `messages/en.json`; content `data/`-তে `{ bn, en }`
- ভাষা বদলালে একই page-এর অন্য ভাষায় যাবে; `<html lang>` ও `hreflang` alternate link ঠিক থাকবে
- বিল্ডের পর যাচাই: `out/en|bn|ar|ms/index.html`, প্রতিটা slug-এর চার ভাষার ফাইল আছে কিনা

### ১৭.৪ sitemap.xml ও robots.txt
- `app/sitemap.ts` ও `app/robots.ts`, দুটোতেই `export const dynamic = "force-static"`
- sitemap-এ চার ভাষার সব page (hreflang: en, bn-BD, ar, ms-MY) + `alternates.languages`; মেয়াদোত্তীর্ণ job বাদ
- domain আসবে `data/site.ts`-এর `siteUrl` থেকে (domain ঠিক হলে শুধু এটা বদলাতে হবে)

### ১৭.৫ আবেদনকারীর সম্মতি
- WhatsApp form-এ বাধ্যতামূলক checkbox: "আমি সম্মতি দিচ্ছি যে আমার দেওয়া তথ্য WhatsApp-এর মাধ্যমে Royalty Overseas Service Ltd.-এর কাছে পাঠানো হবে। এই ওয়েবসাইট কোনো তথ্য সংরক্ষণ করে না।"
- টিক না দিলে Send বন্ধ
- Send চাপলে প্রথমে **preview dialog**: ঠিক কোন বার্তা যাবে তা দেখাবে → "WhatsApp খুলুন" চাপলে তবেই WhatsApp খুলবে
- Privacy Policy-র link form-এর পাশে

### ১৭.৬ Job-এর মেয়াদ ও JobPosting schema
- `isJobActive(job)` = `active === true` এবং (`deadline` নেই বা `deadline` আজ বা পরে)
- মেয়াদোত্তীর্ণ job: listing, home ও sitemap থেকে বাদ; নিজের page-এ "এই নিয়োগ বন্ধ হয়েছে" ব্যানার, **কোনো JobPosting schema নয়**
- JobPosting schema শুধু তখনই, যখন job active **এবং** `datePosted` দেওয়া আছে (Google-এর বাধ্যতামূলক field; বানানো তারিখ দেওয়া হবে না)
- Static site তাই মেয়াদ হিসাব বিল্ডের সময় হয় — deadline পার হলে আবার deploy করতে হবে (Vercel/Netlify-তে ফ্রি দৈনিক rebuild hook দেওয়া যায়); browser-এও একই হিসাব চালিয়ে মেয়াদোত্তীর্ণ card লুকানো হবে

### ১৭.৭ Responsive Testing Plan
| Viewport | Device |
|---|---|
| 320×568 | iPhone SE (১ম) — সবচেয়ে ছোট |
| 360×800 | সাধারণ Android |
| 390×844 | iPhone 13/14 |
| 430×932 | iPhone Pro Max |
| 768×1024 | iPad portrait |
| 1024×768 | iPad landscape / ছোট laptop |
| 1366×768 | সাধারণ laptop |
| 1920×1080 | Desktop |

প্রতিটা page × প্রতিটা viewport × চার ভাষা:
- [ ] কোথাও horizontal scroll নেই (`scrollWidth <= innerWidth`, Playwright দিয়ে স্বয়ংক্রিয়)
- [ ] লেখা কাটে না/ওভারল্যাপ নেই, বাংলা লাইন-উচ্চতা ঠিক
- [ ] button ≥ 44px, mobile-এ sticky bar content ঢাকে না
- [ ] menu, accordion, lightbox, video dialog, form — touch ও keyboard দুইভাবে চলে
- [ ] ছবি ঠিক অনুপাতে, skeleton থেকে ছবিতে লাফ (layout shift) নেই
- [ ] `prefers-reduced-motion` চালু করলে animation বন্ধ
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO 100
- [ ] আসল ফোনে: Android Chrome + iPhone Safari-তে WhatsApp app খোলে ও বার্তা ঠিক থাকে
- স্বয়ংক্রিয় স্ক্রিপ্ট: `scripts/responsive-check.mjs` — সব page-এর screenshot ও overflow রিপোর্ট

### ১৭.৮ Content নিয়ম
- সব content শুধু `data/` folder ও `messages/`-এ; component-এ কোনো লেখা hard-code নয়
- `testimonials`, `certificates`, `gallery`, `stats` খালি থাকলে সেই section **নিজে থেকে লুকাবে** (বা "শীঘ্রই আসছে")
- কোনো বানানো testimonial, certificate, সংখ্যা বা "verified" দাবি নেই। BMET-এর শুধু অফিসিয়াল ওয়েবসাইটের link থাকবে, ব্যবহারকারী নিজে যাচাই করবেন
- যেসব service/দেশ এখনো ক্লায়েন্ট নিশ্চিত করেননি সেগুলো `active: false` রেখে লুকানো

### ১৭.৯ নিষেধ
- কোনো backend, database, admin panel, API route, paid service বা paid font/icon নয়
- Font: `@fontsource` (self-host, ফ্রি); Icon: Lucide (ফ্রি)

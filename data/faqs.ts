import type { Faq } from "./types";

/** Answers contain only facts we know. Ask the client to review and extend before launch. */
export const faqs: Faq[] = [
  {
    category: "apply",
    q: { bn: "কীভাবে আবেদন করব?", en: "How do I apply?", ar: "كيف أقدّم؟", ms: "Bagaimana cara memohon?" },
    a: {
      bn: "ওয়েবসাইটের আবেদন ফর্ম পূরণ করে WhatsApp-এ পাঠান, অথবা +880 1622-274446 নম্বরে কল/WhatsApp করুন, অথবা মতিঝিলের অফিসে সরাসরি আসুন।",
      en: "Fill in the application form and send it on WhatsApp, call/WhatsApp +880 1622-274446, or visit our office in Motijheel.", ar: "املأ نموذج التقديم وأرسله عبر واتساب، أو اتصل/راسل على +880 1622-274446، أو زر مكتبنا في موتيجيل.", ms: "Isi borang permohonan dan hantar di WhatsApp, telefon/WhatsApp +880 1622-274446, atau lawati pejabat kami di Motijheel.",
    },
  },
  {
    category: "apply",
    q: { bn: "Royalty Overseas কি সরকার অনুমোদিত?", en: "Is Royalty Overseas government licensed?", ar: "هل رويالتي أوفرسيز مرخّصة من الحكومة؟", ms: "Adakah Royalty Overseas berlesen kerajaan?" },
    a: {
      bn: "হ্যাঁ, আমাদের রিক্রুটিং লাইসেন্স নম্বর RL-2827। যেকোনো রিক্রুটিং এজেন্সির লাইসেন্স আপনি বিএমইটি-র অফিসিয়াল ওয়েবসাইটে নিজে যাচাই করতে পারেন।",
      en: "Yes, our recruiting licence number is RL-2827. You can check any recruiting agency's licence yourself on BMET's official website.", ar: "نعم، رقم ترخيص التوظيف لدينا RL-2827. يمكنك التحقق من ترخيص أي وكالة توظيف بنفسك على الموقع الرسمي لمكتب BMET.", ms: "Ya, nombor lesen pengambilan kami ialah RL-2827. Anda boleh menyemak lesen mana-mana agensi sendiri di laman web rasmi BMET.",
    },
  },
  {
    category: "documents",
    q: { bn: "আবেদনের জন্য কী কী কাগজ লাগবে?", en: "Which documents do I need?", ar: "ما المستندات التي أحتاجها؟", ms: "Dokumen apa yang saya perlukan?" },
    a: {
      bn: "সাধারণত বৈধ পাসপোর্ট, জাতীয় পরিচয়পত্র ও পাসপোর্ট সাইজের ছবি লাগে। প্রতিটি চাকরির জন্য প্রয়োজনীয় কাগজের তালিকা আবেদনের পর জানিয়ে দেওয়া হয়।",
      en: "Usually a valid passport, national ID card and passport-size photos. The full list for each job is shared after you apply.", ar: "عادةً جواز سفر ساري المفعول وبطاقة الهوية الوطنية وصور بحجم جواز السفر. تُرسل القائمة الكاملة لكل وظيفة بعد التقديم.", ms: "Biasanya pasport yang sah, kad pengenalan negara dan gambar saiz pasport. Senarai penuh untuk setiap jawatan dikongsi selepas anda memohon.",
    },
  },
  {
    category: "documents",
    q: { bn: "পাসপোর্ট না থাকলে কি আবেদন করা যাবে?", en: "Can I apply without a passport?", ar: "هل يمكنني التقديم بدون جواز سفر؟", ms: "Bolehkah saya memohon tanpa pasport?" },
    a: {
      bn: "ফর্মে 'পাসপোর্ট নেই' বেছে আবেদন করতে পারেন। আমরা যোগাযোগ করে পরবর্তী ধাপ জানাব।",
      en: "Yes — choose 'No passport' in the form. We will contact you about the next steps.", ar: "نعم — اختر «لا» في خانة جواز السفر في النموذج، وسنتواصل معك بشأن الخطوات التالية.", ms: "Ya — pilih 'Tidak' untuk pasport dalam borang. Kami akan menghubungi anda tentang langkah seterusnya.",
    },
  },
  {
    category: "cost",
    q: { bn: "খরচ কত?", en: "How much does it cost?", ar: "كم التكلفة؟", ms: "Berapa kosnya?" },
    a: {
      bn: "খরচ চাকরি ও দেশ অনুযায়ী ভিন্ন হয়। বিস্তারিত জানতে সরাসরি অফিসে বা WhatsApp-এ যোগাযোগ করুন। যেকোনো লেনদেনে অবশ্যই রসিদ নিন।",
      en: "Costs differ by job and country. Contact our office or WhatsApp for details. Always take a receipt for any payment.", ar: "تختلف التكاليف حسب الوظيفة والدولة. تواصل مع مكتبنا أو عبر واتساب للتفاصيل. احصل دائمًا على إيصال لأي دفعة.", ms: "Kos berbeza mengikut jawatan dan negara. Hubungi pejabat kami atau WhatsApp untuk butiran. Sentiasa minta resit untuk sebarang bayaran.",
    },
  },
  {
    category: "visa",
    q: { bn: "বিএমইটি ছাড়পত্র কী?", en: "What is BMET clearance?", ar: "ما هو تصريح BMET؟", ms: "Apakah pelepasan BMET?" },
    a: {
      bn: "বাংলাদেশ থেকে বৈধভাবে বিদেশে কাজে যেতে জনশক্তি, কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (বিএমইটি)-র বহির্গমন ছাড়পত্র (স্মার্ট কার্ড) লাগে।",
      en: "To go abroad for work legally from Bangladesh you need an emigration clearance (smart card) from the Bureau of Manpower, Employment and Training (BMET).", ar: "للسفر للعمل في الخارج بشكل قانوني من بنغلاديش، تحتاج إلى تصريح هجرة (بطاقة ذكية) من مكتب القوى العاملة والتوظيف والتدريب (BMET).", ms: "Untuk bekerja di luar negara secara sah dari Bangladesh, anda memerlukan pelepasan emigresen (kad pintar) daripada Biro Tenaga Manusia, Pekerjaan dan Latihan (BMET).",
    },
  },
  {
    category: "apply",
    q: { bn: "নতুন চাকরির খবর কোথায় পাব?", en: "Where can I find new job circulars?", ar: "أين أجد إعلانات الوظائف الجديدة؟", ms: "Di mana saya boleh mencari iklan jawatan baharu?" },
    a: {
      bn: "এই ওয়েবসাইটের Jobs পেজে এবং আমাদের ফেসবুক, ইনস্টাগ্রাম ও ইউটিউব পেজে নতুন সার্কুলার প্রকাশ করা হয়।",
      en: "New circulars are published on this website's Jobs page and on our Facebook, Instagram and YouTube pages.", ar: "تُنشر الإعلانات الجديدة في صفحة الوظائف على هذا الموقع وعلى صفحاتنا في فيسبوك وإنستغرام ويوتيوب.", ms: "Iklan baharu diterbitkan di halaman Jawatan laman web ini dan di halaman Facebook, Instagram dan YouTube kami.",
    },
  },
];

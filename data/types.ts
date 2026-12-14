/** Visible content: Bangla + English required; Arabic and Malay optional (fall back to English). */
export type L = { bn: string; en: string; ar?: string; ms?: string };

export type Job = {
  slug: string;
  title: L;
  company: L;
  country: string; // slug from data/countries.ts ("" for a general circular)
  /** General circular covering several countries: their slugs (flags are shown). */
  countries?: string[];
  category: L;
  /** As printed on the circular. Leave currency empty until confirmed. */
  salary?: string;
  currency?: string;
  /** Extra line under the salary, e.g. the taka equivalent printed on the poster. */
  salaryNote?: L;
  accommodation?: L;
  transport?: L;
  workDays?: L;
  visaType?: L;
  /** Bullet points printed on the circular (benefits, conditions). */
  highlights?: L[];
  /** Contact person printed on the circular. */
  contact?: { name: string; role: L; phone: string };
  food?: L;
  duty?: L;
  requirements?: L[];
  documents?: L[];
  vacancies?: number;
  /** YYYY-MM-DD. Required by Google for JobPosting — never invent it. */
  datePosted?: string;
  /** YYYY-MM-DD. After this date the job is hidden and loses its JobPosting schema. */
  deadline?: string;
  poster?: string;
  featured?: boolean;
  urgent?: boolean;
  active: boolean;
};

export type Service = {
  slug: string;
  icon: string; // lucide icon name, see components/icon.tsx
  title: L;
  short: L;
  body: L;
  steps?: L[];
  documents?: L[];
  active: boolean;
};

export type Country = {
  slug: string;
  code: string; // flag file in public/images/flags/<code>.svg
  name: L;
  capital: L;
  description: L;
  active: boolean;
};

export type GalleryItem = {
  src: string; // /images/gallery/...
  width: number;
  height: number;
  category: "send-off" | "office" | "training" | "events" | "visit";
  caption: L;
  date?: string;
};

export type Video = {
  /** Full YouTube URL (watch, youtu.be or shorts). */
  url: string;
  type: "video" | "short";
  title: L;
};

export type Certificate = {
  title: L;
  number?: string;
  issuer?: L;
  validTill?: string;
  image: string; // /images/certificates/...
  width: number;
  height: number;
  pdf?: string; // /docs/...
};

export type Testimonial = {
  name: string;
  country: L;
  role: L;
  quote: L;
  photo?: string;
  videoUrl?: string;
};

export type Faq = { category: "apply" | "cost" | "documents" | "medical" | "visa"; q: L; a: L };
export type Stat = { value: number; suffix?: string; label: L };

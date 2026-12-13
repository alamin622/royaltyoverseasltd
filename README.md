# Royalty Overseas Service Ltd. (RL-2827) — Website

Static website for a Dhaka recruiting agency. Frontend only: no backend, no database, no admin panel.

- **Next.js 15** (App Router, `output: "export"`) + **Tailwind CSS v4** + **next-intl**
- 4 languages: **English** (default, `/en/`), **বাংলা** (`/bn/`), **العربية** (`/ar/`, right-to-left), **Bahasa Melayu** (`/ms/`)
- Light/dark mode, sticky header, floating WhatsApp button, skeleton loaders, subtle animations (respect "reduce motion")
- Application form → preview + consent → opens WhatsApp with the message (nothing is stored anywhere)
- SEO: sitemap.xml, robots.txt, hreflang, JSON-LD (EmploymentAgency, JobPosting for active jobs only, FAQPage)

Full requirements: [`docs/requirements.md`](docs/requirements.md)

## Run locally

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static site in out/
```

Preview build that search engines must not index:

```bash
PREVIEW=1 pnpm build
```

## Deploy

**Vercel:** Import this repository → Framework: Next.js → Deploy. No settings needed.
For a preview that Google must not index, add the environment variable `PREVIEW=1`; remove it when the real domain goes live.

**Netlify / cPanel / any static host:** run `pnpm build` and upload the `out/` folder.

## Editing content — `data/` folder

| File | What it holds |
|---|---|
| `data/site.ts` | Company name, licence, phone/WhatsApp, email, address, social links, **siteUrl** (set the real domain) |
| `data/jobs.ts` | Job circulars. A job disappears from listings and from Google JobPosting data after its `deadline` or when `active: false` |
| `data/services.ts`, `data/countries.ts` | Services and countries; `active: false` hides one |
| `data/gallery.ts`, `data/videos.ts`, `data/certificates.ts`, `data/testimonials.ts` | Empty until real material arrives — sample artwork is shown meanwhile |
| `data/faqs.ts`, `data/process.ts` | FAQ and process steps |
| `messages/*.json` | Interface text for each language |

Every text has `bn` and `en`; `ar` and `ms` are optional and fall back to English.

**Use real company data only** — never invent licence documents, testimonials, certificates or statistics.

## Before going live

- [ ] Real domain in `data/site.ts` → `siteUrl`
- [ ] Job currency, `datePosted` and `deadline` in `data/jobs.ts`
- [ ] Office hours
- [ ] Real photos, videos, licence scans
- [ ] Which services and countries to activate
- [ ] Arabic and Malay text checked by a native speaker
- [ ] Remove `PREVIEW=1`

## Testing

```bash
pnpm build && node scripts/serve.mjs out 4321
node scripts/responsive-check.mjs http://localhost:4321 ./shots          # 4 widths × 4 languages
FULL=1 node scripts/responsive-check.mjs http://localhost:4321 ./shots   # 8 widths
```

Checks every page for horizontal overflow and JavaScript errors.

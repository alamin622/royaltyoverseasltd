import Link from "next/link";
import "@fontsource/sora/700.css";
import "@fontsource/hind-siliguri/500.css";

// Exported as 404.html. Lives outside [locale], so it renders its own <html>.
export default function NotFound() {
  return (
    <html lang="bn">
      <body className="bg-hero grid min-h-svh place-items-center p-6 text-center text-white">
        <div>
          <p className="font-display text-8xl font-extrabold text-gradient-gold">404</p>
          <h1 className="mt-4 font-display text-2xl font-bold">পেজটি পাওয়া যায়নি · Page not found</h1>
          <p className="mt-3 text-white/70">Royalty Overseas Service Ltd. · RL-2827</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/bn/" className="inline-flex h-12 items-center rounded-full bg-orange px-6 font-semibold text-navy-900">হোমে ফিরুন</Link>
            <Link href="/en/" className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 font-semibold">Go home</Link>
          </div>
        </div>
      </body>
    </html>
  );
}

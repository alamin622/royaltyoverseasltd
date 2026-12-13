import { routing } from "@/i18n/routing";

// Static export: a tiny HTML page that sends "/" to the default language,
// with and without JavaScript.
export default function Root() {
  const to = `/${routing.defaultLocale}/`;
  return (
    <html lang={routing.defaultLocale}>
      <head>
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
        <link rel="canonical" href={to} />
        <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(to)})` }} />
      </head>
      <body style={{ background: "#06143d" }}>
        <a href={to} style={{ color: "#e8c46a" }}>Royalty Overseas Service Ltd.</a>
      </body>
    </html>
  );
}

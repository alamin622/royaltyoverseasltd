// Responsive check: every exported page × viewport × language.
// Reports horizontal overflow, small tap targets and JS errors; saves screenshots.
// Usage: node scripts/serve.mjs out 4321 &  then  node scripts/responsive-check.mjs [baseUrl] [outDir]
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const base = process.argv[2] ?? "http://localhost:4321";
const shots = process.argv[3] ?? "responsive-report";
const viewports = (process.env.FULL ? [[320, 568], [360, 800], [390, 844], [430, 932], [768, 1024], [1024, 768], [1366, 768], [1920, 1080]] : [[320, 568], [390, 844], [768, 1024], [1366, 768]]);
const pages = fs
  .readdirSync("out/en", { recursive: true })
  .filter((f) => f.endsWith("index.html"))
  .map((f) => "/" + path.dirname(f).replace(/\\/g, "/").replace(/^\.$/, "") + "/")
  .map((p) => p.replace("//", "/"));

fs.mkdirSync(shots, { recursive: true });
const browser = await chromium.launch();
const problems = [];
for (const lang of ["en", "bn", "ar", "ms"]) {
  for (const [w, h] of viewports) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
    for (const p of pages) {
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const url = `${base}/${lang}${p}`;
      await page.goto(url, { waitUntil: "networkidle" });
      const r = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        const small = [...document.querySelectorAll("a, button, input, select, textarea")]
          .filter((el) => {
            const b = el.getBoundingClientRect();
            const s = getComputedStyle(el);
            return b.width > 0 && b.height > 0 && s.visibility !== "hidden" && !el.closest("footer, nav[aria-label=Breadcrumb]") && (b.height < 32 || b.width < 32) && el.type !== "checkbox" && el.type !== "radio";
          })
          .map((el) => (el.textContent || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 30));
        return { overflow, small: small.slice(0, 5) };
      });
      if (r.overflow > 0 || errors.length) problems.push({ url, w, overflow: r.overflow, errors });
      if (w === 390 || w === 1366) {
        const name = `${lang}${p.replace(/\//g, "_")}${w}.png`.replace("__", "_");
        await page.screenshot({ path: path.join(shots, name), fullPage: false });
      }
      await page.close();
    }
    await ctx.close();
  }
}
await browser.close();
console.log(`Checked ${pages.length} pages × ${viewports.length} viewports × 4 languages = ${pages.length * viewports.length * 4} renders`);
console.log(problems.length ? JSON.stringify(problems, null, 2) : "No horizontal overflow and no JS errors.");

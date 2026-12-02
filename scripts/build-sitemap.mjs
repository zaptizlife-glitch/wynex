// Writes dist/sitemap.xml from the catalogue data. Set SITE_URL to your domain.
import { readFileSync, writeFileSync } from "node:fs";
const site = (process.env.SITE_URL || "https://wynexinstitute.com").replace(/\/$/, "");
const sectors = JSON.parse(readFileSync("src/data/sectors.json", "utf8"));
const courses = JSON.parse(readFileSync("src/data/courses.json", "utf8"));
const paths = ["/", "/programs", "/pricing", "/how-it-works", "/about", "/faq", "/contact", "/privacy",
  ...sectors.map((s) => `/programs/${s.slug}`), ...courses.map((c) => `/courses/${c.slug}`)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
  .map((p) => `  <url><loc>${site}${p}</loc></url>`).join("\n")}\n</urlset>\n`;
writeFileSync("dist/sitemap.xml", xml);
console.log(`sitemap.xml: ${paths.length} URLs`);

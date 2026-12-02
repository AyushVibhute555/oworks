import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { ROUTE_ENTRIES } from "../src/seo/routes.mjs";

const SITE_URL = "https://oworks.in";
const ROOT = process.cwd();
const OUT_FILE = path.join(ROOT, "public", "sitemap.xml");

function getLastMod(filePath) {
  const full = path.join(ROOT, filePath);
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", filePath], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (out) return out;
  } catch {
    // Fallback to filesystem mtime if git metadata unavailable (e.g. shallow CI deploy)
  }
  try {
    return fs.statSync(full).mtime.toISOString();
  } catch {
    return new Date().toISOString();
  }
}

function toCanonicalUrl(routePath) {
  if (routePath === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${routePath.replace(/\/+$/, "")}`;
}

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function main() {
  const indexableEntries = ROUTE_ENTRIES.filter((r) => r.indexable);
  const urlNodes = indexableEntries.map((entry) => {
    const loc = escapeXml(toCanonicalUrl(entry.path));
    const lastmod = escapeXml(getLastMod(entry.sourceFile));
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlNodes.join("\n")}\n</urlset>\n`;
  fs.writeFileSync(OUT_FILE, xml, "utf8");
  console.log(`Generated ${OUT_FILE} with ${indexableEntries.length} indexable URLs`);
}

main();

import fs from "node:fs";
import path from "node:path";
import { WORK_SLUGS } from "../src/seo/routes.mjs";

const DIST = path.join(process.cwd(), "dist");
const SITEMAP = path.join(process.cwd(), "public", "sitemap.xml");

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'");
}

function walkHtml(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkHtml(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out.sort();
}

function main() {
  const htmlFiles = walkHtml(DIST);
  const failures = [];

  for (const file of htmlFiles) {
    const rel = path.relative(process.cwd(), file);
    const html = fs.readFileSync(file, "utf8");

    const getAttr = (tag, attr) => {
      const m = tag.match(new RegExp(`(?:^|\\s)${attr}=["']([^"']*)["']`, "i"));
      return m ? m[1] : "";
    };
    const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
    const linkTags = html.match(/<link\b[^>]*>/gi) || [];
    const findMeta = (metaName) => {
      const matches = metaTags.filter((tag) => getAttr(tag, "name").toLowerCase() === metaName.toLowerCase());
      return matches.find((tag) => /data-rh=/i.test(tag)) || matches[matches.length - 1];
    };

    const titleMatches = [...html.matchAll(/<title\b[^>]*>([^<]*)<\/title>/gi)];
    const rhTitle = titleMatches.find((m) => /data-rh=/i.test(m[0])) || titleMatches[titleMatches.length - 1];
    const title = rhTitle ? decodeEntities(rhTitle[1].trim()) : "";

    const descTag = findMeta("description");
    const desc = descTag ? decodeEntities(getAttr(descTag, "content").trim()) : "";

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    const hasMetaKeywords = Boolean(findMeta("keywords"));
    const canonicalMatches = linkTags.filter((tag) => getAttr(tag, "rel").toLowerCase() === "canonical");
    const canonicalTag = canonicalMatches.find((tag) => /data-rh=/i.test(tag)) || canonicalMatches[canonicalMatches.length - 1];
    const canonicalHref = canonicalTag ? getAttr(canonicalTag, "href") : "";
    const hasCanonical = /^https:\/\/oworks\.in\b/i.test(canonicalHref);
    const robotsTag = findMeta("robots");
    const robots = robotsTag ? getAttr(robotsTag, "content") : "";

    if (!title || title.length > 60) {
      failures.push(`${rel}: title length ${title.length} > 60 ("${title}")`);
    }
    if (!desc || desc.length > 160) {
      failures.push(`${rel}: description length ${desc.length} > 160 ("${desc}")`);
    }
    if (h1Count !== 1) {
      failures.push(`${rel}: expected 1 <h1>, found ${h1Count}`);
    }
    if (hasMetaKeywords) {
      failures.push(`${rel}: unexpected <meta name="keywords"> tag`);
    }
    if (!robots.includes("noindex") && !hasCanonical) {
      failures.push(`${rel}: indexable page missing absolute canonical`);
    }

    const isClientOrWork = rel === path.join("dist", "work.html") || rel.startsWith(path.join("dist", "work") + path.sep);
    if (isClientOrWork) {
      if (/placeholder/i.test(html)) {
        failures.push(`${rel}: found "placeholder" string inside work/client HTML`);
      }
      if (/\bTODO\b/i.test(html)) {
        failures.push(`${rel}: found "TODO" string inside work/client HTML`);
      }
      if (/\blorem\b/i.test(html)) {
        failures.push(`${rel}: found "lorem" string inside work/client HTML`);
      }

      // Validate strict JSON-LD blocks
      const ldMatches = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      if (ldMatches.length === 0) {
        failures.push(`${rel}: missing JSON-LD structured data`);
      } else {
        for (const m of ldMatches) {
          try {
            JSON.parse(m[1]);
          } catch (err) {
            failures.push(`${rel}: invalid JSON-LD (${err.message})`);
          }
        }
      }
    }

    console.log(
      `${rel.padEnd(64)} | T:${String(title.length).padStart(2)} | D:${String(desc.length).padStart(3)} | H1:${h1Count} | ${robots}`
    );
  }

  // Verify sitemap coverage
  const sitemapXml = fs.readFileSync(SITEMAP, "utf8");
  const expectedSitemapUrls = [
    "https://oworks.in/",
    "https://oworks.in/work",
    ...WORK_SLUGS.map((slug) => `https://oworks.in/work/${slug}`),
  ];
  for (const url of expectedSitemapUrls) {
    if (!sitemapXml.includes(`<loc>${url}</loc>`)) {
      failures.push(`sitemap.xml: missing expected URL ${url}`);
    }
  }
  if (sitemapXml.includes("bilva-wellness")) {
    failures.push(`sitemap.xml: excluded draft slug bilva-wellness appeared in sitemap`);
  }

  // Verify 14 og.jpg files exist
  for (const slug of WORK_SLUGS) {
    const ogPath = path.join(process.cwd(), "public", "images", "clients", slug, "og.jpg");
    if (!fs.existsSync(ogPath)) {
      failures.push(`missing og.jpg for ${slug}: ${ogPath}`);
    }
  }

  console.log(`\nChecked ${htmlFiles.length} HTML files, ${WORK_SLUGS.length} client routes, and sitemap.xml.`);
  if (failures.length > 0) {
    console.error("QA FAILURES:\n" + failures.map((f) => ` - ${f}`).join("\n"));
    process.exit(1);
  }
  console.log("ALL SEO LENGTH & WORK CONTENT CHECKS PASSED (0 failures).");
}

main();

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const CLIENT_DROP_ROOT = path.join(ROOT, "public", "Client");
const RAW_ROOT = path.join(ROOT, "assets-raw", "clients");
const PUBLIC_ROOT = path.join(ROOT, "public");
const OUT_ROOT = path.join(PUBLIC_ROOT, "images", "clients");
const OUT_JSON = path.join(ROOT, "src", "data", "client-images.generated.json");

const ALLOWED_CATEGORIES = [
  "logo",
  "brand-kit",
  "building-branding",
  "hoarding",
  "flyer",
  "brochure",
  "file-design",
  "stationery",
  "ambulance",
  "social",
  "carousel",
  "poster",
  "standee",
  "banner",
  "packaging",
  "invitation",
  "internal",
];

const WIDTHS = [600, 1200, 1600];
const MAX_BYTES = 250 * 1024;
const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

// Synchronized client list with PART 2 explicit brand colours & existing public logo references
const CLIENT_SPECS = [
  {
    slug: "shree-aaraike-hospital",
    name: "Shree Aaraike Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Gastro and liver care hospital",
    brandColours: ["#941D1E", "#EFBB89"],
    existingLogo: "logos/Shree Aaraike Hospital logo.png",
  },
  {
    slug: "adarsh-hospital",
    name: "Adarsh Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Institute for robotic surgery, orthopaedics and neurology",
    brandColours: ["#CE2E29", "#433E3D"],
    existingLogo: "logos/Adarsh Hospital.png",
  },
  {
    slug: "sadbhava-hospital",
    name: "Sadbhava Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Multi-speciality hospital",
    brandColours: ["#0080C6", "#00B9AD"],
    existingLogo: "logos/Sadbhava Hospital logo.png",
  },
  {
    slug: "bilva-hospital",
    name: "Bilva Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Multi-speciality hospital with stroke, orthopaedic and cardiac services",
    brandColours: ["#3AA9C8", "#5BBD72"],
    existingLogo: "logos/bilva hospital logo.png",
  },
  {
    slug: "brain-and-minds-hospital",
    name: "Brain and Minds Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Neurology and mental health care",
    brandColours: [],
    existingLogo: "logos/brain and mind logo.png",
  },
  {
    slug: "brainix",
    name: "Brainix",
    location: "Kalaburagi, Karnataka",
    focus: "Child development centre",
    brandColours: [],
    existingLogo: "logos/brainix logo.png",
  },
  {
    slug: "kamareddy-hospital",
    name: "Kamareddy Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Orthopaedic and trauma care hospital",
    brandColours: [],
    existingLogo: "logos/Kamareddy Hospital logo.png",
  },
  {
    slug: "arka-diagnostic-and-scanning-centre",
    name: "Arka Diagnostic and Scanning Centre",
    location: "Kalaburagi, Karnataka",
    focus: "Diagnostic and scanning centre",
    brandColours: ["#57AFE2", "#B14198", "#7764AB"],
    existingLogo: null,
  },
  {
    slug: "gurusharan-arthritis-and-rheumatology-clinic",
    name: "Gurusharan Arthritis and Rheumatology Clinic",
    location: "Kalaburagi, Karnataka",
    focus: "Arthritis and rheumatology clinic",
    brandColours: [],
    existingLogo: null,
  },
  {
    slug: "basaveshwar-hospital",
    name: "Basaveshwar Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Hospital with community and school health programmes",
    brandColours: [],
    existingLogo: "logos/Basaveshwar hospital logo.png",
  },
  {
    slug: "heartcare-clinic",
    name: "Heartcare Clinic",
    location: "Bengaluru, Karnataka",
    focus: "Cardiology clinic",
    brandColours: [],
    existingLogo: null,
  },
  {
    slug: "janani-hospital",
    name: "Janani Hospital",
    location: "Sindhanur, Karnataka",
    focus: "Hospital",
    brandColours: [],
    existingLogo: "logos/javani hospital logo.webp",
  },
  {
    slug: "shankars-eye-hospital",
    name: "Shankar's Eye Hospital",
    location: "Kerala",
    focus: "Eye hospital",
    brandColours: [],
    existingLogo: null,
  },
  {
    slug: "atharva-chest-hospital",
    name: "Atharva Chest Hospital",
    location: "Kalaburagi, Karnataka",
    focus: "Chest and respiratory care hospital",
    brandColours: [],
    existingLogo: "logos/Atharva Chest Hospital logo.webp",
  },
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toHex(r, g, b) {
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${clamp(r)}${clamp(g)}${clamp(b)}`.toUpperCase();
}

/**
 * Samples up to 2 dominant non-background brand hex colours from a logo or hero image buffer.
 */
async function sampleDominantColours(imagePath) {
  if (!imagePath || !fs.existsSync(imagePath)) return [];
  try {
    const inputBuf = fs.readFileSync(imagePath);
    const { data } = await sharp(inputBuf)
      .resize(72, 72, { fit: "inside" })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const buckets = new Map();
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      if (a < 180) continue;

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const sat = max === 0 ? 0 : (max - min) / max;

      // Skip near-white backgrounds and pure near-black dark outlines when coloured pixels exist
      if (r > 235 && g > 235 && b > 235) continue;
      if (r < 28 && g < 28 && b < 28) continue;

      const qr = r >> 4;
      const qg = g >> 4;
      const qb = b >> 4;
      const key = `${qr}-${qg}-${qb}`;
      const weight = 1 + sat * 3;
      const prev = buckets.get(key) || { weight: 0, rSum: 0, gSum: 0, bSum: 0, count: 0 };
      prev.weight += weight;
      prev.rSum += r;
      prev.gSum += g;
      prev.bSum += b;
      prev.count += 1;
      buckets.set(key, prev);
    }

    const sorted = [...buckets.values()].sort((a, b) => b.weight - a.weight);
    const chosen = [];
    for (const entry of sorted) {
      const r = entry.rSum / entry.count;
      const g = entry.gSum / entry.count;
      const b = entry.bSum / entry.count;
      const tooClose = chosen.some((c) => {
        const dr = parseInt(c.slice(1, 3), 16) - r;
        const dg = parseInt(c.slice(3, 5), 16) - g;
        const db = parseInt(c.slice(5, 7), 16) - b;
        return Math.hypot(dr, dg, db) < 55;
      });
      if (!tooClose) {
        chosen.push(toHex(r, g, b));
        if (chosen.length >= 2) break;
      }
    }
    return chosen;
  } catch {
    return [];
  }
}

/**
 * Writes a responsive set of WebPs (600, 1200, 1600) capped below 250 KB each.
 */
async function writeResponsiveWebps(inputBuf, outDir, prefix) {
  const meta = await sharp(inputBuf).rotate().metadata();
  const origWidth = meta.width || 1600;
  const origHeight = meta.height || 900;

  const variants = [];
  for (const w of WIDTHS) {
    const targetW = Math.min(w, origWidth);
    if (variants.some((v) => v.width === targetW)) continue;

    let quality = 80;
    let outBuf;
    while (quality >= 52) {
      outBuf = await sharp(inputBuf)
        .rotate()
        .resize({ width: targetW, withoutEnlargement: true })
        .webp({ quality })
        .toBuffer();
      if (outBuf.length <= MAX_BYTES || quality <= 52) break;
      quality -= 6;
    }

    const fileName = `${prefix}-${w}.webp`;
    const filePath = path.join(outDir, fileName);
    fs.writeFileSync(filePath, outBuf);
    const outMeta = await sharp(outBuf).metadata();
    variants.push({
      fileName,
      width: outMeta.width || targetW,
      height: outMeta.height || Math.round((origHeight * targetW) / origWidth),
    });
  }

  return variants;
}

function wrapTitle(text, maxChars = 28) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if (!line) {
      line = word;
    } else if (`${line} ${word}`.length <= maxChars) {
      line += ` ${word}`;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

/**
 * Renders a 1200x630 JPG OG image either by cropping hero artwork or generating
 * an editorial typographic card with client name, focus, location, and brand colour.
 */
async function createOgJpg(clientSpec, heroInputBuf, dominantColours, outPath) {
  if (heroInputBuf) {
    const heroMeta = await sharp(heroInputBuf).rotate().metadata();
    const hw = heroMeta.width || 1600;
    const hh = heroMeta.height || 900;
    const ratioDiff = Math.abs(hw / hh - 1200 / 630);
    await sharp(heroInputBuf)
      .rotate()
      .resize(
        1200,
        630,
        ratioDiff > 0.35
          ? { fit: "contain", background: "#FAF8F5" }
          : { fit: "cover", position: "attention" }
      )
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(outPath);
    return;
  }

  const primary = dominantColours[0] || "#231F20";
  const secondary = dominantColours[1] || "#FAF8F5";
  const lines = wrapTitle(clientSpec.name, 26);

  const lineSvg = lines
    .map(
      (ln, idx) =>
        `<text x="88" y="${265 + idx * 72}" font-family="Georgia, 'Times New Roman', serif" font-size="62" fill="#231F20">${escapeXml(ln)}</text>`
    )
    .join("");

  const svg = `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#FAF8F5" />
      <rect x="0" y="0" width="1200" height="16" fill="${escapeXml(primary)}" />
      <rect x="0" y="16" width="320" height="8" fill="${escapeXml(secondary)}" />
      <rect x="88" y="84" width="1024" height="1" fill="#E3DFD7" />
      <text x="88" y="138" font-family="Georgia, 'Times New Roman', serif" font-size="24" letter-spacing="4" fill="#524D4E">OWORKS &#183; HEALTHCARE CASE STUDY</text>
      ${lineSvg}
      <text x="88" y="${290 + lines.length * 72}" font-family="Georgia, 'Times New Roman', serif" font-size="28" fill="#4A4546">${escapeXml(clientSpec.focus)}</text>
      <rect x="88" y="532" width="1024" height="1" fill="#E3DFD7" />
      <text x="88" y="576" font-family="Georgia, 'Times New Roman', serif" font-size="22" letter-spacing="2" fill="#524D4E">${escapeXml(clientSpec.location)}</text>
      <text x="1112" y="576" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-size="22" letter-spacing="2" fill="#231F20">oworks.in</text>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(outPath);
}

async function processAllClients() {
  const generated = {};

  for (const spec of CLIENT_SPECS) {
    const publicDropDir = path.join(CLIENT_DROP_ROOT, spec.slug);
    const fallbackRawDir = path.join(RAW_ROOT, spec.slug);
    const rawDir = fs.existsSync(publicDropDir) && fs.readdirSync(publicDropDir).some((f) => IMAGE_EXTS.has(path.extname(f).toLowerCase()))
      ? publicDropDir
      : fallbackRawDir;
    const outDir = path.join(OUT_ROOT, spec.slug);
    fs.mkdirSync(outDir, { recursive: true });

    let heroFile = null;
    const galleryFiles = [];

    if (fs.existsSync(rawDir)) {
      const files = fs.readdirSync(rawDir).sort();
      for (const file of files) {
        const ext = path.extname(file).toLowerCase();
        if (!IMAGE_EXTS.has(ext)) continue;

        const base = path.basename(file, ext);
        if (base === `${spec.slug}--hero`) {
          heroFile = path.join(rawDir, file);
          continue;
        }

        const galleryMatch = base.match(new RegExp(`^${spec.slug}--([a-z-]+)--(\\d+)$`));
        if (galleryMatch) {
          const [, category, num] = galleryMatch;
          if (!ALLOWED_CATEGORIES.includes(category)) {
            console.warn(`[warn] Skipping unknown category "${category}" in ${file}`);
            continue;
          }
          galleryFiles.push({
            filePath: path.join(rawDir, file),
            category,
            num,
            id: `${category}-${num}`,
          });
        }
      }
    }

    // Dominant colour sampling: explicit PART 2 colours take priority; else sample raw logo -> existing public logo -> raw hero
    let dominantColours = spec.brandColours.slice();
    if (dominantColours.length === 0) {
      const rawLogo = galleryFiles.find((g) => g.category === "logo")?.filePath;
      const existingLogoPath = spec.existingLogo
        ? path.join(PUBLIC_ROOT, spec.existingLogo)
        : null;
      dominantColours = await sampleDominantColours(rawLogo || existingLogoPath || heroFile);
    }

    // Hero WebPs & OG card
    let heroData = null;
    let heroInputBuf = null;
    if (heroFile) {
      heroInputBuf = fs.readFileSync(heroFile);
      const variants = await writeResponsiveWebps(heroInputBuf, outDir, "hero");
      const largest = variants[variants.length - 1];
      heroData = {
        src: `/images/clients/${spec.slug}/${largest.fileName}`,
        srcset: variants
          .map((v) => `/images/clients/${spec.slug}/${v.fileName} ${v.width}w`)
          .join(", "),
        width: largest.width,
        height: largest.height,
      };
    }

    const ogFilePath = path.join(outDir, "og.jpg");
    await createOgJpg(spec, heroInputBuf, dominantColours, ogFilePath);

    // Gallery WebPs
    const galleryData = [];
    galleryFiles.sort((a, b) => {
      const ci = ALLOWED_CATEGORIES.indexOf(a.category) - ALLOWED_CATEGORIES.indexOf(b.category);
      if (ci !== 0) return ci;
      return Number(a.num) - Number(b.num);
    });

    let logoOutUrl = null;
    for (const item of galleryFiles) {
      const buf = fs.readFileSync(item.filePath);
      const variants = await writeResponsiveWebps(buf, outDir, item.id);
      const defaultVariant = variants.find((v) => v.width >= 1200) || variants[variants.length - 1];
      const url = `/images/clients/${spec.slug}/${defaultVariant.fileName}`;
      if (item.category === "logo" && !logoOutUrl) {
        logoOutUrl = `/images/clients/${spec.slug}/${variants[0].fileName}`;
      }
      galleryData.push({
        id: item.id,
        src: url,
        srcset: variants
          .map((v) => `/images/clients/${spec.slug}/${v.fileName} ${v.width}w`)
          .join(", "),
        category: item.category,
        width: defaultVariant.width,
        height: defaultVariant.height,
      });
    }

    generated[spec.slug] = {
      hero: heroData,
      logo: logoOutUrl,
      ogImage: `/images/clients/${spec.slug}/og.jpg`,
      dominantColours,
      gallery: galleryData,
    };
  }

  fs.writeFileSync(OUT_JSON, JSON.stringify(generated, null, 2) + "\n", "utf8");
  console.log(`Processed ${CLIENT_SPECS.length} clients -> ${OUT_JSON}`);
}

processAllClients().catch((err) => {
  console.error(err);
  process.exit(1);
});

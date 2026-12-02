import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const PUBLIC = path.join(process.cwd(), "public");

const LOGO_FILES = [
  "logos/Adarsh Hospital.png",
  "logos/Atharva Chest Hospital logo.webp",
  "logos/Basaveshwar hospital logo.png",
  "logos/bilva hospital logo.png",
  "logos/bilva wellness logo.png",
  "logos/brain and mind logo.png",
  "logos/brainix logo.png",
  "logos/javani hospital logo.webp",
  "logos/Kamareddy Hospital logo.png",
  "logos/Sadbhava Hospital logo.png",
  "logos/Shree Aaraike Hospital logo.png",
];

async function optimize() {
  const dimensions = {};

  for (const rel of LOGO_FILES) {
    const src = path.join(PUBLIC, rel);
    const ext = path.extname(rel);
    const webpRel = rel.slice(0, -ext.length) + ".webp";
    const dest = path.join(PUBLIC, webpRel);

    const tmpOut = dest + ".tmp.webp";
    if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut);

    const inputBuf = fs.readFileSync(src);
    const meta = await sharp(inputBuf).metadata();
    const targetWidth = Math.min(meta.width || 400, 380);

    await sharp(inputBuf)
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: 85, alphaQuality: 95 })
      .toFile(dest);

    const finalMeta = await sharp(fs.readFileSync(dest)).metadata();
    dimensions[`/${rel}`] = {
      origWidth: meta.width,
      origHeight: meta.height,
      webp: `/${webpRel}`,
      width: finalMeta.width,
      height: finalMeta.height,
      origBytes: inputBuf.length,
      bytes: fs.statSync(dest).size,
    };
  }

  for (const brand of ["Oworks_Black.png", "Oworks_Black_Logo.png"]) {
    const src = path.join(PUBLIC, brand);
    const webpRel = brand.replace(/\.png$/i, ".webp");
    const dest = path.join(PUBLIC, webpRel);
    const inputBuf = fs.readFileSync(src);
    const meta = await sharp(inputBuf).metadata();
    await sharp(inputBuf)
      .resize({ width: Math.min(meta.width || 640, 640), withoutEnlargement: true })
      .webp({ quality: 90, alphaQuality: 98 })
      .toFile(dest);
    const finalMeta = await sharp(fs.readFileSync(dest)).metadata();
    dimensions[`/${brand}`] = {
      origWidth: meta.width,
      origHeight: meta.height,
      webp: `/${webpRel}`,
      width: finalMeta.width,
      height: finalMeta.height,
      origBytes: inputBuf.length,
      bytes: fs.statSync(dest).size,
    };
  }

  const phSrc = path.join(PUBLIC, "placeholder.jpg");
  const phDest = path.join(PUBLIC, "placeholder.webp");
  const phBuf = fs.readFileSync(phSrc);
  const phOrigMeta = await sharp(phBuf).metadata();
  await sharp(phBuf)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(phDest);
  const phMeta = await sharp(fs.readFileSync(phDest)).metadata();
  dimensions["/placeholder.jpg"] = {
    origWidth: phOrigMeta.width,
    origHeight: phOrigMeta.height,
    webp: "/placeholder.webp",
    width: phMeta.width,
    height: phMeta.height,
    origBytes: phBuf.length,
    bytes: fs.statSync(phDest).size,
  };

  console.log(JSON.stringify(dimensions, null, 2));
}

optimize().catch((err) => {
  console.error(err);
  process.exit(1);
});

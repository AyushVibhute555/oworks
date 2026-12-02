import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "public", "og-image.png");
const LOGO_PATH = path.join(ROOT, "public", "Oworks_Black_Logo.png");

async function main() {
  const logoBuffer = await sharp(LOGO_PATH)
    .resize({ width: 320, fit: "inside" })
    .toBuffer();
  const logoMeta = await sharp(logoBuffer).metadata();

  const bgSvg = `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#FAF8F5"/>
      <rect x="48" y="48" width="1104" height="534" fill="none" stroke="#E2DDD5" stroke-width="1.5"/>
      <line x1="96" y1="220" x2="1104" y2="220" stroke="#E2DDD5" stroke-width="1"/>
      <line x1="96" y1="496" x2="1104" y2="496" stroke="#E2DDD5" stroke-width="1"/>
      <text x="96" y="182" font-family="Georgia, 'Times New Roman', serif" font-size="18" letter-spacing="4" fill="#6B6760">OWORKS MARKETING TECH PVT LTD</text>
      <text x="96" y="310" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="#231F20">Healthcare communication,</text>
      <text x="96" y="382" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="#231F20">brand, films, digital &amp; spaces.</text>
      <text x="96" y="446" font-family="Georgia, 'Times New Roman', serif" font-size="24" fill="#4A4A4A">Strategy to execution for hospitals and organisations.</text>
      <text x="96" y="542" font-family="Georgia, 'Times New Roman', serif" font-size="20" letter-spacing="2" fill="#4A4A4A">BENGALURU  |  KARNATAKA  |  OWORKS.IN</text>
    </svg>
  `;

  const logoTop = Math.round(96 + (60 - (logoMeta.height ?? 50)) / 2);

  await sharp(Buffer.from(bgSvg))
    .composite([
      {
        input: logoBuffer,
        top: logoTop,
        left: 96,
      },
    ])
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(OUT_PATH);

  const stat = fs.statSync(OUT_PATH);
  const finalMeta = await sharp(OUT_PATH).metadata();
  console.log(`Generated ${OUT_PATH}: ${finalMeta.width}x${finalMeta.height}, ${(stat.size / 1024).toFixed(1)} KB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

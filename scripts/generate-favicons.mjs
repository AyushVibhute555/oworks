import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const LOGO_PATH = path.join(PUBLIC_DIR, "Oworks_Black_Logo.png");

function createIcoFromPngs(entries) {
  const count = entries.length;
  const headerSize = 6 + count * 16;
  let offset = headerSize;
  const chunks = [];

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // ICO
  header.writeUInt16LE(count, 4);
  chunks.push(header);

  for (const { size, png } of entries) {
    const dir = Buffer.alloc(16);
    dir.writeUInt8(size >= 256 ? 0 : size, 0);
    dir.writeUInt8(size >= 256 ? 0 : size, 1);
    dir.writeUInt8(0, 2);
    dir.writeUInt8(0, 3);
    dir.writeUInt16LE(1, 4);
    dir.writeUInt16LE(32, 6);
    dir.writeUInt32LE(png.length, 8);
    dir.writeUInt32LE(offset, 12);
    chunks.push(dir);
    offset += png.length;
  }

  for (const { png } of entries) {
    chunks.push(png);
  }
  return Buffer.concat(chunks);
}

async function renderSquareIcon(glyphBuf, size, paddingRatio = 0.22) {
  const inner = Math.round(size * (1 - paddingRatio * 2));
  const resizedGlyph = await sharp(glyphBuf)
    .resize({ width: inner, height: inner, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

  const radius = Math.round(size * 0.18);
  const bgSvg = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="#FAF8F5"/>
    <rect x="1" y="1" width="${size - 2}" height="${size - 2}" rx="${Math.max(1, radius - 1)}" ry="${Math.max(1, radius - 1)}" fill="none" stroke="#E2DDD5" stroke-width="${Math.max(1, Math.round(size * 0.01))}"/>
  </svg>`;

  const offset = Math.round((size - inner) / 2);
  return sharp(Buffer.from(bgSvg))
    .composite([{ input: resizedGlyph, top: offset, left: offset }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

async function main() {
  // Crop the exact 'o' glyph from public/Oworks_Black_Logo.png
  const glyphBuf = await sharp(LOGO_PATH)
    .extract({ left: 0, top: 50, width: 95, height: 98 })
    .toBuffer();

  const [png16, png32, png48, png180, png192, png512] = await Promise.all([
    renderSquareIcon(glyphBuf, 16, 0.16),
    renderSquareIcon(glyphBuf, 32, 0.18),
    renderSquareIcon(glyphBuf, 48, 0.2),
    renderSquareIcon(glyphBuf, 180, 0.22),
    renderSquareIcon(glyphBuf, 192, 0.22),
    renderSquareIcon(glyphBuf, 512, 0.22),
  ]);

  fs.writeFileSync(
    path.join(PUBLIC_DIR, "favicon.ico"),
    createIcoFromPngs([
      { size: 16, png: png16 },
      { size: 32, png: png32 },
      { size: 48, png: png48 },
    ])
  );
  fs.writeFileSync(path.join(PUBLIC_DIR, "apple-touch-icon.png"), png180);
  fs.writeFileSync(path.join(PUBLIC_DIR, "icon-192.png"), png192);
  fs.writeFileSync(path.join(PUBLIC_DIR, "icon-512.png"), png512);

  const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <style>
    .bg { fill: #FAF8F5; stroke: #E2DDD5; stroke-width: 1.5; }
    .mark { fill: #231F20; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #231F20; stroke: #3A3536; }
      .mark { fill: #FAF8F5; }
    }
  </style>
  <rect class="bg" x="1.5" y="1.5" width="61" height="61" rx="12" />
  <path class="mark" d="M32 16.5c-8.6 0-15.2 6.8-15.2 15.5S23.4 47.5 32 47.5 47.2 40.7 47.2 32 40.6 16.5 32 16.5zm0 26.8c-5.4 0-9.1-4.8-9.1-11.3S26.6 20.7 32 20.7s9.1 4.8 9.1 11.3-3.7 11.3-9.1 11.3z" />
</svg>
`;
  fs.writeFileSync(path.join(PUBLIC_DIR, "icon.svg"), iconSvg, "utf8");
  console.log("Generated favicon.ico, icon.svg, apple-touch-icon.png, icon-192.png, icon-512.png");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

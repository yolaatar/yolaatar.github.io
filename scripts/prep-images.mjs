// Shrinks photos and scans to 2400px and removes their metadata (phone photos store GPS location).
// Run it BEFORE committing new images: the repo is public. Usage: npm run prep-images
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

for (const dir of ['src/content/portfolio/drawings', 'src/assets']) {
  for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !/\.(jpe?g|png|webp)$/i.test(entry.name)) continue;
    const path = `${entry.parentPath}/${entry.name}`;
    const input = readFileSync(path);
    const meta = await sharp(input).metadata();
    if (!meta.exif && !meta.xmp && !meta.iptc && Math.max(meta.width, meta.height) <= 2400) continue;
    const output = await sharp(input)
      .rotate()
      .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
      .toFormat(meta.format, meta.format === 'png' ? {} : { quality: 90 })
      .toBuffer();
    writeFileSync(path, output);
    console.log(`cleaned ${path}`);
  }
}

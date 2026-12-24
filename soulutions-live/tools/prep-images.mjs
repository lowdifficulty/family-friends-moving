// Crops placeholder photos out of the client mockup (design/mockup.png, 1536x1024)
// until real photos arrive. Run: npm run images
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const src = `${root}design/mockup.png`;
const out = (name) => `${root}public/images/${name}`;

// [file, left, top, width, height, output width]
const CROPS = [
  ["emblem.webp", 47, 18, 86, 80, 240],
  ["hero-podium.webp", 0, 102, 472, 388, 1200],
  ["retreat-hiker.webp", 797, 102, 425, 388, 1100],
  ["day-retreat.webp", 801, 599, 231, 150, 800],
  ["weekend-lodge.webp", 1049, 599, 223, 150, 800],
  ["book-cover.webp", 1332, 592, 150, 178, 420],
];

for (const [file, left, top, width, height, w] of CROPS) {
  await sharp(src).extract({ left, top, width, height }).resize({ width: w, kernel: "lanczos3" }).webp({ quality: 84 }).toFile(out(file));
  console.log("wrote", file);
}
// Link preview image, 1200x630, from the hero.
await sharp(src).extract({ left: 0, top: 96, width: 785, height: 412 }).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82 }).toFile(`${root}public/og-image.jpg`);
console.log("wrote og-image.jpg");

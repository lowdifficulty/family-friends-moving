// Crops the retreat and book images out of the client mockup (design/mockup.png,
// 1536x1024). Run: npm run images
// The photos of Dr. Bokovoy (bokovoy-hero, bokovoy-portrait), retreat-circle and
// og-image.jpg were generated separately and are committed as they are; replace
// them with real photographs when the client sends them.
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const src = `${root}design/mockup.png`;
const out = (name) => `${root}public/images/${name}`;

// [file, left, top, width, height, output width]
const CROPS = [
  ["day-retreat.webp", 801, 599, 231, 150, 800],
  ["weekend-lodge.webp", 1049, 599, 223, 150, 800],
  ["book-cover.webp", 1332, 592, 150, 178, 420],
];

for (const [file, left, top, width, height, w] of CROPS) {
  await sharp(src).extract({ left, top, width, height }).resize({ width: w, kernel: "lanczos3" }).webp({ quality: 84 }).toFile(out(file));
  console.log("wrote", file);
}

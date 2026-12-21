// One-off: cut client photos (src/assets/photos) into the frames of the design (concept.md «Изображения»):
// 4:5 portraits of the troupe, 16:10 stage. No filters, only the frame. Output: src/assets/crops/*.jpg
// Run: node scripts/crop-photos.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "src/assets/photos/";
const OUT = "src/assets/crops/";
mkdirSync(OUT, { recursive: true });

// name: [source file, ratio w/h, horizontal centre 0..1, vertical centre 0..1]
const jobs = {
  "mavka-lukash": ["IMG_5497-1.jpg", 4 / 5, 0.47, 0.5],
  "mikki-minni": ["IMG_5499-1-2048x1639.jpeg", 4 / 5, 0.74, 0.5],
  "sonik-emi": ["IMG_5501-1.jpg", 4 / 5, 0.46, 0.5],
  "bamblbi-optimus": ["photo_2024-04-19_22-41-38.jpg", 4 / 5, 0.44, 0.5],
  "barbi-ken": ["IMG_5496-1.jpg", 4 / 5, 0.5, 0.5],
  "yedynorizhky": ["IMG_5504-1-2048x1638.jpeg", 4 / 5, 0.5, 0.5],
  "supermen": ["IMG_5498-1.jpg", 4 / 5, 0.53, 0.5],
  "shkola": ["photo_2024-04-19_22-41-37.jpg", 4 / 5, 0.6, 0.5],
  "pidlitky": ["photo_2024-04-19_22-41-39.jpg", 4 / 5, 0.5, 0.5],
  "doroslym-kvest": ["photo_2024-04-19_22-41-40.jpg", 4 / 5, 0.5, 0.5],
  "novyi-rik": ["photo_2024-04-19_22-41-36.jpg", 16 / 10, 0.5, 0.55],
  "paperove-shou": ["show.jpg", 5 / 4, 0.5, 0.5],
};

for (const [name, [file, ratio, cx, cy]] of Object.entries(jobs)) {
  const img = sharp(SRC + file);
  const { width: w = 0, height: h = 0 } = await img.metadata();
  let cw = w, ch = Math.round(w / ratio);
  if (ch > h) { ch = h; cw = Math.round(h * ratio); }
  const left = Math.min(Math.max(Math.round(w * cx - cw / 2), 0), w - cw);
  const top = Math.min(Math.max(Math.round(h * cy - ch / 2), 0), h - ch);
  const maxW = ratio < 1 ? 1024 : 1600;
  await sharp(SRC + file)
    .extract({ left, top, width: cw, height: ch })
    .resize({ width: Math.min(cw, maxW), withoutEnlargement: true })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(`${OUT}${name}.jpg`);
  console.log(name, cw, ch);
}

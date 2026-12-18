import sharp from "sharp";

const HERO = {
  "modern-wood-trim-sofa.jpg": "living",
  "channel-tufted-bed.jpg": "bedroom",
  "oval-dining-set.jpg": "dining",
};

for (const [file, folder] of Object.entries(HERO)) {
  await sharp(`images-backup/${folder}/${file}`)
    .rotate()
    .resize({ width: 1920, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(`public/images/hero/${file}`);
  console.log("Done:", file);
}
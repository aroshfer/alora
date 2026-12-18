import { cp, mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "public/images/products";
const BACKUP = "images-backup";
const W = 1000;
const H = 750;
const MAX_CUT = 0.25; // never crop away more than 25% of a photo
const DARK = 45; // 0-255, pixels below this count as black
const COVERAGE = 0.9; // share of black pixels that makes a line a black bar

const scriptTime = (await stat(new URL(import.meta.url))).mtimeMs;

// true when the output already exists and is newer than both the original and this script
const isDone = async (input, output) => {
  try {
    const [i, o] = await Promise.all([stat(input), stat(output)]);
    return o.mtimeMs > i.mtimeMs && o.mtimeMs > scriptTime;
  } catch {
    return false;
  }
};

// finds the area left after removing black bars from all four edges
function contentBox(data, width, height) {
  const isDark = (x, y) => data[y * width + x] < DARK;
  const darkLine = (length, at) => {
    let dark = 0;
    for (let i = 0; i < length; i++) if (at(i)) dark++;
    return dark / length >= COVERAGE;
  };

  let top = 0;
  let bottom = height - 1;
  let left = 0;
  let right = width - 1;

  while (top < bottom && darkLine(width, (x) => isDark(x, top))) top++;
  while (bottom > top && darkLine(width, (x) => isDark(x, bottom))) bottom--;
  const rows = bottom - top + 1;
  while (left < right && darkLine(rows, (y) => isDark(left, top + y))) left++;
  while (right > left && darkLine(rows, (y) => isDark(right, top + y))) right--;

  // shave the soft edge JPEG leaves beside a removed bar
  if (top > 0) top += 3;
  if (bottom < height - 1) bottom -= 3;
  if (left > 0) left += 3;
  if (right < width - 1) right -= 3;

  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

await cp(SRC, BACKUP, { recursive: true, force: false });

const files = await readdir(BACKUP, { recursive: true });
let done = 0;

for (const file of files.filter((f) => /\.jpe?g$/i.test(f))) {
  const input = path.join(BACKUP, file);
  const output = path.join(SRC, file);
  if (await isDone(input, output)) continue;

  const source = await sharp(input).rotate().toBuffer();
  const raw = await sharp(source).greyscale().raw().toBuffer({ resolveWithObject: true });
  let box = contentBox(raw.data, raw.info.width, raw.info.height);

  // a mostly dark photo is left as it is
  if (box.width < raw.info.width * 0.3 || box.height < raw.info.height * 0.3) {
    box = { left: 0, top: 0, width: raw.info.width, height: raw.info.height };
    console.log("Check by hand:", file);
  }

  const data = await sharp(source).extract(box).toBuffer();
  const ratio = box.width / box.height;
  const cut = 1 - Math.min(ratio, W / H) / Math.max(ratio, W / H);
  let image;

  if (cut <= MAX_CUT) {
    // close to 4:3, so crop around the main subject
    image = sharp(data).resize(W, H, { fit: "cover", position: sharp.strategy.attention });
  } else {
    // very tall or wide: keep the whole piece on a blurred backdrop
    const back = await sharp(data).resize(W, H, { fit: "cover" }).blur(30).toBuffer();
    const front = await sharp(data).resize(W, H, { fit: "inside" }).toBuffer();
    image = sharp(back).composite([{ input: front }]);
  }

  await mkdir(path.dirname(output), { recursive: true });
  await image.jpeg({ quality: 80, mozjpeg: true }).toFile(output);
  done++;
}

console.log(`Done. ${done} photo(s) processed. Originals are in images-backup/`);
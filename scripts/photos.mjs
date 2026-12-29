/**
 * Runs after `next build`. A static site has no image server, so this writes
 * the WebP sizes that the pages ask for and removes the full-size originals.
 */
import { readFile, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const out = "out";
const files = await readdir(out, { recursive: true });
const pages = files.filter((file) => /\.(html|js|txt)$/.test(file));
const wanted = new Set();

for (const page of pages) {
  const text = await readFile(path.join(out, page), "utf8");
  for (const [url] of text.matchAll(/\/_next\/static\/media\/[\w.~-]+-\d+\.webp/g)) wanted.add(url);
}

// Gallery photographs are rendered in the browser as well, so every photograph gets every size.
const widths = [...new Set([...wanted].map((url) => Number(url.match(/-(\d+)\.webp$/)[1])))];
const media = path.join(out, "_next/static/media");
// The social image is served as it is, from its own address.
const originals = (await readdir(media)).filter(
  (file) => file.endsWith(".jpg") && !file.startsWith("opengraph-image"),
);
if (!widths.length || !originals.length) throw new Error("No photographs found in the build");

await Promise.all(
  originals.map(async (file) => {
    const source = path.join(media, file);
    for (const width of widths) {
      await sharp(source)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 76, effort: 5 })
        .toFile(source.replace(/\.jpg$/, `-${width}.webp`));
    }
    await rm(source);
  }),
);

const missing = [];
const written = new Set(await readdir(media));
for (const url of wanted) if (!written.has(path.basename(url))) missing.push(url);
if (missing.length) throw new Error(`Pages refer to missing photographs:\n${missing.join("\n")}`);
console.log(`Wrote ${originals.length} photographs at ${widths.length} sizes`);

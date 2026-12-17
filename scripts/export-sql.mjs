import { readFile, writeFile } from "node:fs/promises";

const { categories, products } = JSON.parse(await readFile("src/data/catalog.json", "utf8"));
const q = (v) => (v == null ? "null" : `'${String(v).replace(/'/g, "''")}'`);

const cats = categories.map(
  (c, i) => `(${q(c.id)}, ${q(c.name)}, array[${c.sub.map(q).join(", ")}]::text[], ${i})`
);
const items = products.map(
  (p) => `(${p.id}, ${q(p.name)}, ${q(p.cat)}, ${q(p.tag)}, ${q(p.image)}, ${q(p.description)})`
);

await writeFile(
  "seed.sql",
  `insert into categories (id, name, sub, position) values\n${cats.join(",\n")};\n\n` +
    `insert into products (id, name, cat, tag, image, description) values\n${items.join(",\n")};\n`
);
console.log("Created seed.sql");

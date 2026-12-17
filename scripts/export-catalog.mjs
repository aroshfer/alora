import { writeFile } from "node:fs/promises";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
const { PRODUCTS } = await server.ssrLoadModule("/src/data/products.ts");
const { CATEGORIES } = await server.ssrLoadModule("/src/data/categories.ts");

const catalog = {
  categories: CATEGORIES.map(({ id, name, sub }) => ({ id, name, sub })),
  products: PRODUCTS.map(({ id, name, cat, tag, image, description }) => ({ id, name, cat, tag, image, description })),
};

await writeFile("src/data/catalog.json", JSON.stringify(catalog, null, 2));
await server.close();
console.log("Created src/data/catalog.json");
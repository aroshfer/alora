import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { PRODUCTS, toProducts } from "./data/products";
import { CATEGORIES, toCategories } from "./data/categories";

const SB_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SB_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

const fetchRows = async (table: string, order: string) => {
  const res = await fetch(`${SB_URL}/rest/v1/${table}?select=*&order=${order}`, {
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(table);
  return res.json();
};

async function loadCatalog() {
  try {
    const [cats, items] = await Promise.all([fetchRows("categories", "position"), fetchRows("products", "id")]);
    if (!Array.isArray(cats) || !Array.isArray(items) || !cats.length || !items.length) return;
    CATEGORIES.splice(
      0,
      CATEGORIES.length,
      ...toCategories(cats.map((c) => ({ id: c.id, name: c.name, sub: c.sub ?? [] })))
    );
    PRODUCTS.splice(
      0,
      PRODUCTS.length,
      ...toProducts(
        items.map((p) => ({
          id: p.id,
          name: p.name,
          cat: p.cat,
          tag: p.tag,
          image: p.image ?? undefined,
          description: p.description ?? undefined,
        }))
      )
    );
  } catch {
    // use the catalog bundled with the site
  }
}

(async () => {
  await loadCatalog();
  const { default: App } = await import("./App");
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
})();
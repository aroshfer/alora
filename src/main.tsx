import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { PRODUCTS, toProducts } from "./data/products";
import { CATEGORIES, toCategories } from "./data/categories";

type Row = Record<string, any>;
type Catalog = { cats: Row[]; items: Row[] };

const SB_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SB_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
const CACHE_KEY = "rio-catalog";

const fetchRows = async (table: string, order: string): Promise<Row[]> => {
  const res = await fetch(`${SB_URL}/rest/v1/${table}?select=*&order=${order}`, {
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` },
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) throw new Error(table);
  return res.json();
};

async function fetchCatalog(): Promise<Catalog | null> {
  try {
    const [cats, items] = await Promise.all([fetchRows("categories", "position"), fetchRows("products", "id")]);
    if (!Array.isArray(cats) || !Array.isArray(items) || !cats.length || !items.length) return null;
    return { cats, items };
  } catch {
    return null;
  }
}

const readCache = (): Catalog | null => {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) ?? "null");
  } catch {
    return null;
  }
};

const saveCache = (data: Catalog) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // storage unavailable
  }
};

const apply = ({ cats, items }: Catalog) => {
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
};

(async () => {
  const cached = readCache();
  const fresh = fetchCatalog();

  if (cached) {
    apply(cached);
  } else {
    const data = await fresh;
    if (data) {
      apply(data);
      saveCache(data);
    }
  }

  const { default: App } = await import("./App");
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );

  if (cached) {
    fresh.then((data) => {
      if (data && JSON.stringify(data) !== JSON.stringify(cached)) {
        saveCache(data);
        location.reload();
      }
    });
  }
})();
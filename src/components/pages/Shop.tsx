import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../ProductCard";
import { PRODUCTS } from "../../data/products";
import { CATEGORIES } from "../../data/categories";
import { useAppContext } from "../../context/AppContext";

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const { wishlist, toggleWish } = useAppContext();
  const query = (params.get("search") ?? "").trim();
  const cat = params.get("cat") ?? "";
  const sort = params.get("sort") ?? "";

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const products = useMemo(() => {
    const q = query.toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const category = CATEGORIES.find((c) => c.id === p.cat)?.name ?? "";
      return (!cat || p.cat === cat) && `${p.name} ${category}`.toLowerCase().includes(q);
    });
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [query, cat, sort]);

  return (
    <section className="section wrap">
      <div className="section-head">
        <div>
          <span className="eyebrow">{query ? `Results for "${query}"` : "Every Product"}</span>
          <h2>Shop All ({products.length})</h2>
        </div>
        <select className="sort" value={sort} onChange={(e) => setParam("sort", e.target.value)} aria-label="Sort products">
          <option value="">Featured</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      <div className="chips">
        {[{ id: "", name: "All" }, ...CATEGORIES].map((c) => (
          <button key={c.id} className={`chip${cat === c.id ? " active" : ""}`} onClick={() => setParam("cat", c.id)}>
            {c.name}
          </button>
        ))}
      </div>

      {products.length ? (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} wishlist={wishlist} toggleWish={toggleWish} />
          ))}
        </div>
      ) : (
        <p>No products match. Try another search or category.</p>
      )}
    </section>
  );
}
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";
import "./Admin.css";

type Cat = { id: string; name: string; sub: string[] };
type Item = { id: number; name: string; cat: string; tag: string | null; image?: string; description?: string };
type Catalog = { categories: Cat[]; products: Item[] };

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
  };

  return (
    <div className="wrap auth-page">
      <div className="form-card">
        <h2>Admin sign in</h2>
        <p className="form-sub">Rio Furniture catalog</p>
        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
          </div>
          {error && <div className="form-error">{error}</div>}
          <button className="btn btn-primary" type="submit" style={{ width: "100%", justifyContent: "center" }}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

function Editor() {
  const [data, setData] = useState<Catalog | null>(null);
  const [orig, setOrig] = useState<{ cats: string[]; items: number[] }>({ cats: [], items: [] });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    Promise.all([
      supabase.from("categories").select("*").order("position"),
      supabase.from("products").select("*").order("id"),
    ]).then(([c, p]) => {
      if (c.error || p.error) return setStatus(`Load failed: ${(c.error ?? p.error)!.message}`);
      const categories: Cat[] = (c.data ?? []).map((r) => ({ id: r.id, name: r.name, sub: r.sub ?? [] }));
      const products: Item[] = (p.data ?? []).map((r) => ({
        id: r.id,
        name: r.name,
        cat: r.cat,
        tag: r.tag,
        image: r.image ?? undefined,
        description: r.description ?? undefined,
      }));
      setData({ categories, products });
      setOrig({ cats: categories.map((x) => x.id), items: products.map((x) => x.id) });
      setStatus("");
    });
  }, []);

  if (!data) {
    return (
      <section className="wrap admin">
        <p>{status}</p>
      </section>
    );
  }

  const change = (next: Partial<Catalog>) => {
    setData({ ...data, ...next });
    setStatus("Unsaved changes");
  };

  const editCat = (id: string, patch: Partial<Cat>) =>
    change({ categories: data.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)) });

  const editItem = (id: number, patch: Partial<Item>) =>
    change({ products: data.products.map((p) => (p.id === id ? { ...p, ...patch } : p)) });

  const addCat = () => {
    const name = prompt("New category name")?.trim();
    if (!name) return;
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!id || data.categories.some((c) => c.id === id)) return alert("Use a different name.");
    change({ categories: [...data.categories, { id, name, sub: [] }] });
  };

  const deleteCat = (c: Cat) => {
    if (data.products.some((p) => p.cat === c.id)) return alert("Move or delete its products first.");
    if (confirm(`Delete ${c.name}?`)) change({ categories: data.categories.filter((x) => x.id !== c.id) });
  };

  const addItem = () => {
    const id = Math.max(0, ...data.products.map((p) => p.id), ...orig.items) + 1;
    setSearch("");
    change({ products: [...data.products, { id, name: "New product", cat: data.categories[0]?.id ?? "", tag: "new" }] });
  };

  const deleteItem = (p: Item) => {
    if (confirm(`Delete ${p.name}?`)) change({ products: data.products.filter((x) => x.id !== p.id) });
  };

  const save = async () => {
    setStatus("Saving...");
    const cats = data.categories.map((c, i) => ({
      id: c.id,
      name: c.name.trim(),
      sub: c.sub.map((s) => s.trim()).filter(Boolean),
      position: i,
    }));
    const items = data.products.map((p) => ({
      id: p.id,
      name: p.name.trim(),
      cat: p.cat,
      tag: p.tag,
      image: p.image?.trim() || null,
      description: p.description?.trim() || null,
    }));
    const keepCats = cats.map((c) => c.id);
    const keepItems = items.map((p) => p.id);
    const goneCats = orig.cats.filter((id) => !keepCats.includes(id));
    const goneItems = orig.items.filter((id) => !keepItems.includes(id));

    let err: { message: string } | null = (await supabase.from("categories").upsert(cats)).error;
    if (!err) err = (await supabase.from("products").upsert(items)).error;
    if (!err && goneItems.length) err = (await supabase.from("products").delete().in("id", goneItems)).error;
    if (!err && goneCats.length) err = (await supabase.from("categories").delete().in("id", goneCats)).error;

    if (err) return setStatus(`Save failed: ${err.message}`);
    setOrig({ cats: keepCats, items: keepItems });
    setStatus("Saved");
  };

  const shown = data.products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())).reverse();

  return (
    <section className="wrap admin">
      <div className="admin-bar">
        <h1>Admin</h1>
        <span>{status}</span>
        <button className="chip" onClick={() => supabase.auth.signOut()}>Sign out</button>
        <button className="btn btn-primary" onClick={save}>Save</button>
      </div>

      <h2>Categories</h2>
      <button className="chip" onClick={addCat}>+ Add category</button>
      {data.categories.map((c) => (
        <div className="admin-row cats" key={c.id}>
          <input aria-label="Category name" value={c.name} onChange={(e) => editCat(c.id, { name: e.target.value })} />
          <input aria-label="Subcategories" placeholder="Subcategories, comma separated" value={c.sub.join(",")} onChange={(e) => editCat(c.id, { sub: e.target.value.split(",") })} />
          <button className="chip" onClick={() => deleteCat(c)}>Delete</button>
        </div>
      ))}

      <h2>Products ({data.products.length})</h2>
      <button className="chip" onClick={addItem}>+ Add product</button>
      <input className="admin-search" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} />
      {shown.map((p) => (
        <div className="admin-row items" key={p.id}>
          <input aria-label="Name" value={p.name} onChange={(e) => editItem(p.id, { name: e.target.value })} />
          <select aria-label="Category" value={p.cat} onChange={(e) => editItem(p.id, { cat: e.target.value })}>
            {data.categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <select aria-label="Tag" value={p.tag ?? ""} onChange={(e) => editItem(p.id, { tag: e.target.value || null })}>
            <option value="">No tag</option>
            <option value="new">New</option>
            <option value="bestseller">Bestseller</option>
            <option value="custom">Made to order</option>
          </select>
          <input aria-label="Image" placeholder="/images/products/folder/file.jpg" value={p.image ?? ""} onChange={(e) => editItem(p.id, { image: e.target.value })} />
          <button className="chip" onClick={() => deleteItem(p)}>Delete</button>
          <textarea aria-label="Description" placeholder="Description" value={p.description ?? ""} onChange={(e) => editItem(p.id, { description: e.target.value })} />
        </div>
      ))}
    </section>
  );
}

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!ready) return null;
  return session ? <Editor /> : <Login />;
}
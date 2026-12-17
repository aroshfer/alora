import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/categories";
import { PRODUCTS } from "../data/products";

const TILES = CATEGORIES.map((c) => ({
  ...c,
  image: PRODUCTS.find((p) => p.cat === c.id && p.image)?.image?.replace("w=1000&h=750", "w=400&h=300"),
}));

export default function CategoryGrid() {
  return (
    <section className="section wrap">
      <div className="section-head">
        <div>
          <span className="eyebrow">Browse</span>
          <h2>Shop by Category</h2>
        </div>
      </div>
      <div className="cat-grid">
        {TILES.map(({ id, name, image, icon: Icon }) => (
          <Link to={`/category/${id}`} className="cat-tile" key={id}>
            <div className="cat-img">
              {image ? <img src={image} alt="" loading="lazy" decoding="async" /> : <Icon size={32} />}
            </div>
            {name}
          </Link>
        ))}
      </div>
    </section>
  );
}
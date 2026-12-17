import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "../types";
import ProductCard from "./ProductCard";

interface ProductSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  products: Product[];
  layout: "row" | "grid";
  wishlist: number[];
  toggleWish: (id: number) => void;
  showViewAll?: boolean;
  emptyMessage?: string;
}

export default function ProductSection({
  id,
  eyebrow,
  title,
  products,
  layout,
  wishlist,
  toggleWish,
  showViewAll = true,
  emptyMessage,
}: ProductSectionProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    rowRef.current?.scrollBy({ left: dir * 260, behavior: "smooth" });
  };

  return (
    <section className="section wrap" id={id}>
      <div className="section-head">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        {showViewAll && (
          <Link className="view-all" to="/shop">
            View all
          </Link>
        )}
      </div>

      {products.length === 0 && emptyMessage ? (
        <p style={{ color: "#8a8375" }}>{emptyMessage}</p>
      ) : layout === "row" ? (
        <div className="scroll-row-wrap">
          {products.length > 4 && (
            <button className="scroll-arrow left" onClick={() => scrollByCard(-1)} aria-label="Scroll left">
              <ChevronLeft size={18} />
            </button>
          )}
          <div className="scroll-row" ref={rowRef}>
            {products.map((p) => (
              <div key={p.id} style={{ flex: "0 0 240px" }}>
                <ProductCard product={p} wishlist={wishlist} toggleWish={toggleWish} />
              </div>
            ))}
          </div>
          {products.length > 4 && (
            <button className="scroll-arrow right" onClick={() => scrollByCard(1)} aria-label="Scroll right">
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      ) : (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} wishlist={wishlist} toggleWish={toggleWish} />
          ))}
        </div>
      )}
    </section>
  );
}

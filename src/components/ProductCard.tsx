import { Link } from "react-router-dom";
import { Heart, Phone } from "lucide-react";
import type { Product } from "../types";
import { CATEGORIES } from "../data/categories";
import { waLink, telLink } from "../utils/contact";
import { tagLabel } from "../utils/tags";
import WhatsAppIcon from "./WhatsAppIcon";

interface ProductCardProps {
  product: Product;
  wishlist: number[];
  toggleWish: (id: number) => void;
}

export default function ProductCard({ product, wishlist, toggleWish }: ProductCardProps) {
  const Icon = product.icon;
  const isWished = wishlist.includes(product.id);
  const categoryName = CATEGORIES.find((c) => c.id === product.cat)?.name;
  const enquiryMessage = product.soldOut
    ? `Hi, I'm interested in the ${product.name}. Is it back in stock?`
    : `Hi, I'm interested in the ${product.name}.`;

  return (
    <div className="card">
      <Link to={`/product/${product.id}`} className="card-media-link" aria-label={product.name}>
        <div className="card-media">
          {product.tag && !product.soldOut && (
            <span className={`badge ${product.tag}`}>{tagLabel(product.tag)}</span>
          )}
          {product.soldOut && <span className="badge soldout">Sold out</span>}
          <button
            className="wish-btn"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWish(product.id);
            }}
            aria-label="Toggle wishlist"
          >
            <Heart fill={isWished ? "#C97A44" : "none"} />
          </button>
          {product.image ? (
            <img className="prod-photo" src={product.image} alt={product.name} loading="lazy" />
          ) : (
            <Icon className="prod-icon" />
          )}
        </div>
      </Link>
      <div className="card-body">
        <span className="card-cat">{categoryName}</span>
        <Link to={`/product/${product.id}`} className="card-name-link">
          <div className="card-name">{product.name}</div>
        </Link>
        <div className="contact-row">
          <a className="add-btn" href={waLink(enquiryMessage)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={14} /> {product.soldOut ? "Ask Availability" : "Enquire"}
          </a>
          <a className="call-btn" href={telLink()} aria-label="Call us">
            <Phone size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, ChevronRight, Truck, ShieldCheck, Phone } from "lucide-react";
import { PRODUCTS } from "../../data/products";
import { CATEGORIES, CATEGORY_GALLERY } from "../../data/categories";
import { waLink, telLink } from "../../utils/contact";
import { tagLabel } from "../../utils/tags";
import { useAppContext } from "../../context/AppContext";
import WhatsAppIcon from "../WhatsAppIcon";
import ProductSection from "../ProductSection";
import NotFound from "./NotFound";

const large = (url: string) => url.replace("w=1000&h=750", "w=1600&h=1200");

export default function ProductDetail() {
  const { productId } = useParams();
  const { wishlist, toggleWish } = useAppContext();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [productId]);

  const product = PRODUCTS.find((p) => p.id === Number(productId));
  if (!product) return <NotFound />;

  const Icon = product.icon;
  const category = CATEGORIES.find((c) => c.id === product.cat);
  const isWished = wishlist.includes(product.id);
  const gallery = [product.image, ...(CATEGORY_GALLERY[product.cat] ?? [])].filter(
    (url, i, arr): url is string => Boolean(url) && arr.indexOf(url) === i
  );
  const related = PRODUCTS.filter((p) => p.cat === product.cat && p.id !== product.id).slice(0, 4);
  const material = product.name.includes("Teak")
    ? "solid teak"
    : product.name.includes("Mahogany")
    ? "rich mahogany"
    : "quality hardwood";
  const description =
    product.description ??
    `Crafted from ${material}, the ${product.name.toLowerCase()} brings lasting quality to your ${category?.name.toLowerCase()}. Every piece is inspected before it leaves our workshop and delivered islandwide, ready to fit straight into your home.`;
  const enquiryMessage = product.soldOut
    ? `Hi, I'm interested in the ${product.name}. Is it back in stock?`
    : `Hi, I'm interested in the ${product.name}.`;

  return (
    <>
      <div className="wrap" style={{ paddingTop: 20 }}>
        <div className="crumb">
          <Link to="/">Home</Link>
          <ChevronRight size={13} />
          <Link to={`/category/${product.cat}`}>{category?.name}</Link>
          <ChevronRight size={13} />
          <span>{product.name}</span>
        </div>

        <div className="pd-layout">
          <div>
            <div className="pd-media">
              {product.tag && !product.soldOut && (
                <span className={`badge ${product.tag}`}>{tagLabel(product.tag)}</span>
              )}
              {product.soldOut && <span className="badge soldout">Sold out</span>}
              {gallery.length > 0 ? (
                <img src={large(gallery[activeImage] ?? gallery[0])} alt={product.name} />
              ) : (
                <Icon className="prod-icon" />
              )}
            </div>
            {gallery.length > 1 && (
              <div className="pd-thumbs">
                {gallery.map((url, i) => (
                  <button
                    key={url}
                    className={`pd-thumb${i === activeImage ? " active" : ""}`}
                    onClick={() => setActiveImage(i)}
                    aria-label={`Show image ${i + 1}`}
                  >
                    <img src={url} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pd-info">
            <span className="card-cat">{category?.name}</span>
            <h1 className="pd-title">{product.name}</h1>
            <p className="pd-desc">{description}</p>

            <div style={{ display: "flex", gap: 12 }}>
              <a className="add-btn" href={waLink(enquiryMessage)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={15} /> {product.soldOut ? "Ask About Availability" : "Enquire on WhatsApp"}
              </a>
              <a className="call-btn pd-call" href={telLink()} aria-label="Call us">
                <Phone size={18} />
              </a>
              <button className="wish-btn pd-wish" onClick={() => toggleWish(product.id)} aria-label="Toggle wishlist">
                <Heart fill={isWished ? "#C97A44" : "none"} />
              </button>
            </div>

            <div className="pd-trust">
              <span><Truck size={14} /> Islandwide delivery and assembly</span>
              <span><ShieldCheck size={14} /> Solid teak and mahogany, built to last</span>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <ProductSection
          eyebrow="You May Also Like"
          title={`More from ${category?.name}`}
          products={related}
          layout="row"
          wishlist={wishlist}
          toggleWish={toggleWish}
          showViewAll={false}
        />
      )}
    </>
  );
}
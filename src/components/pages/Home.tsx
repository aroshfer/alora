import { useEffect, useState } from "react";
import Hero from "../Hero";
import ProductSection from "../ProductSection";
import CategoryGrid from "../CategoryGrid";
import BrandStory from "../BrandStory";
import { PRODUCTS } from "../../data/products";
import { HERO_SLIDES } from "../../data/content";
import { useAppContext } from "../../context/AppContext";

const newArrivals = PRODUCTS.filter((p) => p.tag === "new");
const featured = PRODUCTS.slice(0, 8);
const bestSellers = PRODUCTS.filter((p) => p.tag === "bestseller").slice(0, 8);
const madeToOrder = PRODUCTS.filter((p) => p.tag === "custom");

export default function Home() {
  const [slide, setSlide] = useState(0);
  const { wishlist, toggleWish } = useAppContext();
  const shared = { wishlist, toggleWish };

  useEffect(() => {
    const t = setTimeout(() => setSlide((slide + 1) % HERO_SLIDES.length), 5500);
    return () => clearTimeout(t);
  }, [slide]);

  return (
    <>
      <Hero slide={slide} setSlide={setSlide} />
      <CategoryGrid />
      <ProductSection {...shared} eyebrow="Just Landed" title="New Arrivals" products={newArrivals} layout="row" />
      <ProductSection {...shared} eyebrow="Curated For You" title="Featured Products" products={featured} layout="grid" />
      <BrandStory />
      <ProductSection {...shared} eyebrow="Built To Your Space" title="Made to Order" products={madeToOrder} layout="row" showViewAll={false} />
      <ProductSection {...shared} eyebrow="Fan Favourites" title="Best Selling Items" products={bestSellers} layout="grid" />
    </>
  );
}
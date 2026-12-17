import type { HeroSlide } from "../types";
import { waLink } from "../utils/contact";

export const HERO_SLIDES: HeroSlide[] = [
  { eyebrow: "Islandwide, Handcrafted, Built to Last", title: "Furniture worth\nbuilding a home around.", sub: "Solid teak and mahogany, handcrafted with care and delivered across Sri Lanka.", cta: "Shop New Arrivals" },
  { eyebrow: "Now Restocked", title: "Fresh pieces\nback in stock.", sub: "Best-selling sofas, dining sets and beds, back on the floor for a limited run.", cta: "Explore Bestsellers" },
  { eyebrow: "Made To Order", title: "Custom pieces,\nbuilt for your home.", sub: "Tell us the size and finish you need. Our workshop builds it in solid teak or mahogany.", cta: "Enquire Now", href: waLink("Hi, I'd like to enquire about a custom furniture piece.") },
];

import { Sofa, Archive, BedDouble, UtensilsCrossed, Briefcase, TreePine, Lamp, Scissors, Flame, Wine, CookingPot, Package } from "lucide-react";
import type { Product } from "../types";
import catalog from "./catalog.json";

const ICONS: Record<string, Product["icon"]> = {
  office: Briefcase, salon: Scissors, pooja: Flame, bar: Wine, living: Sofa, decor: Lamp,
  bedroom: BedDouble, dining: UtensilsCrossed, kitchen: CookingPot, storage: Archive, outdoor: TreePine,
};

export type RawProduct = Pick<Product, "id" | "name" | "cat" | "image" | "description"> & { tag: string | null };

export const toProducts = (items: RawProduct[]): Product[] =>
  items.map((p) => ({
    ...p,
    tag: p.tag as Product["tag"],
    icon: ICONS[p.cat] ?? Package,
    theme: "sage",
    rating: 0,
    reviews: 0,
  }));

export const PRODUCTS: Product[] = toProducts(catalog.products as RawProduct[]);
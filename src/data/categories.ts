import {
  Sofa, BedDouble, UtensilsCrossed, Briefcase, TreePine, Archive, Lamp, Baby, Scissors, Flame, Wine, CookingPot, Package,
} from "lucide-react";
import type { Category } from "../types";
import catalog from "./catalog.json";

const ICONS: Record<string, Category["icon"]> = {
  living: Sofa, bedroom: BedDouble, kitchen: CookingPot, dining: UtensilsCrossed, office: Briefcase,
  outdoor: TreePine, storage: Archive, decor: Lamp, salon: Scissors, pooja: Flame, bar: Wine, kids: Baby,
};

export type RawCategory = { id: string; name: string; sub: string[] };

export const toCategories = (items: RawCategory[]): Category[] =>
  items.map((c) => ({ ...c, icon: ICONS[c.id] ?? Package }));

export const CATEGORIES: Category[] = toCategories(catalog.categories);

const img = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1000&h=750&fit=crop`;

export const CATEGORY_GALLERY: Record<string, string[]> = {
  office: [img(5824534), img(7195522)],
  salon: [img(8218487), img(7518700)],
};

export const STYLES: string[] = [
  "Modern",
  "Classic",
  "Contemporary",
  "Minimalist",
  "Traditional",
  "Rustic",
];

export const MATERIALS: string[] = [
  "Solid Teak",
  "Solid Mahogany",
  "Premium Hardwood",
  "Handcrafted Wood",
];
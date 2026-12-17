import type { LucideIcon } from "lucide-react";

export type ThemeColor = "sage" | "blush" | "peach";
export type ProductTag = "new" | "bestseller" | "custom" | null;

export interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  sub: string[];
}

export interface Product {
  id: number;
  name: string;
  cat: string;
  rating: number;
  reviews: number;
  tag?: ProductTag;
  icon: LucideIcon;
  theme: ThemeColor;
  soldOut?: boolean;
  image?: string;
  description?: string;
}

export interface HeroSlide {
  eyebrow: string;
  title: string;
  sub: string;
  cta: string;
  href?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  phone: string;
  createdAt: string;
}

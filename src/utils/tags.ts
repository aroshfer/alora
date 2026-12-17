import type { ProductTag } from "../types";

export function tagLabel(tag: ProductTag): string {
  if (tag === "new") return "New";
  if (tag === "bestseller") return "Bestseller";
  if (tag === "custom") return "Made to Order";
  return "";
}

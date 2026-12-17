import { useEffect, useState } from "react";

const KEY = "rio-wishlist";

const load = (): number[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export function useWishlist() {
  const [wishlist, setWishlist] = useState<number[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(wishlist));
    } catch {
      // storage unavailable
    }
  }, [wishlist]);

  const toggleWish = (id: number) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]));

  return { wishlist, toggleWish };
}
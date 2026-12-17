import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useWishlist } from "../hooks/useWishlist";
import { useToast } from "../hooks/useToast";

interface AppContextValue {
  wishlist: number[];
  toggleWish: (id: number) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const { wishlist, toggleWish: toggleWishBase } = useWishlist();
  const { toast, showToast } = useToast();

  const toggleWish = (id: number) => {
    const wasWished = wishlist.includes(id);
    toggleWishBase(id);
    showToast(wasWished ? "Removed from your wishlist" : "Saved to your wishlist");
  };

  const value: AppContextValue = { wishlist, toggleWish, toast, showToast };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within an AppProvider");
  return ctx;
}

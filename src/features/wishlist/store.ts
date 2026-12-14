import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../products/types";

interface WishlistState {
  items: Product[];
  toggleItem: (item: Product) => void;
  removeItem: (id: number) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],
      toggleItem: (item) =>
        set((state) => {
          const exists = state.items.some((i) => i.id === item.id);

          if (exists) {
            return { items: state.items.filter((i) => i.id !== item.id) };
          }

          return { items: [...state.items, item] };
        }),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      clearWishlist: () => set({ items: [] }),
    }),
    { name: "wishlist-storage" },
  ),
);

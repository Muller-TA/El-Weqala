import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "./types";

interface CartState {
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  increase: (id: number) => void;
  decrease: (id: number) => void;
  clearCart: () => void;

  items: CartItem[];
}
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      addItem: (item: CartItem) =>
        set((state) => {
          const exists = state.items.some((i) => i.id === item.id);
          if (exists) {
            return {
              items: state.items.map((i) =>
                i.id === item.id
                  ? {
                      ...i,
                      quantity: Math.min(i.quantity + item.quantity, i.stock),
                    }
                  : i,
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      removeItem: (id: number) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      increase: (id) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id
              ? { ...i, quantity: Math.min(i.quantity + 1, i.stock) }
              : i,
          ),
        })),
      decrease: (id) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: Math.max(i.quantity - 1, 1) } : i,
          ),
        })),
      clearCart: () => set({ items: [] }),
      items: [],
    }),
    { name: "cart-storage" },
  ),
);

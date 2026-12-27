import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartLine } from "@/features/cart/types";

type CartState = {
  items: CartLine[];
  addItem: (item: Omit<CartLine, "quantity">, quantity?: number) => void;
  removeItem: (productId: string, variantLabel?: string) => void;
  setQuantity: (productId: string, quantity: number, variantLabel?: string) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item, quantity = 1) => set((state) => {
        const existing = state.items.find((line) => line.productId === item.productId && line.variantLabel === item.variantLabel);
        if (existing) {
          return { items: state.items.map((line) => line === existing ? { ...line, quantity: line.quantity + quantity } : line) };
        }
        return { items: [...state.items, { ...item, quantity }] };
      }),
      removeItem: (productId, variantLabel) => set((state) => ({
        items: state.items.filter((line) => !(line.productId === productId && line.variantLabel === variantLabel)),
      })),
      setQuantity: (productId, quantity, variantLabel) => set((state) => ({
        items: quantity <= 0
          ? state.items.filter((line) => !(line.productId === productId && line.variantLabel === variantLabel))
          : state.items.map((line) => line.productId === productId && line.variantLabel === variantLabel ? { ...line, quantity } : line),
      })),
      clearCart: () => set({ items: [] }),
    }),
    { name: "manna-cart", storage: createJSONStorage(() => localStorage) },
  ),
);

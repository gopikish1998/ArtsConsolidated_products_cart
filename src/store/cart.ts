"use client";

import { create, type StateCreator } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
};

export type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  removeItem: (id: number) => void;
  increment: (id: number) => void;
  decrement: (id: number) => void;
  clear: () => void;
};

const creator: StateCreator<CartState> = (set, get) => ({
      items: [],
      addItem: (item: Omit<CartItem, "quantity">, qty: number = 1) => {
        const items = get().items;
        const existing = items.find((i: CartItem) => i.id === item.id);
        if (existing) {
          set({
            items: items.map((i: CartItem) =>
              i.id === item.id ? { ...i, quantity: i.quantity + qty } : i
            ),
          });
        } else {
          set({ items: [...items, { ...item, quantity: qty }] });
        }
      },
      removeItem: (id: number) =>
        set({ items: get().items.filter((i: CartItem) => i.id !== id) }),
      increment: (id: number) =>
        set({
          items: get().items.map((i: CartItem) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }),
      decrement: (id: number) =>
        set({
          items: get().items
            .map((i: CartItem) =>
              i.id === id ? { ...i, quantity: i.quantity - 1 } : i
            )
            .filter((i: CartItem) => i.quantity > 0),
        }),
      clear: () => set({ items: [] }),
});

export const useCartStore = create<CartState>()(
  persist(creator, { name: "cart-store" })
);

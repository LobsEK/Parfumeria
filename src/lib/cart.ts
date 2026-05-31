"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "./products";

interface CartItem {
  product: Product;
  qty: number;
}

interface CartStore {
  items: CartItem[];
  add: (product: Product) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  total: () => number;
  count: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      add: (product) => {
        const existing = get().items.find(i => i.product.id === product.id);
        if (existing) {
          set(s => ({ items: s.items.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i) }));
        } else {
          set(s => ({ items: [...s.items, { product, qty: 1 }] }));
        }
      },
      remove: (id) => set(s => ({ items: s.items.filter(i => i.product.id !== id) })),
      setQty: (id, qty) => {
        if (qty < 1) return get().remove(id);
        set(s => ({ items: s.items.map(i => i.product.id === id ? { ...i, qty } : i) }));
      },
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((acc, i) => acc + i.product.price * i.qty, 0),
      count: () => get().items.reduce((acc, i) => acc + i.qty, 0),
    }),
    { name: "victoria-cart" }
  )
);

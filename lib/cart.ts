"use client";
import { create } from "zustand";
import { Product } from "./types";
type CartItem = Product & { qty: number };
type CartState = { items: CartItem[]; open: boolean; add: (p: Product) => void; remove: (id: string) => void; setOpen: (open: boolean) => void; total: () => number; };
export const useCart = create<CartState>((set, get) => ({
  items: [], open: false,
  add: (p) => set(s => { const found = s.items.find(i => i.id === p.id); return { items: found ? s.items.map(i => i.id === p.id ? {...i, qty: i.qty + 1} : i) : [...s.items, {...p, qty: 1}], open: true }; }),
  remove: (id) => set(s => ({ items: s.items.filter(i => i.id !== id)})),
  setOpen: (open) => set({ open }),
  total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0)
}));

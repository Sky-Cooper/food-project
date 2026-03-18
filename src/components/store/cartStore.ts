import { create } from "zustand";
import type { Food } from "../../data/mock";

type CartItem = { food: Food; qty: number };

type CartState = {
  items: CartItem[];
  add: (food: Food, qty?: number) => void;
  remove: (foodId: string) => void;
  clear: () => void;
};

export const useCart = create<CartState>((set, get) => ({
  items: [],
  add: (food, qty = 1) => {
    const items = [...get().items];
    const idx = items.findIndex((x) => x.food.id === food.id);

    if (idx >= 0) items[idx] = { ...items[idx], qty: items[idx].qty + qty };
    else items.push({ food, qty });

    set({ items });
  },
  remove: (foodId) => {
    set({ items: get().items.filter((x) => x.food.id !== foodId) });
  },
  clear: () => set({ items: [] }),
}));

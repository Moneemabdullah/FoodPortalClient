import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Meal } from "@/types";

export interface CartItem {
  meal: Meal;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (meal: Meal, quantity?: number) => void;
  removeItem: (mealId: string) => void;
  updateQuantity: (mealId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (meal: Meal, quantity = 1) => {
        const items = get().items;
        const existingItem = items.find((item) => item.meal.id === meal.id);

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.meal.id === meal.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({ items: [...items, { meal, quantity }] });
        }
      },

      removeItem: (mealId: string) => {
        set({ items: get().items.filter((item) => item.meal.id !== mealId) });
      },

      updateQuantity: (mealId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(mealId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.meal.id === mealId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.meal.price * item.quantity,
          0
        );
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: "food-portal-cart",
    }
  )
);

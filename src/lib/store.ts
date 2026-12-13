'use client';
import { create } from 'zustand';
import { announcedPrice, findVariant } from './catalog';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import {
  addLine,
  quantityInRange,
  sanitizeCart,
  sanitizeFavorites,
  toggleFavorite,
  type CartLine,
} from './commerce';

export const STORAGE_KEY = 'dress-n-trip-shop-v1';
const safeStorage: StateStorage = {
  getItem: (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* Shopping remains usable without browser storage. */
    }
  },
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      /* Optional browser storage. */
    }
  },
};
type ShopState = {
  cart: CartLine[];
  favorites: string[];
  hydrated: boolean;
  selectionNeedsReview: boolean;
  add: (sku: string, quantity?: number) => void;
  setQuantity: (sku: string, quantity: number) => void;
  remove: (sku: string) => void;
  clear: () => void;
  favorite: (sku: string) => void;
};
export const useShop = create<ShopState>()(
  persist(
    (set) => ({
      cart: [],
      favorites: [],
      hydrated: false,
      selectionNeedsReview: false,
      add: (sku, quantity = 1) => set((s) => ({ cart: addLine(s.cart, sku, quantity) })),
      setQuantity: (sku, quantity) =>
        set((s) => ({
          cart: s.cart.map((l) =>
            l.sku === sku ? { ...l, quantity: quantityInRange(quantity) } : l,
          ),
        })),
      remove: (sku) => set((s) => ({ cart: s.cart.filter((l) => l.sku !== sku) })),
      clear: () => set({ cart: [] }),
      favorite: (sku) => set((s) => ({ favorites: toggleFavorite(s.favorites, sku) })),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => safeStorage),
      skipHydration: true,
      partialize: (state) => ({ cart: state.cart, favorites: state.favorites }),
      merge: (persisted, current) => {
        const data =
          persisted && typeof persisted === 'object' ? (persisted as Partial<ShopState>) : {};
        return {
          ...current,
          cart: sanitizeCart(data.cart),
          favorites: sanitizeFavorites(data.favorites),
          selectionNeedsReview:
            (Array.isArray(data.cart) &&
              data.cart.some(
                (line) => line && typeof line.sku === 'string' && !findVariant(line.sku),
              )) ||
            (Array.isArray(data.favorites) &&
              data.favorites.some((sku) => typeof sku === 'string' && !findVariant(sku))),
        };
      },
    },
  ),
);
type UIState = {
  cartOpen: boolean;
  message: string;
  openCart: () => void;
  closeCart: () => void;
  toast: (message: string) => void;
};
export const useUI = create<UIState>((set) => ({
  cartOpen: false,
  message: '',
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  toast: (message) => set({ message }),
}));

export async function hydrateShop() {
  try {
    await useShop.persist.rehydrate();
  } finally {
    useShop.setState({ hydrated: true });
    if (useShop.getState().selectionNeedsReview)
      useUI
        .getState()
        .toast(
          `Le produit a évolué. Vos anciennes sélections ont été retirées ; découvrez le nouveau modèle à ${announcedPrice}.`,
        );
  }
}

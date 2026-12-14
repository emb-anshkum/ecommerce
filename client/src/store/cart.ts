import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, Product } from '@/types';

interface CartStore {
  items: CartItem[];
  products: { [key: string]: Product };
  isOpen: boolean;
  hydrated: boolean;
  setHydrated: () => void;
  syncProducts: (latest: Product[]) => void;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      products: {},
      isOpen: false,
      hydrated: false,

      setHydrated: () => set({ hydrated: true }),

      syncProducts: (latest: Product[]) => {
        const byId = new Map(latest.map((p) => [p.id, p]));
        set((state) => {
          const items = state.items
            .filter((item) => byId.has(item.productId))
            .map((item) => ({
              ...item,
              quantity: Math.min(item.quantity, byId.get(item.productId)!.stock),
            }))
            .filter((item) => item.quantity > 0);
          const products = Object.fromEntries(items.map((item) => [item.productId, byId.get(item.productId)!]));
          return { items, products };
        });
      },

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      addItem: (product: Product, quantity: number) => {
        set((state) => {
          const existing = state.items.find((item) => item.productId === product.id);
          const products = { ...state.products, [product.id]: product };

          if (existing) {
            const nextQty = Math.min(existing.quantity + quantity, product.stock);
            return {
              items: state.items.map((item) =>
                item.productId === product.id ? { ...item, quantity: nextQty } : item
              ),
              products,
            };
          }

          return {
            items: [...state.items, { productId: product.id, quantity: Math.min(quantity, product.stock) }],
            products,
          };
        });
      },

      removeItem: (productId: string) => {
        set((state) => {
          const { [productId]: _removed, ...products } = state.products;
          return {
            items: state.items.filter((item) => item.productId !== productId),
            products,
          };
        });
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        const stock = get().products[productId]?.stock ?? quantity;
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId ? { ...item, quantity: Math.min(quantity, stock) } : item
          ),
        }));
      },

      clearCart: () => set({ items: [], products: {} }),

      getTotalPrice: () => {
        const { items, products } = get();
        return items.reduce((total, item) => total + (products[item.productId]?.price || 0) * item.quantity, 0);
      },

      getTotalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
    }),
    {
      name: 'verdora-cart',
      version: 2,
      migrate: () => ({ items: [], products: {} }),
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items, products: state.products }),
      skipHydration: true,
    }
  )
);

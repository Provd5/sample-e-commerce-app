import { persist } from "zustand/middleware";
import { createStore } from "zustand/vanilla";

import { deepEqual } from "@/lib/utils";
import { type Cart, type Product } from "@/types/cart";

type CartActions = {
  addToCart: (product: Product) => void;
  removeFromCart: (product: Product) => void;
  clearCart: () => void;
  editProduct: (initProduct: Product, newProduct: Product) => void;
  _setHasHydrated: (state: boolean) => void;
};

export type CartStore = Cart & {
  _hasHydrated: boolean;
} & CartActions;

const defaultInitState: Cart = {
  products: [],
  totalItems: 0,
};

export const createCartStore = (initState: Cart = defaultInitState) => {
  return createStore<CartStore>()(
    persist(
      (set) => ({
        ...initState,
        _hasHydrated: false,
        _setHasHydrated: (state: boolean) => {
          set({
            _hasHydrated: state,
          });
        },

        addToCart: (productToAdd) =>
          set((state) => {
            const existingIndex = state.products.findIndex((product) => {
              return (
                product.item.id === productToAdd.item.id &&
                deepEqual(product.selectedVariant, productToAdd.selectedVariant)
              );
            });

            let updatedProducts = [...state.products];
            if (existingIndex === -1) {
              // Add new item to cart
              updatedProducts = [productToAdd, ...updatedProducts];
            } else {
              // Item already in cart - increase quantity
              updatedProducts[existingIndex].quantity += 1;
            }

            const totalItems = updatedProducts.reduce(
              (sum, item) => sum + item.quantity,
              0,
            );

            return { products: updatedProducts, totalItems };
          }),

        removeFromCart: (productToRemove) =>
          set((state) => {
            const existingIndex = state.products.findIndex(
              (product) =>
                product.item.id === productToRemove.item.id &&
                deepEqual(
                  product.selectedVariant,
                  productToRemove.selectedVariant,
                ),
            );

            if (existingIndex === -1) return state;

            const updatedProducts = [...state.products];
            // More than one item in cart - decrease quantity
            if (updatedProducts[existingIndex].quantity > 1) {
              updatedProducts[existingIndex].quantity -= 1;
            } else {
              // Remove item
              updatedProducts.splice(existingIndex, 1);
            }

            const totalItems = updatedProducts.reduce(
              (sum, item) => sum + item.quantity,
              0,
            );

            return { products: updatedProducts, totalItems };
          }),

        clearCart: () => set({ products: [], totalItems: 0 }),

        editProduct: (initProduct, newProduct) =>
          set((state) => {
            let updatedProducts = [
              ...state.products.filter(
                (product) =>
                  !(
                    product.item.id === initProduct.item.id &&
                    deepEqual(
                      product.selectedVariant,
                      initProduct.selectedVariant,
                    )
                  ),
              ),
            ];

            const existingIndex = updatedProducts.findIndex((product) => {
              return (
                product.item.id === newProduct.item.id &&
                deepEqual(product.selectedVariant, newProduct.selectedVariant)
              );
            });
            if (existingIndex === -1) {
              // Save new item to cart
              updatedProducts = [newProduct, ...updatedProducts];
            } else {
              // Same product as edited is already in cart - increase quantity
              updatedProducts[existingIndex].quantity += newProduct.quantity;
            }

            const totalItems = updatedProducts.reduce(
              (sum, item) => sum + item.quantity,
              0,
            );

            return { products: updatedProducts, totalItems };
          }),
      }),
      {
        name: "cart",
        onRehydrateStorage: (state) => {
          return () => state._setHasHydrated(true);
        },
      },
    ),
  );
};

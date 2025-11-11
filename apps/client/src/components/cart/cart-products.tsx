"use client";

import { Loader2, ShoppingBag, ShoppingCart } from "lucide-react";
import Link from "next/link";
import type { FC } from "react";

import { usePrefetchCartProducts } from "@/hooks/use-prefetchCartProducts";
import { useCartStore } from "@/stores/cart/cart-provider";

import { Button } from "../ui/button";
import { CartProduct } from "./cart-product";

export const CartProducts: FC = () => {
  const { removeFromCart, products, _hasHydrated } = useCartStore(
    (state) => state,
  );
  usePrefetchCartProducts(products);

  return (
    <>
      <div className="bg-card h-fit w-full border p-1 lg:w-7/12 lg:rounded-2xl">
        {products.length ? (
          products.map((product) => (
            <CartProduct
              key={`${product.item.id}-${product.selectedVariant.size}-${product.selectedVariant.frame}-${product.selectedVariant.style}`}
              product={product}
              onRemove={() => removeFromCart(product)}
              isEditable
            />
          ))
        ) : (
          <div className="text-muted-foreground flex h-full min-h-60 items-center justify-center gap-1 py-3">
            {_hasHydrated ? (
              <>
                <div className="flex flex-col items-center gap-6">
                  <div className="flex items-center gap-1">
                    <ShoppingBag className="size-4" />
                    <p>Your cart is empty!</p>
                  </div>
                  <Button asChild>
                    <Link href="/">
                      <ShoppingCart className="size-4" />
                      Go shopping
                    </Link>
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Loader2 className="size-4 animate-spin" />
                <p>Loading your cart...</p>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
};

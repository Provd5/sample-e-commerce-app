"use client";

import { Loader2, ShoppingBag, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { Activity, type FC, useState } from "react";

import { usePrefetchCartProducts } from "@/hooks/use-prefetchCartProducts";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cart/cart-provider";

import { CartProduct } from "../cart/cart-product";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../ui/hover-card";
import { Separator } from "../ui/separator";

export const NavbarShoppingCart: FC = () => {
  const [isHoverCardOpen, setIsHoverCardOpen] = useState(false);
  const { removeFromCart, products, totalItems, _hasHydrated } = useCartStore(
    (state) => state,
  );
  usePrefetchCartProducts(products);

  return (
    <>
      <HoverCard
        onOpenChange={() => setIsHoverCardOpen(!isHoverCardOpen)}
        open={isHoverCardOpen}
        openDelay={100}
      >
        <HoverCardTrigger asChild>
          <Button
            size={"icon"}
            variant={"outline"}
            className="relative rounded-full"
          >
            <ShoppingBasket />

            {totalItems > 0 && (
              <Badge className="absolute -top-1 -right-1 size-4">
                {totalItems}
              </Badge>
            )}
          </Button>
        </HoverCardTrigger>
        <Activity mode={isHoverCardOpen ? "visible" : "hidden"}>
          <HoverCardContent
            className={cn(
              totalItems > 0
                ? "w-screen max-w-lg xl:w-md"
                : "w-screen max-w-xs",
            )}
          >
            <h1 className="text-bold flex items-center justify-center gap-2">
              <ShoppingBasket className="size-4" />
              Shopping cart
            </h1>
            <Separator className="my-3" />
            {totalItems > 0 ? (
              <>
                <div className="flex max-h-[calc(100vh-144px-var(--navbar-height))] min-h-32 flex-col overflow-y-auto xl:max-h-[calc(70vh-144px-var(--navbar-height))]">
                  {products.map((product) => (
                    <CartProduct
                      key={`${product.item.id}-${product.selectedVariant.frame}-${product.selectedVariant.size}-${product.selectedVariant.style}`}
                      product={product}
                      onRemove={() => removeFromCart(product)}
                    />
                  ))}
                </div>
                <Separator className="my-3" />
                <Button asChild className="w-full">
                  <Link href={"/cart"}>Go to cart</Link>
                </Button>
              </>
            ) : (
              <div className="text-muted-foreground flex flex-col items-center gap-1 py-6">
                {_hasHydrated ? (
                  <>
                    <ShoppingBag className="size-4" />
                    <p>Your cart is empty!</p>
                  </>
                ) : (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <p>Loading your cart...</p>
                  </>
                )}
              </div>
            )}
          </HoverCardContent>
        </Activity>
      </HoverCard>
    </>
  );
};

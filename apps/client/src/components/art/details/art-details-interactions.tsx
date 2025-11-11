"use client";

import { CheckCircle, ShoppingCart } from "lucide-react";
import { type FC } from "react";

import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAddToCart } from "@/hooks/use-addToCart";
import { useChangeArtVariant } from "@/hooks/use-changeArtVariant";
import { cn } from "@/lib/utils";
import { type ArtWithPrice } from "@/types/art";

import { ArtDetailsFrameSelector } from "./art-details-frameSelector";
import { ArtDetailsSizeSelector } from "./art-details-sizeSelector";
import { ArtDetailsStyleSelector } from "./art-details-styleSelector";

interface ArtDetailsInteractionsProps {
  art: ArtWithPrice;
}

export const ArtDetailsInteractions: FC<ArtDetailsInteractionsProps> = ({
  art,
}) => {
  const { handleAddToCart, isSuccess } = useAddToCart();
  const {
    handleChangeVariant,
    price: { priceString },
    selectedVariant,
    status,
    variants,
  } = useChangeArtVariant(art);
  const isDisabled =
    !status.isAvailable || status.isLoading || status.isFetching;

  return (
    <>
      <CardContent>
        <div className="flex flex-col gap-6">
          <ArtDetailsStyleSelector
            styles={variants.styles}
            variant={selectedVariant.style}
            onChange={(v) => handleChangeVariant("style", v)}
          />
          <ArtDetailsSizeSelector
            sizes={variants.sizes}
            variant={selectedVariant.size}
            onChange={(v) => handleChangeVariant("size", v)}
          />
          <ArtDetailsFrameSelector
            frames={variants.frames}
            variant={selectedVariant.frame}
            onChange={(v) => handleChangeVariant("frame", v)}
          />
        </div>
      </CardContent>
      <CardFooter className="mt-auto">
        <div className="flex grow flex-col gap-3">
          {status.isLoading ? (
            <Skeleton className="mx-3 h-9 w-28 self-end" />
          ) : (
            <div className="flex items-end gap-2 self-end">
              {priceString.beforeDiscounts && (
                <p
                  className={cn(
                    "text-destructive text-2xl text-nowrap line-through",
                    status.isFetching && "opacity-50",
                  )}
                >
                  {priceString.beforeDiscounts}
                </p>
              )}
              <p
                className={cn(
                  "text-accent-foreground text-3xl font-bold text-nowrap",
                  status.isFetching && "opacity-50",
                )}
              >
                {priceString.amount}
              </p>
            </div>
          )}
          <Button
            onClick={() =>
              handleAddToCart(!!status.isAvailable, {
                item: art,
                selectedVariant: {
                  size: selectedVariant.size,
                  frame: selectedVariant.frame,
                  style: selectedVariant.style,
                },
                quantity: 1,
              })
            }
            className={cn("w-full", isSuccess && "bg-green-500! text-white")}
            size={"lg"}
            disabled={isDisabled}
          >
            {isSuccess ? <CheckCircle /> : <ShoppingCart />}
            {isSuccess ? "Product added!" : "Add to cart"}
          </Button>
        </div>
      </CardFooter>
    </>
  );
};

"use client";

import { CheckCircle, Loader2, ShoppingCart } from "lucide-react";
import { type FC } from "react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAddToCart } from "@/hooks/use-addToCart";
import { useFetchArtPrice } from "@/hooks/use-fetchArtPrice";
import { cn } from "@/lib/utils";
import { type ArtWithPrice } from "@/types/art";

interface ArtCardPriceProps {
  art: ArtWithPrice;
}

export const ArtCardPrice: FC<ArtCardPriceProps> = ({ art }) => {
  const {
    formattedPrice: { priceString, isAvailable },
    variant: { size, frame, style },
    queryState: { isLoading, isFetching },
  } = useFetchArtPrice(art, art.preFetchedPrice);
  const { handleAddToCart, isSuccess } = useAddToCart();

  if (isLoading) return <ArtCardPriceSkeleton />;

  return (
    <>
      <div className="flex w-full flex-col items-end gap-2">
        <div className="flex items-end gap-2">
          {priceString.beforeDiscounts && (
            <p
              className={cn(
                "text-destructive text-2xl text-nowrap line-through",
                isFetching && "opacity-50",
              )}
            >
              {priceString.beforeDiscounts}
            </p>
          )}
          <p
            className={cn(
              "text-accent-foreground text-3xl font-bold text-nowrap",
              isFetching && "opacity-50",
            )}
          >
            {priceString.amount}
          </p>
        </div>
        <Button
          onClick={(e) => {
            e.preventDefault();
            handleAddToCart(!!isAvailable, {
              item: art,
              selectedVariant: {
                size: size.name,
                frame: frame.name,
                style: style.name,
              },
              quantity: 1,
            });
          }}
          size={"lg"}
          disabled={!isAvailable || isFetching}
          className={cn("w-full", isSuccess && "bg-green-500! text-white")}
        >
          {isSuccess ? <CheckCircle /> : <ShoppingCart />}
          {isSuccess ? "Product added!" : "Add to cart"}
        </Button>
      </div>
    </>
  );
};

export const ArtCardPriceSkeleton: FC = () => {
  return (
    <>
      <div className="flex w-full flex-col items-end gap-2">
        <Skeleton className="h-9 w-28" />
        <Button className="w-full" size={"lg"} disabled>
          <Loader2 className="animate-spin" />
          Add to cart
        </Button>
      </div>
    </>
  );
};

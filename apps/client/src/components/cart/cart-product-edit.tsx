import { type FC } from "react";

import { useChangeArtVariant } from "@/hooks/use-changeArtVariant";
import { cn, deepEqual } from "@/lib/utils";
import { useCartStore } from "@/stores/cart/cart-provider";
import { type Product } from "@/types/cart";

import { ArtDetailsFrameSelector } from "../art/details/art-details-frameSelector";
import { ArtDetailsQuantitySelector } from "../art/details/art-details-quantitySelector";
import { ArtDetailsSizeSelector } from "../art/details/art-details-sizeSelector";
import { ArtDetailsStyleSelector } from "../art/details/art-details-styleSelector";
import { Button } from "../ui/button";
import {
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "../ui/drawer";
import { Skeleton } from "../ui/skeleton";

interface CartProductEditProps {
  product: Product;
}

export const CartProductEdit: FC<CartProductEditProps> = ({ product }) => {
  const { editProduct } = useCartStore((state) => state);

  const {
    handleChangeVariant,
    handleChangeQuantity,
    quantity,
    selectedVariant,
    status,
    variants,
    price: { priceString },
  } = useChangeArtVariant(
    product.item,
    product.selectedVariant,
    product.quantity,
  );

  const isDisabled =
    !status.isAvailable ||
    status.isLoading ||
    status.isFetching ||
    (deepEqual(product.selectedVariant, selectedVariant) &&
      product.quantity === quantity);

  const newProduct: Product = {
    item: product.item,
    selectedVariant,
    quantity,
  };

  return (
    <>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{product.item.title}</DrawerTitle>
          <DrawerDescription>{product.item.artist}</DrawerDescription>
        </DrawerHeader>
        <div className="mx-auto flex w-full max-w-md flex-col gap-3">
          <ArtDetailsStyleSelector
            styles={variants.styles}
            variant={selectedVariant.style}
            onChange={(v) => handleChangeVariant("style", v)}
            slim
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
            slim
          />
          <ArtDetailsQuantitySelector
            quantity={quantity}
            onChange={handleChangeQuantity}
          />
        </div>
        <DrawerFooter className="mx-auto w-full max-w-md">
          <div className="flex flex-col items-end">
            {status.isLoading ? (
              <Skeleton className="mt-1 h-7 w-24" />
            ) : (
              <div className="flex items-end gap-2">
                {quantity > 1 && <p className="-mr-1 mb-1 text-xs">per item</p>}
                {priceString.beforeDiscounts && (
                  <p
                    className={cn(
                      "text-destructive text-xl text-nowrap line-through",
                      status.isFetching && "opacity-50",
                    )}
                  >
                    {priceString.beforeDiscounts}
                  </p>
                )}
                <p
                  className={cn(
                    "text-accent-foreground text-2xl font-bold text-nowrap",
                    status.isFetching && "opacity-50",
                  )}
                >
                  {priceString.amount}
                </p>
              </div>
            )}
          </div>
          <DrawerClose asChild>
            <Button
              onClick={() => editProduct(product, newProduct)}
              size={"lg"}
              disabled={isDisabled}
            >
              Save
            </Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button variant={"secondary"}>Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </>
  );
};

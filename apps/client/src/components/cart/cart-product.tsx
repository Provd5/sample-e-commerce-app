import { Edit, Paintbrush, SquareStop, Trash } from "lucide-react";
import Image from "next/image";
import type { FC } from "react";

import { useFetchArtPrice } from "@/hooks/use-fetchArtPrice";
import { cn } from "@/lib/utils";
import { type Product } from "@/types/cart";

import { LinkWithReturn } from "../art/link-with-return";
import { Button } from "../ui/button";
import { Drawer, DrawerTrigger } from "../ui/drawer";
import { Skeleton } from "../ui/skeleton";
import { CartProductEdit } from "./cart-product-edit";

interface CartProductProps {
  product: Product;
  onRemove: () => void;
  isEditable?: boolean;
}

export const CartProduct: FC<CartProductProps> = ({
  product,
  onRemove,
  isEditable,
}) => {
  const { item, quantity, selectedVariant } = product;
  const {
    formattedPrice: { priceString },
    variant: { size, frame, style },
    queryState: { isLoading, isFetching },
  } = useFetchArtPrice(item, item.preFetchedPrice, selectedVariant);

  return (
    <>
      <div className="bg-background relative m-1 flex min-h-32 shrink-0 gap-2 overflow-hidden rounded-xl border">
        <div className="relative w-32 shrink-0">
          <Image
            className="object-cover"
            src={item.imageUrls[0]}
            alt={item.title}
            fill
          />
        </div>

        <div className="flex grow flex-col gap-1 py-1.5 pr-3">
          <div className="flex justify-between">
            <div className="flex flex-col">
              <LinkWithReturn href={`/art/${item.id}`}>
                <p className="flex text-sm font-bold hover:underline">
                  {item.title}
                </p>
              </LinkWithReturn>

              <p className="flex gap-1 text-xs">
                <span className="min-w-3 font-medium uppercase">
                  {size.label}
                </span>
                <span>
                  {size.width} x {size.height}cm
                </span>
              </p>

              {style.name !== "matte" && (
                <p className="flex items-center gap-1 text-xs">
                  <Paintbrush className="size-3" />
                  <span className="capitalize">{style.label}</span>
                  <span>style</span>
                </p>
              )}
              {frame.name !== "none" && (
                <p className="flex items-center gap-1 text-xs">
                  <SquareStop className="size-3" />
                  <span className="capitalize">{frame.label}</span>
                  <span>frame</span>
                </p>
              )}
            </div>
            <Button
              className="bg-destructive hover:bg-destructive/90"
              size={"icon-sm"}
              variant={"secondary"}
              onClick={onRemove}
            >
              <Trash />
            </Button>
          </div>

          <div className="mt-auto flex items-end justify-between">
            {isEditable && (
              <Drawer>
                <DrawerTrigger asChild>
                  <Button size={"sm"} variant={"outline"}>
                    <Edit />
                    Edit
                  </Button>
                </DrawerTrigger>
                <CartProductEdit product={product} />
              </Drawer>
            )}
            <div className="flex flex-col items-end">
              <p className="text-xs">Qty: {quantity}</p>
              {isLoading ? (
                <Skeleton className="mt-1 h-6 w-14" />
              ) : (
                <div className="flex items-end gap-1">
                  {priceString.beforeDiscounts && (
                    <p
                      className={cn(
                        "text-destructive text-sm text-nowrap line-through",
                        isFetching && "opacity-50",
                      )}
                    >
                      {priceString.beforeDiscounts}
                    </p>
                  )}
                  <p
                    className={cn(
                      "text-accent-foreground font-bold text-nowrap",
                      isFetching && "opacity-50",
                    )}
                  >
                    {priceString.amount}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

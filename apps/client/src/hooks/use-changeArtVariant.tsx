import { useState } from "react";

import { getDefaultVariant, getVariants } from "@/lib/utils/art-utils";
import { type ArtWithPrice } from "@/types/art";
import { type SelectedVariant } from "@/types/cart";

import { useFetchArtPrice } from "./use-fetchArtPrice";

export const useChangeArtVariant = (
  art: ArtWithPrice,
  initVariant?: SelectedVariant,
  initQuantity?: number,
) => {
  const variants = getVariants(art);
  const { size, frame, style } = getDefaultVariant(art);

  const [priceState, setPrice] = useState(art.preFetchedPrice);
  const [variantState, setVariantState] = useState<SelectedVariant>({
    size: initVariant?.size ?? size.name,
    frame: initVariant?.frame ?? frame.name,
    style: initVariant?.style ?? style.name,
  });
  const [quantityState, setQuantityState] = useState(initQuantity ?? 1);

  const {
    formattedPrice: { isAvailable, priceNumber, priceString },
    queryState: { isLoading, isFetching },
  } = useFetchArtPrice(art, priceState, variantState);

  const handleChangeVariant = <K extends keyof SelectedVariant>(
    key: K,
    value: SelectedVariant[K],
  ) => {
    if (variantState[key] === value) return;
    setVariantState((prev) => ({ ...prev, [key]: value }));
    setPrice(priceNumber);
  };

  const handleChangeQuantity = (mode: "increase" | "decrease") => {
    if (mode === "increase") {
      setQuantityState((prev) => prev + 1);
    }
    if (mode === "decrease") {
      setQuantityState((prev) => (prev > 1 ? prev - 1 : 1));
    }
  };

  return {
    variants,
    selectedVariant: variantState,
    quantity: quantityState,
    handleChangeVariant,
    handleChangeQuantity,
    price: { priceNumber, priceString },
    status: { isAvailable: isAvailable, isLoading, isFetching },
  };
};

import { useQuery } from "@tanstack/react-query";

import { fetchArtBasePrice, fetchArtCalculatedPrice } from "@/lib/queries/art";
import { formatMonetaryValue } from "@/lib/services/art-services";
import { getDefaultVariant, getSelectedVariant } from "@/lib/utils/art-utils";
import { type ArtWithPrice } from "@/types/art";
import { type MonetaryValue, type SelectedVariant } from "@/types/cart";

export const ART_PRICE_KEYS = {
  calculated: "artCalculatedPrice",
  base: "artBasePrice",
};

export const useFetchArtPrice = (
  art: ArtWithPrice,
  initialPrice: ArtWithPrice["preFetchedPrice"],
  variant?: SelectedVariant,
) => {
  const queryKey = variant
    ? [
        ART_PRICE_KEYS.calculated,
        art.id,
        variant.size,
        variant.frame,
        variant.style,
      ]
    : [ART_PRICE_KEYS.base, art.id];

  const queryFn = variant
    ? () =>
        fetchArtCalculatedPrice(
          art.id,
          variant.size,
          variant.frame,
          variant.style,
        )
    : () => fetchArtBasePrice(art.id);

  const { data: price, ...queryRest } = useQuery<MonetaryValue>({
    queryKey: queryKey,
    queryFn: queryFn,
    initialData: initialPrice,
    refetchOnMount: !!variant,
  });

  const selectedVariant = variant
    ? getSelectedVariant(art, variant)
    : getDefaultVariant(art);

  const formattedPrice = formatMonetaryValue(price);

  return {
    formattedPrice,
    variant: selectedVariant,
    queryState: queryRest,
  };
};

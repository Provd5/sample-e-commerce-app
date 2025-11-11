import { useEffect, useRef } from "react";

import getQueryClient from "@/app/getQueryClient";
import { fetchArtCalculatedPrice } from "@/lib/queries/art";
import { type Products } from "@/types/cart";

import { ART_PRICE_KEYS } from "./use-fetchArtPrice";

export function usePrefetchCartProducts(products: Products) {
  const queryClient = getQueryClient();
  const prefetched = useRef(new Set<string>());

  useEffect(() => {
    const newPromises: Promise<unknown>[] = [];

    products.forEach((product) => {
      const { item, selectedVariant } = product;
      const { size, frame, style } = selectedVariant;
      const key = `${item.id}-${size}-${frame}-${style}`;

      // only prefetch if we haven't yet
      if (!prefetched.current.has(key)) {
        prefetched.current.add(key);
        newPromises.push(
          queryClient.prefetchQuery({
            queryKey: [ART_PRICE_KEYS.calculated, item.id, size, frame, style],
            queryFn: () => fetchArtCalculatedPrice(item.id, size, frame, style),
          }),
        );
      }
    });

    if (newPromises.length) Promise.all(newPromises);
  }, [products, queryClient]);
}

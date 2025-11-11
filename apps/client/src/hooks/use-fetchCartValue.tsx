"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchCartValue } from "@/lib/queries/cart";
import { formatMonetaryValue } from "@/lib/services/art-services";
import { getCartCalculatedValue } from "@/lib/services/cart-services";
import { type MonetaryValue, type Products } from "@/types/cart";

export const useFetchCartValue = (products: Products) => {
  const initialPrice = getCartCalculatedValue(products);

  const { data: price, ...queryRest } = useQuery<MonetaryValue>({
    queryKey: ["cartValue", products],
    initialData: { amount: initialPrice, beforeDiscounts: null },
    queryFn: () => fetchCartValue(products),
  });

  const formattedPrice = formatMonetaryValue(price);

  return {
    formattedPrice,
    queryState: queryRest,
  };
};

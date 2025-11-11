"use server";

import { cacheLife } from "next/cache";

import { type MonetaryValue, type Products } from "@/types/cart";

import { getCartValue } from "../services/cart-services";
import { fetchArtCalculatedPrice } from "./art";

export async function fetchCartValue(
  products: Products,
): Promise<MonetaryValue> {
  "use cache";
  cacheLife("seconds");
  try {
    const prices = await Promise.all(
      products.map((p) =>
        fetchArtCalculatedPrice(
          p.item.id,
          p.selectedVariant.size,
          p.selectedVariant.frame,
          p.selectedVariant.style,
          p.quantity,
        ),
      ),
    );

    return getCartValue(prices);
  } catch (error) {
    console.error(`Error fetching cart value:`, error);
    return null;
  }
}

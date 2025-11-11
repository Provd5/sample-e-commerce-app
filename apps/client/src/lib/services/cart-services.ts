import {
  type MonetaryValue,
  type MonetaryValues,
  type Products,
} from "@/types/cart";
import { type ShippingSummary } from "@/types/shipping";

import { getArtCalculatedPrice } from "./art-services";

export function getCartValue(prices: MonetaryValues): MonetaryValue {
  return prices.reduce(
    (acc, p) => {
      if (!p || !acc) return null;
      return {
        amount: acc.amount + p.amount,
        beforeDiscounts:
          (acc.beforeDiscounts ?? acc.amount) + (p.beforeDiscounts ?? p.amount),
      };
    },
    { amount: 0, beforeDiscounts: 0 },
  );
}

export function getCartCalculatedValue(products: Products): number {
  return products.reduce((acc, p) => {
    return (
      acc +
      (getArtCalculatedPrice(
        p.item,
        p.selectedVariant.size,
        p.selectedVariant.frame,
        p.selectedVariant.style,
      ) ?? 0) *
        p.quantity
    );
  }, 0);
}

export function calculateTotalOrderValue(
  cartValue: MonetaryValue | undefined,
  shipping: ShippingSummary | undefined,
): number {
  if (!cartValue?.amount || !(cartValue.amount > 0)) return 0;
  if (!shipping?.isActive || !shipping.price || !(shipping.price > 0)) {
    return cartValue.amount;
  }

  return cartValue.amount + shipping.price;
}

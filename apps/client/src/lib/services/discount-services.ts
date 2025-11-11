import slugify from "slugify";

import { type Art } from "@/types/art";
import {
  type Discount,
  type DiscountResult,
  type Discounts,
} from "@/types/discount";

export function applyDiscount(price: number, discount?: Discount): number {
  if (!discount) return price;

  switch (discount.type) {
    case "percent":
      return Math.max(0, price - (price * discount.value) / 100);
    case "fixed":
      return Math.max(0, price - discount.value);
    default:
      return price;
  }
}

export function applyItemLevelDiscounts(
  art: Art,
  price: number,
  discounts: Discounts,
): DiscountResult {
  const priority: Discount["appliesTo"][] = ["art", "artist", "artStyle"];
  const appliedDiscounts = discounts
    .filter((discount) => discount.active)
    .filter((discount) => isArtDiscountApplicable(art, discount));

  appliedDiscounts.sort(
    (a, b) => priority.indexOf(a.appliesTo) - priority.indexOf(b.appliesTo),
  );

  for (const discount of appliedDiscounts) {
    price = applyDiscount(price, discount);
  }

  return {
    discountedValue: Math.max(price, 0),
    appliedDiscounts,
  };
}

export function applyOrderLevelDiscounts(
  cartValue: number,
  discounts: Discounts,
  coupon?: Discount,
): DiscountResult {
  const priority: Discount["appliesTo"][] = ["cart", "coupon"];
  const appliedDiscounts = discounts
    .filter((discount) => discount.active)
    .filter((discount) =>
      isOrderDiscountApplicable(cartValue, discount, coupon),
    );

  appliedDiscounts.sort(
    (a, b) => priority.indexOf(a.appliesTo) - priority.indexOf(b.appliesTo),
  );

  for (const discount of appliedDiscounts) {
    cartValue = applyDiscount(cartValue, discount);
  }

  return {
    discountedValue: Math.max(cartValue, 0),
    appliedDiscounts,
  };
}

export function isArtDiscountApplicable(art: Art, discount: Discount): boolean {
  switch (discount.appliesTo) {
    case "art":
      return discount.appliesValue === art.id;
    case "artStyle":
      return art.artStyles.some(
        (artStyle) =>
          discount.appliesValue === slugify(artStyle, { lower: true }),
      );
    case "artist":
      return discount.appliesValue === slugify(art.artist, { lower: true });
    default:
      return false;
  }
}

export function isOrderDiscountApplicable(
  cartValue: number,
  discount: Discount,
  coupon: Discount | undefined,
): boolean {
  switch (discount.appliesTo) {
    case "cart":
      return (
        typeof discount.appliesValue === "number" &&
        cartValue > discount.appliesValue
      );
    case "coupon":
      return !!coupon && coupon.appliesValue === discount.appliesValue;
    default:
      return false;
  }
}

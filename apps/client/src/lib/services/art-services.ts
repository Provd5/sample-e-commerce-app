import slugify from "slugify";

import {
  type Art,
  type Arts,
  type ArtsWithPrice,
  type Frame,
  type Size,
  type Style,
} from "@/types/art";
import { type DisplayPrice, type MonetaryValue } from "@/types/cart";
import { type Filters } from "@/types/db";

import { formatCurrency } from "../utils";
import { getDefaultVariant } from "../utils/art-utils";

export const formatMonetaryValue = (
  price: MonetaryValue,
  isAvailable?: boolean | null,
): DisplayPrice => {
  if (price === null) {
    return {
      isAvailable: isAvailable ?? null,
      priceNumber: null,
      priceString: {
        amount: "Not available",
        beforeDiscounts: null,
      },
    };
  }

  const formattedPrice = formatCurrency(price.amount);
  const formattedPriceBeforeDiscounts = price.beforeDiscounts
    ? formatCurrency(price.beforeDiscounts)
    : null;

  return {
    isAvailable: isAvailable !== undefined ? isAvailable : true,
    priceNumber: {
      amount: price.amount,
      beforeDiscounts: price.beforeDiscounts,
    },
    priceString: {
      amount: formattedPrice,
      beforeDiscounts: formattedPriceBeforeDiscounts,
    },
  };
};

export function filterArts(
  arts: Arts | ArtsWithPrice,
  categoryParam?: string,
  filtersParams?: Partial<Record<Filters, string>>,
): Arts | ArtsWithPrice {
  const [cKey, cValue] = categoryParam?.split(",") ?? [];
  const sizeSet = new Set(
    (filtersParams?.size?.split(",") ?? []) as Size["name"][],
  );
  const frameSet = new Set(
    (filtersParams?.frame?.split(",") ?? []) as Frame["name"][],
  );
  const styleSet = new Set(
    (filtersParams?.style?.split(",") ?? []) as Style["name"][],
  );

  return arts.filter((art) => {
    if (cKey === "artist" && cValue) {
      if (slugify(art.artist, { lower: true }) !== cValue.toLowerCase())
        return false;
    }

    if (cKey === "artStyle" && cValue) {
      if (
        !art.artStyles.some(
          (s) => slugify(s, { lower: true }) === cValue.toLowerCase(),
        )
      )
        return false;
    }

    if (sizeSet.size > 0) {
      const artSizes = new Set(art.sizes?.map((s) => s.name));
      if (![...sizeSet].every((size) => artSizes.has(size))) return false;
    }

    if (frameSet.size > 0) {
      const artFrames = new Set(art.frames?.map((f) => f.name));
      if (![...frameSet].every((frame) => artFrames.has(frame))) return false;
    }

    if (styleSet.size > 0) {
      const artStyles = new Set(art.styles?.map((s) => s.name));
      if (![...styleSet].every((style) => artStyles.has(style))) return false;
    }

    return true;
  });
}

export function getArtCalculatedPrice(
  art: Art,
  size: Size["name"],
  frame: Frame["name"],
  style: Style["name"],
): number | null {
  const sizeObj = art.sizes.find((s) => s.name === size);
  const frameObj = art.frames.find((f) => f.name === frame);
  const styleObj = art.styles.find((s) => s.name === style);

  if (!sizeObj || !frameObj || !styleObj) return null;
  const price = sizeObj.price + frameObj.price + styleObj.price;

  return price;
}

export function getArtBasePrice(art: Art): number | null {
  const defaultSize = getDefaultVariant(art).size.name;

  return art.sizes.find((size) => size.name === defaultSize)?.price ?? null;
}

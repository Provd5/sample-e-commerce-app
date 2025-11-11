"use server";

import { cacheLife } from "next/cache";

import { delay } from "@/lib/utils";
import {
  type Art,
  type Arts,
  type ArtsWithPrice,
  type ArtWithPrice,
  type Frame,
  type Size,
  type Style,
} from "@/types/art";
import { type MonetaryValue } from "@/types/cart";
import { type Filters } from "@/types/db";

import {
  filterArts,
  getArtBasePrice,
  getArtCalculatedPrice,
} from "../services/art-services";
import { applyItemLevelDiscounts } from "../services/discount-services";
import { artMap, data } from "../utils/fetch-utils";
import { fetchDiscounts } from "./discount";

export async function fetchArts(
  categoryParam?: string,
  filtersParams?: Partial<Record<Filters, string>>,
): Promise<Arts> {
  "use cache";
  cacheLife("hours");
  try {
    await delay();
    let arts = data.arts;

    if (
      !categoryParam &&
      (!filtersParams || Object.keys(filtersParams).length === 0)
    ) {
      return arts.sort(() => Math.random() - 0.5);
    }

    arts = filterArts(arts, categoryParam, filtersParams);

    return arts.sort((a, b) =>
      a.title.localeCompare(b.title, "en", { sensitivity: "base" }),
    );
  } catch (error) {
    console.error("Error fetching arts:", error);
    return [];
  }
}

export async function fetchArtsWithPrice(
  categoryParam?: string,
  filtersParams?: Partial<Record<Filters, string>>,
): Promise<ArtsWithPrice> {
  "use cache";
  cacheLife("hours");
  try {
    const arts = await fetchArts(categoryParam, filtersParams);
    const prices = await Promise.all(arts.map((a) => fetchArtBasePrice(a.id)));

    const artsWithPrice = arts.map((art, i) => ({
      ...art,
      preFetchedPrice: prices[i],
    }));

    return artsWithPrice;
  } catch (error) {
    console.error("Error fetching arts with price:", error);
    return [];
  }
}

export async function fetchArt(id: Art["id"]): Promise<Art | null> {
  "use cache";
  cacheLife("hours");
  try {
    await delay();

    return artMap.get(id.toString()) ?? null;
  } catch (error) {
    console.error(`Error fetching art with id ${id}:`, error);
    return null;
  }
}

export async function fetchArtWithPrice(
  id: Art["id"],
): Promise<ArtWithPrice | null> {
  "use cache";
  cacheLife("hours");
  try {
    const art = await fetchArt(id);

    if (!art) return null;

    const price = await fetchArtBasePrice(id);

    return {
      ...art,
      preFetchedPrice: price,
    };
  } catch (error) {
    console.error(`Error fetching art with price with id ${id}:`, error);
    return null;
  }
}

export async function fetchArtBasePrice(id: Art["id"]): Promise<MonetaryValue> {
  "use cache";
  cacheLife("hours");
  try {
    const [art, discounts] = await Promise.all([
      fetchArt(id),
      fetchDiscounts(),
    ]);

    if (!art) return null;

    const priceBeforeDiscounts = getArtBasePrice(art);

    if (!priceBeforeDiscounts) return null;

    const { discountedValue } = applyItemLevelDiscounts(
      art,
      priceBeforeDiscounts,
      discounts,
    );

    const isDiscount = priceBeforeDiscounts !== discountedValue;

    return {
      amount: discountedValue,
      beforeDiscounts: isDiscount ? priceBeforeDiscounts : null,
    };
  } catch (error) {
    console.error(`Error fetching base art price with id ${id}:`, error);
    return null;
  }
}

export async function fetchArtCalculatedPrice(
  id: Art["id"],
  size: Size["name"],
  frame: Frame["name"],
  style: Style["name"],
  quantity?: number,
): Promise<MonetaryValue> {
  "use cache";
  cacheLife("seconds");
  try {
    const [art, discounts] = await Promise.all([
      fetchArt(id),
      fetchDiscounts(),
    ]);

    if (!art) return null;

    const priceBeforeDiscounts = getArtCalculatedPrice(art, size, frame, style);

    if (!priceBeforeDiscounts) return null;

    const { discountedValue } = applyItemLevelDiscounts(
      art,
      priceBeforeDiscounts,
      discounts,
    );

    const isDiscount = priceBeforeDiscounts !== discountedValue;

    if (quantity)
      return {
        amount: discountedValue * quantity,
        beforeDiscounts: isDiscount ? priceBeforeDiscounts * quantity : null,
      };

    return {
      amount: discountedValue,
      beforeDiscounts: isDiscount ? priceBeforeDiscounts : null,
    };
  } catch (error) {
    console.error(`Error fetching art price with id ${id}:`, error);
    return null;
  }
}

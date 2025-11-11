"use server";

import { cacheLife } from "next/cache";

import { delay } from "@/lib/utils";
import {
  type Shipping,
  type Shippings,
  type ShippingSummary,
} from "@/types/shipping";

import { data, shippingsMap } from "../utils/fetch-utils";

export async function fetchShippings(): Promise<Shippings> {
  "use cache";
  cacheLife("hours");
  try {
    await delay();

    const shippings = data.shippings;

    return shippings.sort((a, b) => (a.code > b.code ? 0 : 1));
  } catch (error) {
    console.error(`Error fetching shippings:`, error);
    return [];
  }
}

export async function fetchShippingSummary(
  code: Shipping["code"] | undefined,
): Promise<ShippingSummary> {
  "use cache";
  cacheLife("minutes");
  try {
    await delay();

    if (code === undefined) return null;

    const selectedShipping = shippingsMap.get(code);

    if (!selectedShipping)
      return {
        isActive: null,
        price: null,
      };

    return {
      isActive: selectedShipping.active,
      price: selectedShipping.price,
    };
  } catch (error) {
    console.error(`Error fetching shipping summary with code ${code}:`, error);
    return null;
  }
}

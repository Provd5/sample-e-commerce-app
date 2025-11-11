"use server";

import { cacheLife } from "next/cache";

import { delay } from "@/lib/utils";
import { type Discounts } from "@/types/discount";

import { data } from "../utils/fetch-utils";

export async function fetchDiscounts(): Promise<Discounts> {
  "use cache";
  cacheLife("minutes");

  try {
    await delay();

    return data.discounts;
  } catch (error) {
    console.error("Error fetching discounts:", error);
    return [];
  }
}

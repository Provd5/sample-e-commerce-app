import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import { type CurrencyCode } from "@/types/db";

declare module "react" {
  interface ActivityProps {
    mode?: "visible" | "hidden";
    children: React.ReactNode;
  }
  export function Activity(props: ActivityProps): JSX.Element;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function delay(ms?: number): Promise<void> {
  return new Promise((resolve) =>
    setTimeout(
      resolve,
      ms || Math.floor(Math.random() * (1000 - 300 + 1)) + 300,
    ),
  );
}

export function formatCurrency(
  value: number,
  currency: CurrencyCode["currency"] = "USD",
  locale: CurrencyCode["locale"] = "en-US",
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
  }).format(value);
}

export function deepEqual<T>(obj1: T, obj2: T): boolean {
  if (obj1 === obj2) return true;

  if (
    typeof obj1 !== "object" ||
    obj1 === null ||
    typeof obj2 !== "object" ||
    obj2 === null
  ) {
    return false;
  }

  const keys1 = Object.keys(obj1) as (keyof T)[];
  const keys2 = Object.keys(obj2) as (keyof T)[];

  if (keys1.length !== keys2.length) return false;

  for (const key of keys1) {
    if (!keys2.includes(key)) return false;

    const val1 = obj1[key];
    const val2 = obj2[key];

    if (!deepEqual(val1, val2)) return false;
  }

  return true;
}

export const areDimensionsClose = (
  width: number,
  height: number,
  tolerance = 50,
): boolean => Math.abs(width - height) <= tolerance;

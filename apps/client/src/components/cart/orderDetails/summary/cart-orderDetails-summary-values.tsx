"use client";

import type { FC } from "react";

import { CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { type DisplayPrice } from "@/types/cart";

interface CartOrderDetailsSummaryValuesProps {
  isFetching: boolean;
  cartValue: DisplayPrice;
  shippingValue: DisplayPrice;
}

export const CartOrderDetailsSummaryValues: FC<
  CartOrderDetailsSummaryValuesProps
> = ({ isFetching, cartValue, shippingValue }) => {
  return (
    <>
      <div className="flex flex-col gap-1 px-3">
        <div className="flex items-center justify-between">
          <CardDescription>Item total:</CardDescription>
          <div className="flex items-end gap-2">
            {cartValue.priceString.beforeDiscounts && (
              <p
                className={cn(
                  "text-destructive text-lg text-nowrap line-through",
                  isFetching && "opacity-50",
                )}
              >
                {cartValue.priceString.beforeDiscounts}
              </p>
            )}
            <p
              className={cn(
                "text-accent-foreground text-xl font-bold text-nowrap",
                isFetching && "opacity-50",
              )}
            >
              {cartValue.priceString.amount}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <CardDescription>Shipping:</CardDescription>
          {shippingValue.isAvailable === null ? (
            <p className="text-destructive text-sm">Select shipping</p>
          ) : shippingValue.isAvailable ? (
            <p
              className={cn(
                "text-accent-foreground text-xl font-bold text-nowrap",
                isFetching && "opacity-50",
              )}
            >
              {shippingValue.priceString.amount}
            </p>
          ) : (
            <p className="text-destructive text-sm">
              Selected shipping unavailable
            </p>
          )}
        </div>
      </div>
    </>
  );
};

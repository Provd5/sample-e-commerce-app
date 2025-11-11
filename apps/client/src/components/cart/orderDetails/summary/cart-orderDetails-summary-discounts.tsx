"use client";

import type { FC } from "react";

import { CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";
import { type Discounts } from "@/types/discount";

interface CartOrderDetailsSummaryDiscountsProps {
  appliedDiscounts: Discounts;
}

export const CartOrderDetailsSummaryDiscounts: FC<
  CartOrderDetailsSummaryDiscountsProps
> = ({ appliedDiscounts }) => {
  if (!appliedDiscounts.length) return;

  return (
    <>
      <div className="flex w-full flex-col gap-1 px-3">
        <CardDescription>Activated discounts:</CardDescription>
        {appliedDiscounts.map((discount) => {
          const discountValue =
            discount.type === "percent"
              ? `${discount.value}%`
              : formatCurrency(discount.value);

          return (
            <div key={discount.id} className="flex flex-col items-end">
              <p>{discount.label}</p>
              <p className="text-destructive">-{discountValue}</p>
            </div>
          );
        })}
      </div>
      <Separator />
    </>
  );
};

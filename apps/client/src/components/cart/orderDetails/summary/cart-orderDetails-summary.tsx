"use client";

import { type FC, useState } from "react";

import { Button } from "@/components/ui/button";
import { CardDescription, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useOrderTotalValue } from "@/hooks/use-orderTotalValue";
import { cn } from "@/lib/utils";

import { CartOrderDetailsSummaryCoupon } from "./cart-orderDetails-summary-coupon";
import { CartOrderDetailsSummaryDiscounts } from "./cart-orderDetails-summary-discounts";
import { CartOrderDetailsSummaryValues } from "./cart-orderDetails-summary-values";

export const CartOrderDetailsSummary: FC = () => {
  const { data, appliedDiscounts, availableDiscounts, status } =
    useOrderTotalValue();

  const [demoAlert, setDemoAlert] = useState(false);
  const handleContinue = () => {
    setDemoAlert(true);
    setTimeout(() => {
      setDemoAlert(false);
    }, 5000);
  };

  if (status.isLoading)
    return (
      <CartOrderDetailsSummarySkeleton
        discountsLength={appliedDiscounts.length}
      />
    );

  return (
    <>
      <div className="flex w-full flex-col gap-3">
        <CartOrderDetailsSummaryValues
          isFetching={status.isFetching}
          cartValue={data.cartValue}
          shippingValue={data.shippingValue}
        />
        <CartOrderDetailsSummaryCoupon
          availableDiscounts={availableDiscounts}
        />
        <CartOrderDetailsSummaryDiscounts appliedDiscounts={appliedDiscounts} />
        <div className="flex items-center justify-between p-3">
          <CardTitle>Order total:</CardTitle>
          <div className="flex items-end gap-2">
            {data.totalValue.priceString.beforeDiscounts && (
              <p
                className={cn(
                  "text-destructive text-lg text-nowrap line-through",
                  status.isFetching && "opacity-50",
                )}
              >
                {data.totalValue.priceString.beforeDiscounts}
              </p>
            )}
            <p
              className={cn(
                "text-accent-foreground text-2xl font-bold text-nowrap",
                status.isFetching && "opacity-50",
              )}
            >
              {data.totalValue.priceString.amount}
            </p>
          </div>
        </div>
        <Button
          disabled={!status.canContinue || demoAlert}
          onClick={handleContinue}
          className="w-full"
          size={"lg"}
        >
          {demoAlert ? "This is only demo" : "Continue"}
        </Button>
      </div>
    </>
  );
};

export const CartOrderDetailsSummarySkeleton: FC<{
  discountsLength?: number;
}> = ({ discountsLength }) => {
  return (
    <>
      <div className="flex w-full flex-col gap-3">
        <div className="flex flex-col gap-1 px-3">
          <div className="flex items-center justify-between">
            <CardDescription>Item total:</CardDescription>
            <Skeleton className="h-7 w-20" />
          </div>
          <div className="flex items-center justify-between">
            <CardDescription>Shipping:</CardDescription>
            <Skeleton className="h-7 w-16" />
          </div>
        </div>
        <Skeleton className="bg-foreground/10 flex h-[106px] w-full rounded-xl" />
        <Separator />
        {!!discountsLength && (
          <>
            <div className="flex w-full flex-col gap-1 px-3">
              <CardDescription>Activated discounts:</CardDescription>
              {Array.from({ length: discountsLength }).map((_, i) => (
                <div key={i} className="flex flex-col items-end gap-1">
                  <Skeleton className="h-6 w-9/12" />
                  <Skeleton className="h-6 w-12" />
                </div>
              ))}
            </div>
            <Separator />
          </>
        )}
        <div className="flex items-center justify-between p-3">
          <CardTitle>Order total:</CardTitle>
          <Skeleton className="h-8 w-20" />
        </div>
        <Button disabled className="w-full" size={"lg"}>
          Continue
        </Button>
      </div>
    </>
  );
};

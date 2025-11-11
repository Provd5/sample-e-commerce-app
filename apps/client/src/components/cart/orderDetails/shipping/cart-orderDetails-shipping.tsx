import { type FC, use } from "react";

import { CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchShippings } from "@/lib/queries/shipping";

import { CartOrderDetailsShippingSelect } from "./cart-orderDetails-shipping-select";

export const CartOrderDetailsShipping: FC = () => {
  const shippings = use(fetchShippings());

  if (!shippings || !shippings.length)
    return (
      <CardTitle className="pl-1">Shipping is currently unavailable</CardTitle>
    );

  return (
    <>
      <div className="flex flex-col gap-2">
        <CardTitle className="pl-1">Ship to:</CardTitle>
        <CartOrderDetailsShippingSelect shippings={shippings} />
      </div>
    </>
  );
};

export const CartOrderDetailsShippingsSkeleton: FC = () => {
  return (
    <>
      <div className="flex flex-col gap-2">
        <CardTitle className="pl-1">Ship to:</CardTitle>
        <Skeleton className="h-9 w-full" />
      </div>
    </>
  );
};

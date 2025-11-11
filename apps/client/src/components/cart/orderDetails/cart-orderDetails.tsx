import { type FC, Suspense } from "react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

import {
  CartOrderDetailsShipping,
  CartOrderDetailsShippingsSkeleton,
} from "./shipping/cart-orderDetails-shipping";
import { CartOrderDetailsSummary } from "./summary/cart-orderDetails-summary";

export const CartOrderDetails: FC = () => {
  return (
    <>
      <Card className="sticky top-(--navbar-height) mx-auto w-full max-w-11/12 self-start lg:w-5/12">
        <CardHeader className="flex flex-col">
          <h1 className="text-3xl font-bold">Order details</h1>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            <Suspense fallback={<CartOrderDetailsShippingsSkeleton />}>
              <CartOrderDetailsShipping />
            </Suspense>
          </div>
        </CardContent>
        <CardFooter>
          <CartOrderDetailsSummary />
        </CardFooter>
      </Card>
    </>
  );
};

import { type FC, Suspense } from "react";

import {
  DiscountBanner,
  DiscountBannerSkeleton,
} from "../discount/discount-banner";
import { CartProducts } from "./cart-products";
import { CartOrderDetails } from "./orderDetails/cart-orderDetails";

export const Cart: FC = () => {
  return (
    <>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="px-3">
          <Suspense fallback={<DiscountBannerSkeleton />}>
            <DiscountBanner variant="cart" />
          </Suspense>
        </div>
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-12 lg:px-12">
          <CartProducts />
          <CartOrderDetails />
        </div>
      </div>
    </>
  );
};

"use client";

import { type FC } from "react";

import { CartStoreProvider } from "./cart/cart-provider";
import { CouponStoreProvider } from "./coupon/coupon-provider";
import { ShippingStoreProvider } from "./shipping/shipping-provider";

interface StoreProvidersProps {
  children: React.ReactNode;
}

export const StoreProviders: FC<StoreProvidersProps> = ({ children }) => {
  return (
    <>
      <CartStoreProvider>
        <ShippingStoreProvider>
          <CouponStoreProvider>{children}</CouponStoreProvider>
        </ShippingStoreProvider>
      </CartStoreProvider>
    </>
  );
};

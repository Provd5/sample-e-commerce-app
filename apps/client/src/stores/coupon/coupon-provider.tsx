"use client";

import { createContext, type ReactNode, useContext, useRef } from "react";
import { useStore } from "zustand";

import { type CouponStore, createCouponStore } from "./coupon-store";

type CouponStoreApi = ReturnType<typeof createCouponStore>;

const CouponStoreContext = createContext<CouponStoreApi | undefined>(undefined);

interface CouponStoreProviderProps {
  children: ReactNode;
}

export const CouponStoreProvider = ({ children }: CouponStoreProviderProps) => {
  const storeRef = useRef<CouponStoreApi | null>(null);
  if (storeRef.current === null) {
    storeRef.current = createCouponStore();
  }

  return (
    // eslint-disable-next-line react-hooks/refs
    <CouponStoreContext.Provider value={storeRef.current}>
      {children}
    </CouponStoreContext.Provider>
  );
};

export const useCouponStore = <T,>(selector: (store: CouponStore) => T): T => {
  const couponStoreContext = useContext(CouponStoreContext);

  if (!couponStoreContext) {
    throw new Error(`useCouponStore must be used within CouponStoreProvider`);
  }

  return useStore(couponStoreContext, selector);
};

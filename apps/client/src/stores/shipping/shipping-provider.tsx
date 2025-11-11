"use client";

import { createContext, type ReactNode, useContext, useRef } from "react";
import { useStore } from "zustand";

import { createShippingStore, type ShippingStore } from "./shipping-store";

type ShippingStoreApi = ReturnType<typeof createShippingStore>;

const ShippingStoreContext = createContext<ShippingStoreApi | undefined>(
  undefined,
);

interface ShippingStoreProviderProps {
  children: ReactNode;
}

export const ShippingStoreProvider = ({
  children,
}: ShippingStoreProviderProps) => {
  const storeRef = useRef<ShippingStoreApi | null>(null);
  if (storeRef.current === null) {
    storeRef.current = createShippingStore();
  }

  return (
    // eslint-disable-next-line react-hooks/refs
    <ShippingStoreContext.Provider value={storeRef.current}>
      {children}
    </ShippingStoreContext.Provider>
  );
};

export const useShippingStore = <T,>(
  selector: (store: ShippingStore) => T,
): T => {
  const shippingStoreContext = useContext(ShippingStoreContext);

  if (!shippingStoreContext) {
    throw new Error(
      `useShippingStore must be used within ShippingStoreProvider`,
    );
  }

  return useStore(shippingStoreContext, selector);
};

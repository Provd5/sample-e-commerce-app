import { persist } from "zustand/middleware";
import { createStore } from "zustand/vanilla";

import { type Shipping } from "@/types/shipping";

type ShippingActions = {
  setShipping: (selectedShipping: Shipping | undefined) => void;
  _setHasHydrated: (state: boolean) => void;
};

export type ShippingStore = {
  shipping?: Shipping;
  _hasHydrated: boolean;
} & ShippingActions;

const defaultInitState: Shipping | undefined = undefined;

export const createShippingStore = (
  initState: Shipping | undefined = defaultInitState,
) => {
  return createStore<ShippingStore>()(
    persist(
      (set) => ({
        ...initState,
        _hasHydrated: false,
        _setHasHydrated: (state: boolean) => {
          set({
            _hasHydrated: state,
          });
        },
        setShipping: (shipping) => set({ shipping }),
      }),
      {
        name: "shipping",
        onRehydrateStorage: (state) => {
          return () => state._setHasHydrated(true);
        },
      },
    ),
  );
};

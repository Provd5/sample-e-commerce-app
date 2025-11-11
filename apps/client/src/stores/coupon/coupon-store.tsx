import { persist } from "zustand/middleware";
import { createStore } from "zustand/vanilla";

import { type Discount } from "@/types/discount";

type CouponActions = {
  setCoupon: (selectedCoupon: Discount | undefined) => void;
  removeCoupon: () => void;
  _setHasHydrated: (state: boolean) => void;
};

export type CouponStore = {
  coupon?: Discount;
  _hasHydrated: boolean;
} & CouponActions;

const defaultInitState: Discount | undefined = undefined;

export const createCouponStore = (
  initState: Discount | undefined = defaultInitState,
) => {
  return createStore<CouponStore>()(
    persist(
      (set) => ({
        ...initState,
        _hasHydrated: false,
        _setHasHydrated: (state: boolean) => {
          set({
            _hasHydrated: state,
          });
        },
        setCoupon: (coupon) => set({ coupon }),
        removeCoupon: () => set({ coupon: undefined }),
      }),
      {
        name: "coupon",
        onRehydrateStorage: (state) => {
          return () => state._setHasHydrated(true);
        },
      },
    ),
  );
};

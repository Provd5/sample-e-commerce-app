import { useQueries } from "@tanstack/react-query";

import { fetchCartValue } from "@/lib/queries/cart";
import { fetchDiscounts } from "@/lib/queries/discount";
import { fetchShippingSummary } from "@/lib/queries/shipping";
import { formatMonetaryValue } from "@/lib/services/art-services";
import { calculateTotalOrderValue } from "@/lib/services/cart-services";
import { applyOrderLevelDiscounts } from "@/lib/services/discount-services";
import { useCartStore } from "@/stores/cart/cart-provider";
import { useCouponStore } from "@/stores/coupon/coupon-provider";
import { useShippingStore } from "@/stores/shipping/shipping-provider";

export const useOrderTotalValue = () => {
  const { products } = useCartStore((state) => state);
  const { shipping } = useShippingStore((state) => state);
  const { coupon } = useCouponStore((state) => state);

  const [cartValueQuery, shippingQuery, discountsQuery] = useQueries({
    queries: [
      {
        queryKey: ["cartValue", products],
        queryFn: () => fetchCartValue(products),
      },
      {
        queryKey: ["shippingSummary", shipping?.code],
        queryFn: () => fetchShippingSummary(shipping?.code),
      },
      {
        queryKey: ["discounts"],
        queryFn: () => fetchDiscounts(),
      },
    ],
  });

  const isAnyLoading =
    cartValueQuery.isLoading ||
    shippingQuery.isLoading ||
    discountsQuery.isLoading;

  const isAnyFetching =
    cartValueQuery.isFetching ||
    shippingQuery.isFetching ||
    discountsQuery.isFetching;

  const canContinue =
    !!products.length &&
    !!cartValueQuery.data &&
    !!shipping?.active &&
    !isAnyLoading &&
    !isAnyFetching;

  const orderValueBeforeDiscounts = calculateTotalOrderValue(
    cartValueQuery.data,
    shippingQuery.data,
  );

  const { appliedDiscounts, discountedValue } = applyOrderLevelDiscounts(
    cartValueQuery.data?.amount ?? 0,
    discountsQuery.data ?? [],
    coupon,
  );

  const orderValue = {
    amount: discountedValue,
    beforeDiscounts: orderValueBeforeDiscounts,
  };

  const orderTotalValue = calculateTotalOrderValue(
    orderValue,
    shippingQuery.data,
  );

  const cartDisplayPrice = formatMonetaryValue(cartValueQuery.data ?? null);
  const shippingDisplayPrice = formatMonetaryValue(
    shippingQuery.data && shippingQuery.data.price
      ? { amount: shippingQuery.data.price, beforeDiscounts: null }
      : null,
    shippingQuery.data?.isActive,
  );

  const orderTotalDisplayPrice = formatMonetaryValue({
    amount: orderTotalValue,
    beforeDiscounts: orderValueBeforeDiscounts,
  });

  return {
    appliedDiscounts,
    availableDiscounts: discountsQuery.data ?? [],
    data: {
      cartValue: cartDisplayPrice,
      shippingValue: shippingDisplayPrice,
      totalValue: orderTotalDisplayPrice,
    },
    status: {
      isLoading: isAnyLoading,
      isFetching: isAnyFetching,
      canContinue,
    },
  };
};

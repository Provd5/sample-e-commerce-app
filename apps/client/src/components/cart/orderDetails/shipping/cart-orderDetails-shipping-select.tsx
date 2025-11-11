"use client";

import { Ship, Truck } from "lucide-react";
import { type FC } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useShippingStore } from "@/stores/shipping/shipping-provider";
import { type Shippings } from "@/types/shipping";

interface CartOrderDetailsShippingSelectProps {
  shippings: Shippings;
}

export const CartOrderDetailsShippingSelect: FC<
  CartOrderDetailsShippingSelectProps
> = ({ shippings }) => {
  const { shipping, setShipping, _hasHydrated } = useShippingStore(
    (state) => state,
  );

  if (!_hasHydrated) return <Skeleton className="h-9 w-full" />;

  return (
    <>
      <div className="flex flex-col gap-1">
        <Select
          defaultValue={shipping?.code}
          onValueChange={(code) =>
            setShipping(shippings.find((s) => s.code === code))
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder={"Select shipping"} />
          </SelectTrigger>
          <SelectContent>
            {shippings.map((shipping) => (
              <SelectItem
                disabled={!shipping.active}
                key={shipping.code}
                value={shipping.code}
              >
                {shipping.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {shipping && (
          <div className="mt mt-1 flex items-center justify-center gap-2 rounded border p-2">
            {shipping.code !== "worldwide" ? (
              <Truck className="size-6" />
            ) : (
              <Ship className="size-6" />
            )}
            <p className="text-sm">
              {shipping.estimatedDays.at(0)}-{shipping.estimatedDays.at(-1)}{" "}
              business days delivery
              {shipping.code !== "worldwide" && ` to ${shipping.label}`}
            </p>
          </div>
        )}
      </div>
    </>
  );
};

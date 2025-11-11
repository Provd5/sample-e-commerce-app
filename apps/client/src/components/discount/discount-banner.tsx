import { Percent } from "lucide-react";
import { type FC, use } from "react";

import { fetchDiscounts } from "@/lib/queries/discount";

import { Skeleton } from "../ui/skeleton";
import { DiscountBannerCarousel } from "./discount-banner-carousel";

interface DiscountBannerProps {
  variant?: "default" | "cart";
}

export const DiscountBanner: FC<DiscountBannerProps> = ({
  variant = "default",
}) => {
  const discounts = use(fetchDiscounts());

  const activeDiscounts = discounts.filter((d) =>
    variant === "cart"
      ? d.active && (d.appliesTo === "cart" || d.appliesTo === "coupon")
      : d.active,
  );

  return (
    <>
      <div className="bg-destructive/30 relative w-full overflow-hidden rounded-xl border text-white">
        <div className="absolute inset-0 flex items-center justify-center">
          <Percent className="text-foreground/10 size-40 -rotate-12" />
        </div>
        <DiscountBannerCarousel discounts={activeDiscounts} />
      </div>
    </>
  );
};

export const DiscountBannerSkeleton: FC = () => {
  return (
    <>
      <Skeleton className="h-44 w-full rounded-xl border md:h-34" />
    </>
  );
};

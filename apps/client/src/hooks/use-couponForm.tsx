import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

import { useCouponStore } from "@/stores/coupon/coupon-provider";
import { type Discounts } from "@/types/discount";

export const CouponSchema = z.object({
  code: z.string().trim().toUpperCase(),
});

export type CouponFormValues = z.infer<typeof CouponSchema>;

export const useCouponForm = (availableDiscounts: Discounts) => {
  const { coupon, setCoupon, removeCoupon } = useCouponStore((state) => state);
  const form = useForm<CouponFormValues>({
    resolver: zodResolver(CouponSchema),
    defaultValues: { code: coupon?.appliesValue.toString() ?? "" },
  });

  const onSubmit = (values: CouponFormValues) => {
    if (coupon) {
      removeCoupon();
      form.resetField("code", { defaultValue: "" });
      return;
    }

    const found = availableDiscounts.find(
      (discount) =>
        discount.appliesTo === "coupon" &&
        discount.appliesValue.toString().toUpperCase() === values.code,
    );

    if (!found) {
      form.setError("code", { message: "Invalid or expired coupon code" });
      return;
    }

    setCoupon(found);
  };

  return { form, coupon, handleSubmit: form.handleSubmit(onSubmit) };
};

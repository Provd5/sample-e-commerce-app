"use client";

import { Loader2 } from "lucide-react";
import { type FC } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useCouponForm } from "@/hooks/use-couponForm";
import { type Discounts } from "@/types/discount";

interface CartOrderDetailsSummaryCouponProps {
  availableDiscounts: Discounts;
}

export const CartOrderDetailsSummaryCoupon: FC<
  CartOrderDetailsSummaryCouponProps
> = ({ availableDiscounts }) => {
  const { coupon, form, handleSubmit } = useCouponForm(availableDiscounts);

  return (
    <>
      <div className="bg-foreground/10 flex w-full flex-col gap-3 rounded-xl p-6">
        <Form {...form}>
          <form onSubmit={handleSubmit}>
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Discount code:</FormLabel>
                  <div className="flex items-center gap-3">
                    <FormControl>
                      <Input
                        disabled={!!coupon}
                        autoComplete="off"
                        placeholder="Enter code..."
                        {...field}
                      />
                    </FormControl>
                    <Button
                      variant={coupon ? "destructive" : "default"}
                      disabled={form.formState.isSubmitting}
                      type="submit"
                    >
                      {form.formState.isSubmitting && (
                        <Loader2 className="animate-spin" />
                      )}
                      {coupon ? "Remove" : "Apply"}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </div>
      <Separator />
    </>
  );
};

export type Discount = {
  id: string | number;
  label: string;
  type: "percent" | "fixed";
  value: number;
  appliesTo: "coupon" | "artist" | "artStyle" | "art" | "cart";
  appliesValue: string | number; // id or slug
  active: boolean;
};

export type Discounts = Discount[];

export type DiscountResult = {
  discountedValue: number;
  appliedDiscounts: Discounts;
};

export type Shipping = {
  code: "us" | "ca" | "eu" | "uk" | "worldwide";
  label: string;
  price: number;
  estimatedDays: number[];
  active: boolean;
};

export type Shippings = Shipping[];

export type ShippingSummary = {
  isActive: boolean | null;
  price: number | null;
} | null;

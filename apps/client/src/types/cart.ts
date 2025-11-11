import { type ArtWithPrice, type Frame, type Size, type Style } from "./art";

export type Product = {
  item: ArtWithPrice;
  selectedVariant: SelectedVariant;
  quantity: number;
};

export type Products = Product[];

export type Cart = {
  products: Products;
  totalItems: number;
};

export type SelectedVariant = {
  size: Size["name"];
  frame: Frame["name"];
  style: Style["name"];
};

export type MonetaryValue = {
  amount: number;
  beforeDiscounts: number | null;
} | null;

export type MonetaryValues = MonetaryValue[];

export type DisplayPrice = {
  isAvailable: boolean | null;
  priceNumber: MonetaryValue;
  priceString: {
    amount: string;
    beforeDiscounts: string | null;
  };
};

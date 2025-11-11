import { type Arts } from "./art";
import { type Artists } from "./artist";
import { type ArtStyles } from "./artStyle";
import { type Discounts } from "./discount";
import { type Shippings } from "./shipping";

export type DbType = {
  arts: Arts;
  artists: Artists;
  artStyles: ArtStyles;
  discounts: Discounts;
  shippings: Shippings;
};

export type Filters = "size" | "frame" | "style";
export type Category = "artist" | "artStyle";
export type CurrencyCode = {
  currency: "USD";
  locale: "en-US";
};

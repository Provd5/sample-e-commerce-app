import {
  type FRAME_ORDER,
  type SIZE_ORDER,
  type STYLE_ORDER,
} from "@/lib/utils/art-utils";

import { type MonetaryValue } from "./cart";

export type SizeVariants = (typeof SIZE_ORDER)[number];
export type FrameVariants = (typeof FRAME_ORDER)[number];
export type StyleVariants = (typeof STYLE_ORDER)[number];

export type Size = {
  name: SizeVariants;
  label: string;
  width: number;
  height: number;
  price: number;
};

export type Frame = {
  name: FrameVariants;
  label: string;
  price: number;
};

export type Style = {
  name: StyleVariants;
  label: string;
  price: number;
};

export type Artist = {
  slug: string;
  label: string;
  arts: number;
};

export type Artists = Artist[];

export type ArtStyle = {
  slug: string;
  label: string;
  arts: number;
};

export type ArtStyles = ArtStyle[];

export type ArtVariants = {
  sizes: Size[];
  frames: Frame[];
  styles: Style[];
};

export type Art = {
  id: string | number;
  title: string;
  artist: string;
  artStyles: string[];
  imageUrls: string[];
  tags: string[];
  width: number;
  height: number;
} & ArtVariants;

export type ArtWithPrice = Art & { preFetchedPrice: MonetaryValue };

export type Arts = Art[];
export type ArtsWithPrice = ArtWithPrice[];

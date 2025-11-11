import { type Art, type Frame, type Size, type Style } from "@/types/art";
import { type SelectedVariant } from "@/types/cart";

export const SIZE_ORDER = ["xxs", "xs", "s", "m", "l", "xl", "xxl"] as const;
export const FRAME_ORDER = [
  "none",
  "neutral",
  "graphite",
  "white",
  "black",
] as const;
export const STYLE_ORDER = ["matte", "gloss", "texture"] as const;

export function sortSizes(sizes: Size[]): Size[] {
  return sizes.toSorted(
    (a, b) => SIZE_ORDER.indexOf(a.name) - SIZE_ORDER.indexOf(b.name),
  );
}

export function sortFrames(frame: Frame[]): Frame[] {
  return frame.toSorted(
    (a, b) => FRAME_ORDER.indexOf(a.name) - FRAME_ORDER.indexOf(b.name),
  );
}

export function sortStyles(style: Style[]): Style[] {
  return style.toSorted(
    (a, b) => STYLE_ORDER.indexOf(a.name) - STYLE_ORDER.indexOf(b.name),
  );
}

export const getVariants = (art: Art) => {
  const sizes = sortSizes(art.sizes);
  const frames = sortFrames(art.frames);
  const styles = sortStyles(art.styles);
  return { sizes, frames, styles };
};

export const getDefaultVariant = (art: Art) => {
  const size = sortSizes(art.sizes)[0];
  const frame = sortFrames(art.frames)[0];
  const style = sortStyles(art.styles)[0];
  return { size, frame, style };
};

export const getSelectedVariant = (art: Art, variant: SelectedVariant) => {
  const defaults = getDefaultVariant(art);
  const size = art.sizes.find((s) => s.name === variant.size) ?? defaults.size;
  const frame =
    art.frames.find((f) => f.name === variant.frame) ?? defaults.frame;
  const style =
    art.styles.find((s) => s.name === variant.style) ?? defaults.style;
  return { size, frame, style };
};

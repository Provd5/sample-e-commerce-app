import type { FC } from "react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { CardDescription, CardTitle } from "@/components/ui/card";
import { type Style } from "@/types/art";
import { type SelectedVariant } from "@/types/cart";

const StyleDescriptions: Record<Style["name"], string> = {
  matte:
    "With their soft, non-reflective finish, matte prints offer a smooth, velvety look that minimizes glare and enhances subtle tones. Ideal for pieces with gentle color palettes or intricate details, they bring an elegant, museum-quality feel to any space.",
  gloss:
    "With their gently reflective surface, glossy prints offer enhanced contrast, highlighting vibrant hues, deep blacks, and intricate details. Perfect for bold, colorful artworks or photography, they bring a luminous, eye-catching brilliance to your walls.",
  texture:
    "With a tactile, painterly surface, textured prints add depth and dimension that mimic the look and feel of traditional canvas or brushwork. This finish enhances the visual richness of the artwork, making each piece feel uniquely handcrafted and full of character.",
};

interface ArtDetailsStyleSelectorProps {
  variant: SelectedVariant["style"];
  styles: Style[];
  onChange: (value: SelectedVariant["style"]) => void;
  slim?: boolean;
}

export const ArtDetailsStyleSelector: FC<ArtDetailsStyleSelectorProps> = ({
  variant,
  styles,
  onChange,
  slim,
}) => {
  return (
    <>
      <div className="flex flex-col gap-2 pl-3">
        <CardTitle className="pl-1">Choose product style</CardTitle>
        <ButtonGroup>
          {styles.map((s) => (
            <Button
              key={s.name}
              className="gap-1.5 px-3"
              size={"lg"}
              variant={variant === s.name ? "default" : "outline"}
              onClick={() => onChange(s.name)}
            >
              <span className="capitalize">{s.label}</span>
            </Button>
          ))}
        </ButtonGroup>
        {!slim && (
          <CardDescription>{StyleDescriptions[variant]}</CardDescription>
        )}
      </div>
    </>
  );
};

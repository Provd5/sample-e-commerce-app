import type { FC } from "react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { type Size } from "@/types/art";
import { type SelectedVariant } from "@/types/cart";

interface ArtDetailsSizeSelectorProps {
  variant: SelectedVariant["size"];
  sizes: Size[];
  onChange: (value: SelectedVariant["size"]) => void;
}

export const ArtDetailsSizeSelector: FC<ArtDetailsSizeSelectorProps> = ({
  variant,
  sizes,
  onChange,
}) => {
  return (
    <>
      <div className="flex flex-col gap-2 pl-3">
        <CardTitle className="pl-1">Select size</CardTitle>
        <ButtonGroup>
          {sizes.map((s) => (
            <Button
              key={s.name}
              className={cn(variant === s.name && "gap-1.5 px-3")}
              size={variant === s.name ? "lg" : "icon-lg"}
              variant={variant === s.name ? "default" : "outline"}
              onClick={() => onChange(s.name)}
            >
              <span className="uppercase">{s.label}</span>
              {variant === s.name && (
                <span className="text-xs">{`${s.width} x ${s.height}cm`}</span>
              )}
            </Button>
          ))}
        </ButtonGroup>
      </div>
    </>
  );
};

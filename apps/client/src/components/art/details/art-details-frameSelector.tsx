import Image from "next/image";
import type { FC } from "react";

import { Button } from "@/components/ui/button";
import { CardDescription, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { type Frame } from "@/types/art";
import { type SelectedVariant } from "@/types/cart";

const FrameDescriptions: Record<Frame["name"], string> = {
  none: "A clean, contemporary look that lets the artwork speak for itself. Ideal for a minimalist display or for pairing with your own custom framing.",
  neutral:
    "A warm, balanced tone that complements any artwork without distraction. Versatile and timeless — perfect for effortless harmony in any setting.",
  graphite:
    "A sleek, modern gray with subtle metallic depth. Adds sophistication and a contemporary edge to your piece.",
  white:
    "Clean and minimal, white frames bring brightness and clarity, letting your artwork take center stage.",
  black:
    "Classic and bold, black frames offer striking contrast and refined elegance that never goes out of style.",
};

interface ArtDetailsFrameSelectorProps {
  variant: SelectedVariant["frame"];
  frames: Frame[];
  onChange: (value: SelectedVariant["frame"]) => void;
  slim?: boolean;
}

export const ArtDetailsFrameSelector: FC<ArtDetailsFrameSelectorProps> = ({
  variant,
  frames,
  onChange,
  slim,
}) => {
  return (
    <>
      <div className="flex flex-col gap-2 pl-3">
        <CardTitle className="pl-1">Add frame</CardTitle>
        <div className="flex gap-1">
          {frames.map((f) => (
            <Tooltip key={f.name}>
              <TooltipTrigger asChild>
                <Button
                  variant={"outline"}
                  size={"icon"}
                  className={cn(
                    "group/frames relative size-10 overflow-hidden rounded-full",
                    variant === f.name &&
                      "border-background! ring-foreground ring-2",
                  )}
                  onClick={() => onChange(f.name)}
                >
                  <Image
                    src={`/arts/frames/${f.name}.jpg`}
                    alt={f.label}
                    fill
                    className="transition-all duration-300 ease-in-out group-hover/frames:brightness-125"
                  />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p className="capitalize">{f.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        {!slim && (
          <CardDescription>{FrameDescriptions[variant]}</CardDescription>
        )}
      </div>
    </>
  );
};

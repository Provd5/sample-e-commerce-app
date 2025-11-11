import { Minus, Plus } from "lucide-react";
import type { FC } from "react";

import { Button } from "@/components/ui/button";
import { CardDescription, CardTitle } from "@/components/ui/card";

interface ArtDetailsQuantitySelectorProps {
  quantity: number;
  onChange: (mode: "increase" | "decrease") => void;
}

export const ArtDetailsQuantitySelector: FC<
  ArtDetailsQuantitySelectorProps
> = ({ quantity, onChange }) => {
  return (
    <>
      <div className="flex flex-col gap-2 pl-3">
        <CardTitle className="pl-1">Quantity</CardTitle>
        <div className="flex items-center gap-1">
          <Button
            variant={"outline"}
            size={"icon-sm"}
            className="rounded-full"
            onClick={() => onChange("decrease")}
          >
            <Minus />
          </Button>
          <CardDescription>{quantity}</CardDescription>

          <Button
            variant={"outline"}
            size={"icon-sm"}
            className="rounded-full"
            onClick={() => onChange("increase")}
          >
            <Plus />
          </Button>
        </div>
      </div>
    </>
  );
};

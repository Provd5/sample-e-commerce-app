"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@radix-ui/react-collapsible";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import type { FC } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { useToggleFilter } from "@/hooks/use-toggleFilter";
import { cn } from "@/lib/utils";
import { FRAME_ORDER, SIZE_ORDER, STYLE_ORDER } from "@/lib/utils/art-utils";

export const ArtsListSidebarFilters: FC = () => {
  const { toggleFilter, isSelected, activeFilters } = useToggleFilter();

  return (
    <>
      <SidebarFooter className="border-t">
        <Collapsible className="group/collapsible" defaultOpen>
          <SidebarGroup>
            <div className="flex items-center justify-between">
              <SidebarMenuButton className="w-fit" asChild variant={"outline"}>
                <CollapsibleTrigger>
                  Filters
                  {!!activeFilters && (
                    <span className="-ml-1 text-xs">({activeFilters})</span>
                  )}
                  <ChevronDown className="ml-auto transition-transform group-data-[state=closed]/collapsible:rotate-180" />
                </CollapsibleTrigger>
              </SidebarMenuButton>
              <Button variant={"link"} onClick={() => toggleFilter("none", "")}>
                Reset Filters
              </Button>
            </div>
            <CollapsibleContent>
              <SidebarGroupLabel>Sizes</SidebarGroupLabel>

              <div className="flex flex-wrap gap-0.5">
                {SIZE_ORDER.map((size) => (
                  <Button
                    variant={isSelected("size", size) ? "default" : "outline"}
                    key={size}
                    size={"icon"}
                    className="rounded-full"
                    onClick={() => toggleFilter("size", size)}
                  >
                    {size.toUpperCase()}
                  </Button>
                ))}
              </div>
              <SidebarGroupContent />

              <SidebarGroupLabel>Styles</SidebarGroupLabel>
              <div className="flex flex-wrap gap-1">
                {STYLE_ORDER.filter((s) => s !== "matte").map((style) => (
                  <Badge
                    key={style}
                    className="cursor-pointer capitalize"
                    variant={isSelected("style", style) ? "default" : "outline"}
                    onClick={() => toggleFilter("style", style)}
                  >
                    {style}
                  </Badge>
                ))}
              </div>

              <SidebarGroupLabel>Frames</SidebarGroupLabel>
              <div className="flex flex-wrap gap-1">
                {FRAME_ORDER.filter((f) => f !== "none").map((frame) => (
                  <Button
                    variant={"outline"}
                    key={frame}
                    size={"icon"}
                    className={cn(
                      "group/frames relative size-10 overflow-hidden rounded-full",
                      isSelected("frame", frame) &&
                        "border-background! ring-foreground ring-2",
                    )}
                    onClick={() => toggleFilter("frame", frame)}
                  >
                    <Image
                      src={`/arts/frames/${frame}.jpg`}
                      alt={frame}
                      fill
                      className="transition-all duration-300 ease-in-out group-hover/frames:brightness-125"
                    />
                  </Button>
                ))}
              </div>
              <SidebarGroupContent />
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      </SidebarFooter>
    </>
  );
};

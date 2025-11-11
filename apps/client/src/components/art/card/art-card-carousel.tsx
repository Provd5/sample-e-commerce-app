"use client";

import Image from "next/image";
import { type FC, useEffect, useState } from "react";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { areDimensionsClose, cn } from "@/lib/utils";
import { type Art } from "@/types/art";

interface ArtCardCarouselProps {
  art: Art;
}

export const ArtCardCarousel: FC<ArtCardCarouselProps> = ({ art }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [currentSnap, setCurrentSnap] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    api.on("init", () => {
      setCurrentSnap(api.selectedScrollSnap());
    });

    api.on("select", () => {
      setCurrentSnap(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <>
      <Carousel
        opts={{ watchDrag: false }}
        setApi={setApi}
        className="overflow-hidden rounded-t-lg"
      >
        <CarouselContent>
          {art.imageUrls.map((url, i) => (
            <CarouselItem
              key={url}
              className={cn(
                "relative",
                areDimensionsClose(art.width, art.height)
                  ? "aspect-square"
                  : art.width > art.height
                    ? "aspect-12/10"
                    : "aspect-10/12",
                currentSnap === i &&
                  "transition-transform duration-500 ease-in-out group-hover/card:scale-110",
              )}
            >
              <Image
                className="pointer-events-none object-cover select-none"
                src={url}
                alt={art.title}
                fill
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        {art.imageUrls.length > 1 && (
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-3">
            <CarouselPrevious className="static border" variant={"secondary"} />
            <CarouselNext className="static border" variant={"secondary"} />
          </div>
        )}
      </Carousel>
    </>
  );
};

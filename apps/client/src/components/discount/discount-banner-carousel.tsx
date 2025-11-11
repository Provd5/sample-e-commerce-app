"use client";

import Autoplay from "embla-carousel-autoplay";
import { type FC, useRef } from "react";

import { type Discounts } from "@/types/discount";

import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";

interface DiscountBannerCarouselProps {
  discounts: Discounts;
}

export const DiscountBannerCarousel: FC<DiscountBannerCarouselProps> = ({
  discounts,
}) => {
  const plugin = useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: true,
      active: discounts.length > 1,
    }),
  );

  return (
    <>
      <Carousel
        opts={{ watchDrag: false, loop: true }}
        plugins={[plugin.current]}
        onMouseEnter={plugin.current.stop}
        onMouseLeave={() => plugin.current.play()}
        orientation="vertical"
        className="w-full"
      >
        <CarouselContent className="h-44 md:h-34">
          {discounts.map((discount) => (
            <CarouselItem key={discount.id}>
              <div className="flex h-full items-center justify-center">
                <span className="px-3 text-center text-3xl font-black md:text-4xl">
                  {discount.label}
                </span>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </>
  );
};

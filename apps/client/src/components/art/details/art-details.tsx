import { dehydrate, Hydrate } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { type FC, use } from "react";

import getQueryClient from "@/app/getQueryClient";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ART_PRICE_KEYS } from "@/hooks/use-fetchArtPrice";
import { fetchArtCalculatedPrice, fetchArtWithPrice } from "@/lib/queries/art";
import { getDefaultVariant } from "@/lib/utils/art-utils";
import { type Art } from "@/types/art";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../ui/carousel";
import { ArtDetailsInteractions } from "./art-details-interactions";

interface ArtDetailsProps {
  id: Art["id"];
}

export const ArtDetails: FC<ArtDetailsProps> = ({ id }) => {
  const art = use(fetchArtWithPrice(id));

  if (!art) notFound();

  const defaultVariant = getDefaultVariant(art);

  const queryClient = getQueryClient();
  use(
    queryClient.prefetchQuery({
      queryKey: [
        ART_PRICE_KEYS.calculated,
        art.id,
        defaultVariant.size.name,
        defaultVariant.frame.name,
        defaultVariant.style.name,
      ],
      queryFn: () =>
        fetchArtCalculatedPrice(
          art.id,
          defaultVariant.size.name,
          defaultVariant.frame.name,
          defaultVariant.style.name,
        ),
    }),
  );
  const dehydratedState = dehydrate(queryClient);

  return (
    <>
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-12 lg:px-12">
        <Carousel className="w-full self-start overflow-hidden border lg:sticky lg:top-(--navbar-height) lg:w-7/12 lg:rounded-2xl">
          <CarouselContent>
            {art.imageUrls.map((url) => (
              <CarouselItem
                key={url}
                className="relative aspect-square max-h-[700px]"
              >
                <Image
                  className="pointer-events-none object-contain select-none"
                  src={url}
                  alt={art.title}
                  fill
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          {art.imageUrls.length > 1 && (
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-3">
              <CarouselPrevious
                className="static border"
                variant={"secondary"}
              />
              <CarouselNext className="static border" variant={"secondary"} />
            </div>
          )}
        </Carousel>
        <Card className="mx-auto w-full max-w-11/12 lg:w-5/12">
          <CardHeader className="flex flex-col">
            <h1 className="text-3xl font-bold">{art.title}</h1>
            <h2 className="text-muted-foreground text-2xl">by {art.artist}</h2>
          </CardHeader>
          <Hydrate state={dehydratedState}>
            <ArtDetailsInteractions art={art} />
          </Hydrate>
        </Card>
      </div>
    </>
  );
};

export const ArtDetailsSkeleton: FC = () => {
  return (
    <>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2">
        <Button className="self-start" disabled variant={"link"} size={"lg"}>
          {"< Back"}
        </Button>
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-12 lg:px-12">
          <Skeleton className="aspect-square max-h-[700px] w-full self-start border lg:w-7/12 lg:rounded-2xl" />
          <Card className="mx-auto w-full max-w-11/12 lg:w-5/12">
            <CardHeader className="flex flex-col">
              <Skeleton className="h-9 w-10/12" />
              <Skeleton className="h-8 w-5/12" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1 pl-3">
                  <Skeleton className="h-4 w-32 pl-1" />
                  <Skeleton className="h-10 w-6/12 rounded-xl" />
                  <div className="flex flex-col gap-1">
                    <Skeleton className="h-5 w-11/12" />
                    <Skeleton className="h-5 w-7/12" />
                    <Skeleton className="h-5 w-9/12" />
                    <Skeleton className="h-5 w-10/12" />
                  </div>
                </div>
                <div className="flex flex-col gap-1 pl-3">
                  <Skeleton className="h-4 w-24 pl-1" />
                  <Skeleton className="h-10 w-5/12 rounded-xl" />
                </div>

                <div className="flex flex-col gap-1 pl-3">
                  <Skeleton className="h-4 w-16 pl-1" />
                  <div className="flex gap-1">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Skeleton key={i} className="size-10 rounded-full" />
                    ))}
                  </div>
                  <div className="flex flex-col gap-1">
                    <Skeleton className="h-5 w-11/12" />
                    <Skeleton className="h-5 w-9/12" />
                    <Skeleton className="h-5 w-10/12" />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="mt-auto">
              <div className="flex grow flex-col gap-3">
                <Skeleton className="mx-3 h-9 w-28 self-end" />
                <Button className="w-full" size={"lg"} disabled>
                  <Loader2 className="animate-spin" />
                  Add to cart
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
};

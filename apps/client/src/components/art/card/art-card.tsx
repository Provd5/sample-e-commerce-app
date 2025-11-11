import { type FC } from "react";

import { sortSizes, sortStyles } from "@/lib/utils/art-utils";
import { type ArtWithPrice } from "@/types/art";

import { Badge } from "../../ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "../../ui/card";
import { LinkWithReturn } from "../link-with-return";
import { ArtCardCarousel } from "./art-card-carousel";
import { ArtCardPrice } from "./art-card-price";

interface ArtCardProps {
  art: ArtWithPrice;
}

export const ArtCard: FC<ArtCardProps> = ({ art }) => {
  const sortedSizes = sortSizes(art.sizes);
  const sortedStyles = sortStyles(art.styles);

  return (
    <>
      <LinkWithReturn href={`/art/${art.id}`}>
        <Card
          key={art.id}
          className="group/card hover:shadow-muted-foreground relative pt-0 transition-shadow duration-300"
        >
          <div className="absolute top-3 right-3 z-10 flex gap-1">
            {sortedStyles
              .filter((s) => s.name !== "matte")
              .map((style) => (
                <Badge
                  key={style.name}
                  className="capitalize"
                  variant={"secondary"}
                >
                  {style.label}
                </Badge>
              ))}
          </div>

          <ArtCardCarousel art={art} />

          <div className="flex grow flex-col justify-between gap-5">
            <CardContent className="px-3 py-2">
              <CardTitle className="line-clamp-2 text-lg first-letter:uppercase">
                {art.title}
              </CardTitle>
              <CardDescription className="text-md line-clamp-1 capitalize">
                {art.artist}
              </CardDescription>
              <div className="mt-1.5 -ml-1 flex flex-wrap gap-1 pr-3 font-thin capitalize">
                {art.artStyles
                  .sort((a, b) => (a > b ? 0 : 1))
                  .map((style) => (
                    <Badge variant={"outline"} key={style}>
                      {style}
                    </Badge>
                  ))}
              </div>
            </CardContent>

            <CardFooter>
              <div className="flex grow flex-col items-end gap-3">
                <div className="flex flex-col gap-0.5 self-start">
                  <p className="text-muted-foreground text-sm font-thin">
                    Available sizes:
                  </p>
                  <div className="-ml-1 flex gap-0.5">
                    {sortedSizes.map((size) => (
                      <Badge
                        className="size-6"
                        key={size.name}
                        variant={"secondary"}
                      >
                        {size.label.toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                </div>

                <ArtCardPrice art={art} />
              </div>
            </CardFooter>
          </div>
        </Card>
      </LinkWithReturn>
    </>
  );
};

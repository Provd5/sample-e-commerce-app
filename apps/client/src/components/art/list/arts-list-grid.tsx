import { type FC, use } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { fetchArtsWithPrice } from "@/lib/queries/art";
import { type Filters } from "@/types/db";

import { ArtCard } from "../card/art-card";

interface ArtsListGridProps {
  categoryParam: string | undefined;
  filtersParams: Partial<Record<Filters, string>>;
}

export const ArtsListGrid: FC<ArtsListGridProps> = ({
  categoryParam,
  filtersParams,
}) => {
  const artsWithPrice = use(fetchArtsWithPrice(categoryParam, filtersParams));

  if (!artsWithPrice.length)
    return (
      <div className="flex justify-center">
        <p className="text-muted-foreground text-3xl">
          No items found with the applied filters
        </p>
      </div>
    );

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-10 2xl:grid-cols-4">
        {artsWithPrice.map((art) => (
          <ArtCard key={art.id} art={art} />
        ))}
      </div>
    </>
  );
};

export const ArtsListGridSkeleton: FC = () => {
  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-10 2xl:grid-cols-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <Skeleton key={i} className="h-[700px] rounded-xl" />
        ))}
      </div>
    </>
  );
};

import Image from "next/image";
import { type FC, use } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { fetchArtStyle } from "@/lib/queries/artStyle";

interface ArtsListCategoryArtStyleProps {
  categoryValue: string;
}

export const ArtsListCategoryArtStyle: FC<ArtsListCategoryArtStyleProps> = ({
  categoryValue,
}) => {
  const artStyle = use(fetchArtStyle(categoryValue));

  if (!artStyle) return null;

  return (
    <>
      <div className="flex gap-3 border-b px-3">
        <div className="relative aspect-square h-56">
          {artStyle.imageUrl && (
            <Image
              className="object-contain object-top-right"
              fill
              src={artStyle.imageUrl}
              alt={artStyle.label}
            />
          )}
        </div>
        <div className="flex flex-col gap-3 pb-3 xl:max-w-2/3">
          <h1 className="text-xl font-bold">{artStyle.label}</h1>
          <p className="text-sm">{artStyle.description}</p>
        </div>
      </div>
    </>
  );
};

export const ArtsListCategoryArtStyleSkeleton: FC = () => {
  return (
    <>
      <div className="flex gap-3 border-b px-3">
        <Skeleton className="aspect-square h-56" />
        <div className="flex w-full flex-col gap-3 xl:max-w-2/3">
          <Skeleton className="h-7 w-1/12" />
          <Skeleton className="h-5 w-9/12" />
          <Skeleton className="h-5 w-8/12" />
        </div>
      </div>
    </>
  );
};

import { type FC, Suspense } from "react";

import {
  ArtsListCategoryContentArtist,
  ArtsListCategoryContentArtistSkeleton,
} from "./arts-list-category-artist";
import {
  ArtsListCategoryArtStyle,
  ArtsListCategoryArtStyleSkeleton,
} from "./arts-list-category-artStyle";

interface ArtsListCategoryProps {
  categoryParam: string | undefined;
}

export const ArtsListCategory: FC<ArtsListCategoryProps> = ({
  categoryParam,
}) => {
  if (!categoryParam) return null;
  const [cKey, cValue] = categoryParam.split(",");

  if (!cValue || (cKey !== "artist" && cKey !== "artStyle")) {
    return null;
  }

  if (cKey === "artist") {
    return (
      <Suspense
        key={`${cKey}-${cValue}`}
        fallback={<ArtsListCategoryContentArtistSkeleton />}
      >
        <ArtsListCategoryContentArtist categoryValue={cValue} />
      </Suspense>
    );
  }

  if (cKey === "artStyle")
    return (
      <Suspense
        key={`${cKey}-${cValue}`}
        fallback={<ArtsListCategoryArtStyleSkeleton />}
      >
        <ArtsListCategoryArtStyle categoryValue={cValue} />
      </Suspense>
    );
};

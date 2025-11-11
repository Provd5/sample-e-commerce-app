import Link from "next/link";
import { type FC, Suspense } from "react";

import {
  DiscountBanner,
  DiscountBannerSkeleton,
} from "@/components/discount/discount-banner";
import { Button } from "@/components/ui/button";
import { type Filters } from "@/types/db";

import { ArtsListCategory } from "./arts-list-category";
import { ArtsListGrid, ArtsListGridSkeleton } from "./arts-list-grid";
import { ArtsListSidebar } from "./arts-list-sidebar";

interface ArtsListProps {
  categoryParam: string | undefined;
  filtersParams: Partial<Record<Filters, string>>;
}

export const ArtsList: FC<ArtsListProps> = ({
  categoryParam,
  filtersParams,
}) => {
  return (
    <>
      <div className="px-3 md:ml-(--sidebar-width) xl:px-12">
        <ArtsListSidebar />
        <div className="mb-6">
          <Suspense fallback={<DiscountBannerSkeleton />}>
            <DiscountBanner />
          </Suspense>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            {categoryParam && (
              <Button
                variant={"link"}
                size={"lg"}
                className="self-start"
                asChild
              >
                <Link href={"/"}>{"< Back to all"}</Link>
              </Button>
            )}
            <ArtsListCategory categoryParam={categoryParam} />
          </div>
          <Suspense
            key={`${categoryParam}-${filtersParams.frame}-${filtersParams.size}-${filtersParams.style}`}
            fallback={<ArtsListGridSkeleton />}
          >
            <ArtsListGrid
              categoryParam={categoryParam}
              filtersParams={filtersParams}
            />
          </Suspense>
        </div>
      </div>
    </>
  );
};

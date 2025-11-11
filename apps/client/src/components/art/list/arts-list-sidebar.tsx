import { type FC, Suspense } from "react";

import { Sidebar } from "@/components/ui/sidebar";

import {
  ArtsListSidebarContent,
  ArtsListSidebarContentSkeleton,
} from "./arts-list-sidebar-content";
import { ArtsListSidebarFilters } from "./arts-list-sidebar-filters";

export const ArtsListSidebar: FC = () => {
  return (
    <>
      <Sidebar
        variant="floating"
        className="pt-[calc(var(--navbar-height)+0.5rem)]"
      >
        <Suspense fallback={<ArtsListSidebarContentSkeleton />}>
          <ArtsListSidebarContent />
        </Suspense>
        <ArtsListSidebarFilters />
      </Sidebar>
    </>
  );
};

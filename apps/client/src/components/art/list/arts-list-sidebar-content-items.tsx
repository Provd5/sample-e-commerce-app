"use client";

import { type FC } from "react";

import {
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useChangeCategory } from "@/hooks/use-changeCategory";
import { cn } from "@/lib/utils";
import { type Category } from "@/types/db";

interface ArtsListSidebarContentItemsProps {
  category: Category;
  items: {
    slug: string;
    label: string;
    arts: number;
  }[];
}

export const ArtsListSidebarContentItems: FC<
  ArtsListSidebarContentItemsProps
> = ({ category, items }) => {
  const { handleChangeCategory, isActive } = useChangeCategory(category);

  return (
    <>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.slug}>
            <SidebarMenuButton
              onClick={() => handleChangeCategory(item.slug)}
              className={cn(isActive(item.slug) && "bg-foreground/30")}
            >
              {item.label}
            </SidebarMenuButton>
            <SidebarMenuBadge>{item.arts}</SidebarMenuBadge>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </>
  );
};

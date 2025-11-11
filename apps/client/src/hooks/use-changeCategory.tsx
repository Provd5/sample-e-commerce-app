import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { type Category } from "@/types/db";

export const useChangeCategory = (category: Category) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const selectedCategory = searchParams.get("category");

  const isActive = (v: string) => {
    return `${category},${v}` === selectedCategory;
  };

  const handleChangeCategory = (value: string | null) => {
    const params = new URLSearchParams(searchParams);

    if (isActive(value || "")) {
      params.delete("category");
    } else {
      params.set("category", `${category},${value}` || "all");
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  return { handleChangeCategory, isActive };
};

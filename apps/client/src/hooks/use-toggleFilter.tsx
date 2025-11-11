import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { type Filters } from "@/types/db";

export const useToggleFilter = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const selectedSizes = searchParams.get("size")?.split(",") || [];
  const selectedFrames = searchParams.get("frame")?.split(",") || [];
  const selectedStyles = searchParams.get("style")?.split(",") || [];
  const activeFilters =
    selectedSizes.length + selectedFrames.length + selectedStyles.length;

  const isSelected = (key: Filters, value: string): boolean => {
    switch (key) {
      case "size":
        return selectedSizes.includes(value);
      case "frame":
        return selectedFrames.includes(value);
      case "style":
        return selectedStyles.includes(value);
      default:
        return false;
    }
  };

  const toggleFilter = (key: Filters | "none", value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (key === "none") {
      params.delete("size");
      params.delete("frame");
      params.delete("style");
      router.push(`${pathname}?${params.toString()}`);
      return;
    }

    let currentValues: string[];
    let newValues: string[];

    switch (key) {
      case "size":
        currentValues = selectedSizes;
        break;
      case "frame":
        currentValues = selectedFrames;
        break;
      case "style":
        currentValues = selectedStyles;
        break;
      default:
        currentValues = [];
        break;
    }

    if (currentValues.includes(value)) {
      newValues = currentValues.filter((v) => v !== value);
    } else {
      newValues = [...currentValues, value];
    }

    if (newValues.length) {
      params.set(key, newValues.join(","));
    } else {
      params.delete(key);
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  return { toggleFilter, isSelected, activeFilters };
};

"use server";

import { cacheLife } from "next/cache";
import slugify from "slugify";

import { delay } from "@/lib/utils";
import { type ArtStyles } from "@/types/art";
import { type ArtStyle } from "@/types/artStyle";

import { artStyleMap, data } from "../utils/fetch-utils";

export async function fetchArtStyles(): Promise<ArtStyles> {
  "use cache";
  cacheLife("hours");
  try {
    await delay();

    const countMap = new Map<string, number>();
    // Flatten and count art styles
    data.arts.forEach((art) => {
      art.artStyles.forEach((style) => {
        countMap.set(style, (countMap.get(style) || 0) + 1);
      });
    });

    const artStyles = Array.from(countMap.entries()).map(([label, count]) => ({
      slug: slugify(label, { lower: true }),
      label,
      arts: count,
    }));

    return artStyles.sort((a, b) => a.label.localeCompare(b.label));
  } catch (error) {
    console.error("Error fetching art styles:", error);
    return [];
  }
}

export async function fetchArtStyle(
  slug: ArtStyle["slug"],
): Promise<ArtStyle | null> {
  "use cache";
  cacheLife("days");
  try {
    await delay();

    return artStyleMap.get(slug) ?? null;
  } catch (error) {
    console.error(`Error fetching artStyle with slug ${slug}:`, error);
    return null;
  }
}

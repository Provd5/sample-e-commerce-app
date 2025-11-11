"use server";

import { cacheLife } from "next/cache";
import slugify from "slugify";

import { delay } from "@/lib/utils";
import { type Artists } from "@/types/art";
import { type Artist } from "@/types/artist";

import { artistMap, data } from "../utils/fetch-utils";

export async function fetchArtists(): Promise<Artists> {
  "use cache";
  cacheLife("hours");
  try {
    await delay();

    const countMap = new Map<string, number>();
    // Count number of artworks per artist
    data.arts.forEach((art) => {
      countMap.set(art.artist, (countMap.get(art.artist) || 0) + 1);
    });

    // Convert to array with slugs
    const artists = Array.from(countMap.entries()).map(([label, count]) => ({
      slug: slugify(label, { lower: true, strict: true, locale: "en" }),
      label,
      arts: count,
    }));

    return artists.sort((a, b) => a.label.localeCompare(b.label));
  } catch (error) {
    console.error("Error fetching artists:", error);
    return [];
  }
}

export async function fetchArtist(
  slug: Artist["slug"],
): Promise<Artist | null> {
  "use cache";
  cacheLife("days");
  try {
    await delay();

    return artistMap.get(slug) ?? null;
  } catch (error) {
    console.error(`Error fetching artist with slug ${slug}:`, error);
    return null;
  }
}

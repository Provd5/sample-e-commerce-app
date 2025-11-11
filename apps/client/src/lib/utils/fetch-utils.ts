import { readFile } from "fs/promises";

import { type DbType } from "@/types/db";

export const data = await readFileData();
export const artMap = new Map(data.arts.map((a) => [a.id.toString(), a]));
export const artistMap = new Map(data.artists.map((a) => [a.slug, a]));
export const artStyleMap = new Map(data.artStyles.map((a) => [a.slug, a]));
export const discountsMap = new Map(
  data.discounts.map((a) => [a.id.toString(), a]),
);
export const shippingsMap = new Map(data.shippings.map((a) => [a.code, a]));

export async function readFileData(): Promise<DbType> {
  const jsonData = await readFile("./src/lib/dummy_db.json", "utf-8");
  return JSON.parse(jsonData);
}

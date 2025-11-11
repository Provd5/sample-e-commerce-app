import { ArtsList } from "@/components/art/list/arts-list";
import { type Filters } from "@/types/db";

export default async function Home(props: PageProps<"/">) {
  const { category, size, frame, style } = await props.searchParams;
  const categoryParam = Array.isArray(category) ? category[0] : category;
  const filtersParams: Partial<Record<Filters, string>> = {};
  if (typeof size === "string") filtersParams.size = size;
  if (typeof frame === "string") filtersParams.frame = frame;
  if (typeof style === "string") filtersParams.style = style;

  return (
    <ArtsList categoryParam={categoryParam} filtersParams={filtersParams} />
  );
}

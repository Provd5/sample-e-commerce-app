import Link from "next/link";

import { ArtDetails } from "@/components/art/details/art-details";
import { Button } from "@/components/ui/button";

export default async function ArtDetailsPage(props: PageProps<"/art/[id]">) {
  const { id } = await props.params;
  const { from } = await props.searchParams;
  const fromUrl = typeof from === "string" ? from : "/";

  return (
    <>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2">
        <Button className="self-start" asChild variant={"link"} size={"lg"}>
          <Link href={fromUrl}>{"< Back"}</Link>
        </Button>
        <ArtDetails id={id} />
      </div>
    </>
  );
}

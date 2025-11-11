import { Loader2 } from "lucide-react";
import type { FC } from "react";

export const PageLoader: FC = () => {
  return (
    <>
      <div className="flex size-full grow items-center justify-center">
        <Loader2 className="size-20 animate-spin duration-75" />
      </div>
    </>
  );
};

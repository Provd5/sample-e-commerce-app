"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { FC } from "react";

import { cn } from "@/lib/utils";

interface LinkWithReturnProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export const LinkWithReturn: FC<LinkWithReturnProps> = ({
  href,
  children,
  className,
}) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const currentUrl =
    pathname + (searchParams.toString() ? `?${searchParams.toString()}` : "");

  return (
    <>
      <Link
        href={{ pathname: href, query: { from: currentUrl } }}
        className={cn("grid", className)}
      >
        {children}
      </Link>
    </>
  );
};

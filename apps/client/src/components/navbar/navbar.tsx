import Link from "next/link";
import { type FC } from "react";

import { NavbarShoppingCart } from "./navbar-shoppingCart";

export const Navbar: FC = () => {
  return (
    <>
      <div className="bg-card fixed z-50 flex h-(--navbar-height) w-full items-center">
        <nav className="mx-auto w-full max-w-7xl px-6 2xl:px-0">
          <div className="flex items-center justify-between">
            <Link href={"/"}>
              <p className="text-xl">
                sample
                <span className="font-black text-teal-400">e</span>
                commerce
                <span className="font-black text-teal-400">app</span>
              </p>
            </Link>
            <NavbarShoppingCart />
          </div>
        </nav>
      </div>
    </>
  );
};

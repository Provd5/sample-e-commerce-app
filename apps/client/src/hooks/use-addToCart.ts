import { useState } from "react";

import { useCartStore } from "@/stores/cart/cart-provider";
import { type Product } from "@/types/cart";

export function useAddToCart() {
  const [isSuccess, setIsSuccess] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = (isAvailable: boolean, item: Product) => {
    if (!isAvailable || isSuccess) return;

    addToCart(item);
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
    }, 300);
  };

  return { handleAddToCart, isSuccess: isSuccess };
}

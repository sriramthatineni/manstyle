import { useCartStore } from "@/store/cartStore";
import type { CartItem } from "@/types";

export function useCart() {
  const {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItemCount,
    getTotal,
  } = useCartStore();

  const itemCount = getItemCount();
  const total = getTotal();

  const isInCart = (productId: string, size: string, color: string) =>
    items.some(
      (i) => i.productId === productId && i.size === size && i.color === color,
    );

  return {
    items,
    itemCount,
    total,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
  };
}

export type { CartItem };

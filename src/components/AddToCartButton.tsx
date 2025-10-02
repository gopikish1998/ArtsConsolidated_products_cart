"use client";

import { useCartStore, type CartItem } from "@/store/cart";

export default function AddToCartButton({
  product,
  className,
}: {
  product: Omit<CartItem, "quantity">;
  className?: string;
}) {
  const addItem = useCartStore((s) => s.addItem);
  return (
    <button
      onClick={() => addItem(product, 1)}
      className={`px-6 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 ${className}`}
    >
      Add to cart
    </button>
  );
}

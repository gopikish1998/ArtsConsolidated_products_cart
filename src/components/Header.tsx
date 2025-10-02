"use client";

import Link from "next/link";
import { useCartStore, type CartItem } from "@/store/cart";

export default function Header() {
  const items = useCartStore((s) => s.items);
  const count = items.reduce((sum: number, i: CartItem) => sum + i.quantity, 0);
  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold text-gray-900">
          DummyShop
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-gray-900 hover:text-blue-600 hover:underline transition-colors"
          >
            Home
          </Link>
          <Link
            href="/cart"
            className="relative text-gray-900 hover:text-blue-600 hover:underline transition-colors"
          >
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 inline-flex items-center justify-center text-xs bg-blue-600 text-white rounded-full w-5 h-5">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

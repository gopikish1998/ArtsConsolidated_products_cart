"use client";

import { useCartStore, type CartItem } from "@/store/cart";
import Image from "next/image";
import Link from "next/link";

function CartItem({ item }: { item: CartItem }) {
  const { increment, decrement, removeItem } = useCartStore();
  const totalPrice = (item.price * item.quantity).toFixed(2);

  return (
    <div className="flex gap-4 border-b py-4">
      <div className="relative w-20 h-20 bg-gray-100 rounded">
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1">
        <h3 className="font-medium">{item.title}</h3>
        <p className="text-gray-600">
          ${item.price.toFixed(2)} × {item.quantity}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <button
            onClick={() => decrement(item.id)}
            className="w-6 h-6 flex items-center justify-center border rounded"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span>{item.quantity}</span>
          <button
            onClick={() => increment(item.id)}
            className="w-6 h-6 flex items-center justify-center border rounded"
            aria-label="Increase quantity"
          >
            +
          </button>
          <button
            onClick={() => removeItem(item.id)}
            className="ml-2 text-sm text-red-600 hover:underline"
          >
            Remove
          </button>
        </div>
      </div>
      <div className="font-medium">${totalPrice}</div>
    </div>
  );
}

export default function CartPage() {
  const { items, clear } = useCartStore();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-600 mb-6">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link
          href="/"
          className="inline-block bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Your Cart ({totalItems} items)
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          <button
            onClick={clear}
            className="text-sm text-red-600 hover:underline"
          >
            Clear cart
          </button>
        </div>

        <div className="border rounded-lg p-6 h-fit">
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal ({totalItems} items)</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between font-medium">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <button className="w-full mt-6 px-6 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

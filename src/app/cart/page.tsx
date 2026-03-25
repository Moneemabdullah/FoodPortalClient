"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();

  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-base-200 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center py-16">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h1>
            <p className="text-gray-500 mb-6">Looks like you haven&apos;t added any meals yet</p>
            <Link href="/meals" className="btn btn-primary">
              Browse Meals
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.meal.id} className="card bg-base-100 shadow-lg">
                  <div className="card-body flex flex-row items-center gap-4">
                  <div className="w-24 h-24 bg-base-200 rounded-lg overflow-hidden flex-shrink-0">
                    {item.meal.image ? (
                      <img
                        src={item.meal.image}
                        alt={item.meal.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = "none";
                          target.nextElementSibling?.classList.remove("hidden");
                        }}
                      />
                    ) : null}
                    <div className={`w-full h-full flex items-center justify-center ${item.meal.image ? "hidden" : ""}`}>
                      <span className="text-3xl">🍽️</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{item.meal.title}</h3>
                    <p className="text-gray-500 text-sm">{item.meal.category?.name}</p>
                    <p className="text-primary font-bold mt-1">${item.meal.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="btn btn-sm btn-outline"
                      onClick={() => updateQuantity(item.meal.id, item.quantity - 1)}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-semibold">{item.quantity}</span>
                    <button
                      className="btn btn-sm btn-outline"
                      onClick={() => updateQuantity(item.meal.id, item.quantity + 1)}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">
                      ${(item.meal.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      className="btn btn-sm btn-ghost text-red-500"
                      onClick={() => removeItem(item.meal.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="card bg-base-100 shadow-lg sticky top-24">
              <div className="card-body">
                <h2 className="card-title">Order Summary</h2>
                <div className="divider"></div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span>$2.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax</span>
                    <span>${(total * 0.1).toFixed(2)}</span>
                  </div>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">
                    ${(total + 2 + total * 0.1).toFixed(2)}
                  </span>
                </div>
                <button
                  className="btn btn-primary w-full mt-4"
                  onClick={() => router.push("/checkout")}
                >
                  Proceed to Checkout
                </button>
                <button
                  className="btn btn-ghost w-full mt-2"
                  onClick={clearCart}
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem } from "@/store/cart-store";

interface CartItemCardProps {
  item: CartItem;
  onUpdateQuantity: (mealId: string, quantity: number) => void;
  onRemove: (mealId: string) => void;
}

export function CartItemCard({ item, onUpdateQuantity, onRemove }: CartItemCardProps) {
  return (
    <div className="card bg-base-100 shadow-lg">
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
            onClick={() => onUpdateQuantity(item.meal.id, item.quantity - 1)}
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-12 text-center font-semibold">{item.quantity}</span>
          <button
            className="btn btn-sm btn-outline"
            onClick={() => onUpdateQuantity(item.meal.id, item.quantity + 1)}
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
            onClick={() => onRemove(item.meal.id)}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

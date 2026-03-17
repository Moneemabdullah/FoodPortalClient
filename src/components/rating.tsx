"use client";

import { Star } from "lucide-react";

interface RatingProps {
  value: number;
  onChange?: (value: number) => void;
  readonly?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Rating({ value, onChange, readonly = false, size = "md" }: RatingProps) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((rating) => (
        <button
          key={rating}
          type="button"
          disabled={readonly}
          onClick={() => !readonly && onChange?.(rating)}
          className={`${readonly ? "cursor-default" : "cursor-pointer hover:scale-110"} transition-transform`}
        >
          <Star
            className={`${sizes[size]} ${
              rating <= value
                ? "text-yellow-500 fill-yellow-500"
                : "text-gray-300"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

interface RatingSummaryProps {
  averageRating: number;
  totalReviews: number;
}

export function RatingSummary({ averageRating, totalReviews }: RatingSummaryProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
        <span className="font-semibold">{averageRating.toFixed(1)}</span>
      </div>
      <span className="text-gray-500">({totalReviews} reviews)</span>
    </div>
  );
}

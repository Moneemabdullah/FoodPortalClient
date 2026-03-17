import Link from "next/link";
import { Meal } from "@/types";

interface MealCardProps {
  meal: Meal;
  showProvider?: boolean;
}

export function MealCard({ meal, showProvider = false }: MealCardProps) {
  return (
    <Link href={`/meals/${meal.id}`} className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
      <figure className="h-48 overflow-hidden">
        {meal.image ? (
          <img src={meal.image} alt={meal.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-base-200 flex items-center justify-center">
            <span className="text-4xl">🍽️</span>
          </div>
        )}
      </figure>
      <div className="card-body">
        <h3 className="card-title text-lg">{meal.title}</h3>
        <p className="text-gray-500 text-sm line-clamp-2">
          {meal.description || "Delicious meal"}
        </p>
        <div className="flex justify-between items-center mt-2">
          <span className="text-xl font-bold text-primary">${meal.price}</span>
          <span className="text-sm text-gray-500">{meal.category?.name}</span>
        </div>
        {showProvider && meal.provider && (
          <p className="text-sm text-gray-500 mt-1">{meal.provider.restaurantName}</p>
        )}
      </div>
    </Link>
  );
}

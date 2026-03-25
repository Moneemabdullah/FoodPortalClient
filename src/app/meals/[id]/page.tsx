"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { mealService, reviewService } from "@/services";
import { useCartStore } from "@/store";
import { Meal, Review } from "@/types";
import { Star, ShoppingCart, MapPin, Loader2, Minus, Plus } from "lucide-react";

export default function MealDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCartStore();
  const [meal, setMeal] = useState<Meal | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const mealId = params.id as string;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [mealRes, reviewsRes] = await Promise.all([
          mealService.getById(mealId),
          reviewService.getByMeal(mealId),
        ]);
        setMeal(mealRes.data ?? null);
        setReviews(reviewsRes.data ?? []);
      } catch (error) {
        console.error("Error fetching meal:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [mealId]);

  const handleAddToCart = () => {
    if (meal) {
      setAdding(true);
      addItem(meal, quantity);
      setTimeout(() => {
        setAdding(false);
        router.push("/cart");
      }, 500);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!meal) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-xl text-gray-500">Meal not found</p>
          <Link href="/meals" className="btn btn-primary mt-4">
            Back to Meals
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <Link href="/meals" className="btn btn-ghost mb-6">
          &larr; Back to Meals
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="card bg-base-100 shadow-lg">
            <figure className="h-96">
              {meal.image ? (
                <img 
                  src={meal.image} 
                  alt={meal.title} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = "none";
                    target.nextElementSibling?.classList.remove("hidden");
                  }}
                />
              ) : null}
              <div className={`w-full h-full bg-base-200 flex items-center justify-center ${meal.image ? "hidden" : ""}`}>
                <span className="text-8xl">🍽️</span>
              </div>
            </figure>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <span className="badge badge-primary">{meal.category?.name}</span>
              <h1 className="text-3xl font-bold mt-2">{meal.title}</h1>
              <p className="text-gray-500 mt-2">{meal.description || "No description available"}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold">4.5</span>
              </div>
              <span className="text-gray-500">({reviews.length} reviews)</span>
            </div>

            {meal.provider && (
              <Link
                href={`/providers/${meal.provider.id}`}
                className="card bg-base-100 shadow-sm p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">R</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">{meal.provider.restaurantName}</h3>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <MapPin className="w-4 h-4" />
                      <span>{meal.provider.location?.thana}</span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            <div className="divider"></div>

            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold text-primary">${meal.price}</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="join">
                <button
                  className="btn join-item"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="btn join-item px-6">{quantity}</span>
                <button
                  className="btn join-item"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                className="btn btn-primary flex-1"
                onClick={handleAddToCart}
                disabled={adding}
              >
                {adding ? (
                  <span className="loading loading-spinner"></span>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Reviews</h2>
          {reviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="card bg-base-100 shadow-sm">
                  <div className="card-body">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold">
                            {review.user?.name?.[0] || "U"}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{review.user?.name || "Anonymous"}</h4>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    {review.comment && (
                      <p className="mt-2 text-gray-600">{review.comment}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

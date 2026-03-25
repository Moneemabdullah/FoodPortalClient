"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { mealService, categoryService } from "@/services";
import { Meal, Category } from "@/types";
import { Search, Filter, Star, Loader2 } from "lucide-react";

function MealsContent() {
  const searchParams = useSearchParams();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("categoryId") || "");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryService.getAll();
        setCategories(res.data || []);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchMeals = async () => {
      setLoading(true);
      try {
        const res = await mealService.getAll({
          search: search || undefined,
          categoryId: selectedCategory || undefined,
          minPrice: priceRange[0] || undefined,
          maxPrice: priceRange[1] || undefined,
        });
        setMeals(res.data || []);
      } catch (error) {
        console.error("Error fetching meals:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMeals();
  }, [search, selectedCategory, priceRange]);

  return (
    <div className="min-h-screen bg-base-200 pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Browse Meals</h1>
          <p className="text-gray-500 mt-2">Find your favorite dishes from top restaurants</p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search meals..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input input-bordered w-full pl-12"
            />
          </div>
          <button
            className="btn btn-outline"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-5 h-5" />
            Filters
          </button>
        </div>

        {showFilters && (
          <div className="card bg-base-100 mb-8 p-4">
            <div className="flex flex-wrap gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Category</span>
                </label>
                <select
                  className="select select-bordered"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Min Price: ${priceRange[0]}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  className="range range-primary"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Max Price: ${priceRange[1]}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="range range-primary"
                />
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {loading ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        ) : meals.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No meals found</p>
            <Link href="/meals" className="btn btn-primary mt-4">
              Clear Filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {meals.map((meal) => (
              <Link
                key={meal.id}
                href={`/meals/${meal.id}`}
                className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
              >
                <figure className="h-48 overflow-hidden">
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
                    <span className="text-4xl">🍽️</span>
                  </div>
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
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function MealsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    }>
      <MealsContent />
    </Suspense>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { categoryService, mealService, providerService } from "@/services";
import { Category, Meal, ProviderProfile } from "@/types";
import { Search, MapPin, Star, ArrowRight } from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [providers, setProviders] = useState<ProviderProfile[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, mealsRes, providersRes] = await Promise.all([
          categoryService.getAll(),
          mealService.getAll({ limit: 8 }),
          providerService.getAll(),
        ]);
        setCategories(categoriesRes.data || []);
        setMeals(mealsRes.data || []);
        setProviders(providersRes.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/meals?search=${encodeURIComponent(searchQuery)}`);
  };

  const getStatusBadge = (isApproved: boolean) => {
    return isApproved ? (
      <span className="badge badge-success">Approved</span>
    ) : (
      <span className="badge badge-warning">Pending</span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center bg-gradient-to-r from-base-100 to-base-200">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Delicious Food, <span className="text-primary">Delivered Fast</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Order from your favorite restaurants and get hot meals delivered to your doorstep
            </p>
            <form onSubmit={handleSearch} className="max-w-xl mx-auto">
              <div className="join w-full shadow-lg">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search for meals, restaurants..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input input-bordered join-item w-full pl-12 h-14"
                  />
                </div>
                <button type="submit" className="btn btn-primary join-item h-14 px-8">
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-base-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Categories</h2>
              <p className="text-gray-500 mt-2">Browse by cuisine type</p>
            </div>
            <Link href="/meals" className="btn btn-ghost">
              View All <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.id}
                href={`/meals?categoryId=${category.id}`}
                className="card bg-base-200 hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer"
              >
                <div className="card-body items-center justify-center py-6">
                  <h3 className="font-semibold text-center">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Meals Section */}
      <section className="section-padding bg-base-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Featured Meals</h2>
              <p className="text-gray-500 mt-2">Popular dishes from top restaurants</p>
            </div>
            <Link href="/meals" className="btn btn-ghost">
              View All <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {meals.map((meal) => (
              <Link key={meal.id} href={`/meals/${meal.id}`} className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
                <figure className="h-48 overflow-hidden">
                  {meal.image ? (
                    <img
                      src={meal.image}
                      alt={meal.title}
                      className="w-full h-full object-cover"
                    />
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
                    <span className="text-sm text-gray-500">
                      {meal.category?.name}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Providers Section */}
      <section className="section-padding bg-base-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Top Providers</h2>
              <p className="text-gray-500 mt-2">Best restaurants in your area</p>
            </div>
            <Link href="/providers" className="btn btn-ghost">
              View All <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.slice(0, 6).map((provider) => (
              <Link
                key={provider.id}
                href={`/providers/${provider.id}`}
                className="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="card-body">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="card-title text-lg">{provider.restaurantName}</h3>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-500">
                          {provider.location?.thana}, {provider.location?.district}
                        </span>
                      </div>
                    </div>
                    {getStatusBadge(provider.isApproved)}
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-2 mt-2">
                    {provider.description || "Quality food provider"}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold">
                        {provider.averageRating?.toFixed(1) || "0.0"}
                      </span>
                    </div>
                    <span className="text-gray-500 text-sm">
                      ({provider.ratingCount || 0} reviews)
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Become a Food Provider</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of restaurants already on FoodPortal
          </p>
          <Link href="/register" className="btn btn-secondary btn-lg">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}

"use client";

import { useToast } from "@/context/toast-context";
import {
    categoryService,
    mealService,
    providerService,
    reviewService,
} from "@/services";
import { useAuthStore } from "@/store";
import { Category, Meal, ProviderProfile, Review } from "@/types";
import { Role } from "@/types/user";
import {
    ArrowRight,
    Clock,
    MapPin,
    Search,
    Star,
    Truck,
    Zap,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function HomePage() {
    const router = useRouter();
    const { addToast } = useToast();
    const [categories, setCategories] = useState<Category[]>([]);
    const [meals, setMeals] = useState<Meal[]>([]);
    const [providers, setProviders] = useState<ProviderProfile[]>([]);
    const [comments, setComments] = useState<Review[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const { user } = useAuthStore();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [categoriesRes, mealsRes, providersRes, reviewsRes] =
                    await Promise.all([
                        categoryService.getAll(),
                        mealService.getAll({ limit: 8 }),
                        providerService.getAll(),
                        reviewService.getAll(),
                    ]);
                setCategories(categoriesRes.data || []);
                setMeals(mealsRes.data || []);
                setProviders(providersRes.data || []);
                setComments((reviewsRes.data || []).slice(0, 6));
            } catch (error) {
                console.error("Error fetching data:", error);
                addToast("Failed to load data", "error");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [addToast]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/meals?search=${encodeURIComponent(searchQuery)}`);
        }
    };

    const dashboardHref = !user
        ? "/login?redirect=/deshboard"
        : user.role === Role.ADMIN
          ? "/deshboard/Admin-deshboard"
          : user.role === Role.PROVIDER
            ? "/deshboard/Provider-deshboard"
            : "/deshboard/Customar-deshboard";

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
                <div className="space-y-4 text-center">
                    <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-gray-600 dark:text-gray-400">
                        Loading delicious food...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-slate-950">
            {/* Hero Section */}
            <section className="relative min-h-[650px] flex items-center py-20 pt-32 overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto">
                        {/* Main Heading */}
                        <div className="text-center mb-12">
                            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                                Order Delicious Food <br />
                                <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
                                    Delivered Fresh
                                </span>
                            </h1>
                            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-2 max-w-2xl mx-auto">
                                Get your favorite meals from best restaurants
                                delivered hot to your doorstep
                            </p>
                        </div>

                        {/* Search Form */}
                        <form
                            onSubmit={handleSearch}
                            className="mb-12 max-w-2xl mx-auto"
                        >
                            <div className="flex gap-2 md:gap-4 bg-white dark:bg-slate-900 rounded-2xl p-2 shadow-2xl border border-gray-200 dark:border-slate-700">
                                <div className="relative flex-1 flex items-center">
                                    <Search className="absolute left-4 w-5 h-5 text-orange-500" />
                                    <input
                                        type="text"
                                        placeholder="Search meals, restaurants..."
                                        value={searchQuery}
                                        onChange={(e) =>
                                            setSearchQuery(e.target.value)
                                        }
                                        className="w-full pl-12 pr-4 py-4 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none text-lg"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="px-6 md:px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95"
                                >
                                    <span className="hidden md:inline">
                                        Search
                                    </span>
                                    <Search className="md:hidden w-5 h-5" />
                                </button>
                            </div>
                        </form>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                            <Link
                                href="/meals"
                                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 text-center"
                            >
                                Browse Meals
                            </Link>
                            <Link
                                href={dashboardHref}
                                className="px-8 py-4 border-2 border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-slate-800 rounded-xl font-semibold transition-all duration-300"
                            >
                                {user ? "Go to Dashboard" : "Sign In"}
                            </Link>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-3 gap-4 md:gap-8 text-center pt-8 border-t border-gray-200 dark:border-slate-700">
                            <div>
                                <Truck className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                                <p className="text-sm md:text-base font-semibold text-gray-900 dark:text-white">
                                    Fast Delivery
                                </p>
                                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                                    30 mins or free
                                </p>
                            </div>
                            <div>
                                <Zap className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                                <p className="text-sm md:text-base font-semibold text-gray-900 dark:text-white">
                                    Hot & Fresh
                                </p>
                                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                                    Always quality
                                </p>
                            </div>
                            <div>
                                <Clock className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                                <p className="text-sm md:text-base font-semibold text-gray-900 dark:text-white">
                                    Open 24/7
                                </p>
                                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                                    Order anytime
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-16 md:py-24 bg-gray-50 dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-start mb-12">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
                                Browse Categories
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                Explore food by cuisine type
                            </p>
                        </div>
                        <Link
                            href="/meals"
                            className="hidden md:flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold transition-colors"
                        >
                            View All <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {categories.slice(0, 6).map((category) => (
                            <Link
                                key={category.id}
                                href={`/meals?categoryId=${category.id}`}
                                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800 p-6 hover:shadow-lg transition-all duration-300 text-center border border-gray-200 dark:border-slate-700 hover:border-orange-500 dark:hover:border-orange-500"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/5 group-hover:to-orange-500/10 transition-colors"></div>
                                <div className="relative">
                                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-500 transition-colors">
                                        {category.name}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-8 text-center md:hidden">
                        <Link
                            href="/meals"
                            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold transition-colors"
                        >
                            View All <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Meals Section */}
            <section className="py-16 md:py-24 bg-white dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-start mb-12">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
                                Featured Meals
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                Popular dishes from top restaurants
                            </p>
                        </div>
                        <Link
                            href="/meals"
                            className="hidden md:flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold transition-colors"
                        >
                            View All <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {meals.map((meal) => (
                            <Link
                                key={meal.id}
                                href={`/meals/${meal.id}`}
                                className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700 hover:border-orange-500 dark:hover:border-orange-500 shadow-md hover:shadow-xl transition-all duration-300"
                            >
                                <figure className="h-48 overflow-hidden bg-gray-200 dark:bg-slate-800 relative">
                                    {meal.image ? (
                                        <img
                                            src={meal.image}
                                            alt={meal.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                            onError={(e) => {
                                                const target = e.currentTarget;
                                                target.style.display = "none";
                                                target.nextElementSibling?.classList.remove("hidden");
                                            }}
                                        />
                                    ) : null}
                                    <div className={`w-full h-full flex items-center justify-center text-5xl ${meal.image ? "hidden" : ""}`}>
                                        🍽️
                                    </div>
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                                </figure>
                                <div className="p-5">
                                    <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 line-clamp-1">
                                        {meal.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4">
                                        {meal.description || "Delicious meal"}
                                    </p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-2xl font-bold text-orange-500">
                                            ${meal.price}
                                        </span>
                                        <span className="text-xs bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full font-semibold">
                                            {meal.category?.name}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-8 text-center md:hidden">
                        <Link
                            href="/meals"
                            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold transition-colors"
                        >
                            View All <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Top Providers Section */}
            <section className="py-16 md:py-24 bg-gray-50 dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-start mb-12">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
                                Top Providers
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                Best restaurants in your area
                            </p>
                        </div>
                        <Link
                            href="/providers"
                            className="hidden md:flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold transition-colors"
                        >
                            View All <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {providers.slice(0, 6).map((provider) => (
                            <Link
                                key={provider.id}
                                href={`/providers/${provider.id}`}
                                className="group bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 hover:border-orange-500 dark:hover:border-orange-500 shadow-md hover:shadow-xl transition-all duration-300"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-orange-500 transition-colors">
                                            {provider.restaurantName}
                                        </h3>
                                        <div className="flex items-center gap-1 mt-2 text-sm text-gray-600 dark:text-gray-400">
                                            <MapPin className="w-4 h-4" />
                                            <span>
                                                {provider.location?.thana},{" "}
                                                {provider.location?.district}
                                            </span>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200">
                                        {provider.isApproved
                                            ? "Approved"
                                            : "Pending"}
                                    </span>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4">
                                    {provider.description ||
                                        "Quality food provider"}
                                </p>
                                <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                        <span className="font-bold text-gray-900 dark:text-white">
                                            {provider.averageRating?.toFixed(
                                                1,
                                            ) || "0.0"}
                                        </span>
                                        <span className="text-xs text-gray-600 dark:text-gray-400">
                                            ({provider.ratingCount || 0})
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-8 text-center md:hidden">
                        <Link
                            href="/providers"
                            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold transition-colors"
                        >
                            View All <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="section-padding bg-base-200">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800">
                                What Customers Comment
                            </h2>
                            <p className="text-gray-500 mt-2">
                                Real feedback from meal reviews
                            </p>
                        </div>
                        <Link href="/providers" className="btn btn-ghost">
                            Review Providers{" "}
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </div>
                    {comments.length === 0 ? (
                        <div className="card bg-base-100">
                            <div className="card-body text-center text-gray-500">
                                No comments yet. Be the first customer to leave
                                a review.
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {comments.map((review) => (
                                <div
                                    key={review.id}
                                    className="card bg-base-100 shadow-sm border border-base-300"
                                >
                                    <div className="card-body">
                                        <div className="flex items-center justify-between">
                                            <p className="font-semibold">
                                                {review.user?.name ||
                                                    "Customer"}
                                            </p>
                                            <div className="flex items-center gap-1 text-amber-500">
                                                <Star className="w-4 h-4 fill-amber-500" />
                                                <span className="font-semibold">
                                                    {review.rating}
                                                </span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 line-clamp-4">
                                            {review.comment ||
                                                "Great food and service."}
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            Meal: {review.meal?.title || "Meal"}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-primary text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        Become a Food Provider
                    </h2>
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

"use client";

import { Rating } from "@/components/rating";
import { mealService, providerService } from "@/services";
import { useAuthStore, useCartStore } from "@/store";
import { Meal, ProviderProfile } from "@/types";
import { MapPin, ShoppingCart, Star } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProviderDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { addItem } = useCartStore();
    const { user } = useAuthStore();
    const [provider, setProvider] = useState<ProviderProfile | null>(null);
    const [meals, setMeals] = useState<Meal[]>([]);
    const [ratingValue, setRatingValue] = useState(0);
    const [ratingLoading, setRatingLoading] = useState(false);
    const [ratingMessage, setRatingMessage] = useState("");
    const [loading, setLoading] = useState(true);

    const providerId = params.id as string;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [providerRes, mealsRes] = await Promise.all([
                    providerService.getById(providerId),
                    mealService.getByProvider(providerId),
                ]);
                setProvider(providerRes.data ?? null);
                setMeals(mealsRes.data ?? []);
            } catch (error) {
                console.error("Error fetching provider:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [providerId]);

    const handleAddToCart = (meal: Meal) => {
        addItem(meal, 1);
        router.push("/cart");
    };

    const handleProviderRating = async () => {
        if (!provider || !ratingValue) return;
        setRatingLoading(true);
        setRatingMessage("");
        try {
            await providerService.rate(provider.id, ratingValue);
            setRatingMessage(
                "Thank you. Your provider review has been submitted.",
            );
            const updatedProvider = await providerService.getById(provider.id);
            setProvider(updatedProvider.data ?? provider);
        } catch (error) {
            console.error("Error rating provider", error);
            setRatingMessage("Unable to submit rating right now.");
        } finally {
            setRatingLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (!provider) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <div className="text-center">
                    <p className="text-xl text-gray-500">Provider not found</p>
                    <Link href="/providers" className="btn btn-primary mt-4">
                        Back to Providers
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-base-200 pt-24 pb-12">
            <div className="container mx-auto px-4">
                <Link href="/providers" className="btn btn-ghost mb-6">
                    &larr; Back to Providers
                </Link>

                {/* Provider Info */}
                <div className="card bg-base-100 shadow-lg mb-8">
                    <div className="card-body">
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="w-24 h-24 bg-primary rounded-2xl flex items-center justify-center">
                                <span className="text-4xl text-white font-bold">
                                    {provider.restaurantName[0]}
                                </span>
                            </div>
                            <div className="flex-1">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h1 className="text-3xl font-bold">
                                            {provider.restaurantName}
                                        </h1>
                                        <div className="flex items-center gap-2 mt-2 text-gray-500">
                                            <MapPin className="w-5 h-5" />
                                            <span>
                                                {provider.location?.village &&
                                                    `${provider.location.village}, `}
                                                {provider.location?.thana},{" "}
                                                {provider.location?.district}
                                            </span>
                                        </div>
                                    </div>
                                    {provider.isApproved ? (
                                        <span className="badge badge-success badge-lg">
                                            Approved
                                        </span>
                                    ) : (
                                        <span className="badge badge-warning badge-lg">
                                            Pending
                                        </span>
                                    )}
                                </div>
                                <p className="mt-4 text-gray-600">
                                    {provider.description}
                                </p>
                                <div className="flex items-center gap-4 mt-4">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                        <span className="font-semibold">
                                            {provider.averageRating?.toFixed(
                                                1,
                                            ) || "0.0"}
                                        </span>
                                    </div>
                                    <span className="text-gray-500">
                                        {provider.ratingCount || 0} reviews
                                    </span>
                                </div>
                                <div className="mt-5 rounded-xl border border-base-300 bg-base-100 p-4">
                                    <h3 className="font-semibold mb-2">
                                        Review this Provider
                                    </h3>
                                    {!user ? (
                                        <p className="text-sm text-gray-500">
                                            Please sign in to rate this
                                            provider.
                                        </p>
                                    ) : (
                                        <>
                                            <Rating
                                                value={ratingValue}
                                                onChange={setRatingValue}
                                            />
                                            <button
                                                className="btn btn-primary btn-sm mt-3"
                                                onClick={handleProviderRating}
                                                disabled={
                                                    ratingLoading ||
                                                    ratingValue === 0
                                                }
                                            >
                                                {ratingLoading
                                                    ? "Submitting..."
                                                    : "Submit Review"}
                                            </button>
                                        </>
                                    )}
                                    {ratingMessage && (
                                        <p className="text-xs text-gray-500 mt-2">
                                            {ratingMessage}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Meals */}
                <h2 className="text-2xl font-bold mb-6">Menu</h2>
                {meals.length === 0 ? (
                    <p className="text-gray-500">No meals available</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {meals.map((meal) => (
                            <div
                                key={meal.id}
                                className="card bg-base-100 shadow-lg"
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
                                    <h3 className="card-title text-lg">
                                        {meal.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm line-clamp-2">
                                        {meal.description || "Delicious meal"}
                                    </p>
                                    <div className="flex justify-between items-center mt-2">
                                        <span className="text-xl font-bold text-primary">
                                            ${meal.price}
                                        </span>
                                        <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() =>
                                                handleAddToCart(meal)
                                            }
                                        >
                                            <ShoppingCart className="w-4 h-4" />
                                            Add
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

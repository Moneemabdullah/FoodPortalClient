"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { providerService } from "@/services";
import { ProviderProfile } from "@/types";
import { MapPin, Star, Loader2 } from "lucide-react";

export default function ProvidersPage() {
  const [providers, setProviders] = useState<ProviderProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const res = await providerService.getAll();
        setProviders(res.data || []);
      } catch (error) {
        console.error("Error fetching providers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProviders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Our Providers</h1>
          <p className="text-gray-500 mt-2">Best restaurants in your area</p>
        </div>

        {providers.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No providers found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((provider) => (
              <Link
                key={provider.id}
                href={`/providers/${provider.id}`}
                className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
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
                    {provider.isApproved ? (
                      <span className="badge badge-success">Approved</span>
                    ) : (
                      <span className="badge badge-warning">Pending</span>
                    )}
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
        )}
      </div>
    </div>
  );
}

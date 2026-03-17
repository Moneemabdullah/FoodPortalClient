import Link from "next/link";
import { ProviderProfile } from "@/types";
import { MapPin, Star } from "lucide-react";

interface ProviderCardProps {
  provider: ProviderProfile;
}

export function ProviderCard({ provider }: ProviderCardProps) {
  return (
    <Link href={`/providers/${provider.id}`} className="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow">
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
  );
}

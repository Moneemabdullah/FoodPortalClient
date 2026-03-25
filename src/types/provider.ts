import { User } from "./user";

import { Meal } from "./meal";

export interface Location {
  id: string;
  village?: string;
  thana: string;
  district: string;
}

export interface ProviderProfile {
  id: string;
  ownerId: string;
  restaurantName: string;
  description?: string;
  image?: string;
  isApproved: boolean;
  locationId?: string;
  createdAt: string;
  updatedAt: string;
  owner?: User;
  location?: Location;
  meals?: Meal[];
  averageRating?: number;
  ratingCount?: number;
}

export interface CreateProviderProfileInput {
  restaurantName: string;
  description?: string;
  locationId?: string;
}

export interface ProviderRating {
  id: string;
  providerId: string;
  userId: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

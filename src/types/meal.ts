import { Category } from "./category";
import { ProviderProfile } from "./provider";
import { Review } from "./review";

export interface Meal {
  id: string;
  title: string;
  description?: string;
  price: number;
  image?: string;
  categoryId: string;
  providerId: string;
  createdAt: string;
  updatedAt: string;
  category?: Category;
  provider?: ProviderProfile;
}

export interface MealWithDetails extends Meal {
  category: Category;
  provider: ProviderProfile;
  reviews?: Review[];
  averageRating?: number;
  reviewCount?: number;
}

export interface CreateMealInput {
  title: string;
  description?: string;
  price: number;
  image?: string | File | null;
  categoryId: string;
}

export interface UpdateMealInput extends Partial<CreateMealInput> {
  id: string;
}

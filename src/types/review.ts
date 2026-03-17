import { User } from "./user";
import { Meal } from "./meal";

export interface Review {
  id: string;
  userId: string;
  mealId: string;
  rating: number;
  comment?: string;
  createdAt: string;
  updatedAt?: string;
  user?: User;
  meal?: Meal;
}

export interface CreateReviewInput {
  mealId: string;
  rating: number;
  comment?: string;
}

export interface ReviewSummary {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

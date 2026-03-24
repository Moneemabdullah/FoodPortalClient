import apiClient from "@/lib/api-client";
import { Review, CreateReviewInput, ApiResponse } from "@/types";

export const reviewService = {
  async getAll() {
    const response = await apiClient.get<ApiResponse<Review[]>>("/reviews");
    return response.data;
  },

  async getById(id: string) {
    const response = await apiClient.get<ApiResponse<Review>>(`/reviews/${id}`);
    return response.data;
  },

  async getByMeal(mealId: string) {
    const response = await apiClient.get<ApiResponse<Review[]>>(`/reviews/meal/${mealId}`);
    return response.data;
  },

  async create(data: CreateReviewInput) {
    const response = await apiClient.post<ApiResponse<Review>>("/reviews", data);
    return response.data;
  },

  async update(id: string, data: { rating?: number; comment?: string }) {
    const response = await apiClient.patch<ApiResponse<Review>>(`/reviews/${id}`, data);
    return response.data;
  },

  async delete(id: string) {
    const response = await apiClient.delete<ApiResponse>(`/reviews/${id}`);
    return response.data;
  },
};

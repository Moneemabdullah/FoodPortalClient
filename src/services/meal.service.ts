import apiClient from "@/lib/api-client";
import { Meal, CreateMealInput, UpdateMealInput, ApiResponse, PaginatedResponse } from "@/types";

interface MealFilters {
  categoryId?: string;
  providerId?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export const mealService = {
  async getAll(filters: MealFilters = {}) {
    const params = new URLSearchParams();
    if (filters.categoryId) params.append("categoryId", filters.categoryId);
    if (filters.providerId) params.append("providerId", filters.providerId);
    if (filters.search) params.append("search", filters.search);
    if (filters.minPrice) params.append("minPrice", String(filters.minPrice));
    if (filters.maxPrice) params.append("maxPrice", String(filters.maxPrice));
    if (filters.page) params.append("page", String(filters.page));
    if (filters.limit) params.append("limit", String(filters.limit));

    const response = await apiClient.get<any>(`/meals?${params.toString()}`);
    return response.data;
  },

  async getById(id: string) {
    const response = await apiClient.get<ApiResponse<Meal>>(`/meals/${id}`);
    return response.data;
  },

  async getByProvider(providerId: string) {
    const response = await apiClient.get<any>(`/meals/provider/${providerId}`);
    return response.data;
  },

  async getByCategory(categoryId: string) {
    const response = await apiClient.get<any>(`/meals/category/${categoryId}`);
    return response.data;
  },

  async create(data: CreateMealInput) {
    const response = await apiClient.post<ApiResponse<Meal>>("/meals", data);
    return response.data;
  },

  async update(data: UpdateMealInput) {
    const response = await apiClient.patch<ApiResponse<Meal>>(`/meals/${data.id}`, data);
    return response.data;
  },

  async delete(id: string) {
    const response = await apiClient.delete<ApiResponse>(`/meals/${id}`);
    return response.data;
  },
};

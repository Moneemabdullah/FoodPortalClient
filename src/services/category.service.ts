import apiClient from "@/lib/api-client";
import { Category, ApiResponse } from "@/types";

export const categoryService = {
  async getAll() {
    const response = await apiClient.get<ApiResponse<Category[]>>("/categories");
    return response.data;
  },

  async getById(id: string) {
    const response = await apiClient.get<ApiResponse<Category>>(`/categories/${id}`);
    return response.data;
  },

  async create(data: { name: string; description?: string }) {
    const response = await apiClient.post<ApiResponse<Category>>("/categories", data);
    return response.data;
  },

  async update(id: string, data: { name?: string; description?: string }) {
    const response = await apiClient.patch<ApiResponse<Category>>(`/categories/${id}`, data);
    return response.data;
  },

  async delete(id: string) {
    const response = await apiClient.delete<ApiResponse>(`/categories/${id}`);
    return response.data;
  },
};

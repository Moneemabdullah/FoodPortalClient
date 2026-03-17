import apiClient from "@/lib/api-client";
import { User, ApiResponse } from "@/types";

export const userService = {
  async getAll(page = 1, limit = 10) {
    const response = await apiClient.get<any>(`/users?page=${page}&limit=${limit}`);
    return response.data;
  },

  async getById(id: string) {
    const response = await apiClient.get<ApiResponse<User>>(`/users/${id}`);
    return response.data;
  },

  async update(id: string, data: Partial<User>) {
    const response = await apiClient.patch<ApiResponse<User>>(`/users/${id}`, data);
    return response.data;
  },

  async delete(id: string) {
    const response = await apiClient.delete<ApiResponse>(`/users/${id}`);
    return response.data;
  },
};

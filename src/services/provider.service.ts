import apiClient from "@/lib/api-client";
import { ProviderProfile, CreateProviderProfileInput, ApiResponse } from "@/types";

export const providerService = {
  async getAll() {
    const response = await apiClient.get<ApiResponse<ProviderProfile[]>>("/provider-profiles");
    return response.data;
  },

  async getById(id: string) {
    const response = await apiClient.get<ApiResponse<ProviderProfile>>(`/provider-profiles/${id}`);
    return response.data;
  },

  async create(data: CreateProviderProfileInput) {
    const response = await apiClient.post<ApiResponse<ProviderProfile>>("/provider-profiles", data);
    return response.data;
  },

  async update(id: string, data: Partial<CreateProviderProfileInput>) {
    const response = await apiClient.patch<ApiResponse<ProviderProfile>>(`/provider-profiles/${id}`, data);
    return response.data;
  },

  async delete(id: string) {
    const response = await apiClient.delete<ApiResponse>(`/provider-profiles/${id}`);
    return response.data;
  },

  async rate(providerId: string, rating: number) {
    const response = await apiClient.post<ApiResponse>(`/provider-profiles/${providerId}/rate`, { rating });
    return response.data;
  },
};

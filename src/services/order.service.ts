import apiClient from "@/lib/api-client";
import { Order, OrderStatus, ApiResponse, CreateOrderInput, PaginatedResponse } from "@/types";

interface OrderFilters {
  userId?: string;
  status?: OrderStatus;
  page?: number;
  limit?: number;
}

export const orderService = {
  async getAll(filters: OrderFilters = {}) {
    const params = new URLSearchParams();
    if (filters.userId) params.append("userId", filters.userId);
    if (filters.status) params.append("status", filters.status);
    if (filters.page) params.append("page", String(filters.page));
    if (filters.limit) params.append("limit", String(filters.limit));

    const response = await apiClient.get<PaginatedResponse<Order>>(`/orders?${params.toString()}`);
    return response.data;
  },

  async getById(id: string) {
    const response = await apiClient.get<ApiResponse<Order>>(`/orders/${id}`);
    return response.data;
  },

  async getByProvider(providerId: string) {
    const response = await apiClient.get<ApiResponse<Order[]>>(`/orders/provider/${providerId}`);
    return response.data;
  },

  async create(data: CreateOrderInput) {
    const orderPayload = {
      items: data.items.map((item) => ({
        mealId: item.mealId,
        quantity: item.quantity,
        price: item.price || 0,
      })),
      totalAmount: data.totalAmount || 0,
    };
    const response = await apiClient.post<ApiResponse<Order>>("/orders", orderPayload);
    return response.data;
  },

  async updateStatus(id: string, status: OrderStatus) {
    const response = await apiClient.patch<ApiResponse<Order>>(`/orders/${id}/status`, { status });
    return response.data;
  },

  async update(id: string, data: Partial<Order>) {
    const response = await apiClient.patch<ApiResponse<Order>>(`/orders/${id}`, data);
    return response.data;
  },

  async delete(id: string) {
    const response = await apiClient.delete<ApiResponse>(`/orders/${id}`);
    return response.data;
  },
};

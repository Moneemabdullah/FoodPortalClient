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

type MealMutationData = CreateMealInput | UpdateMealInput | FormData;

const isFileValue = (value: unknown): value is File => {
    return typeof File !== "undefined" && value instanceof File;
};

const buildMealMutationPayload = (data: MealMutationData) => {
    if (data instanceof FormData) {
        return {
            payload: data,
            isMultipart: true,
        };
    }

    const normalizedData = Object.fromEntries(
        Object.entries(data).filter(([key, value]) => {
            if (key === "id") {
                return false;
            }

            if (value === undefined || value === null) {
                return false;
            }

            if (typeof value === "string" && value.trim() === "") {
                return false;
            }

            return true;
        }),
    );

    if (!isFileValue(normalizedData.image)) {
        return {
            payload: normalizedData,
            isMultipart: false,
        };
    }

    const formData = new FormData();

    Object.entries(normalizedData).forEach(([key, value]) => {
        if (isFileValue(value)) {
            formData.append(key, value);
            return;
        }

        formData.append(key, String(value));
    });

    return {
        payload: formData,
        isMultipart: true,
    };
};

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

    const response = await apiClient.get<PaginatedResponse<Meal>>(`/meals?${params.toString()}`);
    return response.data;
  },

  async getById(id: string) {
    const response = await apiClient.get<ApiResponse<Meal>>(`/meals/${id}`);
    return response.data;
  },

  async getByProvider(providerId: string) {
    const response = await apiClient.get<ApiResponse<Meal[]>>(`/meals/provider/${providerId}`);
    return response.data;
  },

  async create(data: CreateMealInput) {
    const { payload, isMultipart } = buildMealMutationPayload(data);

    const response = await apiClient.post<ApiResponse<Meal>>(
        "/meals",
        payload,
        isMultipart
            ? {
                  headers: {
                      "Content-Type": "multipart/form-data",
                  },
              }
            : undefined,
    );
    return response.data;
  },

  async update(data: UpdateMealInput) {
    const { payload, isMultipart } = buildMealMutationPayload(data);

    const response = await apiClient.patch<ApiResponse<Meal>>(
        `/meals/${data.id}`,
        payload,
        isMultipart
            ? {
                  headers: {
                      "Content-Type": "multipart/form-data",
                  },
              }
            : undefined,
    );
    return response.data;
  },

  async delete(id: string) {
    const response = await apiClient.delete<ApiResponse>(`/meals/${id}`);
    return response.data;
  },
};

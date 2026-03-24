import apiClient from "@/lib/api-client";
import { ApiResponse, PaginatedResponse, User } from "@/types";

type UserMutationData = Omit<Partial<User>, "image"> & {
    image?: File | string | null;
};

type UserMutationPayload = UserMutationData | FormData;

const isFileValue = (value: unknown): value is File => {
    return typeof File !== "undefined" && value instanceof File;
};

const buildUserMutationPayload = (data: UserMutationPayload) => {
    if (data instanceof FormData) {
        return {
            payload: data,
            isMultipart: true,
        };
    }

    if (!isFileValue(data.image)) {
        return {
            payload: data,
            isMultipart: false,
        };
    }

    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
        if (value === undefined || value === null) {
            return;
        }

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

export const userService = {
    async getAll(page = 1, limit = 10) {
        const response = await apiClient.get<PaginatedResponse<User>>(
            `/users?page=${page}&limit=${limit}`,
        );
        return response.data;
    },

    async getById(id: string) {
        const response = await apiClient.get<ApiResponse<User>>(`/users/${id}`);
        return response.data;
    },

    async create(data: UserMutationPayload) {
        const { payload, isMultipart } = buildUserMutationPayload(data);

        const response = await apiClient.post<ApiResponse<User>>(
            "/users",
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

    async update(id: string, data: UserMutationPayload) {
        const { payload, isMultipart } = buildUserMutationPayload(data);

        const response = await apiClient.patch<ApiResponse<User>>(
            `/users/${id}`,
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

    async uploadPhoto(id: string, file: File) {
        return this.update(id, { image: file });
    },

    async removePhoto(id: string) {
        const response = await apiClient.post<ApiResponse<User>>(
            `/users/${id}/remove-image`,
        );
        return response.data;
    },

    async delete(id: string) {
        const response = await apiClient.delete<ApiResponse>(`/users/${id}`);
        return response.data;
    },
};

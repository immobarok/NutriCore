import { apiClient, ENDPOINTS } from "@/services/api";
import type { ApiResponse } from "@/services/api";
import type { AddToCartRequest, Cart } from "./cart.types";

export const cartService = {
    getCart: async (): Promise<ApiResponse<Cart>> => {
        return apiClient.get<ApiResponse<Cart>>(ENDPOINTS.CART.GET);
    },

    addItem: async (payload: AddToCartRequest): Promise<ApiResponse<Cart>> => {
        return apiClient.post<ApiResponse<Cart>>(ENDPOINTS.CART.ADD_ITEM, payload);
    },
} as const;

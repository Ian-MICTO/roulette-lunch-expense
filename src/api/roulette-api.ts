import { API_CONFIG } from "../config/api";
import { apiClient } from "../lib/api-client";

export const foodApi = {
    getFoods: async () => {
        return await apiClient.get(`${API_CONFIG.ENDPOINTS.FOODS.GET_FOOD}`);
    },

}
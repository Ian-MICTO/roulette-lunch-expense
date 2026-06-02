const BASE_API_URL = "https://js-notion-api.vercel.app";

export const API_CONFIG = {
    BASE_URL: BASE_API_URL,

    ENDPOINTS: {
        FOODS: {
            GET_FOOD: "/get-food-list",
            GET_RICE: "/get-rice",
            GET_TYPES: "/get-food-types",
            GET_PRICE_CATEGORIES: "/get-price-categories",
        },
        LUNCH_EXPENSE: {
            SUBMIT: "/submit-notion-form",
            GET_WEEK_OPTIONS: "/get-week-options",
            GET_TAG_OPTIONS: "/get-tag-options",
        }
    }
} as const;

export type ApiConfig = typeof API_CONFIG;

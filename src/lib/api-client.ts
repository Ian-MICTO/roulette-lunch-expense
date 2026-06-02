import axios, { type AxiosRequestConfig } from "axios";
import { API_CONFIG } from "../config/api";

const instance = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
    },
});


// Request Interceptor
// instance.interceptors.request.use(
//     (config: InternalAxiosRequestConfig) => {
//         const csrfToken = Cookies.get("XSRF-TOKEN");
//         if (csrfToken) {
//             config.header["X-XSRF-TOKEN"] = csrfToken;
//         }
//         return config;
//     },
//     (error: unknown) => Promise.reject(error)
// );

// Response Interceptor
// instance.interceptors.response.use(
//     (response: AxiosResponse) => {
//         return response.data;
//     },
//     (error: unknown) => {
//         if (axios.isAxiosError(error) && error.response?.status === 401) {

//         }
//     }
// )

// API Client
export const apiClient = {
    get: <T = unknown>(url: string, config?: AxiosRequestConfig) =>
        instance.get<T>(url, config) as Promise<T>,

    post: <T = unknown>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ) => instance.post<T>(url, data, config) as Promise<T>,

    put: <T = unknown>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ) => instance.put<T>(url, data, config) as Promise<T>,

    patch: <T = unknown>(
        url: string,
        data?: unknown,
        config?: AxiosRequestConfig
    ) => instance.patch<T>(url, data, config) as Promise<T>,

    delete: <T = unknown>(url: string, config?: AxiosRequestConfig) =>
        instance.delete<T>(url, config) as Promise<T>,
}
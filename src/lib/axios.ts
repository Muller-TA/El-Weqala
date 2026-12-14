import axios from "axios";
import { useAuthStore } from "../features/auth/store";
export const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});
api.interceptors.request.use((config) => {
  if (config.headers) {
    const accessToken = useAuthStore.getState().accessToken;

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
  }
  return config;
});

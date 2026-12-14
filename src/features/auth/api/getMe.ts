import { api } from "../../../lib/axios";
import type { Me } from "../types";

export const getMe = async (): Promise<Me> => {
  const response = await api.get<Me>("/auth/me");
  return response.data;
};

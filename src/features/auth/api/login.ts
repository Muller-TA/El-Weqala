import { api } from "../../../lib/axios";
import type { LoginForm } from "../schemas";
import type { LoginResponse } from "../types";

export async function loginRequest(data: LoginForm): Promise<LoginResponse> {
  const res = await api.post<LoginResponse>("/auth/login", data);
  return res.data;
}

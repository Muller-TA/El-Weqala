import { api } from "../../../lib/axios";
import type { RegisterForm } from "../schemas";
import type { RegisterResponse } from "../types";

export async function registerRequest(
  data: RegisterForm,
): Promise<RegisterResponse> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { confirmPassword, ...rest } = data;
  const res = await api.post<RegisterResponse>("/users/add", rest);
  return res.data;
}

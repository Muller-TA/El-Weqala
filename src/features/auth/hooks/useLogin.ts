import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "../api/login";
import { useAuthStore } from "../store";

export function useLogin() {
  return useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      useAuthStore.getState().setAccessToken(data.accessToken);
    },
  });
}

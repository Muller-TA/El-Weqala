import { useMutation } from "@tanstack/react-query";
import { registerRequest } from "../api/register";

export default function useRegister() {
  return useMutation({
    mutationFn: registerRequest,
  });
}

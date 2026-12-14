import { useQuery } from "@tanstack/react-query";
import { getProduct } from "../api/getProduct";

export function useProduct(id: number) {
  return useQuery({
    queryKey: ["Product", id],
    queryFn: () => getProduct(id),
    enabled: !Number.isNaN(id),
  });
}

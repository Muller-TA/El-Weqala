import { useQuery } from "@tanstack/react-query";
import { getProductsByCategory } from "../api/getProductsByCategory";

export function useRelatedProducts(category: string | undefined) {
  return useQuery({
    queryKey: ["Product", "category", category],
    queryFn: () => getProductsByCategory(category!),
    enabled: Boolean(category),
  });
}

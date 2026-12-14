import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getProducts } from "../api/getProducts";
import { getProductsByCategory } from "../api/getProductsByCategory";

export function useProducts(
  limit: number,
  skip: number,
  q: string,
  category: string,
  sortBy = "",
  order = "",
) {
  return useQuery({
    queryKey: ["products", limit, skip, q, category, sortBy, order],
    queryFn: () =>
      category
        ? getProductsByCategory(category, limit, skip, sortBy, order)
        : getProducts(limit, skip, q, sortBy, order),
    placeholderData: keepPreviousData,
  });
}

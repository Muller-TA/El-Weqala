import { useQuery } from "@tanstack/react-query";
import { getTopRatedProduct } from "../api/getTopRatedProduct";

export function useTopRatedProduct() {
  return useQuery({
    queryKey: ["products", "top-rated"],
    queryFn: getTopRatedProduct,
  });
}

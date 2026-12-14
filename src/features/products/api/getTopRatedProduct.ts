import { api } from "../../../lib/axios";
import type { ProductsResponse } from "../types";

export async function getTopRatedProduct(): Promise<ProductsResponse> {
  const res = await api.get<ProductsResponse>("/products", {
    params: { limit: 1, sortBy: "rating", order: "desc" },
  });
  return res.data;
}

import { api } from "../../../lib/axios";
import type { ProductsResponse } from "../types";

export async function getProductsByCategory(
  category: string,
  limit = 30,
  skip = 0,
  sortBy = "",
  order = "",
): Promise<ProductsResponse> {
  const params: Record<string, string | number> = { limit, skip };
  if (sortBy) {
    params.sortBy = sortBy;
    params.order = order;
  }

  const res = await api.get<ProductsResponse>(
    `/products/category/${category}`,
    { params },
  );
  return res.data;
}

import { api } from "../../../lib/axios";
import type { ProductsResponse } from "../types";

export async function getProducts(
  limit: number,
  skip: number,
  q: string,
  sortBy: string,
  order: string,
): Promise<ProductsResponse> {
  const url = q ? "/products/search" : "/products";

  const params: Record<string, string | number> = { limit, skip };
  if (q) params.q = q;
  if (sortBy) {
    params.sortBy = sortBy;
    params.order = order;
  }

  const res = await api.get<ProductsResponse>(url, { params });
  return res.data;
}

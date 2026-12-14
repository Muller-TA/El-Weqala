import { api } from "../../../lib/axios";
import type { Product } from "../types";

export async function getProduct(id: number): Promise<Product> {
  const url = `/products/${id}`;
  const res = await api.get<Product>(url);
  return res.data;
}

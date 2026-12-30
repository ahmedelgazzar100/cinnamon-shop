import { apiClient } from "./client";
import type { Product } from "../types/product";

export async function getProducts() {
  const response = await apiClient.get<Product[]>("/api/products");
  return response.data;
}
getProducts();

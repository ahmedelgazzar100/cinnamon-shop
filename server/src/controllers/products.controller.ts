import { getAllProducts } from "../services/products.service.js";
import { getProductById } from "../services/products.service.js";
import { AppError } from "../utils/AppError.js";
import type { Request, Response } from "express";

export async function getProducts(req: Request, res: Response) {
  const products = await getAllProducts();
  res.json(products);
}
export async function getProduct(req: Request, res: Response) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    throw new AppError("Invalid product id", 400);
  }
  const product = await getProductById(id);
  if (product === null) {
    throw new AppError("Product not found", 404);
  }
  res.json(product);
}

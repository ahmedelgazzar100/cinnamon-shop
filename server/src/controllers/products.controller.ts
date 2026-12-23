import { getAllProducts } from "../services/products.service.js";
import type { Request, Response } from "express";

export async function getProducts(req: Request, res: Response) {
  const products = await getAllProducts();
  res.json(products);
}

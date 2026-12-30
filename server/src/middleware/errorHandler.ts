import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: { message: err.message } });
  } else {
    console.error(err);
    res.status(500).json({ error: { message: "Internal server error" } });
  }
}

import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // 1) لو AppError: رد بـ err.statusCode و err.message
  // 2) غير كده: console.error(err) وارد بـ 500 ورسالة عامة
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: { message: err.message } });
  } else {
    console.error(err);
    res.status(500).json({ error: { message: "Internal server error" } });
  }
}

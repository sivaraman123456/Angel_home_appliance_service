import type { NextFunction, Request, Response } from "express";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (process.env.NODE_ENV !== "test") {
    console.error("[API Error]", err);
  }

  res.status(500).json({
    success: false,
    message: "An unexpected server error occurred.",
  });
}

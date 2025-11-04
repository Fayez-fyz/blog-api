import type { Request, Response, NextFunction } from "express";
import logger from "../config/logger.js";

export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;
  public details?: Record<string, unknown>;

  constructor(
    statusCode: number,
    message: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    details?: any,
    isOperational = true
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    this.details = details;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export const errorHandler = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppError) {
    logger.error(`AppError: ${err.message}`, { stack: err.stack });
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
      ...(err.details && typeof err.details === "object"
        ? { details: err.details }
        : {}),
    });
  }

  logger.error("Unexpected Error:", err);
  return res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
};

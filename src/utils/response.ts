import type { Response } from "express";

/**
 * Send a successful response
 * @param res - Express response object
 * @param data - Response data (any type)
 * @param message - Success message
 * @param statusCode - HTTP status code
 */
export const sendSuccess = <T = unknown>(
  res: Response,
  data: T,
  message = "Success",
  statusCode = 200
) => {
  return res.status(statusCode).json({
    status: "success",
    message,
    data,
  });
};

/**
 * Send an error response
 * @param res - Express response object
 * @param message - Error message
 * @param statusCode - HTTP status code
 * @param errors - Additional error details (validation errors, etc.)
 */
export const sendError = (
  res: Response,
  message: string,
  statusCode = 500,
  errors?: Record<string, unknown> | string | string[]
) => {
  return res.status(statusCode).json({
    status: "error",
    message,
    ...(errors && { errors }),
  });
};

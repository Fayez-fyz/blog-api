import type { Request, Response, NextFunction } from "express";
import logger from "../config/logger.js";

export const requestLogger = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const start = Date.now();

  logger.info("Incoming request", {
    method: req.method,
    url: req.url,
    ip: req.ip,
    userAgent: req.get("user-agent"),
  });

  _res.on("finish", () => {
    const duration = Date.now() - start;
    logger.info("Request completed", {
      method: req.method,
      url: req.url,
      status: _res.statusCode,
      duration: `${duration}ms`,
    });
  });

  next();
};

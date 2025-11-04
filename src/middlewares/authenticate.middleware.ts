import type { Request, Response, NextFunction } from "express";
import { jwttoken } from "../utils/jwt.js";
import { AppError } from "./error.middleware.js";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export const authenticate = (
  req: AuthRequest,
  _res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies.token as string | undefined;

    if (!token) {
      throw new AppError(401, "Authentication required");
    }

    const decoded = jwttoken.verify(token);
    req.user = decoded;
    next();
  } catch (_error) {
    next(new AppError(401, "Invalid or expired token"));
  }
};

export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError(401, "Authentication required"));
    }

    if (!roles.includes(req.user.role)) {
      return next(new AppError(403, "Insufficient permissions"));
    }

    next();
  };
};

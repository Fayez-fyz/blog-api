import type { Request, Response } from "express";
import { AppError } from "../middlewares/error.middleware.js";
import { createUser, signIn } from "../services/auth.service.js";
import { jwttoken } from "../utils/jwt.js";
import { cookies } from "../utils/cookies.js";
import logger from "../config/logger.js";
import type { AuthRequest } from "../middlewares/authenticate.middleware.js";
import { registerSchema, signInSchema } from "../validators/auth.validation.js";
import { formatValidationError } from "../utils/format.js";

export const registerController = async (req: Request, res: Response) => {
  // Validate directly in controller
  const validationResult = registerSchema.safeParse(req.body);

  if (!validationResult.success) {
    throw new AppError(
      400,
      "Validation failed",
      formatValidationError(validationResult.error)
    );
  }

  // Now use validated data (type-safe)
  const user = await createUser(validationResult.data);

  const token = jwttoken.sign({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  cookies.set(res, "token", token);
  logger.info(`User ${user.email} signed up successfully`);

  const { password: _, ...userWithoutPassword } = user;
  return res.status(201).json({
    status: "success",
    message: "User signed up successfully",
    data: { user: userWithoutPassword },
  });
};

export const signInController = async (req: Request, res: Response) => {
  // Validate directly in controller
  const validationResult = signInSchema.safeParse(req.body);

  if (!validationResult.success) {
    throw new AppError(
      400,
      "Validation failed",
      formatValidationError(validationResult.error)
    );
  }

  // Now use validated data (type-safe)
  const user = await signIn(validationResult.data);

  const token = jwttoken.sign({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  cookies.set(res, "token", token);
  logger.info(`User ${user.email} logged in successfully`);

  const { password: _, ...userWithoutPassword } = user;
  return res.status(200).json({
    status: "success",
    message: "Logged in successfully",
    data: { user: userWithoutPassword },
  });
};

export const signOutController = (_req: Request, res: Response) => {
  cookies.clear(res, "token");
  logger.info("User logged out successfully");
  return res.status(200).json({
    status: "success",
    message: "Logged out successfully",
  });
};

export const getMeController = (req: AuthRequest, res: Response) => {
  if (!req.user) {
    throw new AppError(401, "Authentication required");
  }

  return res.status(200).json({
    status: "success",
    message: "User profile retrieved",
    data: { user: req.user },
  });
};

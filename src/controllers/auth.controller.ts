import type { Request, Response } from "express";
import logger from "../config/logger.js";
import {
  isValidBody,
  registerSchema,
  signInSchema,
} from "../validators/auth.validation.js";
import { formatValidationError } from "../utils/format.js";
import { createUser, signIn } from "../services/auth.service.js";
import { jwttoken } from "../utils/jwt.js";
import { cookies } from "../utils/cookies.js";

export const registerController = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    if (!isValidBody(req.body)) {
      return res.status(400).json({
        error: "Invalid request body",
      });
    }

    const validationResult = registerSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        error: "Validation error",
        details: formatValidationError(validationResult.error),
      });
    }

    const user = await createUser(validationResult.data);

    const token = jwttoken.sign({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    cookies.set(res, "token", token);

    logger.info(`User ${user.email} signed up successfully`);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    return res.status(201).json({
      message: "User signed up successfully",
      user: userWithoutPassword,
    });
  } catch (error) {
    logger.error("Error in sign-up controller:", error);

    if (error instanceof Error) {
      // Check for specific error messages
      if (error.message === "User with this email already exists") {
        return res
          .status(409)
          .json({ error: "User with this email already exists" });
      }
      return res.status(500).json({ error: "Internal Server Error" });
    }
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const signInController = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    // Type guard for req.body
    if (!isValidBody(req.body)) {
      return res.status(400).json({
        error: "Invalid request body",
      });
    }

    const validationResult = signInSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        error: "Validation error",
        details: formatValidationError(validationResult.error),
      });
    }

    const user = await signIn(validationResult.data);

    const token = jwttoken.sign({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    cookies.set(res, "token", token);

    logger.info(`User ${user.email} logged in successfully`);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    return res
      .status(200)
      .json({ message: "Logged in successfully", user: userWithoutPassword });
  } catch (error) {
    logger.error("Error in login controller:", error);

    // Don't expose whether email exists or password was wrong
    if (
      error instanceof Error &&
      error.message.includes("Invalid email or password")
    ) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const signOutController = (_req: Request, res: Response): Response => {
  try {
    cookies.clear(res, "token");
    logger.info("User logged out successfully");
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    logger.error("Error in logout controller:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

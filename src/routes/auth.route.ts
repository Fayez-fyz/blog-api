import express from "express";
import {
  registerController,
  signInController,
  signOutController,
  getMeController,
} from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import rateLimit from "express-rate-limit";

const router = express.Router();

// Rate limiter for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: "Too many authentication attempts, please try again later",
  standardHeaders: true,
  legacyHeaders: false,
});

// Public routes (no validate middleware)
router.post("/register", registerController);
router.post("/sign-in", authLimiter, signInController);
router.post("/sign-out", signOutController);

// Protected routes
router.get("/me", authenticate, getMeController);

export default router;

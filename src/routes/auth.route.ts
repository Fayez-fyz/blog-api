import express from "express";
import {
  registerController,
  signInController,
  signOutController,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", registerController);
router.post("/sign-in", signInController);
router.post("/sign-out", signOutController);

export default router;

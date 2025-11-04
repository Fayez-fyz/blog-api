import { eq } from "drizzle-orm";
import { users, type User } from "../models/user.model.js";
import type {
  SignUpInput,
  SignInInput,
} from "../validators/auth.validation.js";
import { db } from "../config/db.js";
import {
  comparePasswords,
  hashPassword,
} from "../middlewares/auth.middleware.js";
import logger from "../config/logger.js";

export const signIn = async ({
  email,
  password,
}: SignInInput): Promise<User> => {
  try {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isValidPassword = await comparePasswords(password, user.password);

    if (!isValidPassword) {
      throw new Error("Invalid email or password");
    }

    return user;
  } catch (error) {
    logger.error("Error signing in:", error);
    throw error instanceof Error ? error : new Error("Error signing in");
  }
};

export const createUser = async (data: SignUpInput): Promise<User> => {
  try {
    const { name, email, password, role } = data;

    const existingUsers = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUsers.length > 0) {
      throw new Error("User with this email already exists");
    }

    const hashedPassword = await hashPassword(password);

    const [newUser] = await db
      .insert(users)
      .values({
        name,
        email,
        password: hashedPassword,
        role: role || "user",
      })
      .returning();

    if (!newUser) {
      throw new Error("Failed to create user");
    }

    return newUser;
  } catch (error) {
    logger.error("Error creating user:", error);
    if (
      error instanceof Error &&
      error.message === "User with this email already exists"
    ) {
      throw error;
    }
    throw new Error("Error creating user");
  }
};

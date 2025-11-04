import bcrypt from "bcrypt";
import logger from "../config/logger.js";
export const hashPassword = async (password: string): Promise<string> => {
  try {
    return await bcrypt.hash(password, 10);
  } catch (error) {
    logger.error("Error hashing password:", error);
    throw new Error("Error hashing password");
  }
};

export const comparePasswords = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  try {
    return await bcrypt.compare(password, hashedPassword);
  } catch (error) {
    logger.error("Error comparing passwords:", error);
    throw new Error("Error comparing passwords");
  }
};

import jwt, {
  type JwtPayload,
  type SignOptions,
  type Secret,
} from "jsonwebtoken";
import logger from "../config/logger.js";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

export const jwttoken = {
  sign: (payload: TokenPayload): string => {
    try {
      return jwt.sign(
        payload,
        JWT_SECRET as Secret,
        { expiresIn: JWT_EXPIRES_IN } as SignOptions
      );
    } catch (error) {
      logger.error("Error signing JWT token:", error);
      throw new Error("Error signing JWT token");
    }
  },
  verify: (token: string): TokenPayload => {
    try {
      const decoded = jwt.verify(token, JWT_SECRET as Secret) as JwtPayload &
        TokenPayload;
      return {
        id: decoded.id,
        email: decoded.email,
        role: decoded.role,
      };
    } catch (error) {
      logger.error("Error verifying JWT token:", error);
      throw new Error("Invalid or expired JWT token");
    }
  },
};

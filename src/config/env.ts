import { config } from "dotenv";

config({ path: `.env.${process.env.NODE_ENV ?? "development"}` });

export const {
  NODE_ENV,
  PORT,
  DATABASE_URL,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  LOG_LEVEL,
} = process.env;

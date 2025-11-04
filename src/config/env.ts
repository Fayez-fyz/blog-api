import { config } from "dotenv";
import { z } from "zod";

// Load environment variables first
config({ path: `.env.${process.env.NODE_ENV ?? "development"}` });

// Define schema with validation
const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.string().transform(Number).default(3000),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
  JWT_EXPIRES_IN: z.string().default("24h"),
  ALLOWED_ORIGINS: z.string().default("http://localhost:3000"),
  COOKIE_DOMAIN: z.string().optional(),
  LOG_LEVEL: z.enum(["error", "warn", "info", "debug"]).default("info"),
});

// Parse and validate
const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Environment validation failed:");
  console.error(JSON.stringify(parsed.error.format(), null, 2));
  process.exit(1);
}

export const env = parsed.data;

// Log successful validation (except in test)
if (env.NODE_ENV !== "test") {
  console.info("✅ Environment variables validated successfully");
}

// Export individual variables for backward compatibility (optional)
export const {
  NODE_ENV,
  PORT,
  ALLOWED_ORIGINS,
  DATABASE_URL,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  LOG_LEVEL,
  COOKIE_DOMAIN,
} = env;

import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";
import { DATABASE_URL } from "./src/config/env.js";
config({ path: ".env.development" });

export default defineConfig({
  schema: "./src/models/*.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: DATABASE_URL!,
  },
});

import "express-serve-static-core";

declare module "express-serve-static-core" {
  interface Request {
    /**
     * Overriding type for cookie-parser
     * Ensures cookies are string values
     */
    cookies: Record<string, string>;
  }
}

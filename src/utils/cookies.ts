import type { Request, Response, CookieOptions } from "express";
import { NODE_ENV } from "../config/env.js";

export const cookies = {
  /**
   * Default cookie options
   */
  getOptions: (): CookieOptions => ({
    httpOnly: true,
    secure: NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    path: "/", // Ensure cookie is available across all routes
  }),

  /**
   * Set a cookie
   */
  set: (
    res: Response,
    name: string,
    value: string,
    options: CookieOptions = {}
  ): void => {
    res.cookie(name, value, { ...cookies.getOptions(), ...options });
  },

  /**
   * Clear a cookie
   */
  clear: (res: Response, name: string): void => {
    const {
      maxAge: _maxAge,
      expires: _expires,
      ...clearOptions
    } = cookies.getOptions();
    res.clearCookie(name, clearOptions);
  },

  /**
   * Get a cookie value
   */
  get: (req: Request, name: string): string | undefined => {
    const rawValue = req.cookies[name] as string | undefined;

    // Ensure the value is actually a string
    return typeof rawValue === "string" ? rawValue : undefined;
  },
};

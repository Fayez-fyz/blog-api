import type { Request, Response, CookieOptions } from "express";
import { COOKIE_DOMAIN, NODE_ENV } from "../config/env.js";

export const cookies = {
  /**
   * Default cookie options
   */
  getOptions: (): CookieOptions => ({
    httpOnly: true,
    secure: NODE_ENV === "production", // HTTPS only in prod
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    domain: COOKIE_DOMAIN,
    path: "/",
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




import { env } from "../config/env.js";

export const COOKIE_NAME = "token";

const isProd = process.env.NODE_ENV === "production";

const base = {
  httpOnly: true,
  secure: isProd,
  sameSite: "lax",
  path: "/",
};

export const setAuthCookie = (res, token) =>
  res.cookie(COOKIE_NAME, token, {
    ...base,
    maxAge: env.SESSION_DAYS * 24 * 60 * 60 * 1000,
  });

export const clearAuthCookie = (res) => res.clearCookie(COOKIE_NAME, base);

import { verifyToken } from "../utils/jwt.js";
import { COOKIE_NAME } from "../utils/cookies.js";
import { AppError } from "../utils/AppError.js";
import { findById, toPublic } from "../models/user.model.js";

function getToken(req) {
  if (req.cookies?.[COOKIE_NAME]) return req.cookies[COOKIE_NAME];
  const header = req.headers.authorization;
  return header?.startsWith("Bearer ") ? header.slice(7) : null;
}

/** Blocks the request unless there is a valid, current login. Sets req.user. */
export async function requireAuth(req, res, next) {
  const token = getToken(req);
  if (!token) throw new AppError(401, "Please sign in.");

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new AppError(401, "Your session has expired. Please sign in again.");
  }

  const user = await findById(payload.sub);
  if (!user || user.token_version !== payload.ver) {
    throw new AppError(401, "Your session has expired. Please sign in again.");
  }

  req.user = toPublic(user);
  next();
}

/** Use after requireAuth on admin-only routes. */
export function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") throw new AppError(403, "Admin access only.");
  next();
}


/** Attaches req.user if there is a valid login, but lets guests through. */
export async function optionalAuth(req, res, next) {
  const token = getToken(req);
  if (token) {
    try {
      const payload = verifyToken(token);
      const user = await findById(payload.sub);
      if (user && user.token_version === payload.ver) req.user = toPublic(user);
    } catch {
      /* treat as guest */
    }
  }
  next();
}

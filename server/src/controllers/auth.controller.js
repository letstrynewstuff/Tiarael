// import * as auth from "../services/auth.service.js";
// import { toPublic } from "../models/user.model.js";
// import { validateRegister, validateLogin } from "../utils/validate.js";
// import { signToken } from "../utils/jwt.js";
// import { setAuthCookie, clearAuthCookie } from "../utils/cookies.js";

// export async function register(req, res) {
//   const user = await auth.register(validateRegister(req.body));
//   setAuthCookie(res, signToken(user));
//   res.status(201).json({ user: toPublic(user) });
// }

// export async function login(req, res) {
//   const user = await auth.login(validateLogin(req.body));
//   setAuthCookie(res, signToken(user));
//   res.json({ user: toPublic(user) });
// }

// export function logout(req, res) {
//   clearAuthCookie(res);
//   res.json({ message: "Signed out." });
// }

// export async function logoutAll(req, res) {
//   await auth.logoutEverywhere(req.user.id);
//   clearAuthCookie(res);
//   res.json({ message: "Signed out on all devices." });
// }

// export function me(req, res) {
//   res.json({ user: req.user });
// }

// import * as auth from "../services/auth.service.js";
// import { toPublic } from "../models/user.model.js";
// import { validateRegister, validateLogin } from "../utils/validate.js";
// import { signToken } from "../utils/jwt.js";
// import { setAuthCookie, clearAuthCookie } from "../utils/cookies.js";
// import { AppError } from "../utils/AppError.js";

// export async function register(req, res) {
//   const user = await auth.register(validateRegister(req.body));
//   setAuthCookie(res, signToken(user));
//   res.status(201).json({ user: toPublic(user) });
// }

// export async function login(req, res) {
//   const user = await auth.login(validateLogin(req.body));
//   setAuthCookie(res, signToken(user));
//   res.json({ user: toPublic(user) });
// }

// // Separate staff sign-in. Only admin accounts get a session from this route.
// export async function adminLogin(req, res) {
//   const user = await auth.login(validateLogin(req.body));
//   // Same message as a wrong password, so this form never reveals that a customer account exists.
//   if (user.role !== "admin") {
//     throw new AppError(401, "Incorrect email or password.");
//   }
//   setAuthCookie(res, signToken(user));
//   res.json({ user: toPublic(user) });
// }

// export function logout(req, res) {
//   clearAuthCookie(res);
//   res.json({ message: "Signed out." });
// }

// export async function logoutAll(req, res) {
//   await auth.logoutEverywhere(req.user.id);
//   clearAuthCookie(res);
//   res.json({ message: "Signed out on all devices." });
// }

// export function me(req, res) {
//   res.json({ user: req.user });
// }

import * as auth from "../services/auth.service.js";
import { toPublic } from "../models/user.model.js";
import * as subscribers from "../models/subscriber.model.js";
import { validateRegister, validateLogin } from "../utils/validate.js";
import { signToken } from "../utils/jwt.js";
import { setAuthCookie, clearAuthCookie } from "../utils/cookies.js";
import { AppError } from "../utils/AppError.js";
import { notifyWelcome } from "../services/notification.service.js";

export async function register(req, res) {
  const user = await auth.register(validateRegister(req.body));
  setAuthCookie(res, signToken(user));

  // Optional tick-box: only when the person explicitly asked for marketing emails.
  if (req.body?.marketingOptIn === true) {
    subscribers
      .optInConfirmed({
        email: user.email,
        name: user.name,
        userId: user.id,
        source: "register",
      })
      .catch((err) => console.error("Newsletter opt-in failed:", err.message));
  }

  // Welcome email: not awaited, and it can never make registration fail.
  notifyWelcome(user);

  res.status(201).json({ user: toPublic(user) });
}

export async function login(req, res) {
  const user = await auth.login(validateLogin(req.body));
  setAuthCookie(res, signToken(user));
  res.json({ user: toPublic(user) });
}

// Separate staff sign-in. Only admin accounts get a session from this route.
export async function adminLogin(req, res) {
  const user = await auth.login(validateLogin(req.body));
  // Same message as a wrong password, so this form never reveals that a customer account exists.
  if (user.role !== "admin") {
    throw new AppError(401, "Incorrect email or password.");
  }
  setAuthCookie(res, signToken(user));
  res.json({ user: toPublic(user) });
}

export function logout(req, res) {
  clearAuthCookie(res);
  res.json({ message: "Signed out." });
}

export async function logoutAll(req, res) {
  await auth.logoutEverywhere(req.user.id);
  clearAuthCookie(res);
  res.json({ message: "Signed out on all devices." });
}

export function me(req, res) {
  res.json({ user: req.user });
}
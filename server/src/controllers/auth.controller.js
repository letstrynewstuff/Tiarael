import * as auth from "../services/auth.service.js";
import { toPublic } from "../models/user.model.js";
import { validateRegister, validateLogin } from "../utils/validate.js";
import { signToken } from "../utils/jwt.js";
import { setAuthCookie, clearAuthCookie } from "../utils/cookies.js";

export async function register(req, res) {
  const user = await auth.register(validateRegister(req.body));
  setAuthCookie(res, signToken(user));
  res.status(201).json({ user: toPublic(user) });
}

export async function login(req, res) {
  const user = await auth.login(validateLogin(req.body));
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

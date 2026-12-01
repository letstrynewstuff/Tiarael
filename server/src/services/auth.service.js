import bcrypt from "bcryptjs";
import * as users from "../models/user.model.js";
import { AppError } from "../utils/AppError.js";

const COST = 12;

// Compared against when the email is unknown, so "no such user" and "wrong password"
// take about the same time and can't be told apart by timing.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", COST);

export async function register({ name, email, phone, password }) {
  const passwordHash = await bcrypt.hash(password, COST);
  try {
    return await users.create({ name, email, phone, passwordHash });
  } catch (err) {
    if (err.code === "23505")
      throw new AppError(409, "An account with this email already exists.");
    throw err;
  }
}

export async function login({ email, password }) {
  const user = await users.findByEmail(email);
  const ok = await bcrypt.compare(password, user?.password_hash ?? DUMMY_HASH);
  if (!user || !ok) throw new AppError(401, "Incorrect email or password.");
  return user;
}

export const logoutEverywhere = (userId) => users.bumpTokenVersion(userId);

import { AppError } from "./AppError.js";

const bad = (msg) => {
  throw new AppError(400, msg);
};
const str = (v) => (typeof v === "string" ? v.trim() : "");

function email(v) {
  const e = str(v).toLowerCase();
  if (!e || e.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))
    bad("Please enter a valid email address.");
  return e;
}

function password(v) {
  if (typeof v !== "string" || v.length < 8)
    bad("Password must be at least 8 characters.");
  // bcrypt only uses the first 72 bytes, so reject longer ones instead of silently cutting them.
  if (Buffer.byteLength(v) > 72)
    bad("Password is too long (72 characters maximum).");
  return v;
}

export function validateRegister(body = {}) {
  const name = str(body.name);
  if (name.length < 2 || name.length > 80)
    bad("Please enter your name (2 to 80 characters).");

  const phone = str(body.phone);
  if (phone && !/^[0-9+()\-\s]{7,20}$/.test(phone))
    bad("Please enter a valid phone number.");

  return {
    name,
    email: email(body.email),
    phone: phone || null,
    password: password(body.password),
  };
}

export function validateLogin(body = {}) {
  if (typeof body.password !== "string" || !body.password)
    bad("Please enter your password.");
  return { email: email(body.email), password: body.password };
}

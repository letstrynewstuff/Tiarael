import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const signToken = (user) =>
  jwt.sign({ ver: user.token_version }, env.JWT_SECRET, {
    subject: user.id,
    expiresIn: `${env.SESSION_DAYS}d`,
    algorithm: "HS256",
  });

export const verifyToken = (token) =>
  jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] });

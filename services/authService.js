import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
export const login = (role, password) => {
  if (!env.passwords[role] || password !== env.passwords[role]) return null;
  return { role, token: jwt.sign({ role }, env.jwtSecret, { expiresIn: "8h" }) };
};

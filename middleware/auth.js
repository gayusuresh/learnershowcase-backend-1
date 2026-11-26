import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
// roles: admin = full control; coordinator = may submit entries (kept pending)
export const auth = (...roles) => (req, res, next) => {
  try {
    const user = jwt.verify((req.get("authorization") || "").replace("Bearer ", ""), env.jwtSecret);
    if (!roles.includes(user.role)) throw new Error("role");
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: "Please log in with an account that can do this" });
  }
};

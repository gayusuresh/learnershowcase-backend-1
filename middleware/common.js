import { MODELS } from "../models/index.js";
export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
// router.param("type", resolveSection) puts the right Mongoose model on req.Model
export const resolveSection = (req, res, next, type) =>
  MODELS[type] ? ((req.Model = MODELS[type]), next()) : res.status(404).json({ error: "Unknown section" });
export const notFound = (_req, res) => res.status(404).json({ error: "Not found" });
export const errorHandler = (err, _req, res, _next) => {
  const status = err.name === "ValidationError" || err.name === "CastError" ? 400 : 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 400 ? err.message : "Server error" });
};

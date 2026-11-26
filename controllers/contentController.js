import { asyncHandler } from "../middleware/common.js";
import * as content from "../services/contentService.js";

export const courses = asyncHandler(async (_req, res) => res.json(await content.getMeta()));
export const listPublic = asyncHandler(async (req, res) => res.json(await content.listPublished(req.Model, req.query)));
export const listAdmin = asyncHandler(async (req, res) => res.json(await content.listAll(req.Model, req.query)));
export const createItem = asyncHandler(async (req, res) =>
  res.status(201).json(await content.create(req.Model, req.body, req.user.role)));
export const updateItem = asyncHandler(async (req, res) => {
  const item = await content.update(req.Model, req.params.id, req.body);
  item ? res.json(item) : res.status(404).json({ error: "Not found" });
});
export const deleteItem = asyncHandler(async (req, res) => {
  await content.remove(req.Model, req.params.id);
  res.status(204).end();
});

import { MODELS, REGIONS } from "../models/index.js";

export const listPublished = (Model, { region, course } = {}) => {
  const filter = { status: "published" };
  if (region) filter.region = String(region);
  if (course) filter.course = String(course);
  return Model.find(filter).sort({ featured: -1, createdAt: -1 }).limit(100);
};
export const listAll = (Model, { status } = {}) =>
  Model.find(status ? { status: String(status) } : {}).sort({ createdAt: -1 }).limit(200);

// business rule: coordinator submissions always wait for admin approval
export const create = (Model, body, role) => {
  const data = { ...body };
  delete data._id;
  if (role === "coordinator") { data.status = "pending"; data.featured = false; }
  return Model.create(data);
};
export const update = (Model, id, body) => Model.findByIdAndUpdate(id, body, { new: true, runValidators: true });
export const remove = (Model, id) => Model.findByIdAndDelete(id);

export const getMeta = async () => {
  const sets = await Promise.all(Object.values(MODELS).map((m) => m.distinct("course", { status: "published" })));
  return { regions: REGIONS, courses: [...new Set(sets.flat())].sort() };
};

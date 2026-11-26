import { signUpload } from "../services/uploadService.js";
export const signature = (_req, res) => {
  const sig = signUpload();
  sig ? res.json(sig) : res.status(501).json({ error: "Cloudinary is not configured in .env" });
};

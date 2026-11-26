import crypto from "crypto";
import { env } from "../config/env.js";
// Signed upload: the browser sends the photo straight to Cloudinary; the secret stays here.
export const signUpload = () => {
  const { name, key, secret } = env.cloudinary;
  if (!secret) return null;
  const timestamp = Math.floor(Date.now() / 1000), folder = "learner-showcase";
  const signature = crypto.createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${secret}`).digest("hex");
  return { timestamp, folder, signature, apiKey: key, cloudName: name };
};

import "dotenv/config";
const need = (k) => {
  if (!process.env[k]) throw new Error(`${k} is not set. Create server/.env from .env.example`);
  return process.env[k];
};
export const env = {
  port: process.env.PORT || 5000,
  mongoUri: need("MONGO_URI"),
  jwtSecret: need("JWT_SECRET"),
  passwords: { admin: need("ADMIN_PASSWORD"), coordinator: need("COORDINATOR_PASSWORD") },
  cloudinary: {
    name: process.env.CLOUDINARY_CLOUD_NAME, key: process.env.CLOUDINARY_API_KEY, secret: process.env.CLOUDINARY_API_SECRET,
  },
};

import dotenv from "dotenv";

dotenv.config({ quiet: true });

const missing = ["DATABASE_URL", "JWT_SECRET", "CLIENT_URL"].filter(
  (k) => !process.env[k],
);
if (missing.length) {
  console.error(
    `Missing environment variables: ${missing.join(", ")}\nCopy .env.example to .env and fill them in.`,
  );
  process.exit(1);
}
if (process.env.JWT_SECRET.length < 32) {
  console.error(
    "JWT_SECRET must be at least 32 characters. Generate one with:\n" +
      "  node -e \"console.log(require('crypto').randomBytes(48).toString('hex'))\"",
  );
  process.exit(1);
}

export const env = Object.freeze({
  isProd: process.env.NODE_ENV === "production",
  PORT: Number(process.env.PORT) || 5000,
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  SESSION_DAYS: Number(process.env.SESSION_DAYS) || 7,
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
  ADMIN_EMAIL: process.env.ADMIN_EMAIL,
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
  CLIENT_URLS: (process.env.CLIENT_URLS ?? process.env.CLIENT_URL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
});

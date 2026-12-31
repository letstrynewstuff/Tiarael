// // import dotenv from "dotenv";

// // dotenv.config({ quiet: true });

// // const missing = ["DATABASE_URL", "JWT_SECRET", "CLIENT_URL"].filter(
// //   (k) => !process.env[k],
// // );
// // if (missing.length) {
// //   console.error(
// //     `Missing environment variables: ${missing.join(", ")}\nCopy .env.example to .env and fill them in.`,
// //   );
// //   process.exit(1);
// // }
// // if (process.env.JWT_SECRET.length < 32) {
// //   console.error(
// //     "JWT_SECRET must be at least 32 characters. Generate one with:\n" +
// //       "  node -e \"console.log(require('crypto').randomBytes(48).toString('hex'))\"",
// //   );
// //   process.exit(1);
// // }

// // export const env = Object.freeze({
// //   isProd: process.env.NODE_ENV === "production",
// //   PORT: Number(process.env.PORT) || 5000,
// //   DATABASE_URL: process.env.DATABASE_URL,
// //   JWT_SECRET: process.env.JWT_SECRET,
// //   SESSION_DAYS: Number(process.env.SESSION_DAYS) || 7,
// //   CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
// //   CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
// //   CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
// //   ADMIN_EMAIL: process.env.ADMIN_EMAIL,
// //   ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
// //   CLIENT_URLS: (process.env.CLIENT_URLS ?? process.env.CLIENT_URL ?? "")
// //     .split(",")
// //     .map((s) => s.trim())
// //     .filter(Boolean),
// // });

// // REPLACES your current env.js: same as yours plus the Stripe variables.
// import dotenv from "dotenv";

// dotenv.config({ quiet: true });

// const missing = ["DATABASE_URL", "JWT_SECRET", "CLIENT_URL", "STRIPE_SECRET_KEY"].filter(
//   (k) => !process.env[k],
// );
// if (missing.length) {
//   console.error(
//     `Missing environment variables: ${missing.join(", ")}\nCopy .env.example to .env and fill them in.`,
//   );
//   process.exit(1);
// }
// if (process.env.JWT_SECRET.length < 32) {
//   console.error(
//     "JWT_SECRET must be at least 32 characters. Generate one with:\n" +
//       "  node -e \"console.log(require('crypto').randomBytes(48).toString('hex'))\"",
//   );
//   process.exit(1);
// }
// if (!process.env.STRIPE_SECRET_KEY.startsWith("sk_")) {
//   console.error("STRIPE_SECRET_KEY should start with sk_test_ or sk_live_.");
//   process.exit(1);
// }
// if (!process.env.STRIPE_WEBHOOK_SECRET) {
//   console.warn(
//     "Warning: STRIPE_WEBHOOK_SECRET is not set. Payments will work but orders will NOT be marked paid until it is.",
//   );
// }

// export const env = Object.freeze({
//   isProd: process.env.NODE_ENV === "production",
//   PORT: Number(process.env.PORT) || 5000,
//   DATABASE_URL: process.env.DATABASE_URL,
//   JWT_SECRET: process.env.JWT_SECRET,
//   SESSION_DAYS: Number(process.env.SESSION_DAYS) || 7,
//   CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
//   CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
//   CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
//   ADMIN_EMAIL: process.env.ADMIN_EMAIL,
//   ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
//   STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
//   STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
//   CLIENT_URLS: (process.env.CLIENT_URLS ?? process.env.CLIENT_URL ?? "")
//     .split(",")
//     .map((s) => s.trim())
//     .filter(Boolean),
// });

// import dotenv from "dotenv";

// dotenv.config({ quiet: true });

// const missing = ["DATABASE_URL", "JWT_SECRET", "CLIENT_URL", "STRIPE_SECRET_KEY"].filter(
//   (k) => !process.env[k],
// );
// if (missing.length) {
//   console.error(
//     `Missing environment variables: ${missing.join(", ")}\nCopy .env.example to .env and fill them in.`,
//   );
//   process.exit(1);
// }
// if (process.env.JWT_SECRET.length < 32) {
//   console.error(
//     "JWT_SECRET must be at least 32 characters. Generate one with:\n" +
//       "  node -e \"console.log(require('crypto').randomBytes(48).toString('hex'))\"",
//   );
//   process.exit(1);
// }
// if (!process.env.STRIPE_SECRET_KEY.startsWith("sk_")) {
//   console.error("STRIPE_SECRET_KEY should start with sk_test_ or sk_live_.");
//   process.exit(1);
// }
// if (!process.env.STRIPE_WEBHOOK_SECRET) {
//   console.warn(
//     "Warning: STRIPE_WEBHOOK_SECRET is not set. Payments will work but orders will NOT be marked paid until it is.",
//   );
// }

// export const env = Object.freeze({
//   isProd: process.env.NODE_ENV === "production",
//   PORT: Number(process.env.PORT) || 5000,
//   DATABASE_URL: process.env.DATABASE_URL,
//   JWT_SECRET: process.env.JWT_SECRET,
//   SESSION_DAYS: Number(process.env.SESSION_DAYS) || 7,
//   CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
//   CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
//   CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
//   ADMIN_EMAIL: process.env.ADMIN_EMAIL,
//   ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
//   STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
//   STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
//   CLIENT_URLS: (process.env.CLIENT_URLS ?? process.env.CLIENT_URL ?? "")
//     .split(",")
//     .map((s) => s.trim())
//     .filter(Boolean),
// });

import dotenv from "dotenv";

dotenv.config({ quiet: true });

const missing = [
  "DATABASE_URL",
  "JWT_SECRET",
  "CLIENT_URL",
  "STRIPE_SECRET_KEY",
].filter((k) => !process.env[k]);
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
if (!process.env.STRIPE_SECRET_KEY.startsWith("sk_")) {
  console.error("STRIPE_SECRET_KEY should start with sk_test_ or sk_live_.");
  process.exit(1);
}
if (!process.env.STRIPE_WEBHOOK_SECRET) {
  console.warn(
    "Warning: STRIPE_WEBHOOK_SECRET is not set. Payments will work but orders will NOT be marked paid until it is.",
  );
}
if (process.env.RESEND_API_KEY && !process.env.EMAIL_FROM) {
  console.error(
    'EMAIL_FROM is required when RESEND_API_KEY is set, e.g. EMAIL_FROM="Tiarael <hello@yourdomain.com>".',
  );
  process.exit(1);
}
if (!process.env.RESEND_API_KEY) {
  console.warn("Warning: RESEND_API_KEY is not set. Emails will NOT be sent.");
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
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  PAYSTACK_SECRET_KEY: process.env.PAYSTACK_SECRET_KEY,
  PAYSTACK_CURRENCY: (process.env.PAYSTACK_CURRENCY || "NGN").toUpperCase(),
  PAYSTACK_USD_RATE: Number(process.env.PAYSTACK_USD_RATE) || 0,

  // Email (Resend)
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  EMAIL_FROM: process.env.EMAIL_FROM,
  SUPPORT_EMAIL: process.env.SUPPORT_EMAIL,
  EMAIL_LOGO_URL: process.env.EMAIL_LOGO_URL,
  // Public address of this API, used in newsletter links. Defaults to <site>/api (the Vercel proxy).
  PUBLIC_API_URL: (process.env.PUBLIC_API_URL ?? "").replace(/\/+$/, ""),

  CLIENT_URLS: (process.env.CLIENT_URLS ?? process.env.CLIENT_URL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
});
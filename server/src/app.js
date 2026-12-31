// import express from "express";
// import helmet from "helmet";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import { env } from "./config/env.js";
// import authRoutes from "./routes/auth.routes.js";
// import cartRoutes from "./routes/cart.routes.js";
// import { notFound, errorHandler } from "./middleware/errorHandler.js";
// import outfitRoutes from "./routes/outfit.routes.js";
// import adminRoutes from "./routes/admin.routes.js";
// import orderRoutes from "./routes/order.routes.js";
// import blogRoutes from "./routes/blog.routes.js";
// import chatRoutes from "./routes/chat.routes.js";




// const app = express();

// app.set("trust proxy", 1); // correct client IPs behind Render/Railway/etc. (needed for rate limiting)
// app.use(helmet());
// app.use(
//   cors({
//     origin: (origin, cb) =>
//       cb(null, !origin || env.CLIENT_URLS.includes(origin)),
//     credentials: true, // lets the browser send the login cookie
//   }),
// );
// app.use(express.json({ limit: "10kb" }));
// app.use(cookieParser());

// app.get("/api/health", (req, res) => res.json({ ok: true }));
// app.use("/api/auth", authRoutes);
// app.use("/api/cart", cartRoutes);
// app.use("/api/outfits", outfitRoutes);
// app.use("/api/admin", adminRoutes);
// app.use("/api/orders", orderRoutes);
// app.use("/api/blog", blogRoutes);
// app.use("/api/chat", chatRoutes);
// app.use(notFound);
// app.use(errorHandler);


// export default app;




import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";

import authRoutes from "./routes/auth.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import outfitRoutes from "./routes/outfit.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import orderRoutes from "./routes/order.routes.js";
import blogRoutes from "./routes/blog.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import stripeRoutes from "./routes/stripe.routes.js";
import newsletterRoutes from "./routes/newsletter.routes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import * as paystackCtrl from "./controllers/paystack.controller.js";
import paystackRoutes from "./routes/paystack.routes.js";
const app = express();

app.set("trust proxy", 2);

app.use(helmet());

app.use(
  cors({
    origin: (origin, cb) =>
      cb(null, !origin || env.CLIENT_URLS.includes(origin)),
    credentials: true,
  }),
);

// IMPORTANT: Stripe webhook must be mounted before express.json().
app.use("/api/stripe", stripeRoutes);
app.post(
  "/api/paystack/webhook",
  express.raw({ type: "application/json" }),
  paystackCtrl.webhook,
);

// Parse JSON for all other API routes.
app.use(express.json({ limit: "10kb" }));

app.use(cookieParser());

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/outfits", outfitRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/paystack", paystackRoutes);
app.use(notFound);
app.use(errorHandler);
app.use("/api/newsletter", newsletterRoutes);


export default app;

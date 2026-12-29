// import { env } from "../config/env.js";
// import { AppError } from "../utils/AppError.js";
// import { stripe, handleEvent } from "../services/stripe.service.js";
// import * as payments from "../models/payment.model.js";

// // POST /api/stripe/webhook  (Stripe calls this, not the browser)
// // req.body is a raw Buffer here, because the route uses express.raw().
// export async function webhook(req, res) {
//   if (!env.STRIPE_WEBHOOK_SECRET) {
//     throw new AppError(500, "Webhook secret is not configured.");
//   }

//   let event;
//   try {
//     event = stripe.webhooks.constructEvent(
//       req.body,
//       req.headers["stripe-signature"],
//       env.STRIPE_WEBHOOK_SECRET,
//     );
//   } catch {
//     // Not from Stripe (or tampered with). Reject.
//     return res.status(400).send("Invalid signature");
//   }

//   // If this throws, Stripe gets a 500 and retries later, which is what we want.
//   await handleEvent(event);
//   res.json({ received: true });
// }

// // GET /api/stripe/session-status?session_id=cs_...
// // Lets the thank-you page check whether the webhook has marked the order paid.
// export async function sessionStatus(req, res) {
//   const id = String(req.query.session_id ?? "");
//   if (!/^cs_[A-Za-z0-9_]{10,200}$/.test(id))
//     throw new AppError(400, "Invalid session.");

//   const status = await payments.getStatus(id);
//   if (!status) throw new AppError(404, "Order not found.");
//   res.json({ paymentStatus: status });
// }

import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
import { stripe, handleEvent } from "../services/stripe.service.js";
import * as payments from "../models/payment.model.js";

// POST /api/stripe/webhook  (Stripe calls this, not the browser)
// req.body is a raw Buffer here, because the route uses express.raw().
export async function webhook(req, res) {
  if (!env.STRIPE_WEBHOOK_SECRET) {
    throw new AppError(500, "Webhook secret is not configured.");
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      req.headers["stripe-signature"],
      env.STRIPE_WEBHOOK_SECRET,
    );
  } catch {
    // Not from Stripe (or tampered with). Reject.
    return res.status(400).send("Invalid signature");
  }

  // If this throws, Stripe gets a 500 and retries later, which is what we want.
  await handleEvent(event);
  res.json({ received: true });
}

// GET /api/stripe/session-status?session_id=cs_...
// Lets the thank-you page check whether the webhook has marked the order paid.
export async function sessionStatus(req, res) {
  const id = String(req.query.session_id ?? "");
  if (!/^cs_[A-Za-z0-9_]{10,200}$/.test(id))
    throw new AppError(400, "Invalid session.");

  const status = await payments.getStatus(id);
  if (!status) throw new AppError(404, "Order not found.");
  res.json({ paymentStatus: status });
}
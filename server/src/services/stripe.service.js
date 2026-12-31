// import Stripe from "stripe";
// import { env } from "../config/env.js";
// import { AppError } from "../utils/AppError.js";
// import * as payments from "../models/payment.model.js";

// export const stripe = new Stripe(env.STRIPE_SECRET_KEY);

// const CURRENCY = "usd";

// // Where Stripe sends the customer afterwards. The website uses hash routes
// // (#/checkout/success). If you switch to BrowserRouter, drop the "/#".
// const SITE = env.CLIENT_URLS[0];
// const SUCCESS_URL = `${SITE}/#/checkout/success?session_id={CHECKOUT_SESSION_ID}`;
// const CANCEL_URL = `${SITE}/#/checkout/cancel`;

// // Creates the Stripe payment page for an order and returns its URL.
// // `order` is the row from orders.create(); `items` carry SERVER prices in whole dollars.
// export async function createCheckoutSession({ order, items, email }) {
//   try {
//     const session = await stripe.checkout.sessions.create(
//       {
//         mode: "payment",
//         customer_email: email,
//         client_reference_id: String(order.id),
//         metadata: { orderId: String(order.id) },
//         line_items: items.map((i) => ({
//           quantity: i.qty,
//           price_data: {
//             currency: CURRENCY,
//             unit_amount: i.price * 100, // Stripe wants cents
//             product_data: { name: i.size ? `${i.name} (${i.size})` : i.name },
//           },
//         })),
//         // Unpaid orders are released after ~30 minutes (Stripe's minimum is 30).
//         expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
//         success_url: SUCCESS_URL,
//         cancel_url: CANCEL_URL,
//       },
//       // Same order can never create two payment pages.
//       { idempotencyKey: `order-${order.id}` },
//     );

//     await payments.attachSession(order.id, session.id);
//     return session.url;
//   } catch (err) {
//     console.error("Stripe session failed:", err.message);
//     await payments.setStatusByOrder(order.id, "failed").catch(() => {});
//     throw new AppError(502, "Could not start payment. Please try again.");
//   }
// }

// // Called by the webhook route after the signature has been verified.
// export async function handleEvent(event) {
//   const s = event.data.object;

//   switch (event.type) {
//     case "checkout.session.completed":
//     case "checkout.session.async_payment_succeeded": {
//       // "completed" also fires for delayed methods that have NOT paid yet.
//       if (s.payment_status !== "paid") return;

//       const order = await payments.findBySession(s.id);
//       if (!order) {
//         console.error(`Stripe webhook: no order for session ${s.id}`);
//         return;
//       }
//       // Safety check: what was charged must equal what we stored.
//       if (
//         Number(order.total) * 100 !== s.amount_total ||
//         s.currency !== CURRENCY
//       ) {
//         console.error(
//           `Stripe webhook: AMOUNT MISMATCH order ${order.id}: stored $${order.total}, charged ${s.amount_total} cents ${s.currency}. Not marking paid.`,
//         );
//         return;
//       }
//       const first = await payments.markPaid(s.id);
//       if (first) console.log(`Order ${order.id} paid.`);
//       // TODO later: send confirmation email, reduce stock.
//       return;
//     }

//     case "checkout.session.async_payment_failed":
//       await payments.setStatusBySession(s.id, "failed");
//       return;

//     case "checkout.session.expired":
//       await payments.setStatusBySession(s.id, "expired");
//       return;

//     default:
//       return;
//   }
// }

import Stripe from "stripe";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
import * as payments from "../models/payment.model.js";
import { notifyOrderPaid } from "./notification.service.js";

export const stripe = new Stripe(env.STRIPE_SECRET_KEY);

const CURRENCY = "usd";

// Where Stripe sends the customer afterwards. The website uses hash routes
// (#/checkout/success). If you switch to BrowserRouter, drop the "/#".
const SITE = env.CLIENT_URLS[0];
const SUCCESS_URL = `${SITE}/#/checkout/success?session_id={CHECKOUT_SESSION_ID}`;
const CANCEL_URL = `${SITE}/#/checkout/cancel`;

// Creates the Stripe payment page for an order and returns its URL.
// `order` is the row from orders.create(); `items` carry SERVER prices in whole dollars.
export async function createCheckoutSession({ order, items, email }) {
  try {
    const session = await stripe.checkout.sessions.create(
      {
        mode: "payment",
        customer_email: email,
        client_reference_id: String(order.id),
        metadata: { orderId: String(order.id) },
        line_items: items.map((i) => ({
          quantity: i.qty,
          price_data: {
            currency: CURRENCY,
            unit_amount: i.price * 100, // Stripe wants cents
            product_data: { name: i.size ? `${i.name} (${i.size})` : i.name },
          },
        })),
        // Unpaid orders are released after ~30 minutes (Stripe's minimum is 30).
        expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
        success_url: SUCCESS_URL,
        cancel_url: CANCEL_URL,
      },
      // Same order can never create two payment pages.
      { idempotencyKey: `order-${order.id}` },
    );

    await payments.attachSession(order.id, session.id);
    return session.url;
  } catch (err) {
    console.error("Stripe session failed:", err.message);
    await payments.setStatusByOrder(order.id, "failed").catch(() => {});
    throw new AppError(502, "Could not start payment. Please try again.");
  }
}

// Called by the webhook route after the signature has been verified.
export async function handleEvent(event) {
  const s = event.data.object;

  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      // "completed" also fires for delayed methods that have NOT paid yet.
      if (s.payment_status !== "paid") return;

      const order = await payments.findBySession(s.id);
      if (!order) {
        console.error(`Stripe webhook: no order for session ${s.id}`);
        return;
      }
      // Safety check: what was charged must equal what we stored.
      if (
        Number(order.total) * 100 !== s.amount_total ||
        s.currency !== CURRENCY
      ) {
        console.error(
          `Stripe webhook: AMOUNT MISMATCH order ${order.id}: stored $${order.total}, charged ${s.amount_total} cents ${s.currency}. Not marking paid.`,
        );
        return;
      }
      const first = await payments.markPaid(s.id);
      if (first) {
        console.log(`Order ${order.id} paid.`);
        // Confirmation email, only now that Stripe has confirmed the payment.
        // Not awaited and it never throws, so an email problem can't fail the webhook.
        notifyOrderPaid(order);
        // TODO later: reduce stock.
      }
      return;
    }

    case "checkout.session.async_payment_failed":
      await payments.setStatusBySession(s.id, "failed");
      return;

    case "checkout.session.expired":
      await payments.setStatusBySession(s.id, "expired");
      return;

    default:
      return;
  }
}
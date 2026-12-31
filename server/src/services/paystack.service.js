import crypto from "node:crypto";
import { env } from "../config/env.js";
import * as paystack from "../models/paystack.model.js";
import { AppError } from "../utils/AppError.js";

const API = "https://api.paystack.co";

export const paystackEnabled = () =>
  Boolean(env.PAYSTACK_SECRET_KEY) && env.PAYSTACK_USD_RATE > 0;

async function call(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(15000),
    });
  } catch (err) {
    console.error("Paystack unreachable:", err.message);
    throw new AppError(
      502,
      "Could not reach the payment provider. Please try again.",
    );
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.status) {
    console.error("Paystack error:", res.status, body.message);
    throw new AppError(502, "Could not start the payment. Please try again.");
  }
  return body.data;
}

/** Order total (whole USD) -> smallest unit of the charge currency (kobo/pesewas/cents). */
export const toMinorUnits = (usdTotal) =>
  Math.round(usdTotal * env.PAYSTACK_USD_RATE * 100);

export async function startPaystackPayment({ order, email }) {
  if (!paystackEnabled())
    throw new AppError(400, "Paystack is not available right now.");

  const reference = `TIA-${crypto.randomBytes(8).toString("hex")}`;
  const currency = env.PAYSTACK_CURRENCY;
  const amount = toMinorUnits(order.total);
  const site = env.CLIENT_URLS[0];

  const data = await call("/transaction/initialize", {
    method: "POST",
    body: JSON.stringify({
      email,
      amount,
      currency,
      reference,
      callback_url: `${site}/#/checkout/success?ref=${reference}`,
      metadata: {
        orderNumber: order.order_number,
        cancel_action: `${site}/#/checkout/cancel`,
      },
    }),
  });

  await paystack.attach(order.id, reference, currency, amount);
  return { checkoutUrl: data.authorization_url, reference };
}

/** Asks Paystack what really happened, then updates the order. Used by the webhook and the thank-you page. */
export async function settleByReference(reference) {
  const order = await paystack.findByReference(reference);
  if (!order) return { paymentStatus: "unpaid" };
  if (order.payment_status === "paid") return { paymentStatus: "paid" };

  const tx = await call(`/transaction/verify/${encodeURIComponent(reference)}`);

  if (tx.status === "success") {
    // The amount and currency must match what we asked for.
    if (
      Number(tx.amount) !== Number(order.paystack_amount) ||
      tx.currency !== order.paystack_currency
    ) {
      console.error("Paystack amount mismatch for", reference);
      return { paymentStatus: "unpaid" };
    }
    const justPaid = await paystack.markPaid(order.id);
    if (justPaid) {
      // Run the same follow-up your Stripe webhook runs after an order is paid
      // (confirmation email / admin notification), passing `justPaid`.
    }
    return { paymentStatus: "paid" };
  }

  if (tx.status === "failed") return { paymentStatus: "failed" };
  return { paymentStatus: "unpaid" };
}

export function validSignature(rawBody, signature) {
  const expected = crypto
    .createHmac("sha512", env.PAYSTACK_SECRET_KEY)
    .update(rawBody)
    .digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(String(signature ?? ""));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

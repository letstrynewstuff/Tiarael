import { env } from "../config/env.js";
import {
  paystackEnabled,
  settleByReference,
  validSignature,
} from "../services/paystack.service.js";
import { AppError } from "../utils/AppError.js";

export const getConfig = (req, res) =>
  res.json({
    paystack: {
      enabled: paystackEnabled(),
      currency: env.PAYSTACK_CURRENCY,
      rate: env.PAYSTACK_USD_RATE,
    },
  });

export async function verify(req, res) {
  const reference = String(req.query.reference ?? "");
  if (!/^TIA-[a-f0-9]{16}$/.test(reference))
    throw new AppError(400, "Invalid reference.");
  res.json(await settleByReference(reference));
}

export async function webhook(req, res) {
  // req.body is the raw bytes (see app.js); the signature is computed over them.
  if (!validSignature(req.body, req.headers["x-paystack-signature"])) {
    return res.status(401).send("Invalid signature");
  }
  try {
    const event = JSON.parse(req.body.toString("utf8"));
    if (event.event === "charge.success" && event.data?.reference) {
      await settleByReference(event.data.reference);
    }
    res.sendStatus(200);
  } catch (err) {
    console.error("Paystack webhook failed:", err);
    res.sendStatus(500); // Paystack will retry
  }
}

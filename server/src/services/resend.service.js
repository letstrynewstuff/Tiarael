// import { Resend } from "resend";
// import { env } from "../config/env.js";

// // This file is the ONLY place that talks to Resend.
// const client = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;
// export const enabled = Boolean(client);

// function toPayload(msg) {
//   return {
//     from: env.EMAIL_FROM,
//     // Always exactly ONE recipient per email, so nobody ever sees another customer's address.
//     to: [msg.to],
//     replyTo: env.SUPPORT_EMAIL || undefined,
//     subject: msg.subject,
//     html: msg.html,
//     text: msg.text,
//     // Lets Gmail/Apple Mail show their own one-click "Unsubscribe" button on marketing emails.
//     headers: msg.unsubscribeUrl
//       ? {
//           "List-Unsubscribe": `<${msg.unsubscribeUrl}>`,
//           "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
//         }
//       : undefined,
//     tags: msg.type ? [{ name: "type", value: msg.type }] : undefined,
//   };
// }

// /** Sends one email. Returns Resend's email id. Throws if Resend refuses it. */
// export async function sendEmail(msg, { idempotencyKey } = {}) {
//   const { data, error } = await client.emails.send(
//     toPayload(msg),
//     idempotencyKey ? { idempotencyKey } : undefined,
//   );
//   if (error)
//     throw new Error(`${error.name ?? "ResendError"}: ${error.message}`);
//   return data.id;
// }

// /** Sends up to 100 separate emails in one API call. Returns the ids, in the same order. */
// export async function sendBatch(msgs) {
//   const { data, error } = await client.batch.send(msgs.map(toPayload));
//   if (error)
//     throw new Error(`${error.name ?? "ResendError"}: ${error.message}`);
//   const list = Array.isArray(data) ? data : (data?.data ?? []);
//   return list.map((x) => x.id);
// }



import { Resend } from "resend";
import { env } from "../config/env.js";

// This is the only file that communicates directly with Resend.
const client = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;

export const enabled = Boolean(client);

function toPayload(msg) {
  if (!env.EMAIL_FROM) {
    throw new Error("EMAIL_FROM is not configured.");
  }

  if (!msg.to) {
    throw new Error("Email recipient is required.");
  }

  return {
    from: env.EMAIL_FROM,
    to: [msg.to],
    replyTo: env.EMAIL_REPLY_TO || env.SUPPORT_EMAIL || undefined,
    subject: msg.subject,
    html: msg.html,
    text: msg.text,
    headers: msg.unsubscribeUrl
      ? {
          "List-Unsubscribe": `<${msg.unsubscribeUrl}>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        }
      : undefined,
    tags: msg.type ? [{ name: "type", value: msg.type }] : undefined,
  };
}

/**
 * Send one email.
 * Returns the Resend email ID.
 */
export async function sendEmail(msg, { idempotencyKey } = {}) {
  if (!client) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const payload = toPayload(msg);

  const options = idempotencyKey ? { idempotencyKey } : undefined;

  const { data, error } = await client.emails.send(payload, options);

  if (error) {
    throw new Error(`${error.name ?? "ResendError"}: ${error.message}`);
  }

  if (!data?.id) {
    throw new Error("Resend did not return an email ID.");
  }

  return data.id;
}

/**
 * Send up to 100 separate emails in one API call.
 */
export async function sendBatch(msgs) {
  if (!client) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  if (!Array.isArray(msgs) || msgs.length === 0) {
    return [];
  }

  if (msgs.length > 100) {
    throw new Error("Resend batch cannot exceed 100 emails.");
  }

  const payloads = msgs.map(toPayload);

  const { data, error } = await client.batch.send(payloads);

  if (error) {
    throw new Error(`${error.name ?? "ResendError"}: ${error.message}`);
  }

  const list = Array.isArray(data) ? data : (data?.data ?? []);

  return list.map((email) => email.id);
}

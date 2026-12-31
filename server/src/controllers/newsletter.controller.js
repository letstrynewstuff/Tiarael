import * as subscribers from "../models/subscriber.model.js";
import { notifyConfirmSubscription } from "../services/notification.service.js";
import { AppError } from "../utils/AppError.js";
import { esc, SITE } from "../emails/layouts/base.email.js";

const TOKEN = /^[a-f0-9]{64}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// These pages are opened from links inside emails, so the server renders them itself.
function page({ title, message, token, button }) {
  const form =
    token && button
      ? `<form method="post" action="?token=${esc(token)}"><button type="submit">${esc(button)}</button></form>`
      : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<style>
body{margin:0;background:#fdf6e8;font-family:Arial,Helvetica,sans-serif;color:#141014;display:grid;place-items:center;min-height:100vh;padding:20px}
.box{max-width:440px;background:#fff;border-radius:16px;padding:36px 28px;text-align:center}
h1{font-family:Georgia,serif;font-weight:400;font-size:28px;color:#1d2150;margin:0 0 12px}
p{color:#6f6a66;line-height:1.6;margin:0 0 20px}
button,a.b{display:inline-block;border:0;background:#141014;color:#fff;padding:14px 28px;border-radius:999px;font-size:16px;cursor:pointer;text-decoration:none}
</style></head><body><div class="box"><h1>${esc(title)}</h1><p>${esc(message)}</p>${form}
${token && button ? "" : `<a class="b" href="${esc(SITE)}">Back to Tiarael</a>`}</div></body></html>`;
}

const send = (res, status, html) =>
  res.status(status).set("Cache-Control", "no-store").type("html").send(html);

const INVALID = page({
  title: "This link isn't valid",
  message: "It may have expired or been copied incorrectly.",
});

// POST /api/newsletter/subscribe  { email, name? }
export async function subscribe(req, res) {
  const email = String(req.body?.email ?? "")
    .trim()
    .toLowerCase();
  const name =
    String(req.body?.name ?? "")
      .trim()
      .slice(0, 80) || null;
  if (!EMAIL.test(email) || email.length > 254) {
    throw new AppError(400, "Please enter a valid email address.");
  }

  const { subscriber, needsConfirmation } =
    await subscribers.requestSubscription({ email, name });
  if (needsConfirmation) notifyConfirmSubscription(subscriber); // not awaited, never throws

  // Same answer whether or not the address was already subscribed.
  res.json({
    message:
      "Thanks! Please check your inbox and confirm your email address to finish subscribing.",
  });
}

// GET shows a button (so email scanners that pre-open links can't subscribe anyone); POST does it.
export function confirmPage(req, res) {
  const token = String(req.query.token ?? "");
  if (!TOKEN.test(token)) return send(res, 400, INVALID);
  send(
    res,
    200,
    page({
      title: "Confirm your subscription",
      message: "Tap the button to start receiving Tiarael news.",
      token,
      button: "Confirm subscription",
    }),
  );
}

export async function confirm(req, res) {
  const token = String(req.query.token ?? "");
  if (!TOKEN.test(token) || !(await subscribers.confirm(token)))
    return send(res, 400, INVALID);
  send(
    res,
    200,
    page({
      title: "You're subscribed",
      message:
        "Thank you! You'll hear from us about new arrivals and the journal.",
    }),
  );
}

export function unsubscribePage(req, res) {
  const token = String(req.query.token ?? "");
  if (!TOKEN.test(token)) return send(res, 400, INVALID);
  send(
    res,
    200,
    page({
      title: "Unsubscribe",
      message: "Stop receiving Tiarael news and new-arrival emails?",
      token,
      button: "Unsubscribe",
    }),
  );
}

// Also used by the one-click "Unsubscribe" button in Gmail and Apple Mail.
export async function unsubscribe(req, res) {
  const token = String(req.query.token ?? "");
  if (!TOKEN.test(token) || !(await subscribers.unsubscribe(token)))
    return send(res, 400, INVALID);
  send(
    res,
    200,
    page({
      title: "You're unsubscribed",
      message:
        "You won't receive any more marketing emails. Order updates will still reach you.",
    }),
  );
}

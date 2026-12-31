import { env } from "../../config/env.js";

// ---------- Addresses ----------
export const SITE = (env.CLIENT_URLS[0] ?? "").replace(/\/+$/, "");
export const siteUrl = (path = "/") => `${SITE}/#${path}`; // the website uses hash routes
export const apiUrl = (path) => `${env.PUBLIC_API_URL || `${SITE}/api`}${path}`;
export const unsubscribeUrl = (token) =>
  apiUrl(`/newsletter/unsubscribe?token=${token}`);
export const confirmUrl = (token) =>
  apiUrl(`/newsletter/confirm?token=${token}`);

// ---------- Small helpers ----------
export const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const money = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(n) || 0);

export const orderNumber = (id) => {
  const s = String(id ?? "");
  return s.startsWith("ORD-") ? s : `ORD-${s}`;
};

export const greeting = (name) => {
  const first = String(name ?? "")
    .trim()
    .split(/\s+/)[0];
  return `<p style="margin:0 0 16px;font-size:16px;line-height:1.65;color:#3a343a;">${first ? `Hi ${esc(first)},` : "Hello,"}</p>`;
};

export const p = (html) =>
  `<p style="margin:0 0 16px;font-size:16px;line-height:1.65;color:#3a343a;">${html}</p>`;

export const button = (label, url) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;"><tr>` +
  `<td style="border-radius:999px;background:#141014;"><a href="${esc(url)}" ` +
  `style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:16px;` +
  `font-weight:600;color:#ffffff;text-decoration:none;border-radius:999px;">${esc(label)}</a></td></tr></table>`;

/** A cream box of "Label: value" rows. Rows with no value are skipped. */
export function detailsBox(rows) {
  const filled = rows.filter(([, v]) => v);
  if (!filled.length) return "";
  const trs = filled
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 0;font-size:14px;color:#7a736e;width:140px;vertical-align:top;">${esc(label)}</td>` +
        `<td style="padding:6px 0;font-size:15px;color:#141014;">${esc(value)}</td></tr>`,
    )
    .join("");
  return (
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" ` +
    `style="margin:0 0 20px;background:#fdf6e8;border-radius:12px;"><tr><td style="padding:14px 18px;">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${trs}</table></td></tr></table>`
  );
}

/** Order number, items and total. */
export function orderSummary(order) {
  const rows = order.items
    .map(
      (i) =>
        `<tr><td style="padding:10px 0;border-bottom:1px solid #eee;font-size:15px;color:#141014;">${esc(i.name)}` +
        `<br><span style="font-size:13px;color:#7a736e;">${i.size ? `Size ${esc(i.size)} · ` : ""}Qty ${esc(i.qty)}</span></td>` +
        `<td align="right" style="padding:10px 0;border-bottom:1px solid #eee;font-size:15px;color:#141014;">${money(i.price * i.qty)}</td></tr>`,
    )
    .join("");
  return (
    `<p style="margin:0 0 8px;font-size:14px;color:#7a736e;">Order <strong style="color:#141014;">${esc(orderNumber(order.id))}</strong></p>` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">${rows}` +
    `<tr><td style="padding:14px 0 0;font-size:16px;font-weight:700;color:#141014;">Total</td>` +
    `<td align="right" style="padding:14px 0 0;font-size:16px;font-weight:700;color:#141014;">${money(order.total)}</td></tr></table>`
  );
}

export function toText(html) {
  return html
    .replace(/<(br|\/p|\/h1|\/h2|\/tr|\/li)[^>]*>/gi, "\n")
    .replace(/<\/td>/gi, "  ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// ---------- The one branded layout every email uses ----------
const INK = "#141014";
const SERIF = "Georgia,'Times New Roman',serif";
const SANS = "Arial,Helvetica,sans-serif";

export function layout({
  subject,
  preheader = "",
  title,
  body,
  cta,
  unsubscribeUrl: unsub,
  reason,
}) {
  const logo = env.EMAIL_LOGO_URL
    ? `<img src="${esc(env.EMAIL_LOGO_URL)}" alt="TIARAEL" width="150" style="display:block;border:0;height:auto;">`
    : `<span style="font-family:${SERIF};font-size:30px;letter-spacing:6px;color:#5c1678;">TIARAEL</span>`;

  const support = env.SUPPORT_EMAIL
    ? `Need help? Email <a href="mailto:${esc(env.SUPPORT_EMAIL)}" style="color:#5c1678;">${esc(env.SUPPORT_EMAIL)}</a> or reply to this email.`
    : "Need help? Just reply to this email.";

  const footer = [
    support,
    reason ? esc(reason) : "",
    unsub
      ? `<a href="${esc(unsub)}" style="color:#7a736e;">Unsubscribe</a>`
      : "",
    `<a href="${esc(SITE)}" style="color:#7a736e;">Tiarael Fashion</a> · Clothed with Strength`,
  ]
    .filter(Boolean)
    .join("<br>");

  const html =
    `<!doctype html><html lang="en"><head><meta charset="utf-8">` +
    `<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light">` +
    `<title>${esc(subject)}</title></head>` +
    `<body style="margin:0;padding:0;background:#fdf6e8;font-family:${SANS};">` +
    `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(preheader)}</div>` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fdf6e8;"><tr>` +
    `<td align="center" style="padding:32px 16px;">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">` +
    `<tr><td align="center" style="padding:0 0 24px;">${logo}</td></tr>` +
    `<tr><td style="background:#ffffff;border-radius:16px;padding:36px 32px;">` +
    `<h1 style="margin:0 0 20px;font-family:${SERIF};font-weight:400;font-size:28px;line-height:1.25;color:#1d2150;">${esc(title)}</h1>` +
    `${body}${cta ? button(cta.label, cta.url) : ""}` +
    `</td></tr>` +
    `<tr><td align="center" style="padding:24px 8px;font-size:13px;line-height:1.7;color:#7a736e;font-family:${SANS};">${footer}</td></tr>` +
    `</table></td></tr></table></body></html>`;

  const text = [
    title,
    "",
    toText(body),
    cta ? `\n${cta.label}: ${cta.url}` : "",
    "",
    "--",
    env.SUPPORT_EMAIL
      ? `Need help? Email ${env.SUPPORT_EMAIL} or reply to this email.`
      : "Need help? Just reply to this email.",
    reason ?? "",
    unsub ? `Unsubscribe: ${unsub}` : "",
    `Tiarael Fashion · ${SITE}`,
  ]
    .filter((l) => l !== undefined && l !== null)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");

  return { subject, html, text, unsubscribeUrl: unsub };
}

export { INK };

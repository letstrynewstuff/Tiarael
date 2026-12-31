import {
  layout,
  p,
  greeting,
  orderSummary,
  siteUrl,
  esc,
  orderNumber,
} from "../layouts/base.email.js";

// Used for the simple status updates: Confirmed, In progress, Picked up.
const COPY = {
  Confirmed: {
    subject: "Your order is confirmed",
    line: "Good news: we have confirmed your order and will begin work on it shortly.",
  },
  "In progress": {
    subject: "Your order is being prepared",
    line: "Our team is now preparing your order with care.",
  },
  "Picked up": {
    subject: "Your order has been picked up",
    line: "This is to confirm that your order has been picked up. Thank you for shopping with Tiarael.",
  },
};

export default function orderStatus({ order, status, note }) {
  const c = COPY[status] ?? {
    subject: "An update on your order",
    line: `Your order status is now: ${esc(status)}.`,
  };
  return layout({
    subject: c.subject,
    preheader: `${orderNumber(order.id)}: ${c.subject}`,
    title: c.subject,
    body:
      greeting(order.name) +
      p(c.line) +
      (note ? p(esc(note)) : "") +
      orderSummary(order),
    cta: { label: "Contact us", url: siteUrl("/contact") },
  });
}

import {
  layout,
  p,
  greeting,
  orderSummary,
  siteUrl,
  esc,
  orderNumber,
} from "../layouts/base.email.js";

export default function orderCancelled({ order, note }) {
  return layout({
    subject: "Update about your Tiarael order",
    preheader: `${orderNumber(order.id)} has been cancelled.`,
    title: "Your order has been cancelled",
    body:
      greeting(order.name) +
      p(
        `Your order <strong>${esc(orderNumber(order.id))}</strong> has been cancelled.`,
      ) +
      (note ? p(esc(note)) : "") +
      p(
        "If you did not expect this, or you have already paid and have questions, please reply to this email or contact us and we will help straight away.",
      ) +
      orderSummary(order),
    cta: { label: "Contact us", url: siteUrl("/contact") },
  });
}

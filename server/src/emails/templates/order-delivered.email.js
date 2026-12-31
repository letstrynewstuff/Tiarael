import {
  layout,
  p,
  greeting,
  orderSummary,
  siteUrl,
  esc,
  orderNumber,
} from "../layouts/base.email.js";

export default function orderDelivered({ order, note }) {
  return layout({
    subject: "Your order has been delivered",
    preheader: `${orderNumber(order.id)} has been delivered.`,
    title: "Your order has been delivered",
    body:
      greeting(order.name) +
      p(
        "Your order has been delivered. We hope you love it and feel wonderful wearing it.",
      ) +
      (note ? p(esc(note)) : "") +
      orderSummary(order) +
      p("If anything is not right, reply to this email and we will help."),
    cta: { label: "Visit Tiarael", url: siteUrl("/") },
  });
}

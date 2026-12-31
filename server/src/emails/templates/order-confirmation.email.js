import {
  layout,
  p,
  greeting,
  orderSummary,
  siteUrl,
  orderNumber,
} from "../layouts/base.email.js";

export default function orderConfirmation({ order }) {
  return layout({
    subject: "We've received your order!",
    preheader: `Payment received for ${orderNumber(order.id)}.`,
    title: "We've received your order!",
    body:
      greeting(order.name) +
      p(
        "Thank you for your purchase. Your payment went through and your order is now with our team.",
      ) +
      orderSummary(order) +
      p(
        "We will email you as your order moves along, and we will be in touch about delivery or pick-up.",
      ),
    cta: { label: "Contact us", url: siteUrl("/contact") },
  });
}

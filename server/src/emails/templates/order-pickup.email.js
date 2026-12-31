import {
  layout,
  p,
  greeting,
  orderSummary,
  detailsBox,
  siteUrl,
  esc,
  orderNumber,
} from "../layouts/base.email.js";

export default function orderPickup({ order, pickupDetails, note }) {
  return layout({
    subject: "Your order is ready for pickup",
    preheader: `${orderNumber(order.id)} is ready for you.`,
    title: "Your order is ready for pickup",
    body:
      greeting(order.name) +
      p("Your order is ready and waiting for you.") +
      detailsBox([["Pickup details", pickupDetails]]) +
      (note ? p(esc(note)) : "") +
      p("If you need to change the time, just reply to this email.") +
      orderSummary(order),
    cta: { label: "Contact us", url: siteUrl("/contact") },
  });
}

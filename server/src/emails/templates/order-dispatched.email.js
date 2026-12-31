import {
  layout,
  p,
  greeting,
  orderSummary,
  detailsBox,
  esc,
  orderNumber,
} from "../layouts/base.email.js";

export default function orderDispatched({
  order,
  carrier,
  trackingNumber,
  trackingUrl,
  note,
}) {
  return layout({
    subject: "Your Tiarael order is on its way",
    preheader: `${orderNumber(order.id)} has been dispatched.`,
    title: "Your order is on its way",
    body:
      greeting(order.name) +
      p("Good news: your order has been dispatched.") +
      detailsBox([
        ["Carrier", carrier],
        ["Tracking number", trackingNumber],
      ]) +
      (note ? p(esc(note)) : "") +
      orderSummary(order),
    cta: trackingUrl
      ? { label: "Track your order", url: trackingUrl }
      : undefined,
  });
}

import { layout, p, greeting, confirmUrl } from "../layouts/base.email.js";

export default function confirmSubscription({ subscriber }) {
  return layout({
    subject: "Confirm your Tiarael subscription",
    preheader: "One click to finish subscribing.",
    title: "Confirm your subscription",
    body:
      greeting(subscriber.name) +
      p(
        "Someone (hopefully you) asked to receive Tiarael news about new arrivals and the journal. Please confirm that this is your email address.",
      ) +
      p("If this was not you, ignore this email and nothing will happen."),
    cta: { label: "Yes, subscribe me", url: confirmUrl(subscriber.token) },
  });
}

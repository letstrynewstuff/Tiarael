import { layout, p, greeting, siteUrl } from "../layouts/base.email.js";

export default function welcome({ name }) {
  return layout({
    subject: "Welcome to Tiarael",
    preheader: "Your account is ready.",
    title: "Welcome to Tiarael",
    body:
      greeting(name) +
      p(
        "Thank you for creating an account. We design elegant occasionwear for women who show up for the moments that matter, and we are so glad you are here.",
      ) +
      p(
        "Our message is simple: <em>Clothed with Strength</em>. Take a look around whenever you are ready.",
      ),
    cta: { label: "Explore the collection", url: siteUrl("/shop") },
  });
}

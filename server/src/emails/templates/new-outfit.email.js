import {
  layout,
  p,
  greeting,
  esc,
  money,
  unsubscribeUrl,
} from "../layouts/base.email.js";

export default function newOutfit({ subscriber, outfit }) {
  const detail =
    outfit.type === "collection" && outfit.price
      ? money(outfit.price)
      : outfit.category
        ? `Bespoke · ${outfit.category}`
        : "";
  const desc = String(outfit.description ?? "");
  const image = outfit.image
    ? `<img src="${esc(outfit.image)}" alt="${esc(outfit.name)}" width="100%" style="display:block;width:100%;height:auto;border-radius:12px;margin:0 0 20px;">`
    : "";

  return layout({
    subject: "New arrivals at Tiarael",
    preheader: `Meet ${outfit.name}.`,
    title: "New arrivals at Tiarael",
    body:
      greeting(subscriber.name) +
      p("A new piece has just joined the collection.") +
      image +
      `<h2 style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:22px;color:#141014;">${esc(outfit.name)}</h2>` +
      (detail ? p(`<strong>${esc(detail)}</strong>`) : "") +
      (desc
        ? p(esc(desc.length > 220 ? `${desc.slice(0, 217)}...` : desc))
        : ""),
    cta: { label: "View the piece", url: outfit.url },
    unsubscribeUrl: unsubscribeUrl(subscriber.token),
    reason: "You are receiving this because you subscribed to Tiarael updates.",
  });
}

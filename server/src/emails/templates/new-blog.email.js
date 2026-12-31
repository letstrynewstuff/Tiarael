import {
  layout,
  p,
  greeting,
  esc,
  unsubscribeUrl,
} from "../layouts/base.email.js";

export default function newBlog({ subscriber, post }) {
  const image = post.image
    ? `<img src="${esc(post.image)}" alt="${esc(post.title)}" width="100%" style="display:block;width:100%;height:auto;border-radius:12px;margin:0 0 20px;">`
    : "";

  return layout({
    subject: "The latest from Tiarael",
    preheader: post.title,
    title: "The latest from Tiarael",
    body:
      greeting(subscriber.name) +
      p("We have just published something new on the journal.") +
      image +
      `<h2 style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:22px;color:#141014;">${esc(post.title)}</h2>` +
      (post.excerpt ? p(esc(post.excerpt)) : ""),
    cta: { label: "Read the post", url: post.url },
    unsubscribeUrl: unsubscribeUrl(subscriber.token),
    reason: "You are receiving this because you subscribed to Tiarael updates.",
  });
}

// import * as resend from "./resend.service.js";
// import * as notifications from "../models/notification.model.js";
// import * as subscribers from "../models/subscriber.model.js";
// import { siteUrl } from "../emails/layouts/base.email.js";

// import welcome from "../emails/templates/welcome.email.js";
// import orderConfirmation from "../emails/templates/order-confirmation.email.js";
// import orderStatus from "../emails/templates/order-status.email.js";
// import orderDispatched from "../emails/templates/order-dispatched.email.js";
// import orderPickup from "../emails/templates/order-pickup.email.js";
// import orderDelivered from "../emails/templates/order-delivered.email.js";
// import orderCancelled from "../emails/templates/order-cancelled.email.js";
// import newOutfit from "../emails/templates/new-outfit.email.js";
// import newBlog from "../emails/templates/new-blog.email.js";
// import confirmSubscription from "../emails/templates/confirm-subscription.email.js";

// /**
//  * DECIDES which email to send, and makes sure sending can never break the real action.
//  * Every public function here catches its own errors: a failed email must never make a
//  * registration, a payment or an order update fail.
//  */

// const TEMPLATES = {
//   welcome,
//   "order-confirmation": orderConfirmation,
//   "order-status": orderStatus,
//   "order-dispatched": orderDispatched,
//   "order-pickup": orderPickup,
//   "order-delivered": orderDelivered,
//   "order-cancelled": orderCancelled,
//   "new-outfit": newOutfit,
//   "new-blog": newBlog,
//   "confirm-subscription": confirmSubscription,
// };

// // Which order status sends which email. "Pending" sends nothing.
// const STATUS_TEMPLATE = {
//   Confirmed: "order-status",
//   "In progress": "order-status",
//   Dispatched: "order-dispatched",
//   "Ready for pickup": "order-pickup",
//   "Picked up": "order-status",
//   Delivered: "order-delivered",
//   Cancelled: "order-cancelled",
// };

// const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// export function render(template, data) {
//   const fn = TEMPLATES[template];
//   if (!fn) throw new Error(`Unknown email template: ${template}`);
//   return fn(data);
// }

// // ---------- Core: record, send, update ----------

// async function deliver(row, rendered) {
//   const attempt = row.attempts + 1;
//   try {
//     const msg = rendered ?? render(row.template, row.data);
//     // The idempotency key stops Resend sending twice if we retry after a crash.
//     const providerId = await resend.sendEmail(
//       { ...msg, to: row.recipient, type: row.type },
//       { idempotencyKey: row.id },
//     );
//     await notifications.markSent(row.id, providerId);
//     return true;
//   } catch (err) {
//     console.error(
//       `Email ${row.type} (notification ${row.id}) failed on attempt ${attempt}: ${err.message}`,
//     );
//     await notifications
//       .markFailed(row.id, err.message, attempt)
//       .catch((e) => console.error(e.message));
//     return false;
//   }
// }

// /** Sends one email to one person. Never throws. Returns the notification id, or null. */
// export async function notify({
//   type,
//   template,
//   to,
//   data,
//   dedupeKey,
//   relatedType,
//   relatedId,
// }) {
//   try {
//     if (!to) return null;
//     if (!resend.enabled) {
//       console.log(
//         `[email disabled] "${type}" not sent because RESEND_API_KEY is not set.`,
//       );
//       return null;
//     }
//     const rendered = render(template, data);
//     const row = await notifications.create({
//       type,
//       template,
//       recipient: to,
//       subject: rendered.subject,
//       data,
//       dedupeKey,
//       relatedType,
//       relatedId,
//     });
//     if (!row) return null; // duplicate: this exact email was already sent or queued
//     await deliver(row, rendered);
//     return row.id;
//   } catch (err) {
//     console.error(`Could not send "${type}" email: ${err.message}`);
//     return null;
//   }
// }

// // ---------- Orders ----------

// function toEmailOrder(row) {
//   let items = row.items;
//   if (typeof items === "string") {
//     try {
//       items = JSON.parse(items);
//     } catch {
//       items = [];
//     }
//   }
//   return {
//     id: row.id,
//     name: row.customer ?? row.customer_name ?? "",
//     email: row.email ?? row.customer_email ?? null,
//     total: Number(row.total) || 0,
//     items: (Array.isArray(items) ? items : []).map((i) => ({
//       name: i.name ?? i.product_name ?? "Item",
//       size: i.size ?? null,
//       qty: Number(i.qty ?? i.quantity) || 1,
//       price: Number(i.price) || 0,
//     })),
//   };
// }

// // Use the row we were given; if it lacks the email or items, load the full order.
// async function resolveOrder(ref) {
//   const given =
//     typeof ref === "object" && ref !== null ? toEmailOrder(ref) : null;
//   if (given?.email && given.items.length) return given;
//   const fresh = await notifications.findOrderForEmail(
//     typeof ref === "object" ? ref.id : ref,
//   );
//   const order = fresh ? toEmailOrder(fresh) : given;
//   return order?.email ? order : null;
// }

// /** Payment confirmed by Stripe. Call this only from the verified webhook. */
// export async function notifyOrderPaid(ref) {
//   try {
//     const order = await resolveOrder(ref);
//     if (!order)
//       return console.error(
//         "Order confirmation skipped: could not load the order or its email.",
//       );
//     await notify({
//       type: "order-confirmation",
//       template: "order-confirmation",
//       to: order.email,
//       data: { order },
//       dedupeKey: `order-confirmation:${order.id}`,
//       relatedType: "order",
//       relatedId: order.id,
//     });
//   } catch (err) {
//     console.error("notifyOrderPaid failed:", err.message);
//   }
// }

// /** Admin changed an order's status. `extra` can hold carrier, trackingNumber, trackingUrl, pickupDetails, note. */
// export async function notifyOrderStatus(ref, status, extra = {}) {
//   try {
//     const template = STATUS_TEMPLATE[status];
//     if (!template) return;
//     const order = await resolveOrder(ref);
//     if (!order)
//       return console.error(
//         "Order status email skipped: could not load the order or its email.",
//       );
//     await notify({
//       type: `order-${status.toLowerCase().replace(/[^a-z]+/g, "-")}`,
//       template,
//       to: order.email,
//       data: { order, status, ...extra },
//       dedupeKey: `order-status:${order.id}:${status}`,
//       relatedType: "order",
//       relatedId: order.id,
//     });
//   } catch (err) {
//     console.error("notifyOrderStatus failed:", err.message);
//   }
// }

// // ---------- Accounts ----------

// export const notifyWelcome = (user) =>
//   notify({
//     type: "welcome",
//     template: "welcome",
//     to: user.email,
//     data: { name: user.name },
//     dedupeKey: `welcome:${user.id}`,
//     relatedType: "user",
//     relatedId: user.id,
//   });

// /** Asks a newsletter signup to confirm. Limited to one email per hour per subscriber. */
// export const notifyConfirmSubscription = (subscriber) =>
//   notify({
//     type: "confirm-subscription",
//     template: "confirm-subscription",
//     to: subscriber.email,
//     data: { subscriber: { name: subscriber.name, token: subscriber.token } },
//     dedupeKey: `confirm-subscription:${subscriber.id}:${new Date().toISOString().slice(0, 13)}`,
//     relatedType: "subscriber",
//     relatedId: subscriber.id,
//   });

// // ---------- Marketing (confirmed subscribers only) ----------

// async function sendCampaign({ type, template, relatedType, relatedId, data }) {
//   if (!resend.enabled)
//     return console.log(`[email disabled] "${type}" campaign not sent.`);

//   const subs = await subscribers.listActive();
//   for (let i = 0; i < subs.length; i += 100) {
//     const prepared = [];

//     for (const sub of subs.slice(i, i + 100)) {
//       try {
//         const payload = {
//           ...data,
//           subscriber: { id: sub.id, name: sub.name, token: sub.token },
//         };
//         const rendered = render(template, payload);
//         const row = await notifications.create({
//           type,
//           template,
//           recipient: sub.email,
//           subject: rendered.subject,
//           data: payload,
//           dedupeKey: `${type}:${relatedId}:${sub.id}`, // nobody gets the same announcement twice
//           relatedType,
//           relatedId,
//         });
//         if (row) prepared.push({ row, rendered });
//       } catch (err) {
//         console.error(
//           `Could not prepare "${type}" for a subscriber: ${err.message}`,
//         );
//       }
//     }
//     if (!prepared.length) continue;

//     try {
//       // One API call, but each person still gets their own separate email.
//       const ids = await resend.sendBatch(
//         prepared.map(({ row, rendered }) => ({
//           ...rendered,
//           to: row.recipient,
//           type: row.type,
//         })),
//       );
//       await Promise.all(
//         prepared.map(({ row }, n) =>
//           ids[n]
//             ? notifications.markSent(row.id, ids[n])
//             : notifications.markFailed(
//                 row.id,
//                 "Resend returned no id",
//                 row.attempts + 1,
//               ),
//         ),
//       );
//     } catch (err) {
//       console.error(`Batch for "${type}" failed: ${err.message}`);
//       await Promise.all(
//         prepared.map(({ row }) =>
//           notifications.markFailed(row.id, err.message, row.attempts + 1),
//         ),
//       );
//     }
//     await sleep(700); // stay under Resend's rate limit
//   }
// }

// /** `outfit` is the public outfit object (as returned by outfits.toOutfit). */
// export async function announceOutfit(outfit) {
//   try {
//     const first = outfit.images?.[0];
//     await sendCampaign({
//       type: "new-outfit",
//       template: "new-outfit",
//       relatedType: "outfit",
//       relatedId: outfit.id,
//       data: {
//         outfit: {
//           id: outfit.id,
//           name: outfit.name,
//           type: outfit.type,
//           price: outfit.price,
//           category: outfit.category,
//           description: outfit.description,
//           image: typeof first === "string" ? first : (first?.url ?? null),
//           url: siteUrl(outfit.type === "collection" ? "/shop" : "/bespoke"),
//         },
//       },
//     });
//   } catch (err) {
//     console.error("announceOutfit failed:", err.message);
//   }
// }

// /** Only call this for PUBLISHED posts. */
// export async function announceBlogPost(post) {
//   try {
//     await sendCampaign({
//       type: "new-blog",
//       template: "new-blog",
//       relatedType: "blog",
//       relatedId: post.slug,
//       data: {
//         post: {
//           slug: post.slug,
//           title: post.title,
//           excerpt: post.excerpt,
//           category: post.category,
//           image: post.image ?? null,
//           url: siteUrl(`/blog/${post.slug}`),
//         },
//       },
//     });
//   } catch (err) {
//     console.error("announceBlogPost failed:", err.message);
//   }
// }

// // ---------- Retries ----------

// let running = false;

// export async function retryDueNotifications() {
//   if (running || !resend.enabled) return;
//   running = true;
//   try {
//     const rows = await notifications.claimDue(25);
//     for (const row of rows) {
//       await deliver(row);
//       await sleep(600);
//     }
//   } finally {
//     running = false;
//   }
// }

// /** Call once at startup. Re-tries failed emails every 5 minutes (up to 5 attempts each). */
// export function startNotificationRetries() {
//   if (!resend.enabled) return;
//   const timer = setInterval(
//     () => {
//       retryDueNotifications().catch((err) =>
//         console.error("Email retry run failed:", err.message),
//       );
//     },
//     5 * 60 * 1000,
//   );
//   timer.unref();
// }

import * as resend from "./resend.service.js";
import * as notifications from "../models/notification.model.js";
import * as subscribers from "../models/subscriber.model.js";
import { siteUrl } from "../emails/layouts/base.email.js";

import welcome from "../emails/templates/welcome.email.js";
import orderConfirmation from "../emails/templates/order-confirmation.email.js";
import orderStatus from "../emails/templates/order-status.email.js";
import orderDispatched from "../emails/templates/order-dispatched.email.js";
import orderPickup from "../emails/templates/order-pickup.email.js";
import orderDelivered from "../emails/templates/order-delivered.email.js";
import orderCancelled from "../emails/templates/order-cancelled.email.js";
import newOutfit from "../emails/templates/new-outfit.email.js";
import newBlog from "../emails/templates/new-blog.email.js";
import confirmSubscription from "../emails/templates/confirm-subscription.email.js";

/**
 * DECIDES which email to send, and makes sure sending can never break the real action.
 * Every public function here catches its own errors: a failed email must never make a
 * registration, a payment or an order update fail.
 */

const TEMPLATES = {
  welcome,
  "order-confirmation": orderConfirmation,
  "order-status": orderStatus,
  "order-dispatched": orderDispatched,
  "order-pickup": orderPickup,
  "order-delivered": orderDelivered,
  "order-cancelled": orderCancelled,
  "new-outfit": newOutfit,
  "new-blog": newBlog,
  "confirm-subscription": confirmSubscription,
};

// Which order status sends which email. "Pending" sends nothing.
const STATUS_TEMPLATE = {
  Confirmed: "order-status",
  "In progress": "order-status",
  Dispatched: "order-dispatched",
  "Ready for pickup": "order-pickup",
  "Picked up": "order-status",
  Delivered: "order-delivered",
  Cancelled: "order-cancelled",
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function render(template, data) {
  const fn = TEMPLATES[template];
  if (!fn) throw new Error(`Unknown email template: ${template}`);
  return fn(data);
}

// ---------- Core: record, send, update ----------

async function deliver(row, rendered) {
  const attempt = row.attempts + 1;
  try {
    const msg = rendered ?? render(row.template, row.data);
    // The idempotency key stops Resend sending twice if we retry after a crash.
    const providerId = await resend.sendEmail(
      { ...msg, to: row.recipient, type: row.type },
      { idempotencyKey: row.id },
    );
    await notifications.markSent(row.id, providerId);
    return true;
  } catch (err) {
    console.error(
      `Email ${row.type} (notification ${row.id}) failed on attempt ${attempt}: ${err.message}`,
    );
    await notifications
      .markFailed(row.id, err.message, attempt)
      .catch((e) => console.error(e.message));
    return false;
  }
}

/** Sends one email to one person. Never throws. Returns the notification id, or null. */
export async function notify({
  type,
  template,
  to,
  data,
  dedupeKey,
  relatedType,
  relatedId,
}) {
  try {
    if (!to) return null;
    if (!resend.enabled) {
      console.log(
        `[email disabled] "${type}" not sent because RESEND_API_KEY is not set.`,
      );
      return null;
    }
    const rendered = render(template, data);
    const row = await notifications.create({
      type,
      template,
      recipient: to,
      subject: rendered.subject,
      data,
      dedupeKey,
      relatedType,
      relatedId,
    });
    if (!row) return null; // duplicate: this exact email was already sent or queued
    await deliver(row, rendered);
    return row.id;
  } catch (err) {
    console.error(`Could not send "${type}" email: ${err.message}`);
    return null;
  }
}

// ---------- Orders ----------

function toEmailOrder(row) {
  let items = row.items;
  if (typeof items === "string") {
    try {
      items = JSON.parse(items);
    } catch {
      items = [];
    }
  }
  return {
    // The customer-facing number (ORD-1001), not the internal UUID.
    id: row.order_number ?? row.id,
    name: row.customer ?? row.customer_name ?? "",
    email: row.email ?? row.customer_email ?? null,
    total: Number(row.total) || 0,
    items: (Array.isArray(items) ? items : []).map((i) => ({
      name: i.name ?? i.product_name ?? "Item",
      size: i.size ?? null,
      qty: Number(i.qty ?? i.quantity) || 1,
      price: Number(i.price) || 0,
    })),
  };
}

// Use the row we were given; if it lacks the email or items, load the full order.
async function resolveOrder(ref) {
  const given =
    typeof ref === "object" && ref !== null ? toEmailOrder(ref) : null;
  if (given?.email && given.items.length) return given;
  const fresh = await notifications.findOrderForEmail(
    typeof ref === "object" ? ref.id : ref,
  );
  const order = fresh ? toEmailOrder(fresh) : given;
  return order?.email ? order : null;
}

/** Payment confirmed by Stripe. Call this only from the verified webhook. */
export async function notifyOrderPaid(ref) {
  try {
    const order = await resolveOrder(ref);
    if (!order)
      return console.error(
        "Order confirmation skipped: could not load the order or its email.",
      );
    await notify({
      type: "order-confirmation",
      template: "order-confirmation",
      to: order.email,
      data: { order },
      dedupeKey: `order-confirmation:${order.id}`,
      relatedType: "order",
      relatedId: order.id,
    });
  } catch (err) {
    console.error("notifyOrderPaid failed:", err.message);
  }
}

/** Admin changed an order's status. `extra` can hold carrier, trackingNumber, trackingUrl, pickupDetails, note. */
export async function notifyOrderStatus(ref, status, extra = {}) {
  try {
    const template = STATUS_TEMPLATE[status];
    if (!template) return;
    const order = await resolveOrder(ref);
    if (!order)
      return console.error(
        "Order status email skipped: could not load the order or its email.",
      );
    await notify({
      type: `order-${status.toLowerCase().replace(/[^a-z]+/g, "-")}`,
      template,
      to: order.email,
      data: { order, status, ...extra },
      dedupeKey: `order-status:${order.id}:${status}`,
      relatedType: "order",
      relatedId: order.id,
    });
  } catch (err) {
    console.error("notifyOrderStatus failed:", err.message);
  }
}

// ---------- Accounts ----------

export const notifyWelcome = (user) =>
  notify({
    type: "welcome",
    template: "welcome",
    to: user.email,
    data: { name: user.name },
    dedupeKey: `welcome:${user.id}`,
    relatedType: "user",
    relatedId: user.id,
  });

/** Asks a newsletter signup to confirm. Limited to one email per hour per subscriber. */
export const notifyConfirmSubscription = (subscriber) =>
  notify({
    type: "confirm-subscription",
    template: "confirm-subscription",
    to: subscriber.email,
    data: { subscriber: { name: subscriber.name, token: subscriber.token } },
    dedupeKey: `confirm-subscription:${subscriber.id}:${new Date().toISOString().slice(0, 13)}`,
    relatedType: "subscriber",
    relatedId: subscriber.id,
  });

// ---------- Marketing (confirmed subscribers only) ----------

async function sendCampaign({ type, template, relatedType, relatedId, data }) {
  if (!resend.enabled)
    return console.log(`[email disabled] "${type}" campaign not sent.`);

  const subs = await subscribers.listActive();
  for (let i = 0; i < subs.length; i += 100) {
    const prepared = [];

    for (const sub of subs.slice(i, i + 100)) {
      try {
        const payload = {
          ...data,
          subscriber: { id: sub.id, name: sub.name, token: sub.token },
        };
        const rendered = render(template, payload);
        const row = await notifications.create({
          type,
          template,
          recipient: sub.email,
          subject: rendered.subject,
          data: payload,
          dedupeKey: `${type}:${relatedId}:${sub.id}`, // nobody gets the same announcement twice
          relatedType,
          relatedId,
        });
        if (row) prepared.push({ row, rendered });
      } catch (err) {
        console.error(
          `Could not prepare "${type}" for a subscriber: ${err.message}`,
        );
      }
    }
    if (!prepared.length) continue;

    try {
      // One API call, but each person still gets their own separate email.
      const ids = await resend.sendBatch(
        prepared.map(({ row, rendered }) => ({
          ...rendered,
          to: row.recipient,
          type: row.type,
        })),
      );
      await Promise.all(
        prepared.map(({ row }, n) =>
          ids[n]
            ? notifications.markSent(row.id, ids[n])
            : notifications.markFailed(
                row.id,
                "Resend returned no id",
                row.attempts + 1,
              ),
        ),
      );
    } catch (err) {
      console.error(`Batch for "${type}" failed: ${err.message}`);
      await Promise.all(
        prepared.map(({ row }) =>
          notifications.markFailed(row.id, err.message, row.attempts + 1),
        ),
      );
    }
    await sleep(700); // stay under Resend's rate limit
  }
}

/** `outfit` is the public outfit object (as returned by outfits.toOutfit). */
export async function announceOutfit(outfit) {
  try {
    const first = outfit.images?.[0];
    await sendCampaign({
      type: "new-outfit",
      template: "new-outfit",
      relatedType: "outfit",
      relatedId: outfit.id,
      data: {
        outfit: {
          id: outfit.id,
          name: outfit.name,
          type: outfit.type,
          price: outfit.price,
          category: outfit.category,
          description: outfit.description,
          image: typeof first === "string" ? first : (first?.url ?? null),
          url: siteUrl(outfit.type === "collection" ? "/shop" : "/bespoke"),
        },
      },
    });
  } catch (err) {
    console.error("announceOutfit failed:", err.message);
  }
}

/** Only call this for PUBLISHED posts. */
export async function announceBlogPost(post) {
  try {
    await sendCampaign({
      type: "new-blog",
      template: "new-blog",
      relatedType: "blog",
      relatedId: post.slug,
      data: {
        post: {
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          category: post.category,
          image: post.image ?? null,
          url: siteUrl(`/blog/${post.slug}`),
        },
      },
    });
  } catch (err) {
    console.error("announceBlogPost failed:", err.message);
  }
}

// ---------- Retries ----------

let running = false;

export async function retryDueNotifications() {
  if (running || !resend.enabled) return;
  running = true;
  try {
    const rows = await notifications.claimDue(25);
    for (const row of rows) {
      await deliver(row);
      await sleep(600);
    }
  } finally {
    running = false;
  }
}

/** Call once at startup. Re-tries failed emails every 5 minutes (up to 5 attempts each). */
export function startNotificationRetries() {
  if (!resend.enabled) return;
  const timer = setInterval(
    () => {
      retryDueNotifications().catch((err) =>
        console.error("Email retry run failed:", err.message),
      );
    },
    5 * 60 * 1000,
  );
  timer.unref();
}
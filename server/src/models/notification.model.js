// import { sql } from "../config/db.js";

// export const MAX_ATTEMPTS = 5;

// /** Records an email. Returns null if the same dedupe_key was already used (a duplicate). */
// export async function create({
//   type,
//   template,
//   recipient,
//   subject,
//   data,
//   dedupeKey,
//   relatedType,
//   relatedId,
// }) {
//   const [row] = await sql`
//     insert into public.notifications
//       (type, template, recipient, subject, data, dedupe_key, related_type, related_id)
//     values
//       (${type}, ${template}, ${recipient}, ${subject}, ${sql.json(data)},
//        ${dedupeKey ?? null}, ${relatedType ?? null}, ${relatedId == null ? null : String(relatedId)})
//     on conflict (dedupe_key) do nothing
//     returning *`;
//   return row ?? null;
// }

// export async function markSent(id, providerId) {
//   await sql`
//     update public.notifications
//     set status = 'sent', provider_id = ${providerId}, attempts = attempts + 1,
//         sent_at = now(), last_error = null
//     where id = ${id}`;
// }

// /** `attempts` is the new total, including the one that just failed. */
// export async function markFailed(id, message, attempts) {
//   const dead = attempts >= MAX_ATTEMPTS;
//   const delayMinutes = Math.min(5 * 2 ** (attempts - 1), 360); // 5, 10, 20, 40... capped at 6 hours
//   await sql`
//     update public.notifications
//     set status = ${dead ? "dead" : "failed"},
//         attempts = ${attempts},
//         last_error = ${String(message).slice(0, 500)},
//         next_retry_at = now() + make_interval(mins => ${delayMinutes}::int)
//     where id = ${id}`;
// }

// /**
//  * Picks emails that are due for another try. Each one is "leased" for 10 minutes so two
//  * server instances can never send the same retry.
//  */
// export async function claimDue(limit = 25) {
//   return sql`
//     update public.notifications
//     set next_retry_at = now() + interval '10 minutes'
//     where id in (
//       select id from public.notifications
//       where status in ('queued', 'failed')
//         and attempts < ${MAX_ATTEMPTS}
//         and next_retry_at <= now()
//       order by created_at
//       limit ${limit}
//       for update skip locked
//     )
//     returning *`;
// }

// /**
//  * Finds an order for an email. Works whether the id column is text ("ORD-1001")
//  * or a number that your API shows with an "ORD-" prefix.
//  */
// export async function findOrderForEmail(id) {
//   const key = String(id);
//   const [row] = await sql`
//     select * from public.orders
//     where id::text = ${key} or ('ORD-' || id::text) = ${key}
//     limit 1`;
//   return row ?? null;
// }

import { sql } from "../config/db.js";

export const MAX_ATTEMPTS = 5;

/** Records an email. Returns null if the same dedupe_key was already used (a duplicate). */
export async function create({
  type,
  template,
  recipient,
  subject,
  data,
  dedupeKey,
  relatedType,
  relatedId,
}) {
  const [row] = await sql`
    insert into public.notifications
      (type, template, recipient, subject, data, dedupe_key, related_type, related_id)
    values
      (${type}, ${template}, ${recipient}, ${subject}, ${sql.json(data)},
       ${dedupeKey ?? null}, ${relatedType ?? null}, ${relatedId == null ? null : String(relatedId)})
    on conflict (dedupe_key) do nothing
    returning *`;
  return row ?? null;
}

export async function markSent(id, providerId) {
  await sql`
    update public.notifications
    set status = 'sent', provider_id = ${providerId}, attempts = attempts + 1,
        sent_at = now(), last_error = null
    where id = ${id}`;
}

/** `attempts` is the new total, including the one that just failed. */
export async function markFailed(id, message, attempts) {
  const dead = attempts >= MAX_ATTEMPTS;
  const delayMinutes = Math.min(5 * 2 ** (attempts - 1), 360); // 5, 10, 20, 40... capped at 6 hours
  await sql`
    update public.notifications
    set status = ${dead ? "dead" : "failed"},
        attempts = ${attempts},
        last_error = ${String(message).slice(0, 500)},
        next_retry_at = now() + make_interval(mins => ${delayMinutes}::int)
    where id = ${id}`;
}

/**
 * Picks emails that are due for another try. Each one is "leased" for 10 minutes so two
 * server instances can never send the same retry.
 */
export async function claimDue(limit = 25) {
  return sql`
    update public.notifications
    set next_retry_at = now() + interval '10 minutes'
    where id in (
      select id from public.notifications
      where status in ('queued', 'failed')
        and attempts < ${MAX_ATTEMPTS}
        and next_retry_at <= now()
      order by created_at
      limit ${limit}
      for update skip locked
    )
    returning *`;
}

/**
 * Finds an order for an email. Accepts the internal UUID or the order number ("ORD-1001").
 */
export async function findOrderForEmail(id) {
  const key = String(id);
  const [row] = await sql`
    select * from public.orders
    where id::text = ${key} or order_number = ${key}
    limit 1`;
  return row ?? null;
}
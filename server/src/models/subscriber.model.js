import { sql } from "../config/db.js";

export async function findByEmail(email) {
  const [row] =
    await sql`select * from public.subscribers where email = ${email}`;
  return row ?? null;
}

export async function findByToken(token) {
  const [row] =
    await sql`select * from public.subscribers where token = ${token}`;
  return row ?? null;
}

/**
 * Someone asked to subscribe from the newsletter form. They are NOT subscribed until they
 * click the link in the confirmation email (this stops people signing up other people).
 */
export async function requestSubscription({
  email,
  name = null,
  userId = null,
  source = "newsletter-form",
}) {
  const existing = await findByEmail(email);

  if (existing?.confirmed_at && !existing.unsubscribed_at) {
    return { subscriber: existing, needsConfirmation: false }; // already subscribed
  }

  if (existing) {
    const [row] = await sql`
      update public.subscribers
      set name = coalesce(${name}, name), confirmed_at = null, unsubscribed_at = null,
          consent_source = ${source}
      where id = ${existing.id}
      returning *`;
    return { subscriber: row, needsConfirmation: true };
  }

  const [row] = await sql`
    insert into public.subscribers (email, name, user_id, consent_source)
    values (${email}, ${name}, ${userId}, ${source})
    returning *`;
  return { subscriber: row, needsConfirmation: true };
}

/** For an explicit tick-box (e.g. at registration): subscribed straight away. */
export async function optInConfirmed({
  email,
  name = null,
  userId = null,
  source = "register",
}) {
  const [row] = await sql`
    insert into public.subscribers (email, name, user_id, consent_source, confirmed_at)
    values (${email}, ${name}, ${userId}, ${source}, now())
    on conflict (email) do update
      set confirmed_at = coalesce(public.subscribers.confirmed_at, now()),
          unsubscribed_at = null,
          name = coalesce(excluded.name, public.subscribers.name),
          user_id = coalesce(public.subscribers.user_id, excluded.user_id)
    returning *`;
  return row;
}

export async function confirm(token) {
  const [row] = await sql`
    update public.subscribers
    set confirmed_at = coalesce(confirmed_at, now()), unsubscribed_at = null
    where token = ${token}
    returning *`;
  return row ?? null;
}

export async function unsubscribe(token) {
  const [row] = await sql`
    update public.subscribers
    set unsubscribed_at = coalesce(unsubscribed_at, now())
    where token = ${token}
    returning *`;
  return row ?? null;
}

/** Everyone who has confirmed and not unsubscribed. */
export const listActive = () => sql`
  select id, email, name, token
  from public.subscribers
  where confirmed_at is not null and unsubscribed_at is null
  order by created_at`;

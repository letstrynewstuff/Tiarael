import crypto from "node:crypto";
import { sql } from "../config/db.js";

export const newToken = () => crypto.randomBytes(32).toString("hex");
const hash = (t) => crypto.createHash("sha256").update(String(t)).digest("hex");

export const toMessage = (r) => ({
  id: r.id,
  from: r.sender,
  text: r.body,
  at: r.created_at,
});

export const toSummary = (r) => ({
  id: r.id,
  name: r.name,
  email: r.email,
  unread: r.unread_admin,
  last: r.last_text
    ? { from: r.last_from, text: r.last_text, at: r.last_message_at }
    : null,
});

export async function findByToken(token) {
  if (!token) return null;
  const [row] = await sql`
    select * from public.chat_conversations where token_hash = ${hash(token)}`;
  return row ?? null;
}

export async function findByUser(userId) {
  const [row] = await sql`
    select * from public.chat_conversations
    where user_id = ${userId}
    order by last_message_at desc limit 1`;
  return row ?? null;
}

export async function findById(id) {
  const [row] =
    await sql`select * from public.chat_conversations where id = ${id}`;
  return row ?? null;
}

export async function create({ name, email, userId, token }) {
  const [row] = await sql`
    insert into public.chat_conversations (token_hash, user_id, name, email)
    values (${hash(token)}, ${userId}, ${name}, ${email})
    returning *`;
  return row;
}

export const linkUser = (id, user) => sql`
  update public.chat_conversations
  set user_id = ${user.id}, name = ${user.name}, email = ${user.email}
  where id = ${id}`;

/** Latest 300 messages, oldest first. */
export const listMessages = (conversationId) => sql`
  select * from (
    select * from public.chat_messages
    where conversation_id = ${conversationId}
    order by created_at desc limit 300
  ) m order by created_at asc`;

export function addMessage(conversationId, sender, body) {
  return sql.begin(async (tx) => {
    const [row] = await tx`
      insert into public.chat_messages (conversation_id, sender, body)
      values (${conversationId}, ${sender}, ${body})
      returning *`;
    if (sender === "user") {
      await tx`
        update public.chat_conversations
        set unread_admin = unread_admin + 1, last_message_at = now()
        where id = ${conversationId}`;
    } else {
      await tx`
        update public.chat_conversations
        set last_message_at = now()
        where id = ${conversationId}`;
    }
    return row;
  });
}

export const markRead = (id) => sql`
  update public.chat_conversations set unread_admin = 0 where id = ${id}`;

export const listConversations = () => sql`
  select c.id, c.name, c.email, c.unread_admin, c.last_message_at,
    (select body from public.chat_messages m
       where m.conversation_id = c.id order by m.created_at desc limit 1) as last_text,
    (select sender from public.chat_messages m
       where m.conversation_id = c.id order by m.created_at desc limit 1) as last_from
  from public.chat_conversations c
  order by c.last_message_at desc
  limit 200`;

import { sql } from "../config/db.js";

/** The only shape of a user that ever leaves the server (no password hash). */
export const toPublic = (u) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  phone: u.phone,
  role: u.role,
  createdAt: u.created_at,
});

export async function findByEmail(email) {
  const [user] = await sql`select * from public.users where email = ${email}`;
  return user ?? null;
}

export async function findById(id) {
  const [user] = await sql`select * from public.users where id = ${id}`;
  return user ?? null;
}

export async function create({ name, email, phone, passwordHash }) {
  const [user] = await sql`
    insert into public.users (name, email, phone, password_hash)
    values (${name}, ${email}, ${phone}, ${passwordHash})
    returning *`;
  return user;
}

/** Invalidates every token issued so far for this user (sign out everywhere). */
export async function bumpTokenVersion(id) {
  await sql`
    update public.users
    set token_version = token_version + 1, updated_at = now()
    where id = ${id}`;
}

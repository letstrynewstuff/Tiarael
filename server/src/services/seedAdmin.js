import bcrypt from "bcryptjs";
import { sql } from "../config/db.js";
import { env } from "../config/env.js";

/** Creates (or updates) the single admin account from ADMIN_EMAIL / ADMIN_PASSWORD. */
export async function seedAdmin() {
  const email = (env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const password = env.ADMIN_PASSWORD ?? "";
  if (!email || password.length < 12) {
    throw new Error(
      "Set ADMIN_EMAIL and an ADMIN_PASSWORD of 12+ characters in .env",
    );
  }

  const [existing] =
    await sql`select * from public.users where email = ${email}`;

  if (!existing) {
    const hash = await bcrypt.hash(password, 12);
    await sql`
      insert into public.users (name, email, phone, password_hash, role)
      values ('Admin', ${email}, '', ${hash}, 'admin')`;
    console.log(`Admin account created: ${email}`);
    return;
  }

  const same = await bcrypt.compare(password, existing.password_hash);
  if (!same || existing.role !== "admin") {
    const hash = same
      ? existing.password_hash
      : await bcrypt.hash(password, 12);
    await sql`
      update public.users
      set password_hash = ${hash}, role = 'admin',
          token_version = token_version + 1, updated_at = now()
      where id = ${existing.id}`;
    console.log("Admin account updated.");
  }
}

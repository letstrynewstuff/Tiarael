import { sql } from "../config/db.js";

export async function stats() {
  const [row] = await sql`
    select
      (select count(*)::int from public.users where role = 'user') as "totalUsers",
      (select count(*)::int from public.users
         where role = 'user' and created_at > now() - interval '7 days') as "newUsersWeek",
      (select count(*)::int from public.outfits where type = 'collection') as "collectionOutfits",
      (select count(*)::int from public.outfits where type = 'bespoke') as "bespokeOutfits"`;
  return row;
}

export const listUsers = () => sql`
  select id, name, email, phone, created_at as "createdAt"
  from public.users
  where role = 'user'
  order by created_at desc
  limit 1000`;

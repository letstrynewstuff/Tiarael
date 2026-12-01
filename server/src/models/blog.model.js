import { sql } from "../config/db.js";

export const toPost = (r) => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  excerpt: r.excerpt,
  body: r.body,
  category: r.category,
  image: r.image_url,
  date: r.published_at,
});

export const list = () =>
  sql`select * from public.blog_posts order by published_at desc limit 100`;

export async function create(p) {
  const [row] = await sql`
    insert into public.blog_posts
      (slug, title, excerpt, body, category, image_url, image_public_id)
    values
      (${p.slug}, ${p.title}, ${p.excerpt}, ${p.body}, ${p.category},
       ${p.imageUrl}, ${p.imagePublicId})
    returning *`;
  return row;
}

export async function remove(id) {
  const [row] = await sql`
    delete from public.blog_posts where id = ${id} returning *`;
  return row ?? null;
}

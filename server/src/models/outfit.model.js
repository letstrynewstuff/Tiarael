// import { sql } from "../config/db.js";

// export const toOutfit = (r) => ({
//   id: r.id,
//   type: r.type,
//   name: r.name,
//   price: r.price,
//   category: r.category,
//   description: r.description,
//   sizes: r.sizes,
//   images: r.images.map((i) => i.url),
//   createdAt: r.created_at,
// });

// export const list = () =>
//   sql`select * from public.outfits order by created_at desc`;

// export async function create(o) {
//   const [row] = await sql`
//     insert into public.outfits (type, name, price, category, description, sizes, images)
//     values (${o.type}, ${o.name}, ${o.price}, ${o.category}, ${o.description},
//             ${sql.array(o.sizes)}, ${sql.json(o.images)})
//     returning *`;
//   return row;
// }

// export async function remove(id) {
//   const [row] =
//     await sql`delete from public.outfits where id = ${id} returning *`;
//   return row ?? null;
// }

// export async function listHidden() {
//   const rows = await sql`select outfit_id from public.hidden_outfits`;
//   return rows.map((r) => r.outfit_id);
// }

// export const hide = (id) =>
//   sql`insert into public.hidden_outfits (outfit_id) values (${id}) on conflict do nothing`;

// export const restore = (id) =>
//   sql`delete from public.hidden_outfits where outfit_id = ${id}`;



import { sql } from "../config/db.js";

export const toOutfit = (r) => ({
  id: r.id,
  type: r.type,
  name: r.name,
  price: r.price,
  category: r.category,
  description: r.description,
  sizes: r.sizes,
  images: r.images.map((i) => i.url),
  createdAt: r.created_at,
});

export const list = () =>
  sql`select * from public.outfits order by created_at desc`;

export async function create(o) {
  const [row] = await sql`
    insert into public.outfits (
      type,
      name,
      price,
      category,
      description,
      sizes,
      images
    )
    values (
      ${o.type},
      ${o.name},
      ${o.price},
      ${o.category},
      ${o.description},
      ${o.sizes},
      ${sql.json(o.images)}
    )
    returning *
  `;

  return row;
}

export async function remove(id) {
  const [row] =
    await sql`delete from public.outfits where id = ${id} returning *`;

  return row ?? null;
}

export async function listHidden() {
  const rows = await sql`select outfit_id from public.hidden_outfits`;

  return rows.map((r) => r.outfit_id);
}

export const hide = (id) =>
  sql`
    insert into public.hidden_outfits (outfit_id)
    values (${id})
    on conflict do nothing
  `;

export const restore = (id) =>
  sql`delete from public.hidden_outfits where outfit_id = ${id}`;

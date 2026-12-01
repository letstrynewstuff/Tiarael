import { sql } from "../config/db.js";

export async function list(userId) {
  return sql`
    select product_id as "productId", variant, quantity
    from public.cart_items
    where user_id = ${userId}
    order by created_at`;
}

export async function setQuantity(userId, productId, variant, quantity) {
  if (quantity <= 0) {
    await sql`
      delete from public.cart_items
      where user_id = ${userId} and product_id = ${productId} and variant = ${variant}`;
    return;
  }
  await sql`
    insert into public.cart_items (user_id, product_id, variant, quantity)
    values (${userId}, ${productId}, ${variant}, ${quantity})
    on conflict (user_id, product_id, variant)
    do update set quantity = excluded.quantity, updated_at = now()`;
}

/** Adds guest-cart items on top of the saved cart (quantities add up, capped at 99). */
export async function merge(userId, items) {
  if (!items.length) return;
  const rows = items.map((i) => ({
    user_id: userId,
    product_id: i.productId,
    variant: i.variant,
    quantity: i.quantity,
  }));
  await sql`
    insert into public.cart_items ${sql(rows, "user_id", "product_id", "variant", "quantity")}
    on conflict (user_id, product_id, variant)
    do update set
      quantity = least(public.cart_items.quantity + excluded.quantity, 99),
      updated_at = now()`;
}

export async function clear(userId) {
  await sql`delete from public.cart_items where user_id = ${userId}`;
}

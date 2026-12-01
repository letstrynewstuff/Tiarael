import { sql } from "../config/db.js";

export const toOrder = (r) => ({
  id: r.order_number,
  customer: r.customer,
  email: r.email,
  phone: r.phone,
  address: r.address,
  notes: r.notes,
  items: r.items,
  total: r.total,
  status: r.status,
  date: r.created_at,
});

export async function create(o) {
  const [row] = await sql`
    insert into public.orders
      (user_id, customer, email, phone, address, notes, items, total)
    values
      (${o.userId}, ${o.customer}, ${o.email}, ${o.phone}, ${o.address},
       ${o.notes}, ${sql.json(o.items)}, ${o.total})
    returning *`;
  return row;
}

export const list = () =>
  sql`select * from public.orders order by created_at desc limit 500`;

export async function setStatus(orderNumber, status) {
  const [row] = await sql`
    update public.orders set status = ${status}
    where order_number = ${orderNumber}
    returning *`;
  return row ?? null;
}

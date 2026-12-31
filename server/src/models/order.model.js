// import { sql } from "../config/db.js";

// export const toOrder = (r) => ({
//   id: r.order_number,
//   customer: r.customer,
//   email: r.email,
//   phone: r.phone,
//   address: r.address,
//   notes: r.notes,
//   items: r.items,
//   total: r.total,
//   status: r.status,
//   date: r.created_at,
// });

// export async function create(o) {
//   const [row] = await sql`
//     insert into public.orders
//       (user_id, customer, email, phone, address, notes, items, total)
//     values
//       (${o.userId}, ${o.customer}, ${o.email}, ${o.phone}, ${o.address},
//        ${o.notes}, ${sql.json(o.items)}, ${o.total})
//     returning *`;
//   return row;
// }

// export const list = () =>
//   sql`select * from public.orders order by created_at desc limit 500`;

// export async function setStatus(orderNumber, status) {
//   const [row] = await sql`
//     update public.orders set status = ${status}
//     where order_number = ${orderNumber}
//     returning *`;
//   return row ?? null;
// }

import { sql } from "../config/db.js";
import { AppError } from "../utils/AppError.js";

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
  paymentStatus: r.payment_status ?? "unpaid",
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

// Only paid orders can move forward. Pending and Cancelled are always allowed.
export async function setStatus(orderNumber, status) {
  const needsPayment = !["Pending", "Cancelled"].includes(status);

  const [row] = await sql`
    update public.orders set status = ${status}
    where order_number = ${orderNumber}
      and (${!needsPayment}::boolean or payment_status = 'paid')
    returning *`;
  if (row) return row;

  const [existing] = await sql`
    select 1 from public.orders where order_number = ${orderNumber}`;
  if (existing) {
    throw new AppError(
      409,
      "This order has not been paid, so it can't be moved forward.",
    );
  }
  return null;
}
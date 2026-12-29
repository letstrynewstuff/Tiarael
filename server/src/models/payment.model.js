// Payment columns on the existing `orders` table (see sql/003_orders_payment.sql).
// ASSUMPTION: table is `orders`, primary key `id`. Same db import as product.model.js.
import { sql } from "../config/db.js";

export async function attachSession(orderId, sessionId) {
  await sql`update orders set stripe_session_id = ${sessionId} where id = ${orderId}`;
}

export async function findBySession(sessionId) {
  const [row] = await sql`
    select id, total, payment_status
    from orders where stripe_session_id = ${sessionId} limit 1`;
  return row ?? null;
}

// Idempotent: Stripe can send the same event twice. Returns true only the first time.
export async function markPaid(sessionId) {
  const rows = await sql`
    update orders
    set payment_status = 'paid', paid_at = now()
    where stripe_session_id = ${sessionId} and payment_status <> 'paid'
    returning id`;
  return rows.length > 0;
}

// Never downgrades a paid order: only touches orders still waiting for payment.
export async function setStatusBySession(sessionId, status) {
  await sql`
    update orders set payment_status = ${status}
    where stripe_session_id = ${sessionId} and payment_status = 'unpaid'`;
}

export async function setStatusByOrder(orderId, status) {
  await sql`
    update orders set payment_status = ${status}
    where id = ${orderId} and payment_status = 'unpaid'`;
}

export async function getStatus(sessionId) {
  const [row] = await sql`
    select payment_status from orders where stripe_session_id = ${sessionId} limit 1`;
  return row?.payment_status ?? null;
}

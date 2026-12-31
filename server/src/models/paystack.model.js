import { sql } from "../config/db.js";

export const attach = (id, reference, currency, amountMinor) => sql`
  update public.orders
  set payment_provider = 'paystack', paystack_reference = ${reference},
      paystack_currency = ${currency}, paystack_amount = ${amountMinor}
  where id = ${id}`;

export async function findByReference(reference) {
  const [row] = await sql`
    select * from public.orders where paystack_reference = ${reference}`;
  return row ?? null;
}

/** Returns the order only the FIRST time it flips to paid (safe against duplicate calls). */
export async function markPaid(id) {
  const [row] = await sql`
    update public.orders
    set payment_status = 'paid', paid_at = now()
    where id = ${id} and payment_status <> 'paid'
    returning *`;
  return row ?? null;
}

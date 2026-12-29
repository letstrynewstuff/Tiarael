// Looks up REAL prices for the ids in a customer's bag.
// Two sources, matching your catalog:
//   1. the `outfits` table (uuid ids): only type 'collection' with a price
//   2. the built-in items in data/staticProducts.js (slug ids like "aria-corset-gown")
// Anything listed in `hidden_outfits` is not for sale.
//
// ASSUMPTION: your db client is the default export of ../config/db.js
// (the `postgres` package, used as sql`...`). Change this import if yours differs.
import { sql } from "../config/db.js";
import { STATIC_PRODUCTS } from "../data/staticProducts.js";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Returns Map(productId -> { id, name, price (whole dollars), sizes }).
// Ids that are unknown, hidden, bespoke or unpriced are simply absent.
export async function findActiveByIds(ids) {
  const found = new Map();
  const unique = [...new Set(ids)];
  const dbIds = unique.filter((id) => UUID_RE.test(id));
  const staticIds = unique.filter((id) => STATIC_PRODUCTS.has(id));

  if (dbIds.length > 0) {
    const rows = await sql`
      select o.id::text as id, o.name, o.price, o.sizes
      from outfits o
      where o.id in ${sql(dbIds)}
        and o.type = 'collection'
        and o.price is not null
        and not exists (select 1 from hidden_outfits h where h.outfit_id = o.id::text)`;
    const byLower = new Map(rows.map((r) => [r.id.toLowerCase(), r]));
    // Key by the id exactly as the browser sent it (uuid case can differ).
    for (const id of dbIds) {
      const row = byLower.get(id.toLowerCase());
      if (row) found.set(id, row);
    }
  }

  if (staticIds.length > 0) {
    const hidden = await sql`
      select outfit_id from hidden_outfits where outfit_id in ${sql(staticIds)}`;
    const hiddenSet = new Set(hidden.map((r) => r.outfit_id));
    for (const id of staticIds) {
      if (!hiddenSet.has(id)) found.set(id, STATIC_PRODUCTS.get(id));
    }
  }

  return found;
}

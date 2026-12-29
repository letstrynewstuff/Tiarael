// Pure pricing logic (no database, no Stripe) so it is easy to test.
// The browser only says WHAT it wants (productId, size, qty). The price always
// comes from our own products table.
import { AppError } from "./AppError.js";

const MAX_LINES = 50;
const MAX_QTY = 99;

// Step 1: clean what the browser sent. Returns [{ productId, size, qty }].
export function cleanItems(raw) {
  if (!Array.isArray(raw) || raw.length < 1 || raw.length > MAX_LINES) {
    throw new AppError(400, "Your bag is empty.");
  }

  // Merge duplicates (same product + size) into one line.
  const merged = new Map();
  for (const r of raw) {
    const productId = String(r?.productId ?? "").trim();
    const size = String(r?.size ?? "").trim();
    const qty = Number(r?.qty);

    if (!productId || productId.length > 100 || size.length > 20) {
      throw new AppError(400, "Invalid item in your bag.");
    }
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) {
      throw new AppError(400, "Invalid quantity.");
    }

    const key = `${productId}\u0000${size}`;
    const prev = merged.get(key);
    merged.set(key, {
      productId,
      size,
      qty: Math.min((prev?.qty ?? 0) + qty, MAX_QTY),
    });
  }
  return [...merged.values()];
}

// Step 2: attach real names and prices. `products` is a Map(id -> { name, price, sizes }).
// Prices are whole dollars, like outfits.price and orders.total. Returns { items, total }.
export function buildLines(cleaned, products) {
  const items = cleaned.map(({ productId, size, qty }) => {
    const p = products.get(productId);
    if (!p)
      throw new AppError(400, "An item in your bag is no longer available.");

    const sizes = p.sizes ?? [];
    if (sizes.length > 0 && !sizes.includes(size)) {
      throw new AppError(400, `Please choose a valid size for ${p.name}.`);
    }

    const price = Number(p.price);
    if (!Number.isInteger(price) || price < 0) {
      throw new AppError(500, "Pricing error. Please contact us.");
    }
    return { productId, name: p.name, size, qty, price };
  });

  const total = items.reduce((n, i) => n + i.price * i.qty, 0);
  if (!Number.isSafeInteger(total) || total < 1) {
    throw new AppError(400, "Your order total is invalid.");
  }
  return { items, total };
}

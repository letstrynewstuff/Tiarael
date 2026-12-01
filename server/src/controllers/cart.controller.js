import * as cart from "../models/cart.model.js";
import { AppError } from "../utils/AppError.js";

const MAX_QTY = 99;
const MAX_LINES = 100;

function cleanItem(raw) {
  const productId = String(raw?.productId ?? "").trim();
  const variant = String(raw?.variant ?? "").trim();
  const quantity = Number(raw?.quantity);
  if (!productId || productId.length > 100 || variant.length > 100)
    throw new AppError(400, "Invalid cart item.");
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > MAX_QTY)
    throw new AppError(400, "Invalid quantity.");
  return { productId, variant, quantity };
}

export async function getCart(req, res) {
  res.json({ items: await cart.list(req.user.id) });
}

export async function setItem(req, res) {
  const { productId, variant, quantity } = cleanItem(req.body);
  await cart.setQuantity(req.user.id, productId, variant, quantity);
  res.json({ items: await cart.list(req.user.id) });
}

export async function merge(req, res) {
  const raw = req.body?.items;
  if (!Array.isArray(raw) || raw.length > MAX_LINES)
    throw new AppError(400, "Invalid cart.");

  // Clean + combine duplicates (a single INSERT can't touch the same row twice)
  const map = new Map();
  for (const r of raw) {
    const item = cleanItem(r);
    if (item.quantity < 1) continue;
    const key = `${item.productId}\u0000${item.variant}`;
    const prev = map.get(key);
    map.set(key, {
      ...item,
      quantity: Math.min((prev?.quantity ?? 0) + item.quantity, MAX_QTY),
    });
  }

  await cart.merge(req.user.id, [...map.values()]);
  res.json({ items: await cart.list(req.user.id) });
}

export async function clear(req, res) {
  await cart.clear(req.user.id);
  res.json({ items: [] });
}

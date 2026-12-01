import * as orders from "../models/order.model.js";
import { AppError } from "../utils/AppError.js";

const str = (v, max) =>
  String(v ?? "")
    .trim()
    .slice(0, max);

function validate(body) {
  const customer = str(body.customer, 100);
  const email = str(body.email, 200).toLowerCase();
  const phone = str(body.phone, 40);
  const address = str(body.address, 500);
  const notes = str(body.notes, 500);

  if (!customer) throw new AppError(400, "Please enter your name.");
  if (!/^\S+@\S+\.\S+$/.test(email))
    throw new AppError(400, "Please enter a valid email.");
  if (!phone) throw new AppError(400, "Please enter your phone number.");
  if (!address) throw new AppError(400, "Please enter your delivery address.");

  if (
    !Array.isArray(body.items) ||
    body.items.length < 1 ||
    body.items.length > 50
  )
    throw new AppError(400, "Your bag is empty.");

  const items = body.items.map((i) => {
    const qty = Number(i?.qty);
    const price = Number(i?.price);
    if (!Number.isInteger(qty) || qty < 1 || qty > 99)
      throw new AppError(400, "Invalid quantity.");
    if (!Number.isInteger(price) || price < 0 || price > 10_000_000)
      throw new AppError(400, "Invalid price.");
    const name = str(i?.name, 120);
    if (!name) throw new AppError(400, "Invalid item.");
    return { name, size: str(i?.size, 20), qty, price };
  });

  // The total is always calculated here, never trusted from the browser.
  const total = items.reduce((n, i) => n + i.price * i.qty, 0);
  return { customer, email, phone, address, notes, items, total };
}

export async function create(req, res) {
  const data = validate(req.body);
  const row = await orders.create({ ...data, userId: req.user?.id ?? null });
  res.status(201).json({ order: orders.toOrder(row) });
}

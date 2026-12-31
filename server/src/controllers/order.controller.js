// // import * as orders from "../models/order.model.js";
// // import { AppError } from "../utils/AppError.js";

// // const str = (v, max) =>
// //   String(v ?? "")
// //     .trim()
// //     .slice(0, max);

// // function validate(body) {
// //   const customer = str(body.customer, 100);
// //   const email = str(body.email, 200).toLowerCase();
// //   const phone = str(body.phone, 40);
// //   const address = str(body.address, 500);
// //   const notes = str(body.notes, 500);

// //   if (!customer) throw new AppError(400, "Please enter your name.");
// //   if (!/^\S+@\S+\.\S+$/.test(email))
// //     throw new AppError(400, "Please enter a valid email.");
// //   if (!phone) throw new AppError(400, "Please enter your phone number.");
// //   if (!address) throw new AppError(400, "Please enter your delivery address.");

// //   if (
// //     !Array.isArray(body.items) ||
// //     body.items.length < 1 ||
// //     body.items.length > 50
// //   )
// //     throw new AppError(400, "Your bag is empty.");

// //   const items = body.items.map((i) => {
// //     const qty = Number(i?.qty);
// //     const price = Number(i?.price);
// //     if (!Number.isInteger(qty) || qty < 1 || qty > 99)
// //       throw new AppError(400, "Invalid quantity.");
// //     if (!Number.isInteger(price) || price < 0 || price > 10_000_000)
// //       throw new AppError(400, "Invalid price.");
// //     const name = str(i?.name, 120);
// //     if (!name) throw new AppError(400, "Invalid item.");
// //     return { name, size: str(i?.size, 20), qty, price };
// //   });

// //   // The total is always calculated here, never trusted from the browser.
// //   const total = items.reduce((n, i) => n + i.price * i.qty, 0);
// //   return { customer, email, phone, address, notes, items, total };
// // }

// // export async function create(req, res) {
// //   const data = validate(req.body);
// //   const row = await orders.create({ ...data, userId: req.user?.id ?? null });
// //   res.status(201).json({ order: orders.toOrder(row) });
// // }

// // REPLACES your current order.controller.js.
// // Change: the browser no longer sends prices. It sends only
// // items: [{ productId, size, qty }]. Prices come from the products table, and
// // the response now includes checkoutUrl (the Stripe payment page).
// import * as orders from "../models/order.model.js";
// import * as products from "../models/product.model.js";
// import { AppError } from "../utils/AppError.js";
// import { cleanItems, buildLines } from "../utils/pricing.js";
// import { createCheckoutSession } from "../services/stripe.service.js";

// const str = (v, max) =>
//   String(v ?? "")
//     .trim()
//     .slice(0, max);

// // Same customer checks you already had.
// function validateCustomer(body) {
//   const customer = str(body.customer, 100);
//   const email = str(body.email, 200).toLowerCase();
//   const phone = str(body.phone, 40);
//   const address = str(body.address, 500);
//   const notes = str(body.notes, 500);

//   if (!customer) throw new AppError(400, "Please enter your name.");
//   if (!/^\S+@\S+\.\S+$/.test(email)) throw new AppError(400, "Please enter a valid email.");
//   if (!phone) throw new AppError(400, "Please enter your phone number.");
//   if (!address) throw new AppError(400, "Please enter your delivery address.");

//   return { customer, email, phone, address, notes };
// }

// export async function create(req, res) {
//   const customer = validateCustomer(req.body ?? {});
//   const cleaned = cleanItems(req.body?.items);

//   // Real prices, from our database.
//   const found = await products.findActiveByIds(cleaned.map((i) => i.productId));
//   const { items, total } = buildLines(cleaned, found);

//   // 1. Save the order as unpaid.   2. Create the Stripe payment page.
//   const row = await orders.create({ ...customer, items, total, userId: req.user?.id ?? null });
//   const checkoutUrl = await createCheckoutSession({
//     order: row,
//     items,
//     email: customer.email,
//   });

//   res.status(201).json({ order: orders.toOrder(row), checkoutUrl });
// }

// // REPLACES your current order.controller.js.
// // Change: the browser no longer sends prices. It sends only
// // items: [{ productId, size, qty }]. Prices come from the products table, and
// // the response now includes checkoutUrl (the Stripe payment page).
// import * as orders from "../models/order.model.js";
// import * as products from "../models/product.model.js";
// import { AppError } from "../utils/AppError.js";
// import { cleanItems, buildLines } from "../utils/pricing.js";
// import { createCheckoutSession } from "../services/stripe.service.js";

// const str = (v, max) =>
//   String(v ?? "")
//     .trim()
//     .slice(0, max);

// // Same customer checks you already had.
// function validateCustomer(body) {
//   const customer = str(body.customer, 100);
//   const email = str(body.email, 200).toLowerCase();
//   const phone = str(body.phone, 40);
//   const address = str(body.address, 500);
//   const notes = str(body.notes, 500);

//   if (!customer) throw new AppError(400, "Please enter your name.");
//   if (!/^\S+@\S+\.\S+$/.test(email)) throw new AppError(400, "Please enter a valid email.");
//   if (!phone) throw new AppError(400, "Please enter your phone number.");
//   if (!address) throw new AppError(400, "Please enter your delivery address.");

//   return { customer, email, phone, address, notes };
// }

// export async function create(req, res) {
//   const customer = validateCustomer(req.body ?? {});
//   const cleaned = cleanItems(req.body?.items);

//   // Real prices, from our database.
//   const found = await products.findActiveByIds(cleaned.map((i) => i.productId));
//   const { items, total } = buildLines(cleaned, found);

//   // 1. Save the order as unpaid.   2. Create the Stripe payment page.
//   const row = await orders.create({ ...customer, items, total, userId: req.user?.id ?? null });
//   const checkoutUrl = await createCheckoutSession({
//     order: row,
//     items,
//     email: customer.email,
//   });

//   res.status(201).json({ order: orders.toOrder(row), checkoutUrl });
// }

import * as orders from "../models/order.model.js";
import * as products from "../models/product.model.js";
import { AppError } from "../utils/AppError.js";
import { cleanItems, buildLines } from "../utils/pricing.js";
import { createCheckoutSession } from "../services/stripe.service.js";
import { startPaystackPayment } from "../services/paystack.service.js";

const str = (v, max) =>
  String(v ?? "")
    .trim()
    .slice(0, max);

function validateCustomer(body) {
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

  return { customer, email, phone, address, notes };
}

export async function create(req, res) {
  const customer = validateCustomer(req.body ?? {});
  const method = req.body?.paymentMethod === "paystack" ? "paystack" : "stripe";
  const cleaned = cleanItems(req.body?.items);

  // Real prices, from our database.
  const found = await products.findActiveByIds(cleaned.map((i) => i.productId));
  const { items, total } = buildLines(cleaned, found);

  // 1. Save the order as unpaid.
  const row = await orders.create({
    ...customer,
    items,
    total,
    userId: req.user?.id ?? null,
  });

  // 2. Create the payment page with the chosen provider.
  if (method === "paystack") {
    const { checkoutUrl, reference } = await startPaystackPayment({
      order: row,
      email: customer.email,
    });
    return res
      .status(201)
      .json({ order: orders.toOrder(row), checkoutUrl, reference });
  }

  const checkoutUrl = await createCheckoutSession({
    order: row,
    items,
    email: customer.email,
  });
  res.status(201).json({ order: orders.toOrder(row), checkoutUrl });
}
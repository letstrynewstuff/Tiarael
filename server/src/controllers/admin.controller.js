// import * as outfits from "../models/outfit.model.js";
// import * as adminModel from "../models/admin.model.js";
// import { uploadBuffer, deleteImages } from "../utils/cloudinary.js";
// import { AppError } from "../utils/AppError.js";
// import * as orders from "../models/order.model.js";

// const STATUSES = [
//   "Pending",
//   "Confirmed",
//   "In progress",
//   "Delivered",
//   "Cancelled",
// ];

// const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
// const ID = /^[a-z0-9-]{1,80}$/i;

// function validate(body, files) {
//   const type = body.type;
//   if (!["collection", "bespoke"].includes(type))
//     throw new AppError(400, "Choose Collection or Bespoke.");

//   const name = String(body.name ?? "").trim();
//   const description = String(body.description ?? "").trim();
//   if (!name || name.length > 60)
//     throw new AppError(400, "Enter a name (max 60 characters).");
//   if (!description || description.length > 500)
//     throw new AppError(400, "Enter a description (max 500 characters).");
//   if (!files?.length) throw new AppError(400, "Please add at least one photo.");

//   if (type === "collection") {
//     const price = Number(body.price);
//     if (!Number.isInteger(price) || price < 1 || price > 10_000_000)
//       throw new AppError(400, "Enter a valid price.");

//     let sizes;
//     try {
//       sizes = JSON.parse(body.sizes ?? "[]");
//     } catch {
//       sizes = [];
//     }
//     sizes = SIZES.filter((s) => Array.isArray(sizes) && sizes.includes(s));
//     if (!sizes.length) throw new AppError(400, "Choose at least one size.");

//     return { type, name, description, price, sizes, category: null };
//   }

//   const category = String(body.category ?? "").trim();
//   if (!category || category.length > 40)
//     throw new AppError(400, "Choose a category.");
//   if (files.length !== 1)
//     throw new AppError(400, "Bespoke outfits need exactly one photo.");
//   return { type, name, description, price: null, sizes: [], category };
// }

// export async function listOrders(req, res) {
//   res.json({ orders: (await orders.list()).map(orders.toOrder) });
// }

// export async function setOrderStatus(req, res) {
//   const { id } = req.params;
//   const { status } = req.body ?? {};
//   if (!/^ORD-\d+$/.test(id)) throw new AppError(400, "Invalid order id.");
//   if (!STATUSES.includes(status)) throw new AppError(400, "Invalid status.");
//   const row = await orders.setStatus(id, status);
//   if (!row) throw new AppError(404, "Order not found.");
//   res.json({ order: orders.toOrder(row) });
// }

// export async function createOutfit(req, res) {
//   const data = validate(req.body, req.files);

//   let images = [];
//   try {
//     images = await Promise.all(req.files.map((f) => uploadBuffer(f.buffer)));
//     const row = await outfits.create({ ...data, images });
//     res.status(201).json({ outfit: outfits.toOutfit(row) });
//   } catch (err) {
//     // don't leave orphaned photos in Cloudinary
//     if (images.length) await deleteImages(images.map((i) => i.publicId));
//     if (err instanceof AppError) throw err;
//     console.error(err);
//     throw new AppError(502, "Could not upload the photos. Please try again.");
//   }
// }

// export async function deleteOutfit(req, res) {
//   if (!ID.test(req.params.id)) throw new AppError(400, "Invalid id.");
//   const row = await outfits.remove(req.params.id);
//   if (!row) throw new AppError(404, "Outfit not found.");
//   deleteImages(row.images.map((i) => i.publicId)); // best effort
//   res.json({ ok: true });
// }

// export async function hideBuiltIn(req, res) {
//   if (!ID.test(req.params.id)) throw new AppError(400, "Invalid id.");
//   await outfits.hide(req.params.id);
//   res.json({ ok: true });
// }

// export async function restoreBuiltIn(req, res) {
//   if (!ID.test(req.params.id)) throw new AppError(400, "Invalid id.");
//   await outfits.restore(req.params.id);
//   res.json({ ok: true });
// }

// export async function getStats(req, res) {
//   res.json({ stats: await adminModel.stats() });
// }

// export async function getUsers(req, res) {
//   res.json({ users: await adminModel.listUsers() });
// }

// import crypto from "node:crypto";

// import * as outfits from "../models/outfit.model.js";
// import * as adminModel from "../models/admin.model.js";
// import * as orders from "../models/order.model.js";
// import * as blog from "../models/blog.model.js";
// import * as chat from "../models/chat.model.js";
// import { uploadBuffer, deleteImages } from "../utils/cloudinary.js";
// import { AppError } from "../utils/AppError.js";

// const STATUSES = [
//   "Pending",
//   "Confirmed",
//   "In progress",
//   "Delivered",
//   "Cancelled",
// ];

// const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
// const ID = /^[a-z0-9-]{1,80}$/i;
// const UUID = /^[0-9a-f-]{36}$/i;

// const slugify = (value) =>
//   value
//     .toLowerCase()
//     .normalize("NFKD")
//     .replace(/[^\w\s-]/g, "")
//     .trim()
//     .replace(/\s+/g, "-")
//     .slice(0, 60) || "post";

// function validate(body, files) {
//   const type = body.type;

//   if (!["collection", "bespoke"].includes(type)) {
//     throw new AppError(400, "Choose Collection or Bespoke.");
//   }

//   const name = String(body.name ?? "").trim();
//   const description = String(body.description ?? "").trim();

//   if (!name || name.length > 60) {
//     throw new AppError(400, "Enter a name (max 60 characters).");
//   }

//   if (!description || description.length > 500) {
//     throw new AppError(400, "Enter a description (max 500 characters).");
//   }

//   if (!files?.length) {
//     throw new AppError(400, "Please add at least one photo.");
//   }

//   if (type === "collection") {
//     const price = Number(body.price);

//     if (!Number.isInteger(price) || price < 1 || price > 10_000_000) {
//       throw new AppError(400, "Enter a valid price.");
//     }

//     let sizes;

//     try {
//       sizes = JSON.parse(body.sizes ?? "[]");
//     } catch {
//       sizes = [];
//     }

//     sizes = SIZES.filter(
//       (size) => Array.isArray(sizes) && sizes.includes(size),
//     );

//     if (!sizes.length) {
//       throw new AppError(400, "Choose at least one size.");
//     }

//     return {
//       type,
//       name,
//       description,
//       price,
//       sizes,
//       category: null,
//     };
//   }

//   const category = String(body.category ?? "").trim();

//   if (!category || category.length > 40) {
//     throw new AppError(400, "Choose a category.");
//   }

//   if (files.length !== 1) {
//     throw new AppError(400, "Bespoke outfits need exactly one photo.");
//   }

//   return {
//     type,
//     name,
//     description,
//     price: null,
//     sizes: [],
//     category,
//   };
// }

// // ORDERS

// export async function listOrders(req, res) {
//   res.json({
//     orders: (await orders.list()).map(orders.toOrder),
//   });
// }

// export async function setOrderStatus(req, res) {
//   const { id } = req.params;
//   const { status } = req.body ?? {};

//   if (!/^ORD-\d+$/.test(id)) {
//     throw new AppError(400, "Invalid order id.");
//   }

//   if (!STATUSES.includes(status)) {
//     throw new AppError(400, "Invalid status.");
//   }

//   const row = await orders.setStatus(id, status);

//   if (!row) {
//     throw new AppError(404, "Order not found.");
//   }

//   res.json({
//     order: orders.toOrder(row),
//   });
// }

// // OUTFITS

// export async function createOutfit(req, res) {
//   const data = validate(req.body, req.files);

//   let images = [];

//   try {
//     images = await Promise.all(
//       req.files.map((file) => uploadBuffer(file.buffer)),
//     );

//     const row = await outfits.create({
//       ...data,
//       images,
//     });

//     res.status(201).json({
//       outfit: outfits.toOutfit(row),
//     });
//   } catch (err) {
//     if (images.length) {
//       await deleteImages(images.map((image) => image.publicId));
//     }

//     if (err instanceof AppError) throw err;

//     console.error(err);

//     throw new AppError(502, "Could not upload the photos. Please try again.");
//   }
// }

// export async function deleteOutfit(req, res) {
//   if (!ID.test(req.params.id)) {
//     throw new AppError(400, "Invalid id.");
//   }

//   const row = await outfits.remove(req.params.id);

//   if (!row) {
//     throw new AppError(404, "Outfit not found.");
//   }

//   deleteImages(row.images.map((image) => image.publicId));

//   res.json({ ok: true });
// }

// export async function hideBuiltIn(req, res) {
//   if (!ID.test(req.params.id)) {
//     throw new AppError(400, "Invalid id.");
//   }

//   await outfits.hide(req.params.id);

//   res.json({ ok: true });
// }

// export async function restoreBuiltIn(req, res) {
//   if (!ID.test(req.params.id)) {
//     throw new AppError(400, "Invalid id.");
//   }

//   await outfits.restore(req.params.id);

//   res.json({ ok: true });
// }

// // ADMIN DASHBOARD

// export async function getStats(req, res) {
//   res.json({
//     stats: await adminModel.stats(),
//   });
// }

// export async function getUsers(req, res) {
//   res.json({
//     users: await adminModel.listUsers(),
//   });
// }

// // BLOG

// export async function createPost(req, res) {
//   const title = String(req.body.title ?? "").trim();
//   const excerpt = String(req.body.excerpt ?? "").trim();
//   const body = String(req.body.body ?? "").trim();
//   const category = String(req.body.category ?? "").trim();

//   if (!title || title.length > 120) {
//     throw new AppError(400, "Enter a title (max 120 characters).");
//   }

//   if (!excerpt || excerpt.length > 300) {
//     throw new AppError(400, "Enter a short summary (max 300 characters).");
//   }

//   if (!body || body.length > 10000) {
//     throw new AppError(400, "Enter the post text (max 10,000 characters).");
//   }

//   if (!category || category.length > 40) {
//     throw new AppError(400, "Choose a category.");
//   }

//   if (!req.file) {
//     throw new AppError(400, "Please add a cover photo.");
//   }

//   let image;

//   try {
//     image = await uploadBuffer(req.file.buffer, "tiarael/blog");

//     const row = await blog.create({
//       slug: `${slugify(title)}-${crypto.randomBytes(3).toString("hex")}`,
//       title,
//       excerpt,
//       body,
//       category,
//       imageUrl: image.url,
//       imagePublicId: image.publicId,
//     });

//     res.status(201).json({
//       post: blog.toPost(row),
//     });
//   } catch (err) {
//     if (image) {
//       await deleteImages([image.publicId]);
//     }

//     if (err instanceof AppError) throw err;

//     console.error(err);

//     throw new AppError(502, "Could not upload the photo. Please try again.");
//   }
// }

// export async function deletePost(req, res) {
//   if (!UUID.test(req.params.id)) {
//     throw new AppError(400, "Invalid id.");
//   }

//   const row = await blog.remove(req.params.id);

//   if (!row) {
//     throw new AppError(404, "Post not found.");
//   }

//   deleteImages([row.image_public_id]);

//   res.json({ ok: true });
// }
// export async function listChats(req, res) {
//   res.json({ chats: (await chat.listConversations()).map(chat.toSummary) });
// }

// export async function getChat(req, res) {
//   if (!UUID.test(req.params.id)) throw new AppError(400, "Invalid id.");
//   const conv = await chat.findById(req.params.id);
//   if (!conv) throw new AppError(404, "Conversation not found.");
//   const rows = await chat.listMessages(conv.id);
//   res.json({
//     conversation: { id: conv.id, name: conv.name, email: conv.email },
//     messages: rows.map(chat.toMessage),
//   });
// }

// export async function replyChat(req, res) {
//   if (!UUID.test(req.params.id)) throw new AppError(400, "Invalid id.");
//   const text = String(req.body?.text ?? "").trim();
//   if (!text) throw new AppError(400, "Please type a reply.");
//   if (text.length > 1000)
//     throw new AppError(400, "Replies can be up to 1000 characters.");
//   const conv = await chat.findById(req.params.id);
//   if (!conv) throw new AppError(404, "Conversation not found.");
//   const row = await chat.addMessage(conv.id, "admin", text);
//   res.status(201).json({ message: chat.toMessage(row) });
// }

// export async function markChatRead(req, res) {
//   if (!UUID.test(req.params.id)) throw new AppError(400, "Invalid id.");
//   await chat.markRead(req.params.id);
//   res.json({ ok: true });
// }

import crypto from "node:crypto";

import * as outfits from "../models/outfit.model.js";
import * as adminModel from "../models/admin.model.js";
import * as orders from "../models/order.model.js";
import * as blog from "../models/blog.model.js";
import * as chat from "../models/chat.model.js";
import { uploadBuffer, deleteImages } from "../utils/cloudinary.js";
import { AppError } from "../utils/AppError.js";
import {
  notifyOrderStatus,
  announceOutfit,
  announceBlogPost,
} from "../services/notification.service.js";

const STATUSES = [
  "Pending",
  "Confirmed",
  "In progress",
  "Dispatched",
  "Ready for pickup",
  "Picked up",
  "Delivered",
  "Cancelled",
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const ID = /^[a-z0-9-]{1,80}$/i;
const UUID = /^[0-9a-f-]{36}$/i;

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60) || "post";

// Optional details the admin can add when changing an order's status.
// They go into the customer's email (and the notification history), nothing else.
const text = (v, max) =>
  String(v ?? "")
    .trim()
    .slice(0, max) || undefined;
const link = (v) => {
  const s = text(v, 500);
  return s && /^https?:\/\//i.test(s) ? s : undefined;
};
const statusExtras = (b = {}) => ({
  carrier: text(b.carrier, 60),
  trackingNumber: text(b.trackingNumber, 80),
  trackingUrl: link(b.trackingUrl),
  pickupDetails: text(b.pickupDetails, 400),
  note: text(b.note, 400),
});

function validate(body, files) {
  const type = body.type;

  if (!["collection", "bespoke"].includes(type)) {
    throw new AppError(400, "Choose Collection or Bespoke.");
  }

  const name = String(body.name ?? "").trim();
  const description = String(body.description ?? "").trim();

  if (!name || name.length > 60) {
    throw new AppError(400, "Enter a name (max 60 characters).");
  }

  if (!description || description.length > 500) {
    throw new AppError(400, "Enter a description (max 500 characters).");
  }

  if (!files?.length) {
    throw new AppError(400, "Please add at least one photo.");
  }

  if (type === "collection") {
    const price = Number(body.price);

    if (!Number.isInteger(price) || price < 1 || price > 10_000_000) {
      throw new AppError(400, "Enter a valid price.");
    }

    let sizes;

    try {
      sizes = JSON.parse(body.sizes ?? "[]");
    } catch {
      sizes = [];
    }

    sizes = SIZES.filter(
      (size) => Array.isArray(sizes) && sizes.includes(size),
    );

    if (!sizes.length) {
      throw new AppError(400, "Choose at least one size.");
    }

    return {
      type,
      name,
      description,
      price,
      sizes,
      category: null,
    };
  }

  const category = String(body.category ?? "").trim();

  if (!category || category.length > 40) {
    throw new AppError(400, "Choose a category.");
  }

  if (files.length !== 1) {
    throw new AppError(400, "Bespoke outfits need exactly one photo.");
  }

  return {
    type,
    name,
    description,
    price: null,
    sizes: [],
    category,
  };
}

// ORDERS

export async function listOrders(req, res) {
  res.json({
    orders: (await orders.list()).map(orders.toOrder),
  });
}

export async function setOrderStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body ?? {};

  if (!/^ORD-\d+$/.test(id)) {
    throw new AppError(400, "Invalid order id.");
  }

  if (!STATUSES.includes(status)) {
    throw new AppError(400, "Invalid status.");
  }

  const row = await orders.setStatus(id, status);

  if (!row) {
    throw new AppError(404, "Order not found.");
  }

  // Tell the customer. Not awaited, and it never throws, so the update always succeeds.
  notifyOrderStatus(row, status, statusExtras(req.body));

  res.json({
    order: orders.toOrder(row),
  });
}

// OUTFITS

export async function createOutfit(req, res) {
  const data = validate(req.body, req.files);

  // Nothing is emailed unless the admin explicitly ticks "announce".
  const announce = req.body.announce === "true";

  let images = [];

  try {
    images = await Promise.all(
      req.files.map((file) => uploadBuffer(file.buffer)),
    );

    const row = await outfits.create({
      ...data,
      images,
    });

    const outfit = outfits.toOutfit(row);

    res.status(201).json({ outfit });

    if (announce) announceOutfit(outfit); // runs in the background
  } catch (err) {
    if (images.length) {
      await deleteImages(images.map((image) => image.publicId));
    }

    if (err instanceof AppError) throw err;

    console.error(err);

    throw new AppError(502, "Could not upload the photos. Please try again.");
  }
}

export async function deleteOutfit(req, res) {
  if (!ID.test(req.params.id)) {
    throw new AppError(400, "Invalid id.");
  }

  const row = await outfits.remove(req.params.id);

  if (!row) {
    throw new AppError(404, "Outfit not found.");
  }

  deleteImages(row.images.map((image) => image.publicId));

  res.json({ ok: true });
}

export async function hideBuiltIn(req, res) {
  if (!ID.test(req.params.id)) {
    throw new AppError(400, "Invalid id.");
  }

  await outfits.hide(req.params.id);

  res.json({ ok: true });
}

export async function restoreBuiltIn(req, res) {
  if (!ID.test(req.params.id)) {
    throw new AppError(400, "Invalid id.");
  }

  await outfits.restore(req.params.id);

  res.json({ ok: true });
}

// ADMIN DASHBOARD

export async function getStats(req, res) {
  res.json({
    stats: await adminModel.stats(),
  });
}

export async function getUsers(req, res) {
  res.json({
    users: await adminModel.listUsers(),
  });
}

// BLOG

export async function createPost(req, res) {
  const title = String(req.body.title ?? "").trim();
  const excerpt = String(req.body.excerpt ?? "").trim();
  const body = String(req.body.body ?? "").trim();
  const category = String(req.body.category ?? "").trim();

  if (!title || title.length > 120) {
    throw new AppError(400, "Enter a title (max 120 characters).");
  }

  if (!excerpt || excerpt.length > 300) {
    throw new AppError(400, "Enter a short summary (max 300 characters).");
  }

  if (!body || body.length > 10000) {
    throw new AppError(400, "Enter the post text (max 10,000 characters).");
  }

  if (!category || category.length > 40) {
    throw new AppError(400, "Choose a category.");
  }

  if (!req.file) {
    throw new AppError(400, "Please add a cover photo.");
  }

  // Drafts never email anyone. (Your blog table has no draft state yet, so every post
  // is published today; once you add one, send status "draft" or "published" here.)
  const published = String(req.body.status ?? "published") === "published";
  const announce = published && req.body.announce === "true";

  let image;

  try {
    image = await uploadBuffer(req.file.buffer, "tiarael/blog");

    const row = await blog.create({
      slug: `${slugify(title)}-${crypto.randomBytes(3).toString("hex")}`,
      title,
      excerpt,
      body,
      category,
      imageUrl: image.url,
      imagePublicId: image.publicId,
    });

    const post = blog.toPost(row);

    res.status(201).json({ post });

    if (announce) {
      announceBlogPost({
        ...post,
        image: post.imageUrl ?? post.image ?? row.image_url ?? image.url,
      });
    }
  } catch (err) {
    if (image) {
      await deleteImages([image.publicId]);
    }

    if (err instanceof AppError) throw err;

    console.error(err);

    throw new AppError(502, "Could not upload the photo. Please try again.");
  }
}

export async function deletePost(req, res) {
  if (!UUID.test(req.params.id)) {
    throw new AppError(400, "Invalid id.");
  }

  const row = await blog.remove(req.params.id);

  if (!row) {
    throw new AppError(404, "Post not found.");
  }

  deleteImages([row.image_public_id]);

  res.json({ ok: true });
}

// CHAT

export async function listChats(req, res) {
  res.json({ chats: (await chat.listConversations()).map(chat.toSummary) });
}

export async function getChat(req, res) {
  if (!UUID.test(req.params.id)) throw new AppError(400, "Invalid id.");
  const conv = await chat.findById(req.params.id);
  if (!conv) throw new AppError(404, "Conversation not found.");
  const rows = await chat.listMessages(conv.id);
  res.json({
    conversation: { id: conv.id, name: conv.name, email: conv.email },
    messages: rows.map(chat.toMessage),
  });
}

export async function replyChat(req, res) {
  if (!UUID.test(req.params.id)) throw new AppError(400, "Invalid id.");
  const reply = String(req.body?.text ?? "").trim();
  if (!reply) throw new AppError(400, "Please type a reply.");
  if (reply.length > 1000)
    throw new AppError(400, "Replies can be up to 1000 characters.");
  const conv = await chat.findById(req.params.id);
  if (!conv) throw new AppError(404, "Conversation not found.");
  const row = await chat.addMessage(conv.id, "admin", reply);
  res.status(201).json({ message: chat.toMessage(row) });
}

export async function markChatRead(req, res) {
  if (!UUID.test(req.params.id)) throw new AppError(400, "Invalid id.");
  await chat.markRead(req.params.id);
  res.json({ ok: true });
}
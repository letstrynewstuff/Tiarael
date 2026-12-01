
// import { useEffect, useState } from "react";
// import { PRODUCTS } from "./products.js";
// import { STYLES } from "./bespoke.js";

// /**
//  * LOCAL DATA LAYER (browser localStorage).
//  * Fine for building and demoing the admin UI. It is NOT shared between devices
//  * and NOT secure. When you add a backend, replace the read/write functions below
//  * with API calls and keep the same exported names.
//  */

// // Front-end only passcode. This does NOT protect anything real: anyone can read it
// // in the page source. Real admin security needs server-side login.
// export const ADMIN_PASSCODE = "change-me";

// const EVT = "tiarael:store";

// export const KEYS = {
//   outfits: "tiarael.outfits",
//   users: "tiarael.users",
//   orders: "tiarael.orders",
//   chats: "tiarael.chats",
//   hidden: "tiarael.hidden", // ids of built-in outfits the admin has deleted
//   auth: "tiarael.admin",
// };

// // ---------- Sample data (shown until real records are saved) ----------
// export const SEED_USERS = [
//   {
//     id: "u1",
//     name: "Amaka Obi",
//     email: "amaka@example.com",
//     phone: "+234 801 000 0001",
//     joined: "2026-10-02T10:00:00Z",
//   },
//   {
//     id: "u2",
//     name: "Zainab Bello",
//     email: "zainab@example.com",
//     phone: "+234 802 000 0002",
//     joined: "2026-10-18T12:30:00Z",
//   },
//   {
//     id: "u3",
//     name: "Chioma Eze",
//     email: "chioma@example.com",
//     phone: "+234 803 000 0003",
//     joined: "2026-11-05T09:15:00Z",
//   },
//   {
//     id: "u4",
//     name: "Tolu Adeyemi",
//     email: "tolu@example.com",
//     phone: "+234 804 000 0004",
//     joined: "2026-11-21T17:45:00Z",
//   },
// ];

// export const SEED_ORDERS = [
//   {
//     id: "ORD-1001",
//     customer: "Amaka Obi",
//     email: "amaka@example.com",
//     phone: "+234 801 000 0001",
//     address: "Lekki Phase 1, Lagos",
//     items: [{ name: "Aria Corset Gown", size: "S", qty: 1, price: 420 }],
//     total: 420,
//     status: "Confirmed",
//     date: "2026-11-20T14:30:00Z",
//   },
//   {
//     id: "ORD-1002",
//     customer: "Zainab Bello",
//     email: "zainab@example.com",
//     phone: "+234 802 000 0002",
//     address: "Wuse 2, Abuja",
//     items: [{ name: "Luna Fringe Mini", size: "M", qty: 2, price: 285 }],
//     total: 570,
//     status: "Pending",
//     date: "2026-11-26T09:10:00Z",
//   },
// ];

// export const SEED_CHATS = [
//   {
//     id: "c1",
//     name: "Amaka Obi",
//     unread: 1,
//     messages: [
//       {
//         from: "user",
//         text: "Hi! Is the Aria gown available in size M?",
//         at: "2026-11-27T08:15:00Z",
//       },
//     ],
//   },
//   {
//     id: "c2",
//     name: "Chioma Eze",
//     unread: 0,
//     messages: [
//       {
//         from: "user",
//         text: "I'd like a bespoke wedding dress. How long does it take?",
//         at: "2026-11-25T16:00:00Z",
//       },
//       {
//         from: "admin",
//         text: "Hello Chioma! Usually 6 to 8 weeks. Would you like to book a consultation?",
//         at: "2026-11-25T16:20:00Z",
//       },
//     ],
//   },
// ];

// // ---------- Storage helpers ----------
// function read(key, fallback) {
//   try {
//     const v = localStorage.getItem(key);
//     return v ? JSON.parse(v) : fallback;
//   } catch {
//     return fallback;
//   }
// }

// function write(key, value) {
//   try {
//     localStorage.setItem(key, JSON.stringify(value));
//     window.dispatchEvent(new Event(EVT));
//     return true;
//   } catch {
//     return false; // storage full or blocked
//   }
// }

// export function usingSample(key) {
//   try {
//     return localStorage.getItem(key) === null;
//   } catch {
//     return true;
//   }
// }

// /** Re-renders whenever the store changes (this tab or another). */
// export function useStore(key, fallback) {
//   const [val, setVal] = useState(() => read(key, fallback));
//   useEffect(() => {
//     const sync = () => setVal(read(key, fallback));
//     window.addEventListener(EVT, sync);
//     window.addEventListener("storage", sync);
//     return () => {
//       window.removeEventListener(EVT, sync);
//       window.removeEventListener("storage", sync);
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [key]);
//   return val;
// }

// // ---------- Admin auth (front-end only) ----------
// export function isAdmin() {
//   try {
//     return sessionStorage.getItem(KEYS.auth) === "1";
//   } catch {
//     return false;
//   }
// }
// export function loginAdmin(code) {
//   if (code !== ADMIN_PASSCODE) return false;
//   try {
//     sessionStorage.setItem(KEYS.auth, "1");
//   } catch {
//     /* ignore */
//   }
//   return true;
// }
// export function logoutAdmin() {
//   try {
//     sessionStorage.removeItem(KEYS.auth);
//   } catch {
//     /* ignore */
//   }
// }

// // ---------- Outfits ----------
// export function addOutfit(o) {
//   const list = read(KEYS.outfits, []);
//   const item = {
//     ...o,
//     id: `o-${Date.now()}`,
//     createdAt: new Date().toISOString(),
//   };
//   return write(KEYS.outfits, [item, ...list]) ? item : null;
// }

// export function removeOutfit(id) {
//   write(
//     KEYS.outfits,
//     read(KEYS.outfits, []).filter((o) => o.id !== id),
//   );
// }

// // Convert admin outfits to the shapes Shop and Bespoke already use.
// export const toProduct = (o) => ({
//   id: o.id,
//   name: o.name,
//   price: o.price,
//   sizes: o.sizes,
//   description: o.description,
//   views: [0, 1, 2, 3].map((n) => o.images[n % o.images.length]),
// });

// export const toStyle = (o) => ({
//   id: o.id,
//   name: o.name,
//   category: o.category,
//   note: o.description,
//   image: o.images[0],
//   position: "50% 25%",
// });

// /** Built-in outfits + the ones the admin added. Use this in Shop and Bespoke. */
// export function useCatalog() {
//   const outfits = useStore(KEYS.outfits, []);
//   const hidden = useStore(KEYS.hidden, []);
//   const visible = (o) => !hidden.includes(o.id);
//   return {
//     products: [
//       ...outfits.filter((o) => o.type === "collection").map(toProduct),
//       ...PRODUCTS,
//     ].filter(visible),
//     styles: [
//       ...outfits.filter((o) => o.type === "bespoke").map(toStyle),
//       ...STYLES,
//     ].filter(visible),
//   };
// }

// // The outfits already in your code, with their existing photos. Never edited.
// export const BUILT_IN = [
//   ...PRODUCTS.map((p) => ({
//     id: p.id,
//     type: "collection",
//     name: p.name,
//     price: p.price,
//     image: p.views[0],
//   })),
//   ...STYLES.map((s) => ({
//     id: s.id,
//     type: "bespoke",
//     name: s.name,
//     category: s.category,
//     image: s.image,
//   })),
// ];

// /** "Delete" a built-in outfit: hides it on the site. The photo files are untouched. */
// export function hideBuiltIn(id) {
//   const h = read(KEYS.hidden, []);
//   if (!h.includes(id)) write(KEYS.hidden, [...h, id]);
// }

// export function restoreBuiltIn(id) {
//   write(
//     KEYS.hidden,
//     read(KEYS.hidden, []).filter((x) => x !== id),
//   );
// }

// /** Resize a photo and return a compressed JPEG data URL (keeps storage small). */
// export function fileToDataUrl(file, max = 900) {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.onerror = () => reject(new Error("Could not read the image."));
//     reader.onload = () => {
//       const img = new Image();
//       img.onerror = () => reject(new Error("That file is not a valid image."));
//       img.onload = () => {
//         const scale = Math.min(1, max / Math.max(img.width, img.height));
//         const c = document.createElement("canvas");
//         c.width = Math.round(img.width * scale);
//         c.height = Math.round(img.height * scale);
//         c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
//         resolve(c.toDataURL("image/jpeg", 0.8));
//       };
//       img.src = reader.result;
//     };
//     reader.readAsDataURL(file);
//   });
// }

// // ---------- Orders and users ----------
// /** Call this from Checkout. Saves the order and adds the customer to Users if new. */
// export function addOrder(o) {
//   const orders = read(KEYS.orders, []);
//   const users = read(KEYS.users, []);
//   const order = {
//     ...o,
//     id: `ORD-${1000 + orders.length + 1}`,
//     status: "Pending",
//     date: new Date().toISOString(),
//   };
//   const email = (o.email || "").toLowerCase();
//   const known = users.some((u) => (u.email || "").toLowerCase() === email);
//   const nextUsers = known
//     ? users
//     : [
//         {
//           id: `u-${Date.now()}`,
//           name: o.customer,
//           email: o.email,
//           phone: o.phone,
//           joined: order.date,
//         },
//         ...users,
//       ];
//   write(KEYS.orders, [order, ...orders]);
//   write(KEYS.users, nextUsers);
//   return order;
// }

// /** Call this from your register page when you build one. */
// export function addUser(u) {
//   const users = read(KEYS.users, []);
//   const email = (u.email || "").toLowerCase();
//   if (users.some((x) => (x.email || "").toLowerCase() === email)) return null; // already listed
//   const user = {
//     ...u,
//     id: `u-${Date.now()}`,
//     joined: new Date().toISOString(),
//   };
//   write(KEYS.users, [user, ...users]);
//   return user;
// }

// export function findUserByEmail(email) {
//   const e = (email || "").toLowerCase();
//   return (
//     read(KEYS.users, []).find((u) => (u.email || "").toLowerCase() === e) ??
//     null
//   );
// }

// export function updateOrderStatus(id, status) {
//   write(
//     KEYS.orders,
//     read(KEYS.orders, SEED_ORDERS).map((o) =>
//       o.id === id ? { ...o, status } : o,
//     ),
//   );
// }

// // ---------- Chat ----------
// export function sendAdminMessage(id, text) {
//   const chats = read(KEYS.chats, SEED_CHATS).map((c) =>
//     c.id === id
//       ? {
//           ...c,
//           messages: [
//             ...c.messages,
//             { from: "admin", text, at: new Date().toISOString() },
//           ],
//         }
//       : c,
//   );
//   write(KEYS.chats, chats);
// }

// export function markChatRead(id) {
//   const chats = read(KEYS.chats, SEED_CHATS);
//   if (!chats.some((c) => c.id === id && c.unread > 0)) return;
//   write(
//     KEYS.chats,
//     chats.map((c) => (c.id === id ? { ...c, unread: 0 } : c)),
//   );
// }

// /** For the visitor-side chat widget, when you build it. */
// export function addUserMessage(id, name, text) {
//   const chats = read(KEYS.chats, []);
//   const msg = { from: "user", text, at: new Date().toISOString() };
//   const exists = chats.some((c) => c.id === id);
//   const next = exists
//     ? chats.map((c) =>
//         c.id === id
//           ? { ...c, unread: c.unread + 1, messages: [...c.messages, msg] }
//           : c,
//       )
//     : [{ id, name, unread: 1, messages: [msg] }, ...chats];
//   write(KEYS.chats, next);
// }


import { useMemo, useSyncExternalStore } from "react";
import { PRODUCTS } from "./products.js";
import { STYLES } from "./bespoke.js";
import { getOutfitsRequest } from "../api/outfitsApi.js";

// --------------------------------------------------
// BUILT-IN CATALOGUE
// Keep your original products, styles and images.
// --------------------------------------------------

export const BUILT_IN = [
  ...PRODUCTS.map((product) => ({
    id: product.id,
    type: "collection",
    name: product.name,
    price: product.price,
    image: product.views?.[0] ?? "",
  })),

  ...STYLES.map((style) => ({
    id: style.id,
    type: "bespoke",
    name: style.name,
    category: style.category,
    image: style.image,
  })),
];

// --------------------------------------------------
// BACKEND CATALOGUE STATE
// No localStorage or sessionStorage.
// --------------------------------------------------

let state = {
  outfits: [],
  hidden: [],
  loaded: false,
  error: null,
};

const listeners = new Set();

function setState(patch) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

// --------------------------------------------------
// LOAD OUTFITS FROM SUPABASE THROUGH THE BACKEND
// --------------------------------------------------

export async function refreshCatalog() {
  try {
    const { data } = await getOutfitsRequest();

    setState({
      outfits: Array.isArray(data.outfits) ? data.outfits : [],
      hidden: Array.isArray(data.hidden) ? data.hidden : [],
      loaded: true,
      error: null,
    });

    return data;
  } catch (error) {
    setState({
      loaded: true,
      error:
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Unable to load the catalogue.",
    });

    throw error;
  }
}

// --------------------------------------------------
// FORMAT BACKEND OUTFITS
// Backend returns images as URL strings.
// --------------------------------------------------

export function toProduct(outfit) {
  return {
    id: outfit.id,
    name: outfit.name,
    price: outfit.price,
    sizes: outfit.sizes ?? [],
    description: outfit.description ?? "",
    views: Array.isArray(outfit.images) ? outfit.images : [],
  };
}

export function toStyle(outfit) {
  return {
    id: outfit.id,
    name: outfit.name,
    category: outfit.category,
    note: outfit.description ?? "",
    image: outfit.images?.[0] ?? "",
    position: "50% 25%",
  };
}

// --------------------------------------------------
// CATALOGUE HOOK
// Combines built-in and backend outfits.
// --------------------------------------------------

export function useCatalog() {
  const currentState = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot,
  );

  return useMemo(() => {
    const isVisible = (item) => !currentState.hidden.includes(item.id);

    const backendProducts = currentState.outfits
      .filter((outfit) => outfit.type === "collection")
      .map(toProduct);

    const backendStyles = currentState.outfits
      .filter((outfit) => outfit.type === "bespoke")
      .map(toStyle);

    return {
      products: [...backendProducts, ...PRODUCTS].filter(isVisible),

      styles: [...backendStyles, ...STYLES].filter(isVisible),

      outfits: currentState.outfits,
      hidden: currentState.hidden,
      loaded: currentState.loaded,
      error: currentState.error,
      builtIn: BUILT_IN,
    };
  }, [currentState]);
}

// --------------------------------------------------
// BACKWARD-COMPATIBLE ADMIN CATALOGUE EXPORTS
// --------------------------------------------------

export function useStore() {
  const { outfits, hidden, loaded, error } = useCatalog();

  return {
    outfits,
    hidden,
    loaded,
    error,
  };
}

export function usingSample() {
  return false;
}

// Load the catalogue when this module is imported.
refreshCatalog().catch(() => {});

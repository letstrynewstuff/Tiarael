import { useSyncExternalStore } from "react";
import {
  getCartRequest,
  setItemRequest,
  mergeCartRequest,
  clearCartRequest,
} from "../api/cartApi.js";
import { getSession, subscribeAuth, initSession } from "./authStore.js";

const KEY = "tiarael.cart";
const MAX = 99;

const readLocal = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
};
const writeLocal = (items) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* ignore */
  }
};

let state = { items: readLocal(), ready: false };
const listeners = new Set();
const setState = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

const same = (a, b) =>
  a.productId === b.productId && (a.variant || "") === (b.variant || "");

export function useCart() {
  const { items, ready } = useSyncExternalStore(subscribe, () => state);
  const count = items.reduce((n, i) => n + i.quantity, 0);
  return { items, count, ready };
}

export const getCartItems = () => state.items;

export async function setQty(productId, variant = "", quantity) {
  const q = Math.max(0, Math.min(MAX, Math.floor(Number(quantity) || 0)));
  const target = { productId, variant };
  const prev = state.items;
  let next;
  if (q === 0) next = prev.filter((i) => !same(i, target));
  else if (prev.some((i) => same(i, target)))
    next = prev.map((i) => (same(i, target) ? { ...i, quantity: q } : i));
  else next = [...prev, { productId, variant, quantity: q }];

  setState({ items: next });

  if (getSession()) {
    try {
      await setItemRequest({ productId, variant, quantity: q });
    } catch {
      setState({ items: prev });
      return { ok: false };
    }
  } else {
    writeLocal(next);
  }
  return { ok: true };
}

export const add = (productId, variant = "", qty = 1) => {
  const cur = state.items.find((i) => same(i, { productId, variant }));
  return setQty(productId, variant, (cur?.quantity ?? 0) + qty);
};

export const remove = (productId, variant = "") =>
  setQty(productId, variant, 0);

export async function clear() {
  const prev = state.items;
  setState({ items: [] });
  if (getSession()) {
    try {
      await clearCartRequest();
    } catch {
      setState({ items: prev });
      return { ok: false };
    }
  } else {
    writeLocal([]);
  }
  return { ok: true };
}

let lastUserId;
async function syncWithAuth() {
  const user = getSession();
  const id = user?.id ?? null;
  if (id === lastUserId) return;
  lastUserId = id;

  if (user) {
    const guest = readLocal();
    try {
      const { data } = guest.length
        ? await mergeCartRequest(guest)
        : await getCartRequest();
      writeLocal([]);
      setState({ items: data.items, ready: true });
    } catch {
      setState({ items: guest, ready: true });
    }
  } else {
    setState({ items: readLocal(), ready: true });
  }
}

subscribeAuth(syncWithAuth);
initSession().then(syncWithAuth);

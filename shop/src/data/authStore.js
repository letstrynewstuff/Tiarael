// import { useEffect, useState } from "react";
// import { addUser, findUserByEmail } from "./adminStore.js";

// /**
//  * USER ACCOUNTS (browser localStorage).
//  * Passwords are salted and hashed (SHA-256) before saving, never stored as plain text.
//  * But everything lives in this one browser, so accounts do NOT sync between devices and
//  * this is NOT real security. When you add a backend, replace register/signIn with API
//  * calls and keep the same exported names.
//  */

// const CREDS = "tiarael.creds"; // { [email]: { salt, hash } }
// const SESSION = "tiarael.session"; // { id, name, email, phone }
// const EVT = "tiarael:session";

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
//     return true;
//   } catch {
//     return false;
//   }
// }

// const hex = (bytes) =>
//   [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");

// async function hashPassword(password, salt) {
//   const data = new TextEncoder().encode(salt + password);
//   return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", data)));
// }

// const randomSalt = () => hex(crypto.getRandomValues(new Uint8Array(16)));

// function startSession(user) {
//   write(SESSION, {
//     id: user.id,
//     name: user.name,
//     email: user.email,
//     phone: user.phone || "",
//   });
//   window.dispatchEvent(new Event(EVT));
// }

// export function getSession() {
//   return read(SESSION, null);
// }

// export function signOut() {
//   try {
//     localStorage.removeItem(SESSION);
//   } catch {
//     /* ignore */
//   }
//   window.dispatchEvent(new Event(EVT));
// }

// /** The signed-in user, or null. Re-renders on sign in / sign out. */
// export function useSession() {
//   const [session, setSession] = useState(getSession);
//   useEffect(() => {
//     const sync = () => setSession(getSession());
//     window.addEventListener(EVT, sync);
//     window.addEventListener("storage", sync);
//     return () => {
//       window.removeEventListener(EVT, sync);
//       window.removeEventListener("storage", sync);
//     };
//   }, []);
//   return session;
// }

// /** Returns { ok: true, user } or { ok: false, error }. */
// export async function registerUser({ name, email, phone, password }) {
//   const em = (email || "").trim().toLowerCase();
//   if (!(name || "").trim())
//     return { ok: false, error: "Please enter your name." };
//   if (!/^\S+@\S+\.\S+$/.test(em))
//     return { ok: false, error: "Please enter a valid email address." };
//   if ((password || "").length < 8)
//     return { ok: false, error: "Password must be at least 8 characters." };

//   const creds = read(CREDS, {});
//   if (creds[em])
//     return {
//       ok: false,
//       error: "An account with this email already exists. Please sign in.",
//     };

//   try {
//     const salt = randomSalt();
//     creds[em] = { salt, hash: await hashPassword(password, salt) };
//   } catch {
//     return {
//       ok: false,
//       error:
//         "Your browser could not secure the password. Try a modern browser over https.",
//     };
//   }
//   if (!write(CREDS, creds))
//     return {
//       ok: false,
//       error:
//         "Could not save your account (browser storage is blocked or full).",
//     };

//   // Shows up in the admin Users tab. If they already checked out as a guest, reuse that record.
//   const fields = { name: name.trim(), email: em, phone: (phone || "").trim() };
//   const user = addUser(fields) ??
//     findUserByEmail(em) ?? { id: `u-${Date.now()}`, ...fields };
//   startSession(user);
//   return { ok: true, user };
// }

// /** Returns { ok: true, user } or { ok: false, error }. */
// export async function signIn({ email, password }) {
//   const em = (email || "").trim().toLowerCase();
//   const generic = { ok: false, error: "Incorrect email or password." };
//   const entry = read(CREDS, {})[em];
//   if (!entry) return generic;

//   try {
//     if ((await hashPassword(password || "", entry.salt)) !== entry.hash)
//       return generic;
//   } catch {
//     return {
//       ok: false,
//       error:
//         "Your browser could not check the password. Try a modern browser over https.",
//     };
//   }

//   const user = findUserByEmail(em) ?? {
//     id: `u-${Date.now()}`,
//     name: em.split("@")[0],
//     email: em,
//   };
//   startSession(user);
//   return { ok: true, user };
// }

import { useSyncExternalStore } from "react";
import axiosClient, { errorMessage } from "../api/axios.js";
import {
  registerRequest,
  loginRequest,
  logoutRequest,
  logoutAllRequest,
  meRequest,
} from "../api/loginApi.js";

let state = { user: null, ready: false };
const listeners = new Set();

const setState = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const subscribeAuth = subscribe;

let boot;
export function initSession() {
  boot ??= meRequest()
    .then((r) => setState({ user: r.data.user, ready: true }))
    .catch(() => setState({ user: null, ready: true }));
  return boot;
}
initSession();

axiosClient.interceptors.response.use(
  (r) => r,
  (err) => {
    const url = err.config?.url ?? "";
    if (err.response?.status === 401 && !url.startsWith("/auth/"))
      setState({ user: null });
    return Promise.reject(err);
  },
);

export const getSession = () => state.user;
export const isAdmin = () => state.user?.role === "admin";

export const useSession = () =>
  useSyncExternalStore(subscribe, () => state.user);

export const useAuth = () => useSyncExternalStore(subscribe, () => state);

export async function registerUser({ name, email, phone, password }) {
  try {
    const { data } = await registerRequest({ name, email, phone, password });
    setState({ user: data.user, ready: true });
    return { ok: true, user: data.user };
  } catch (err) {
    return { ok: false, error: errorMessage(err) };
  }
}

export async function signIn({ email, password }) {
  try {
    const { data } = await loginRequest({ email, password });
    setState({ user: data.user, ready: true });
    return { ok: true, user: data.user };
  } catch (err) {
    return { ok: false, error: errorMessage(err) };
  }
}

export async function signOut() {
  try {
    await logoutRequest();
  } catch {
    /* clear locally even if the request fails */
  }
  setState({ user: null });
}

export async function signOutAll() {
  try {
    await logoutAllRequest();
  } catch {
    /* ignore */
  }
  setState({ user: null });
}
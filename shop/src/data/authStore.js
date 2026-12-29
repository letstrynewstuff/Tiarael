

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
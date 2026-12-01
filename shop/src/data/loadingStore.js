import { useSyncExternalStore } from "react";

const SHOW_AFTER = 350; // ms before the overlay appears
const MIN_VISIBLE = 600; // ms it stays once shown

let pending = 0;
let visible = false;
let shownAt = 0;
let showTimer = null;
let hideTimer = null;
const listeners = new Set();

const setVisible = (v) => {
  if (visible === v) return;
  visible = v;
  if (v) shownAt = Date.now();
  listeners.forEach((l) => l());
};

export function startLoading() {
  pending += 1;
  if (pending !== 1) return;
  clearTimeout(hideTimer);
  if (!visible) showTimer = setTimeout(() => setVisible(true), SHOW_AFTER);
}

export function stopLoading() {
  pending = Math.max(0, pending - 1);
  if (pending > 0) return;
  clearTimeout(showTimer);
  if (visible) {
    const wait = Math.max(0, MIN_VISIBLE - (Date.now() - shownAt));
    hideTimer = setTimeout(() => setVisible(false), wait);
  }
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useGlobalLoading = () =>
  useSyncExternalStore(subscribe, () => visible);

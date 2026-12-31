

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

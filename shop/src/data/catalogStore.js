// import { useMemo, useSyncExternalStore } from "react";
// import { PRODUCTS } from "./products.js";
// import { STYLES } from "./bespoke.js";
// import { getOutfitsRequest } from "../api/outfitsApi.js";

// let state = { outfits: [], hidden: [], loaded: false };
// const listeners = new Set();
// const setState = (patch) => {
//   state = { ...state, ...patch };
//   listeners.forEach((l) => l());
// };
// const subscribe = (l) => {
//   listeners.add(l);
//   return () => listeners.delete(l);
// };

// export async function refreshCatalog() {
//   try {
//     const { data } = await getOutfitsRequest();
//     setState({ outfits: data.outfits, hidden: data.hidden, loaded: true });
//   } catch {
//     setState({ loaded: true }); // built-in outfits still show
//   }
// }
// refreshCatalog();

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

// // The outfits already in your code. Never edited.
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

// /** Built-in outfits + the ones the admin uploaded. Use in Shop, Bespoke and the cart. */
// export function useCatalog() {
//   const s = useSyncExternalStore(subscribe, () => state);
//   return useMemo(() => {
//     const visible = (o) => !s.hidden.includes(o.id);
//     return {
//       products: [
//         ...s.outfits.filter((o) => o.type === "collection").map(toProduct),
//         ...PRODUCTS,
//       ].filter(visible),
//       styles: [
//         ...s.outfits.filter((o) => o.type === "bespoke").map(toStyle),
//         ...STYLES,
//       ].filter(visible),
//       outfits: s.outfits,
//       hidden: s.hidden,
//       loaded: s.loaded,
//     };
//   }, [s]);
// }



import { useMemo, useSyncExternalStore } from "react";
import { PRODUCTS } from "./products.js";
import { STYLES } from "./bespoke.js";
import { getOutfitsRequest } from "../api/outfitsApi.js";

let state = {
  outfits: [],
  hidden: [],
  loaded: false,
  error: null,
};

const listeners = new Set();

const setState = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
};

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/**
 * Fetch outfits and hidden built-in outfit IDs from the backend.
 * Outfit images are Cloudinary URLs returned by the API.
 * Outfit records and hidden IDs are stored in Supabase.
 */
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
      error,
    });

    throw error;
  }
}

/**
 * Convert backend collection outfits to the shape
 * already used by ProductCard and ProductModal.
 */
export const toProduct = (outfit) => {
  const images = Array.isArray(outfit.images)
    ? outfit.images.filter(Boolean)
    : [];

  return {
    id: outfit.id,
    name: outfit.name,
    price: outfit.price,
    sizes: outfit.sizes || [],
    description: outfit.description,
    views: images.length
      ? [0, 1, 2, 3].map((index) => images[index % images.length])
      : [],
  };
};

/**
 * Convert backend bespoke outfits to the shape
 * already used by the Bespoke page.
 */
export const toStyle = (outfit) => ({
  id: outfit.id,
  name: outfit.name,
  category: outfit.category,
  note: outfit.description,
  image: outfit.images?.[0] || "",
  position: "50% 25%",
});

/**
 * Existing outfits already included in the frontend.
 * These are not uploaded to Cloudinary through the admin.
 */
export const BUILT_IN = [
  ...PRODUCTS.map((product) => ({
    id: product.id,
    type: "collection",
    name: product.name,
    price: product.price,
    image: product.views?.[0] || "",
  })),

  ...STYLES.map((style) => ({
    id: style.id,
    type: "bespoke",
    name: style.name,
    category: style.category,
    image: style.image,
  })),
];

/**
 * Subscribe to the shared catalog state.
 * Built-in and backend outfits are combined here.
 */
export function useCatalog() {
  const catalog = useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  );

  return useMemo(() => {
    const visible = (outfit) => !catalog.hidden.includes(outfit.id);

    const uploadedProducts = catalog.outfits
      .filter((outfit) => outfit.type === "collection")
      .map(toProduct);

    const uploadedStyles = catalog.outfits
      .filter((outfit) => outfit.type === "bespoke")
      .map(toStyle);

    return {
      products: [...uploadedProducts, ...PRODUCTS].filter(visible),

      styles: [...uploadedStyles, ...STYLES].filter(visible),

      outfits: catalog.outfits,
      hidden: catalog.hidden,
      loaded: catalog.loaded,
      error: catalog.error,
    };
  }, [catalog]);
}

// Load the catalog when this module is first imported.
refreshCatalog().catch(() => {
  // The store records the error. Built-in outfits remain available.
});

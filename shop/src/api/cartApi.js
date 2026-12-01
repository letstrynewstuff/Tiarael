// import axiosClient from "./axios.js";

// export const getCartRequest = () => axiosClient.get("/cart");

// export const setItemRequest = ({ productId, variant = "", quantity }) =>
//   axiosClient.put("/cart/items", { productId, variant, quantity });

// export const mergeCartRequest = (items) =>
//   axiosClient.post("/cart/merge", { items });

// export const clearCartRequest = () => axiosClient.delete("/cart");

import axiosClient from "./axios.js";

const quiet = { silent: true };

export const getCartRequest = () => axiosClient.get("/cart", quiet);

export const setItemRequest = ({ productId, variant = "", quantity }) =>
  axiosClient.put("/cart/items", { productId, variant, quantity }, quiet);

export const mergeCartRequest = (items) =>
  axiosClient.post("/cart/merge", { items }, quiet);

export const clearCartRequest = () => axiosClient.delete("/cart", quiet);
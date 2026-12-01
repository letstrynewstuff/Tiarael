import axiosClient from "./axios.js";

export const getStatsRequest = () => axiosClient.get("/admin/stats");
export const getUsersRequest = () => axiosClient.get("/admin/users");

// Send FormData; axios sets the multipart boundary itself, so don't set Content-Type.
export const createOutfitRequest = (formData) =>
  axiosClient.post("/admin/outfits", formData, { timeout: 90000 });

export const deleteOutfitRequest = (id) =>
  axiosClient.delete(`/admin/outfits/${id}`);
export const hideBuiltInRequest = (id) =>
  axiosClient.put(`/admin/hidden/${id}`);
export const restoreBuiltInRequest = (id) =>
  axiosClient.delete(`/admin/hidden/${id}`);
export const getOrdersRequest = () => axiosClient.get("/admin/orders");
// export const updateOrderStatusRequest = (id, status) =>
//   axiosClient.patch(`/admin/orders/${id}/status`, { status });

export const updateOrderStatusRequest = (id, status) =>
  axiosClient.patch(`/admin/orders/${id}/status`, { status }, { silent: true });

export const createPostRequest = (formData) =>
  axiosClient.post("/admin/blog", formData, { timeout: 90000 });

export const deletePostRequest = (id) =>
  axiosClient.delete(`/admin/blog/${id}`);
export const getChatsRequest = () => axiosClient.get("/admin/chats");
export const getChatRequest = (id) => axiosClient.get(`/admin/chats/${id}`);
// export const replyChatRequest = (id, text) =>
//   axiosClient.post(`/admin/chats/${id}/messages`, { text });

export const replyChatRequest = (id, text) =>
  axiosClient.post(`/admin/chats/${id}/messages`, { text }, { silent: true });

export const readChatRequest = (id) =>
  axiosClient.patch(`/admin/chats/${id}/read`, null, { silent: true });
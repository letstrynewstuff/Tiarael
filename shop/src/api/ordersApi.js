import axiosClient from "./axios.js";

export const createOrderRequest = (order) => axiosClient.post("/orders", order);

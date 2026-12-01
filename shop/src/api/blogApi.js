import axiosClient from "./axios.js";

export const getPostsRequest = () => axiosClient.get("/blog");

import axiosClient from "./axios.js";

export const getOutfitsRequest = () => axiosClient.get("/outfits");

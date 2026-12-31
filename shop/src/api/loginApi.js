// import axiosClient from "./axios.js";

// export const registerRequest = ({ name, email, phone, password }) =>
//   axiosClient.post("/auth/register", { name, email, phone, password });

// export const loginRequest = ({ email, password }) =>
//   axiosClient.post("/auth/login", { email, password });

// export const logoutRequest = () => axiosClient.post("/auth/logout");

// export const logoutAllRequest = () => axiosClient.post("/auth/logout-all");

// export const meRequest = () => axiosClient.get("/auth/me");

import axiosClient from "./axios.js";

export const registerRequest = (data) =>
  axiosClient.post("/auth/register", data);
export const loginRequest = (data) => axiosClient.post("/auth/login", data);
export const adminLoginRequest = (data) =>
  axiosClient.post("/auth/admin/login", data);
export const logoutRequest = () => axiosClient.post("/auth/logout");
export const logoutAllRequest = () => axiosClient.post("/auth/logout-all");
export const meRequest = () => axiosClient.get("/auth/me");
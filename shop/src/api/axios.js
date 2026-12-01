
// // export default axiosClient;

// import axios from "axios";
// import { startLoading, stopLoading } from "../data/loadingStore.js";

// const axiosClient = axios.create({
//   baseURL: `${import.meta.env.VITE_API_URL ?? "http://localhost:5000"}/api`,
//   withCredentials: true,
//   timeout: 15000,
// });

// // Which requests show the full-screen loader:
// //   - POST / PUT / PATCH / DELETE        -> yes (unless the call passes { silent: true })
// //   - GET                                -> no  (pages show their own inline loader)
// //   - any call passing { loader: true }  -> yes (force it, even for a GET)
// axiosClient.interceptors.request.use((config) => {
//   const method = (config.method ?? "get").toLowerCase();
//   const blocking = config.silent ? false : (config.loader ?? method !== "get");
//   if (blocking) {
//     config.__blocking = true;
//     startLoading();
//   }
//   return config;
// });

// axiosClient.interceptors.response.use(
//   (res) => {
//     if (res.config.__blocking) stopLoading();
//     return res;
//   },
//   (err) => {
//     if (err.config?.__blocking) stopLoading();
//     return Promise.reject(err);
//   },
// );

// export function errorMessage(
//   err,
//   fallback = "Something went wrong. Please try again.",
// ) {
//   if (err.response) {
//     const d = err.response.data;
//     if (err.response.status === 429)
//       return (
//         d?.error ||
//         d?.message ||
//         "Too many attempts. Please wait a bit and try again."
//       );
//     return d?.error || d?.message || fallback;
//   }
//   if (err.request) return "Cannot reach the server. Check your connection.";
//   return fallback;
// }

// export default axiosClient;



// import axios from "axios";
// import { startLoading, stopLoading } from "../data/loadingStore.js";

// const API_URL = (
//   import.meta.env.VITE_API_URL ?? "http://localhost:5000"
// ).replace(/\/+$/, "");

// const axiosClient = axios.create({
//   baseURL: `${API_URL}/api`,
//   withCredentials: true,
//   timeout: 15000,
// });

// // Which requests show the full-screen loader:
// // POST / PUT / PATCH / DELETE -> yes (unless silent: true)
// // GET -> no
// // Any request passing loader: true -> yes
// axiosClient.interceptors.request.use((config) => {
//   const method = (config.method ?? "get").toLowerCase();
//   const blocking = config.silent ? false : (config.loader ?? method !== "get");

//   if (blocking) {
//     config.__blocking = true;
//     startLoading();
//   }

//   return config;
// });

// axiosClient.interceptors.response.use(
//   (res) => {
//     if (res.config.__blocking) stopLoading();
//     return res;
//   },
//   (err) => {
//     if (err.config?.__blocking) stopLoading();
//     return Promise.reject(err);
//   },
// );

// export function errorMessage(
//   err,
//   fallback = "Something went wrong. Please try again.",
// ) {
//   if (err.response) {
//     const d = err.response.data;

//     if (err.response.status === 429) {
//       return (
//         d?.error ||
//         d?.message ||
//         "Too many attempts. Please wait a bit and try again."
//       );
//     }

//     return d?.error || d?.message || fallback;
//   }

//   if (err.request) {
//     return "Cannot reach the server. Check your connection.";
//   }

//   return fallback;
// }

// export default axiosClient;




import axios from "axios";
import { startLoading, stopLoading } from "../data/loadingStore.js";

// Local development uses localhost.
// Production uses the same-origin /api proxy on Vercel.
const API_URL = import.meta.env.VITE_API_URL;

const baseURL = API_URL ? `${API_URL.replace(/\/+$/, "")}/api` : "/api";

const axiosClient = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 15000,
});

// Loading interceptor
axiosClient.interceptors.request.use((config) => {
  const method = (config.method ?? "get").toLowerCase();

  const blocking = config.silent ? false : (config.loader ?? method !== "get");

  if (blocking) {
    config.__blocking = true;
    startLoading();
  }

  return config;
});

// Response interceptor
axiosClient.interceptors.response.use(
  (res) => {
    if (res.config.__blocking) {
      stopLoading();
    }

    return res;
  },
  (err) => {
    if (err.config?.__blocking) {
      stopLoading();
    }

    return Promise.reject(err);
  },
);

export function errorMessage(
  err,
  fallback = "Something went wrong. Please try again.",
) {
  if (err.response) {
    const d = err.response.data;

    if (err.response.status === 429) {
      return (
        d?.error ||
        d?.message ||
        "Too many attempts. Please wait a bit and try again."
      );
    }

    return d?.error || d?.message || fallback;
  }

  if (err.request) {
    return "Cannot reach the server. Check your connection.";
  }

  return fallback;
}

export default axiosClient;

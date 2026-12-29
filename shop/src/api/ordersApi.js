// import axiosClient from "./axios.js";

// export const createOrderRequest = (order) => axiosClient.post("/orders", order);
import axiosClient from "./axios.js";

// order = { customer, email, phone, address, notes, items: [{ productId, size, qty }] }
// NO prices: the server looks them up.
// Response: { order, checkoutUrl }  ->  send the browser to checkoutUrl (Stripe).
export const createOrderRequest = (order) => axiosClient.post("/orders", order);

// Used by the thank-you page. Response: { paymentStatus: "paid" | "unpaid" | "failed" | "expired" }
// silent:true = don't show the full-screen loader while polling.
export const getPaymentStatusRequest = (sessionId) =>
  axiosClient.get("/stripe/session-status", {
    params: { session_id: sessionId },
    silent: true,
  });
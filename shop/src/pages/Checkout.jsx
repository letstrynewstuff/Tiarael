// import { useState } from "react";
// import { PageLoader } from "../components/BrandLoader.jsx";
// import { formatPrice } from "../data/products.js";
// import { useSession } from "../data/authStore.js";
// import { clear } from "../data/cartStore.js";
// import useCartLines from "../data/useCartLines.js";
// import { createOrderRequest } from "../api/ordersApi.js";
// import { errorMessage } from "../api/axios.js";

// // Replace with your WhatsApp number: country code + number, without "+" or spaces.
// const WHATSAPP = "447000000000";

// const css = `
// .co{max-width:1100px;margin:0 auto;padding:48px 20px 96px}
// .co__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
//   font-size:clamp(34px,9vw,56px);color:#1d2150}
// .co__empty{text-align:center;color:#6f6a66;font-size:18px}
// .co__empty a{display:inline-block;margin-top:20px}
// .co__grid{display:grid;gap:32px}
// .co__form,.co__sum{padding:24px;border-radius:14px}
// .co__form{background:#fff;border:1px solid rgba(0,0,0,.1);display:grid;gap:16px}
// .co__sum{background:var(--cream);align-self:start}
// .co__sum h2,.co__form h2{margin:0 0 16px;font-family:var(--font-serif);font-weight:500;font-size:24px}
// .co__form h2{margin:0}
// .field{display:grid;gap:6px}
// .field label{font-size:15px;font-weight:600}
// .field input,.field textarea{width:100%;padding:14px;border:1.5px solid #ddd5cf;border-radius:8px;font:inherit;
//   font-size:17px;background:#fff;color:var(--ink)}
// .field textarea{min-height:90px;resize:vertical}
// .field input:focus,.field textarea:focus{outline:none;border-color:var(--pink-dark);box-shadow:0 0 0 3px rgba(220,163,180,.3)}
// .co__item{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid rgba(0,0,0,.08);font-size:16px}
// .co__item small{display:block;color:#6f6a66}
// .co__total{display:flex;justify-content:space-between;margin-top:16px;font-size:20px;font-weight:600}
// .co__submit{padding:18px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;
//   font-size:19px;font-weight:500;cursor:pointer}
// .co__submit:disabled{opacity:.55;cursor:wait}
// .co__err{margin:0;min-height:1.4em;font-size:15px;color:#b3261e}
// .co__note{margin:0;color:#6f6a66;font-size:15px}
// .co__done{text-align:center}
// .co__done p{color:#6f6a66;font-size:18px;margin:0 0 20px}
// .co__done a{display:inline-block;margin:6px}
// @media (min-width:900px){.co__grid{grid-template-columns:7fr 5fr;gap:48px}.co__form,.co__sum{padding:32px}}
// `;

// export default function Checkout() {
//   const session = useSession();
//   const { items, total, ready } = useCartLines();

//   const [sentUrl, setSentUrl] = useState("");
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");

//   if (!ready) return <PageLoader />;

//   if (sentUrl) {
//     return (
//       <section className="co">
//         <style>{css}</style>

//         <h1 className="co__title">Order sent</h1>

//         <div className="co__done">
//           <p>
//             Thank you! Your order has been saved. If WhatsApp did not open, use
//             the button below to send us the details.
//           </p>

//           <a
//             href={sentUrl}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="btn btn--pink"
//           >
//             Open WhatsApp
//           </a>

//           <a href="#/shop" className="btn btn--pink">
//             Continue shopping
//           </a>
//         </div>
//       </section>
//     );
//   }

//   if (items.length === 0) {
//     return (
//       <section className="co">
//         <style>{css}</style>

//         <h1 className="co__title">Checkout</h1>

//         <div className="co__empty">
//           <p>Your bag is empty.</p>
//           <a href="#/shop" className="btn btn--pink">
//             Browse the collection
//           </a>
//         </div>
//       </section>
//     );
//   }

//   const onSubmit = async (e) => {
//     e.preventDefault();

//     const d = Object.fromEntries(new FormData(e.currentTarget));

//     setError("");
//     setBusy(true);

//     // Save the order on the server so it appears in the admin.
//     try {
//       await createOrderRequest({
//         customer: d.name,
//         email: d.email,
//         phone: d.phone,
//         address: d.address,
//         notes: d.notes,
//         items: items.map((i) => ({
//           name: i.product.name,
//           size: i.variant,
//           qty: i.qty,
//           price: i.product.price,
//         })),
//       });
//     } catch (err) {
//       setBusy(false);
//       setError(errorMessage(err));
//       return;
//     }

//     // Build the WhatsApp message.
//     const lines = items.map(
//       (i) =>
//         `• ${i.product.name}${i.variant ? ` (Size ${i.variant})` : ""} x${i.qty}: ${formatPrice(i.product.price * i.qty)}`,
//     );

//     const text = [
//       "New order from the website",
//       "",
//       ...lines,
//       "",
//       `Total: ${formatPrice(total)}`,
//       "",
//       `Name: ${d.name}`,
//       `Phone: ${d.phone}`,
//       `Email: ${d.email}`,
//       `Delivery address: ${d.address}`,
//       d.notes ? `Notes: ${d.notes}` : "",
//     ]
//       .filter((l, idx, arr) => l !== "" || arr[idx - 1] !== "")
//       .join("\n");

//     const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

//     window.open(url, "_blank", "noopener");

//     await clear();

//     setBusy(false);
//     setSentUrl(url);
//   };

//   return (
//     <section className="co">
//       <style>{css}</style>

//       <h1 className="co__title">Checkout</h1>

//       <div className="co__grid">
//         <form className="co__form" onSubmit={onSubmit}>
//           <h2>Your details</h2>

//           <div className="field">
//             <label htmlFor="k-name">Full name</label>
//             <input
//               id="k-name"
//               name="name"
//               autoComplete="name"
//               defaultValue={session?.name ?? ""}
//               required
//             />
//           </div>

//           <div className="field">
//             <label htmlFor="k-phone">Phone</label>
//             <input
//               id="k-phone"
//               name="phone"
//               type="tel"
//               autoComplete="tel"
//               defaultValue={session?.phone ?? ""}
//               required
//             />
//           </div>

//           <div className="field">
//             <label htmlFor="k-email">Email</label>
//             <input
//               id="k-email"
//               name="email"
//               type="email"
//               autoComplete="email"
//               defaultValue={session?.email ?? ""}
//               required
//             />
//           </div>

//           <div className="field">
//             <label htmlFor="k-address">Delivery address</label>
//             <textarea
//               id="k-address"
//               name="address"
//               autoComplete="street-address"
//               required
//             />
//           </div>

//           <div className="field">
//             <label htmlFor="k-notes">Notes (optional)</label>
//             <textarea id="k-notes" name="notes" />
//           </div>

//           <p className="co__err" role="alert">
//             {error}
//           </p>

//           <button type="submit" className="co__submit" disabled={busy}>
//             {busy ? "Saving your order…" : "Send order on WhatsApp"}
//           </button>

//           <p className="co__note">
//             We will confirm delivery and payment details with you on WhatsApp.
//           </p>
//         </form>

//         <aside className="co__sum">
//           <h2>Order summary</h2>

//           {items.map((i) => (
//             <div key={i.key} className="co__item">
//               <span>
//                 {i.product.name}
//                 <small>
//                   {i.variant ? `Size ${i.variant} · ` : ""}
//                   Qty {i.qty}
//                 </small>
//               </span>

//               <span>{formatPrice(i.product.price * i.qty)}</span>
//             </div>
//           ))}

//           <div className="co__total">
//             <span>Total</span>
//             <span>{formatPrice(total)}</span>
//           </div>

//           <p className="co__note" style={{ marginTop: 16 }}>
//             <a href="#/cart" style={{ textDecoration: "underline" }}>
//               Edit bag
//             </a>
//           </p>
//         </aside>
//       </div>
//     </section>
//   );
// }

// // pages/Checkout.jsx.

// import { useEffect, useState } from "react";
// import { PageLoader } from "../components/BrandLoader.jsx";
// import { formatPrice } from "../data/products.js";
// import { useSession } from "../data/authStore.js";
// import useCartLines from "../data/useCartLines.js";
// import { createOrderRequest } from "../api/ordersApi.js";
// import { errorMessage } from "../api/axios.js";

// // // Optional help link. Country code + number, without "+" or spaces.
// // const WHATSAPP = "447000000000";

// const css = `
// .co{max-width:1100px;margin:0 auto;padding:48px 20px 96px}
// .co__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
//   font-size:clamp(34px,9vw,56px);color:#1d2150}
// .co__empty{text-align:center;color:#6f6a66;font-size:18px}
// .co__empty a{display:inline-block;margin-top:20px}
// .co__grid{display:grid;gap:32px}
// .co__form,.co__sum{padding:24px;border-radius:14px}
// .co__form{background:#fff;border:1px solid rgba(0,0,0,.1);display:grid;gap:16px}
// .co__sum{background:var(--cream);align-self:start}
// .co__sum h2,.co__form h2{margin:0 0 16px;font-family:var(--font-serif);font-weight:500;font-size:24px}
// .co__form h2{margin:0}
// .field{display:grid;gap:6px}
// .field label{font-size:15px;font-weight:600}
// .field input,.field textarea{width:100%;padding:14px;border:1.5px solid #ddd5cf;border-radius:8px;font:inherit;
//   font-size:17px;background:#fff;color:var(--ink)}
// .field textarea{min-height:90px;resize:vertical}
// .field input:focus,.field textarea:focus{outline:none;border-color:var(--pink-dark);box-shadow:0 0 0 3px rgba(220,163,180,.3)}
// .co__item{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid rgba(0,0,0,.08);font-size:16px}
// .co__item small{display:block;color:#6f6a66}
// .co__total{display:flex;justify-content:space-between;margin-top:16px;font-size:20px;font-weight:600}
// .co__submit{padding:18px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;
//   font-size:19px;font-weight:500;cursor:pointer}
// .co__submit:disabled{opacity:.55;cursor:wait}
// .co__err{margin:0;min-height:1.4em;font-size:15px;color:#b3261e}
// .co__note{margin:0;color:#6f6a66;font-size:15px}
// .co__note a{text-decoration:underline}
// @media (min-width:900px){.co__grid{grid-template-columns:7fr 5fr;gap:48px}.co__form,.co__sum{padding:32px}}
// `;

// export default function Checkout() {
//   const session = useSession();
//   const { items, total, ready } = useCartLines();

//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");

//   // If the customer presses Back from Stripe, the browser may restore this page
//   // with the button still "busy". Reset it.
//   useEffect(() => {
//     const onShow = (e) => e.persisted && setBusy(false);
//     window.addEventListener("pageshow", onShow);
//     return () => window.removeEventListener("pageshow", onShow);
//   }, []);

//   if (!ready) return <PageLoader />;

//   if (items.length === 0) {
//     return (
//       <section className="co">
//         <style>{css}</style>

//         <h1 className="co__title">Checkout</h1>

//         <div className="co__empty">
//           <p>Your bag is empty.</p>
//           <a href="#/shop" className="btn btn--pink">
//             Browse the collection
//           </a>
//         </div>
//       </section>
//     );
//   }

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     if (busy) return;

//     const d = Object.fromEntries(new FormData(e.currentTarget));

//     setError("");
//     setBusy(true);

//     try {
//       // 1. Save the order (unpaid) and get a Stripe payment page.
//       //    Only ids, sizes and quantities are sent; the server sets the prices.
//       const { data } = await createOrderRequest({
//         customer: d.name,
//         email: d.email,
//         phone: d.phone,
//         address: d.address,
//         notes: d.notes,
//         items: items.map((i) => ({
//           productId: i.productId,
//           size: i.variant,
//           qty: i.qty,
//         })),
//       });

//       if (!data?.checkoutUrl) throw new Error("No payment page was returned.");

//       // 2. Go to Stripe. Leave `busy` on: the page is about to unload.
//       window.location.assign(data.checkoutUrl);
//     } catch (err) {
//       setBusy(false);
//       setError(errorMessage(err));
//     }
//   };

//   return (
//     <section className="co">
//       <style>{css}</style>

//       <h1 className="co__title">Checkout</h1>

//       <div className="co__grid">
//         <form className="co__form" onSubmit={onSubmit}>
//           <h2>Your details</h2>

//           <div className="field">
//             <label htmlFor="k-name">Full name</label>
//             <input
//               id="k-name"
//               name="name"
//               autoComplete="name"
//               defaultValue={session?.name ?? ""}
//               required
//             />
//           </div>

//           <div className="field">
//             <label htmlFor="k-phone">Phone</label>
//             <input
//               id="k-phone"
//               name="phone"
//               type="tel"
//               autoComplete="tel"
//               defaultValue={session?.phone ?? ""}
//               required
//             />
//           </div>

//           <div className="field">
//             <label htmlFor="k-email">Email</label>
//             <input
//               id="k-email"
//               name="email"
//               type="email"
//               autoComplete="email"
//               defaultValue={session?.email ?? ""}
//               required
//             />
//           </div>

//           <div className="field">
//             <label htmlFor="k-address">Delivery address</label>
//             <textarea
//               id="k-address"
//               name="address"
//               autoComplete="street-address"
//               required
//             />
//           </div>

//           <div className="field">
//             <label htmlFor="k-notes">Notes (optional)</label>
//             <textarea id="k-notes" name="notes" />
//           </div>

//           <p className="co__err" role="alert">
//             {error}
//           </p>

//           <button type="submit" className="co__submit" disabled={busy}>
//             {busy ? "Taking you to payment…" : `Pay ${formatPrice(total)}`}
//           </button>

//           <p className="co__note">
//             You will pay securely on Stripe. We never see your card details.
//             Questions?{" "}
//             {/* <a
//               href={`https://wa.me/${WHATSAPP}`}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               Message us on WhatsApp
//             </a> */}
//             .
//           </p>
//         </form>

//         <aside className="co__sum">
//           <h2>Order summary</h2>

//           {items.map((i) => (
//             <div key={i.key} className="co__item">
//               <span>
//                 {i.product.name}
//                 <small>
//                   {i.variant ? `Size ${i.variant} · ` : ""}
//                   Qty {i.qty}
//                 </small>
//               </span>

//               <span>{formatPrice(i.product.price * i.qty)}</span>
//             </div>
//           ))}

//           <div className="co__total">
//             <span>Total</span>
//             <span>{formatPrice(total)}</span>
//           </div>

//           <p className="co__note" style={{ marginTop: 16 }}>
//             <a href="#/cart">Edit bag</a>
//           </p>
//         </aside>
//       </div>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import { PageLoader } from "../components/BrandLoader.jsx";
import { formatPrice } from "../data/products.js";
import { useSession } from "../data/authStore.js";
import useCartLines from "../data/useCartLines.js";
import {
  createOrderRequest,
  getPaymentConfigRequest,
} from "../api/ordersApi.js";
import { errorMessage } from "../api/axios.js";

// Optional help link. Country code + number, without "+" or spaces.
const WHATSAPP = "447000000000";

const css = `
.co{max-width:1100px;margin:0 auto;padding:48px 20px 96px}
.co__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
  font-size:clamp(34px,9vw,56px);color:#1d2150}
.co__empty{text-align:center;color:#6f6a66;font-size:18px}
.co__empty a{display:inline-block;margin-top:20px}
.co__grid{display:grid;gap:32px}
.co__form,.co__sum{padding:24px;border-radius:14px}
.co__form{background:#fff;border:1px solid rgba(0,0,0,.1);display:grid;gap:16px}
.co__sum{background:var(--cream);align-self:start}
.co__sum h2,.co__form h2{margin:0 0 16px;font-family:var(--font-serif);font-weight:500;font-size:24px}
.co__form h2{margin:0}
.field{display:grid;gap:6px}
.field label{font-size:15px;font-weight:600}
.field input,.field textarea{width:100%;padding:14px;border:1.5px solid #ddd5cf;border-radius:8px;font:inherit;
  font-size:17px;background:#fff;color:var(--ink)}
.field textarea{min-height:90px;resize:vertical}
.field input:focus,.field textarea:focus{outline:none;border-color:var(--pink-dark);box-shadow:0 0 0 3px rgba(220,163,180,.3)}
.co__item{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid rgba(0,0,0,.08);font-size:16px}
.co__item small{display:block;color:#6f6a66}
.co__total{display:flex;justify-content:space-between;margin-top:16px;font-size:20px;font-weight:600}
.co__approx{margin:6px 0 0;text-align:right;color:#6f6a66;font-size:15px}
.co__submit{padding:18px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;
  font-size:19px;font-weight:500;cursor:pointer}
.co__submit:disabled{opacity:.55;cursor:wait}
.co__err{margin:0;min-height:1.4em;font-size:15px;color:#b3261e}
.co__note{margin:0;color:#6f6a66;font-size:15px}
.co__note a{text-decoration:underline}
.pay{display:grid;gap:10px;border:0;margin:0;padding:0}
.pay legend{padding:0;margin-bottom:8px;font-size:15px;font-weight:600}
.pay__opt{display:flex;gap:12px;align-items:flex-start;padding:14px;border:1.5px solid #ddd5cf;border-radius:10px;
  background:#fff;cursor:pointer;transition:border-color .2s,box-shadow .2s}
.pay__opt:has(input:checked){border-color:var(--ink);box-shadow:0 0 0 3px rgba(29,33,80,.12)}
.pay__opt input{margin-top:4px;accent-color:#1d2150}
.pay__opt strong{display:block;font-size:16px}
.pay__opt span{display:block;color:#6f6a66;font-size:14px;margin-top:2px}
@media (min-width:900px){.co__grid{grid-template-columns:7fr 5fr;gap:48px}.co__form,.co__sum{padding:32px}}
`;

// Customers in Africa see Paystack first.
const looksAfrican = () => {
  try {
    return Intl.DateTimeFormat()
      .resolvedOptions()
      .timeZone.startsWith("Africa/");
  } catch {
    return false;
  }
};

export default function Checkout() {
  const session = useSession();
  const { items, total, ready } = useCartLines();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [paystack, setPaystack] = useState(null); // { enabled, currency, rate }
  const [method, setMethod] = useState("stripe");

  // If the customer presses Back from the payment page, the browser may restore this page
  // with the button still "busy". Reset it.
  useEffect(() => {
    const onShow = (e) => e.persisted && setBusy(false);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  // Is Paystack available? If so, pre-select it for customers in Africa.
  useEffect(() => {
    getPaymentConfigRequest()
      .then(({ data }) => {
        setPaystack(data.paystack);
        if (data.paystack?.enabled && looksAfrican()) setMethod("paystack");
      })
      .catch(() => setPaystack({ enabled: false }));
  }, []);

  if (!ready) return <PageLoader />;

  if (items.length === 0) {
    return (
      <section className="co">
        <style>{css}</style>

        <h1 className="co__title">Checkout</h1>

        <div className="co__empty">
          <p>Your bag is empty.</p>
          <a href="#/shop" className="btn btn--pink">
            Browse the collection
          </a>
        </div>
      </section>
    );
  }

  const localTotal =
    paystack?.enabled && paystack.rate
      ? new Intl.NumberFormat("en", {
          style: "currency",
          currency: paystack.currency,
          maximumFractionDigits: 0,
        }).format(total * paystack.rate)
      : null;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;

    const d = Object.fromEntries(new FormData(e.currentTarget));

    setError("");
    setBusy(true);

    try {
      // Only ids, sizes and quantities are sent; the server sets the prices.
      const { data } = await createOrderRequest({
        customer: d.name,
        email: d.email,
        phone: d.phone,
        address: d.address,
        notes: d.notes,
        paymentMethod: method,
        items: items.map((i) => ({
          productId: i.productId,
          size: i.variant,
          qty: i.qty,
        })),
      });

      if (!data?.checkoutUrl) throw new Error("No payment page was returned.");

      // Remember the Paystack reference in case the redirect drops it.
      if (data.reference) {
        try {
          sessionStorage.setItem("tiarael.payref", data.reference);
        } catch {
          /* ignore */
        }
      }

      // Leave `busy` on: the page is about to unload.
      window.location.assign(data.checkoutUrl);
    } catch (err) {
      setBusy(false);
      setError(errorMessage(err));
    }
  };

  const payLabel =
    method === "paystack" && localTotal
      ? `Pay ${localTotal}`
      : `Pay ${formatPrice(total)}`;

  return (
    <section className="co">
      <style>{css}</style>

      <h1 className="co__title">Checkout</h1>

      <div className="co__grid">
        <form className="co__form" onSubmit={onSubmit}>
          <h2>Your details</h2>

          <div className="field">
            <label htmlFor="k-name">Full name</label>
            <input
              id="k-name"
              name="name"
              autoComplete="name"
              defaultValue={session?.name ?? ""}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="k-phone">Phone</label>
            <input
              id="k-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              defaultValue={session?.phone ?? ""}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="k-email">Email</label>
            <input
              id="k-email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={session?.email ?? ""}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="k-address">Delivery address</label>
            <textarea
              id="k-address"
              name="address"
              autoComplete="street-address"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="k-notes">Notes (optional)</label>
            <textarea id="k-notes" name="notes" />
          </div>

          {paystack?.enabled && (
            <fieldset className="pay">
              <legend>Payment method</legend>

              <label className="pay__opt">
                <input
                  type="radio"
                  name="method"
                  value="paystack"
                  checked={method === "paystack"}
                  onChange={() => setMethod("paystack")}
                />
                <div>
                  <strong>Paystack: {paystack.currency}</strong>
                  <span>
                    Card, bank transfer, USSD or mobile money. Best for Nigeria
                    and Africa.
                  </span>
                </div>
              </label>

              <label className="pay__opt">
                <input
                  type="radio"
                  name="method"
                  value="stripe"
                  checked={method === "stripe"}
                  onChange={() => setMethod("stripe")}
                />
                <div>
                  <strong>Card (USD)</strong>
                  <span>Visa, Mastercard and more, through Stripe.</span>
                </div>
              </label>
            </fieldset>
          )}

          <p className="co__err" role="alert">
            {error}
          </p>

          <button type="submit" className="co__submit" disabled={busy}>
            {busy ? "Taking you to payment…" : payLabel}
          </button>

          <p className="co__note">
            You will pay securely on{" "}
            {method === "paystack" ? "Paystack" : "Stripe"}. We never see your
            card details. Questions?{" "}
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us on WhatsApp
            </a>
            .
          </p>
        </form>

        <aside className="co__sum">
          <h2>Order summary</h2>

          {items.map((i) => (
            <div key={i.key} className="co__item">
              <span>
                {i.product.name}
                <small>
                  {i.variant ? `Size ${i.variant} · ` : ""}
                  Qty {i.qty}
                </small>
              </span>

              <span>{formatPrice(i.product.price * i.qty)}</span>
            </div>
          ))}

          <div className="co__total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          {method === "paystack" && localTotal && (
            <p className="co__approx">≈ {localTotal} charged by Paystack</p>
          )}

          <p className="co__note" style={{ marginTop: 16 }}>
            <a href="#/cart">Edit bag</a>
          </p>
        </aside>
      </div>
    </section>
  );
}
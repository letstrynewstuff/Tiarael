
// import { useState } from "react";
// import { formatPrice } from "../data/products.js";
// import { useSession } from "../data/authStore.js";
// import { clear } from "../data/cartStore.js";
// import useCartLines from "../data/useCartLines.js";
// import { createOrderRequest } from "../api/ordersApi.js";
// import { errorMessage } from "../api/axios.js";

// // PLACEHOLDER: replace with your WhatsApp number (country code + number, no "+" or spaces).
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

//   if (!ready) return null;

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

//     // 1. Save the order on the server so it shows in the admin.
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

//     // 2. Build the WhatsApp message.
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

//     // Some browsers block pop-ups opened after an async call, so the
//     // "Open WhatsApp" button on the next screen is the fallback.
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
//                   {i.variant ? `Size ${i.variant} · ` : ""}Qty {i.qty}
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





import { useState } from "react";
import { PageLoader } from "../components/BrandLoader.jsx";
import { formatPrice } from "../data/products.js";
import { useSession } from "../data/authStore.js";
import { clear } from "../data/cartStore.js";
import useCartLines from "../data/useCartLines.js";
import { createOrderRequest } from "../api/ordersApi.js";
import { errorMessage } from "../api/axios.js";

// Replace with your WhatsApp number: country code + number, without "+" or spaces.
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
.co__submit{padding:18px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;
  font-size:19px;font-weight:500;cursor:pointer}
.co__submit:disabled{opacity:.55;cursor:wait}
.co__err{margin:0;min-height:1.4em;font-size:15px;color:#b3261e}
.co__note{margin:0;color:#6f6a66;font-size:15px}
.co__done{text-align:center}
.co__done p{color:#6f6a66;font-size:18px;margin:0 0 20px}
.co__done a{display:inline-block;margin:6px}
@media (min-width:900px){.co__grid{grid-template-columns:7fr 5fr;gap:48px}.co__form,.co__sum{padding:32px}}
`;

export default function Checkout() {
  const session = useSession();
  const { items, total, ready } = useCartLines();

  const [sentUrl, setSentUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!ready) return <PageLoader />;

  if (sentUrl) {
    return (
      <section className="co">
        <style>{css}</style>

        <h1 className="co__title">Order sent</h1>

        <div className="co__done">
          <p>
            Thank you! Your order has been saved. If WhatsApp did not open, use
            the button below to send us the details.
          </p>

          <a
            href={sentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--pink"
          >
            Open WhatsApp
          </a>

          <a href="#/shop" className="btn btn--pink">
            Continue shopping
          </a>
        </div>
      </section>
    );
  }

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

  const onSubmit = async (e) => {
    e.preventDefault();

    const d = Object.fromEntries(new FormData(e.currentTarget));

    setError("");
    setBusy(true);

    // Save the order on the server so it appears in the admin.
    try {
      await createOrderRequest({
        customer: d.name,
        email: d.email,
        phone: d.phone,
        address: d.address,
        notes: d.notes,
        items: items.map((i) => ({
          name: i.product.name,
          size: i.variant,
          qty: i.qty,
          price: i.product.price,
        })),
      });
    } catch (err) {
      setBusy(false);
      setError(errorMessage(err));
      return;
    }

    // Build the WhatsApp message.
    const lines = items.map(
      (i) =>
        `• ${i.product.name}${i.variant ? ` (Size ${i.variant})` : ""} x${i.qty}: ${formatPrice(i.product.price * i.qty)}`,
    );

    const text = [
      "New order from the website",
      "",
      ...lines,
      "",
      `Total: ${formatPrice(total)}`,
      "",
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      `Email: ${d.email}`,
      `Delivery address: ${d.address}`,
      d.notes ? `Notes: ${d.notes}` : "",
    ]
      .filter((l, idx, arr) => l !== "" || arr[idx - 1] !== "")
      .join("\n");

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank", "noopener");

    await clear();

    setBusy(false);
    setSentUrl(url);
  };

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

          <p className="co__err" role="alert">
            {error}
          </p>

          <button type="submit" className="co__submit" disabled={busy}>
            {busy ? "Saving your order…" : "Send order on WhatsApp"}
          </button>

          <p className="co__note">
            We will confirm delivery and payment details with you on WhatsApp.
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

          <p className="co__note" style={{ marginTop: 16 }}>
            <a href="#/cart" style={{ textDecoration: "underline" }}>
              Edit bag
            </a>
          </p>
        </aside>
      </div>
    </section>
  );
}

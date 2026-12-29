// import { useEffect, useState } from "react";
// import { getPaymentStatusRequest } from "../api/ordersApi.js";
// import { clear } from "../data/cartStore.js";

// const css = `
// .co{max-width:1100px;margin:0 auto;padding:48px 20px 96px}
// .co__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
//   font-size:clamp(34px,9vw,56px);color:#1d2150}
// .co__done{text-align:center}
// .co__done p{color:#6f6a66;font-size:18px;margin:0 auto 20px;max-width:520px}
// .co__done a{display:inline-block;margin:6px}
// `;

// // Stripe sends the customer back to  #/checkout/success?session_id=cs_...
// function readSessionId() {
//   const query = window.location.hash.split("?")[1] ?? "";
//   return new URLSearchParams(query).get("session_id");
// }

// const TRIES = 10; // check every 2 seconds for about 20 seconds
// const WAIT_MS = 2000;

// const COPY = {
//   checking: ["Confirming payment", "Just a moment..."],
//   paid: [
//     "Thank you!",
//     "Your payment went through. We will email your receipt and contact you about delivery.",
//   ],
//   slow: [
//     "Payment received",
//     "We are still confirming it. You do not need to pay again. Check your email shortly, or contact us if you hear nothing.",
//   ],
//   problem: [
//     "We could not confirm this payment",
//     "Your bag has been kept. Please try again, or contact us if you think you were charged.",
//   ],
// };

// export default function CheckoutSuccess() {
//   const [state, setState] = useState(() =>
//     readSessionId() ? "checking" : "problem",
//   );

//   useEffect(() => {
//     const id = readSessionId();
//     if (!id) {
//       return;
//     }

//     let cancelled = false;

//     (async () => {
//       for (let i = 0; i < TRIES && !cancelled; i++) {
//         const status = await getPaymentStatusRequest(id)
//           .then((r) => r.data?.paymentStatus ?? null)
//           .catch(() => null);
//         if (cancelled) return;

//         if (status === "paid") {
//           setState("paid");
//           clear(); // empty the bag now that it has been paid for
//           return;
//         }
//         if (status === "failed" || status === "expired") {
//           setState("problem");
//           return;
//         }
//         await new Promise((r) => setTimeout(r, WAIT_MS));
//       }
//       if (cancelled) return;

//       // Stripe only redirects here after the customer completed checkout, so the
//       // payment is just waiting on the webhook. Empty the bag anyway.
//       setState("slow");
//       clear();
//     })();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const [title, text] = COPY[state];

//   return (
//     <section className="co">
//       <style>{css}</style>
//       <h1 className="co__title">{title}</h1>
//       <div className="co__done">
//         <p>{text}</p>
//         <a href="#/shop" className="btn btn--pink">
//           Continue shopping
//         </a>
//         {state === "problem" && (
//           <a href="#/cart" className="btn btn--pink">
//             Back to bag
//           </a>
//         )}
//       </div>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import { getPaymentStatusRequest } from "../api/ordersApi.js";
import { clear } from "../data/cartStore.js";

const css = `
.co{max-width:1100px;margin:0 auto;padding:48px 20px 96px}
.co__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
  font-size:clamp(34px,9vw,56px);color:#1d2150}
.co__done{text-align:center}
.co__done p{color:#6f6a66;font-size:18px;margin:0 auto 20px;max-width:520px}
.co__done a{display:inline-block;margin:6px}
`;

// Stripe sends the customer back to  #/checkout/success?session_id=cs_...
function readSessionId() {
  const query = window.location.hash.split("?")[1] ?? "";
  return new URLSearchParams(query).get("session_id");
}

const TRIES = 10; // check every 2 seconds for about 20 seconds
const WAIT_MS = 2000;

const COPY = {
  checking: ["Confirming payment", "Just a moment..."],
  paid: [
    "Thank you for your purchase!",
    "Your order is on its way. We'll be in touch shortly to arrange your pick-up date.",
  ],
  slow: [
    "Thank you for your purchase!",
    "Your payment was received and we're finalising your order. You don't need to pay again. We'll be in touch shortly to arrange your pick-up date.",
  ],
  problem: [
    "We could not confirm this payment",
    "Your bag has been kept. Please try again, or contact us if you think you were charged.",
  ],
};

export default function CheckoutSuccess() {
  const [state, setState] = useState(() =>
    readSessionId() ? "checking" : "problem",
  );

  useEffect(() => {
    const id = readSessionId();
    if (!id) {
      return;
    }

    let cancelled = false;

    (async () => {
      for (let i = 0; i < TRIES && !cancelled; i++) {
        const status = await getPaymentStatusRequest(id)
          .then((r) => r.data?.paymentStatus ?? null)
          .catch(() => null);
        if (cancelled) return;

        if (status === "paid") {
          setState("paid");
          clear(); // empty the bag now that it has been paid for
          return;
        }
        if (status === "failed" || status === "expired") {
          setState("problem");
          return;
        }
        await new Promise((r) => setTimeout(r, WAIT_MS));
      }
      if (cancelled) return;

      // Stripe only redirects here after the customer completed checkout, so the
      // payment is just waiting on the webhook. Empty the bag anyway.
      setState("slow");
      clear();
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const [title, text] = COPY[state];

  return (
    <section className="co">
      <style>{css}</style>
      <h1 className="co__title">{title}</h1>
      <div className="co__done">
        <p>{text}</p>
        <a href="#/shop" className="btn btn--pink">
          Continue shopping
        </a>
        {state === "problem" && (
          <a href="#/cart" className="btn btn--pink">
            Back to bag
          </a>
        )}
      </div>
    </section>
  );
}
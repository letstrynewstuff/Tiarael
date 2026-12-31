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
//     "Thank you for your purchase!",
//     "Your order is on its way. We'll be in touch shortly to arrange your pick-up date.",
//   ],
//   slow: [
//     "Thank you for your purchase!",
//     "Your payment was received and we're finalising your order. You don't need to pay again. We'll be in touch shortly to arrange your pick-up date.",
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
import { clear } from "../data/cartStore.js";
import BrandLoader from "../components/BrandLoader.jsx";
import {
  getPaymentStatusRequest,
  getPaystackStatusRequest,
} from "../api/ordersApi.js";

const REF_KEY = "tiarael.payref";

function readIds() {
  const hash = window.location.hash;
  const stripeId = hash.match(/session_id=([^&]+)/)?.[1] ?? null;

  // The Paystack reference may arrive in the link, or from the saved copy.
  let payRef = hash.match(/TIA-[A-Za-z0-9]+/)?.[0] ?? null;
  if (!payRef) {
    try {
      payRef = sessionStorage.getItem(REF_KEY);
    } catch {
      /* ignore */
    }
  }
  return { stripeId, payRef: stripeId ? null : payRef };
}

export default function CheckoutSuccess() {
  const [status, setStatus] = useState(() => {
    const { stripeId, payRef } = readIds();
    return stripeId || payRef ? "checking" : "unknown";
  });

  useEffect(() => {
    const { stripeId, payRef } = readIds();
    if (!stripeId && !payRef) {
      return;
    }

    let stopped = false;
    let tries = 0;

    const check = async () => {
      tries += 1;
      try {
        const { data } = stripeId
          ? await getPaymentStatusRequest(stripeId)
          : await getPaystackStatusRequest(payRef);
        if (stopped) return;

        if (data.paymentStatus === "paid") {
          setStatus("paid");
          clear();
          try {
            sessionStorage.removeItem(REF_KEY);
          } catch {
            /* ignore */
          }
          return;
        }
        if (
          data.paymentStatus === "failed" ||
          data.paymentStatus === "expired"
        ) {
          setStatus("failed");
          return;
        }
      } catch {
        /* try again */
      }
      if (tries >= 10) setStatus("pending");
      else setTimeout(check, 2000);
    };

    check();
    return () => {
      stopped = true;
    };
  }, []);

  const body = {
    checking: (
      <>
        <BrandLoader
          layout="inline"
          size="md"
          label="Confirming your payment"
        />
        <p className="page-header__title" style={{ fontSize: 28 }}>
          Confirming your payment…
        </p>
      </>
    ),
    paid: (
      <>
        <p className="page-header__eyebrow">Payment received</p>
        <h1 className="page-header__title">Thank you for your order</h1>
        <p
          style={{
            maxWidth: 480,
            margin: "0 auto 24px",
            color: "#6f6a66",
            fontSize: 18,
            lineHeight: 1.6,
          }}
        >
          We have your order and will be in touch about delivery.
        </p>
        <a href="#/shop" className="btn btn--pink">
          Continue shopping
        </a>
      </>
    ),
    failed: (
      <>
        <p className="page-header__eyebrow">Payment not completed</p>
        <h1 className="page-header__title">That payment didn't go through</h1>
        <p
          style={{
            maxWidth: 480,
            margin: "0 auto 24px",
            color: "#6f6a66",
            fontSize: 18,
          }}
        >
          You have not been charged. Your bag is still saved, so you can try
          again.
        </p>
        <a href="#/checkout" className="btn btn--pink">
          Try again
        </a>
      </>
    ),
    pending: (
      <>
        <p className="page-header__eyebrow">Still confirming</p>
        <h1 className="page-header__title">We are waiting for your bank</h1>
        <p
          style={{
            maxWidth: 480,
            margin: "0 auto 24px",
            color: "#6f6a66",
            fontSize: 18,
            lineHeight: 1.6,
          }}
        >
          Some transfers take a few minutes. If you paid, your order will be
          confirmed automatically. Please do not pay twice.
        </p>
        <a href="#/shop" className="btn btn--pink">
          Continue shopping
        </a>
      </>
    ),
    unknown: (
      <>
        <h1 className="page-header__title">Thank you</h1>
        <a href="#/shop" className="btn btn--pink">
          Continue shopping
        </a>
      </>
    ),
  }[status];

  return <section className="page page--center">{body}</section>;
}

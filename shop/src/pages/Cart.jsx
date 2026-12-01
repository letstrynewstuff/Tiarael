

// import { formatPrice } from "../data/products.js";
// import { setQty, remove } from "../data/cartStore.js";
// import useCartLines from "../data/useCartLines.js";

// const css = `
// .cart{max-width:1000px;margin:0 auto;padding:48px 20px 96px}
// .cart__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
//   font-size:clamp(34px,9vw,56px);color:#1d2150}
// .cart__empty{text-align:center;color:#6f6a66;font-size:18px}
// .cart__empty a{display:inline-block;margin-top:20px}
// .cart__list{display:grid;gap:20px;margin-bottom:32px}
// .ci{display:grid;grid-template-columns:96px 1fr;gap:16px;padding-bottom:20px;border-bottom:1px solid rgba(0,0,0,.1)}
// .ci__img{width:96px;aspect-ratio:3/4;border-radius:10px;object-fit:cover;object-position:50% 25%;background:#eee}
// .ci__name{margin:0 0 4px;font-size:20px;font-weight:600}
// .ci__meta{margin:0 0 12px;color:#6f6a66;font-size:16px}
// .ci__row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
// .qty{display:inline-flex;align-items:center;border:1.5px solid #d0c9c3;border-radius:999px}
// .qty button{width:40px;height:40px;border:0;background:none;font-size:20px;cursor:pointer}
// .qty span{min-width:28px;text-align:center;font-size:17px}
// .ci__price{font-size:18px;font-weight:600}
// .ci__remove{border:0;background:none;padding:0;color:#6f6a66;text-decoration:underline;font:inherit;
//   font-size:15px;cursor:pointer}
// .cart__sum{padding:24px;border-radius:14px;background:var(--cream)}
// .cart__line{display:flex;justify-content:space-between;font-size:20px;font-weight:600;margin-bottom:6px}
// .cart__note{margin:0 0 20px;color:#6f6a66;font-size:15px}
// .cart__go{display:block;padding:18px;border-radius:999px;background:var(--ink);color:#fff;text-align:center;
//   font-size:19px;font-weight:500}
// .cart__more{display:block;margin-top:14px;text-align:center;color:#6f6a66;text-decoration:underline}
// `;

// export default function Cart() {
//   const { items, total, ready } = useCartLines();

//   if (!ready) return null;

//   return (
//     <section className="cart">
//       <style>{css}</style>
//       <h1 className="cart__title">Your Bag</h1>

//       {items.length === 0 ? (
//         <div className="cart__empty">
//           <p>Your bag is empty.</p>
//           <a href="#/shop" className="btn btn--pink">
//             Browse the collection
//           </a>
//         </div>
//       ) : (
//         <>
//           <div className="cart__list">
//             {items.map((i) => (
//               <article key={i.key} className="ci">
//                 <img
//                   className="ci__img"
//                   src={i.product.views[0]}
//                   alt={i.product.name}
//                 />
//                 <div>
//                   <h2 className="ci__name">{i.product.name}</h2>
//                   {i.variant && <p className="ci__meta">Size {i.variant}</p>}
//                   <div className="ci__row">
//                     <div className="qty">
//                       <button
//                         type="button"
//                         aria-label="Decrease quantity"
//                         onClick={() =>
//                           setQty(i.productId, i.variant, i.qty - 1)
//                         }
//                       >
//                         −
//                       </button>
//                       <span aria-live="polite">{i.qty}</span>
//                       <button
//                         type="button"
//                         aria-label="Increase quantity"
//                         onClick={() =>
//                           setQty(i.productId, i.variant, i.qty + 1)
//                         }
//                       >
//                         +
//                       </button>
//                     </div>
//                     <span className="ci__price">
//                       {formatPrice(i.product.price * i.qty)}
//                     </span>
//                   </div>
//                   <button
//                     type="button"
//                     className="ci__remove"
//                     onClick={() => remove(i.productId, i.variant)}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </article>
//             ))}
//           </div>

//           <div className="cart__sum">
//             <div className="cart__line">
//               <span>Subtotal</span>
//               <span>{formatPrice(total)}</span>
//             </div>
//             <p className="cart__note">Delivery is arranged at checkout.</p>
//             <a href="#/checkout" className="cart__go">
//               Checkout
//             </a>
//             <a href="#/shop" className="cart__more">
//               Continue shopping
//             </a>
//           </div>
//         </>
//       )}
//     </section>
//   );
// }



import { PageLoader } from "../components/BrandLoader.jsx";
import { formatPrice } from "../data/products.js";
import { setQty, remove } from "../data/cartStore.js";
import useCartLines from "../data/useCartLines.js";

const css = `
.cart{max-width:1000px;margin:0 auto;padding:48px 20px 96px}
.cart__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
  font-size:clamp(34px,9vw,56px);color:#1d2150}
.cart__empty{text-align:center;color:#6f6a66;font-size:18px}
.cart__empty a{display:inline-block;margin-top:20px}
.cart__list{display:grid;gap:20px;margin-bottom:32px}
.ci{display:grid;grid-template-columns:96px 1fr;gap:16px;padding-bottom:20px;border-bottom:1px solid rgba(0,0,0,.1)}
.ci__img{width:96px;aspect-ratio:3/4;border-radius:10px;object-fit:cover;object-position:50% 25%;background:#eee}
.ci__name{margin:0 0 4px;font-size:20px;font-weight:600}
.ci__meta{margin:0 0 12px;color:#6f6a66;font-size:16px}
.ci__row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.qty{display:inline-flex;align-items:center;border:1.5px solid #d0c9c3;border-radius:999px}
.qty button{width:40px;height:40px;border:0;background:none;font-size:20px;cursor:pointer}
.qty span{min-width:28px;text-align:center;font-size:17px}
.ci__price{font-size:18px;font-weight:600}
.ci__remove{border:0;background:none;padding:0;color:#6f6a66;text-decoration:underline;font:inherit;
  font-size:15px;cursor:pointer}
.cart__sum{padding:24px;border-radius:14px;background:var(--cream)}
.cart__line{display:flex;justify-content:space-between;font-size:20px;font-weight:600;margin-bottom:6px}
.cart__note{margin:0 0 20px;color:#6f6a66;font-size:15px}
.cart__go{display:block;padding:18px;border-radius:999px;background:var(--ink);color:#fff;text-align:center;
  font-size:19px;font-weight:500}
.cart__more{display:block;margin-top:14px;text-align:center;color:#6f6a66;text-decoration:underline}
`;

export default function Cart() {
  const { items, total, ready } = useCartLines();

  if (!ready) return <PageLoader />;

  return (
    <section className="cart">
      <style>{css}</style>

      <h1 className="cart__title">Your Bag</h1>

      {items.length === 0 ? (
        <div className="cart__empty">
          <p>Your bag is empty.</p>
          <a href="#/shop" className="btn btn--pink">
            Browse the collection
          </a>
        </div>
      ) : (
        <>
          <div className="cart__list">
            {items.map((i) => (
              <article key={i.key} className="ci">
                <img
                  className="ci__img"
                  src={i.product.views[0]}
                  alt={i.product.name}
                />

                <div>
                  <h2 className="ci__name">{i.product.name}</h2>

                  {i.variant && <p className="ci__meta">Size {i.variant}</p>}

                  <div className="ci__row">
                    <div className="qty">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          setQty(i.productId, i.variant, i.qty - 1)
                        }
                      >
                        −
                      </button>

                      <span aria-live="polite">{i.qty}</span>

                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          setQty(i.productId, i.variant, i.qty + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <span className="ci__price">
                      {formatPrice(i.product.price * i.qty)}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="ci__remove"
                    onClick={() => remove(i.productId, i.variant)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="cart__sum">
            <div className="cart__line">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>

            <p className="cart__note">Delivery is arranged at checkout.</p>

            <a href="#/checkout" className="cart__go">
              Checkout
            </a>

            <a href="#/shop" className="cart__more">
              Continue shopping
            </a>
          </div>
        </>
      )}
    </section>
  );
}

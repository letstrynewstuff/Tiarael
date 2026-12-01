

// import { useState } from "react";
// import ProductCard from "../components/ProductCard.jsx";
// import ProductModal from "../components/ProductModal.jsx";
// import { useCatalog } from "../data/catalogStore.js"; 
// import { add } from "../data/cartStore.js";

// const css = `
// .cat{max-width:1280px;margin:0 auto;padding:48px 24px 96px}
// .cat__title{margin:0 0 56px;text-align:center;font-family:var(--font-serif);font-weight:400;
//   font-size:clamp(34px,9vw,56px);line-height:1.2;color:#1d2150}
// .cat__grid{display:grid;grid-template-columns:repeat(2,1fr);gap:48px 20px}
// .cat__empty{grid-column:1/-1;text-align:center;color:#6f6a66;font-size:18px}
// .cat-card__media{display:block;width:100%;padding:0;border:0;cursor:pointer;border-radius:14px;overflow:hidden;
//   background:#eee;aspect-ratio:3/4}
// .cat-card__media img{width:100%;height:100%;object-fit:cover;object-position:50% 25%;transition:transform .5s ease}
// .cat-card:hover .cat-card__media img{transform:scale(1.04)}
// .cat-card__name{margin:18px 0 6px;font-size:clamp(18px,5vw,24px);font-weight:600;color:var(--ink)}
// .cat-card__price{margin:0 0 18px;font-size:clamp(17px,4.6vw,20px);color:#6f6a66}
// .cat-card__btn{display:block;width:100%;padding:14px 12px;text-align:center;border:2px solid var(--pink);
//   border-radius:6px;background:transparent;color:var(--pink);font:inherit;font-size:clamp(16px,4.4vw,20px);
//   cursor:pointer;transition:background .2s,color .2s}
// .cat-card__btn:hover{background:var(--pink);color:#fff}
// @media (min-width:900px){
//   .cat{padding:72px 40px 120px}
//   .cat__title{margin-bottom:72px}
//   .cat__grid{grid-template-columns:repeat(3,1fr);gap:64px 32px}
// }
// @media (min-width:1200px){.cat__grid{grid-template-columns:repeat(4,1fr)}}
// @media (prefers-reduced-motion:reduce){.cat-card__media img{transition:none}}
// `;

// export default function Shop() {
//   const [active, setActive] = useState(null);
//   // Built-in outfits plus anything added in the admin (minus anything deleted there).
//   const { products } = useCatalog();

//   return (
//     <section className="cat">
//       <style>{css}</style>
//       <h1 className="cat__title">Category: Collections</h1>

//       <div className="cat__grid">
//         {products.map((p) => (
//           <ProductCard key={p.id} product={p} onOpen={() => setActive(p)} />
//         ))}
//         {products.length === 0 && (
//           <p className="cat__empty">
//             No outfits to show right now. Please check back soon.
//           </p>
//         )}
//       </div>

//       {active && (
//         <ProductModal
//           product={active}
//           onAdd={(product, size) => add(product.id, size, 1)}
//           onClose={() => setActive(null)}
//         />
//       )}
//     </section>
//   );
// }



// import { useEffect, useState } from "react";
// import ProductCard from "../components/ProductCard.jsx";
// import ProductModal from "../components/ProductModal.jsx";
// import { useCatalog, refreshCatalog } from "../data/catalogStore.js";
// import { add } from "../data/cartStore.js";

// const css = `
// .cat{max-width:1280px;margin:0 auto;padding:48px 24px 96px}
// .cat__title{margin:0 0 56px;text-align:center;font-family:var(--font-serif);font-weight:400;
//   font-size:clamp(34px,9vw,56px);line-height:1.2;color:#1d2150}
// .cat__grid{display:grid;grid-template-columns:repeat(2,1fr);gap:48px 20px}
// .cat__empty{grid-column:1/-1;text-align:center;color:#6f6a66;font-size:18px}
// .cat-card__media{display:block;width:100%;padding:0;border:0;cursor:pointer;border-radius:14px;overflow:hidden;
//   background:#eee;aspect-ratio:3/4}
// .cat-card__media img{width:100%;height:100%;object-fit:cover;object-position:50% 25%;transition:transform .5s ease}
// .cat-card:hover .cat-card__media img{transform:scale(1.04)}
// .cat-card__name{margin:18px 0 6px;font-size:clamp(18px,5vw,24px);font-weight:600;color:var(--ink)}
// .cat-card__price{margin:0 0 18px;font-size:clamp(17px,4.6vw,20px);color:#6f6a66}
// .cat-card__btn{display:block;width:100%;padding:14px 12px;text-align:center;border:2px solid var(--pink);
//   border-radius:6px;background:transparent;color:var(--pink);font:inherit;font-size:clamp(16px,4.4vw,20px);
//   cursor:pointer;transition:background .2s,color .2s}
// .cat-card__btn:hover{background:var(--pink);color:#fff}
// @media (min-width:900px){
//   .cat{padding:72px 40px 120px}
//   .cat__title{margin-bottom:72px}
//   .cat__grid{grid-template-columns:repeat(3,1fr);gap:64px 32px}
// }
// @media (min-width:1200px){.cat__grid{grid-template-columns:repeat(4,1fr)}}
// @media (prefers-reduced-motion:reduce){.cat-card__media img{transition:none}}
// `;

// export default function Shop() {
//   const [active, setActive] = useState(null);
//   const { products, loaded, error } = useCatalog();

//   useEffect(() => {
//     refreshCatalog().catch((err) => {
//       console.error("Failed to refresh shop catalogue:", err);
//     });
//   }, []);

//   return (
//     <section className="cat">
//       <style>{css}</style>

//       <h1 className="cat__title">Category: Collections</h1>

//       {!loaded && <p className="cat__empty">Loading collections...</p>}

//       {error && loaded && (
//         <p className="cat__empty" role="alert">
//           Unable to refresh collections. Please try again later.
//         </p>
//       )}

//       <div className="cat__grid">
//         {products.map((product) => (
//           <ProductCard
//             key={product.id}
//             product={product}
//             onOpen={() => setActive(product)}
//           />
//         ))}

//         {loaded && products.length === 0 && (
//           <p className="cat__empty">
//             No outfits to show right now. Please check back soon.
//           </p>
//         )}
//       </div>

//       {active && (
//         <ProductModal
//           product={active}
//           onAdd={(product, size) => add(product.id, size, 1)}
//           onClose={() => setActive(null)}
//         />
//       )}
//     </section>
//   );
// }



import { useEffect, useState } from "react";
import BrandLoader from "../components/BrandLoader.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductModal from "../components/ProductModal.jsx";
import { useCatalog, refreshCatalog } from "../data/catalogStore.js";
import { add } from "../data/cartStore.js";

const css = `
.cat{max-width:1280px;margin:0 auto;padding:48px 24px 96px}
.cat__title{margin:0 0 56px;text-align:center;font-family:var(--font-serif);font-weight:400;
  font-size:clamp(34px,9vw,56px);line-height:1.2;color:#1d2150}
.cat__grid{display:grid;grid-template-columns:repeat(2,1fr);gap:48px 20px}
.cat__empty{grid-column:1/-1;text-align:center;color:#6f6a66;font-size:18px}
.cat-card__media{display:block;width:100%;padding:0;border:0;cursor:pointer;border-radius:14px;overflow:hidden;
  background:#eee;aspect-ratio:3/4}
.cat-card__media img{width:100%;height:100%;object-fit:cover;object-position:50% 25%;transition:transform .5s ease}
.cat-card:hover .cat-card__media img{transform:scale(1.04)}
.cat-card__name{margin:18px 0 6px;font-size:clamp(18px,5vw,24px);font-weight:600;color:var(--ink)}
.cat-card__price{margin:0 0 18px;font-size:clamp(17px,4.6vw,20px);color:#6f6a66}
.cat-card__btn{display:block;width:100%;padding:14px 12px;text-align:center;border:2px solid var(--pink);
  border-radius:6px;background:transparent;color:var(--pink);font:inherit;font-size:clamp(16px,4.4vw,20px);
  cursor:pointer;transition:background .2s,color .2s}
.cat-card__btn:hover{background:var(--pink);color:#fff}
@media (min-width:900px){
  .cat{padding:72px 40px 120px}
  .cat__title{margin-bottom:72px}
  .cat__grid{grid-template-columns:repeat(3,1fr);gap:64px 32px}
}
@media (min-width:1200px){.cat__grid{grid-template-columns:repeat(4,1fr)}}
@media (prefers-reduced-motion:reduce){.cat-card__media img{transition:none}}
`;

export default function Shop() {
  const [active, setActive] = useState(null);
  const { products, loaded } = useCatalog();

  useEffect(() => {
    refreshCatalog().catch((err) => {
      console.error("Failed to refresh shop catalogue:", err);
    });
  }, []);

  return (
    <section className="cat">
      <style>{css}</style>

      <h1 className="cat__title">Category: Collections</h1>

      {!loaded && (
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <BrandLoader layout="inline" size="sm" />
        </div>
      )}

      <div className="cat__grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onOpen={() => setActive(product)}
          />
        ))}

        {loaded && products.length === 0 && (
          <p className="cat__empty">
            No outfits to show right now. Please check back soon.
          </p>
        )}
      </div>

      {active && (
        <ProductModal
          product={active}
          onAdd={(product, size) => add(product.id, size, 1)}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
}



// import { useState } from "react";
// import StyleCard from "../components/StyleCard.jsx";
// import { CATEGORIES } from "../data/bespoke.js";
// import { useCatalog } from "../data/catalogStore.js"; 

// const css = `
// .cat{max-width:1280px;margin:0 auto;padding:48px 24px 96px}
// .cat__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
//   font-size:clamp(34px,9vw,56px);line-height:1.2;color:#1d2150}
// .cat__chips{margin-bottom:48px;justify-content:center}
// .cat__grid{display:grid;grid-template-columns:repeat(2,1fr);gap:48px 20px}
// .cat__empty{grid-column:1/-1;text-align:center;color:#6f6a66;font-size:18px}
// .cat-card__media{display:block;border-radius:14px;overflow:hidden;background:#eee;aspect-ratio:3/4}
// .cat-card__media img{width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
// .cat-card:hover .cat-card__media img{transform:scale(1.04)}
// .cat-card__name{margin:18px 0 20px;font-size:clamp(18px,5vw,24px);font-weight:600;color:var(--ink)}
// .cat-card__btn{display:block;width:100%;padding:14px 12px;text-align:center;border:2px solid var(--pink);
//   border-radius:6px;color:var(--pink);font-size:clamp(16px,4.4vw,20px);transition:background .2s,color .2s}
// .cat-card__btn:hover{background:var(--pink);color:#fff}
// .cat__cta{margin-top:96px;text-align:center}
// .cat__cta h2{margin:0 0 12px;font-family:var(--font-serif);font-weight:400;font-size:clamp(28px,7vw,40px)}
// .cat__cta p{margin:0 0 28px;color:#6f6a66;font-size:18px}
// @media (min-width:900px){
//   .cat{padding:72px 40px 120px}
//   .cat__grid{grid-template-columns:repeat(3,1fr);gap:64px 32px}
// }
// @media (min-width:1200px){.cat__grid{grid-template-columns:repeat(4,1fr)}}
// @media (prefers-reduced-motion:reduce){.cat-card__media img{transition:none}}
// `;

// export default function Bespoke() {
//   const [cat, setCat] = useState("All");
//   // Built-in styles plus anything added in the admin (minus anything deleted there).
//   const { styles } = useCatalog();
//   const shown =
//     cat === "All" ? styles : styles.filter((s) => s.category === cat);

//   return (
//     <section className="cat">
//       <style>{css}</style>
//       <h1 className="cat__title">Category: Bespoke</h1>

//       <div
//         className="chips cat__chips"
//         role="tablist"
//         aria-label="Filter styles"
//       >
//         {CATEGORIES.map((c) => (
//           <button
//             key={c}
//             type="button"
//             role="tab"
//             aria-selected={cat === c}
//             className={`chip${cat === c ? " is-active" : ""}`}
//             onClick={() => setCat(c)}
//           >
//             {c}
//           </button>
//         ))}
//       </div>

//       <div className="cat__grid">
//         {shown.map((s) => (
//           <StyleCard key={s.id} style={s} />
//         ))}
//         {shown.length === 0 && (
//           <p className="cat__empty">No styles in this category yet.</p>
//         )}
//       </div>

//       <div className="cat__cta">
//         <h2>Don't see your dream piece?</h2>
//         <p>Tell us what you have in mind and we will sketch it with you.</p>
//         <a href="#/contact" className="btn btn--pink">
//           Start a custom order
//         </a>
//       </div>
//     </section>
//   );
// }



import { useEffect, useState } from "react";
import StyleCard from "../components/StyleCard.jsx";
import { CATEGORIES } from "../data/bespoke.js";
import { useCatalog, refreshCatalog } from "../data/catalogStore.js";

const css = `
.cat{max-width:1280px;margin:0 auto;padding:48px 24px 96px}
.cat__title{margin:0 0 40px;text-align:center;font-family:var(--font-serif);font-weight:400;
  font-size:clamp(34px,9vw,56px);line-height:1.2;color:#1d2150}
.cat__chips{margin-bottom:48px;justify-content:center}
.cat__grid{display:grid;grid-template-columns:repeat(2,1fr);gap:48px 20px}
.cat__empty{grid-column:1/-1;text-align:center;color:#6f6a66;font-size:18px}
.cat-card__media{display:block;border-radius:14px;overflow:hidden;background:#eee;aspect-ratio:3/4}
.cat-card__media img{width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
.cat-card:hover .cat-card__media img{transform:scale(1.04)}
.cat-card__name{margin:18px 0 20px;font-size:clamp(18px,5vw,24px);font-weight:600;color:var(--ink)}
.cat-card__btn{display:block;width:100%;padding:14px 12px;text-align:center;border:2px solid var(--pink);
  border-radius:6px;color:var(--pink);font-size:clamp(16px,4.4vw,20px);transition:background .2s,color .2s}
.cat-card__btn:hover{background:var(--pink);color:#fff}
.cat__cta{margin-top:96px;text-align:center}
.cat__cta h2{margin:0 0 12px;font-family:var(--font-serif);font-weight:400;font-size:clamp(28px,7vw,40px)}
.cat__cta p{margin:0 0 28px;color:#6f6a66;font-size:18px}
@media (min-width:900px){
  .cat{padding:72px 40px 120px}
  .cat__grid{grid-template-columns:repeat(3,1fr);gap:64px 32px}
}
@media (min-width:1200px){.cat__grid{grid-template-columns:repeat(4,1fr)}}
@media (prefers-reduced-motion:reduce){.cat-card__media img{transition:none}}
`;

export default function Bespoke() {
  const [cat, setCat] = useState("All");
  const { styles, loaded, error } = useCatalog();

  useEffect(() => {
    refreshCatalog().catch((err) => {
      console.error("Failed to refresh bespoke catalogue:", err);
    });
  }, []);

  const shown =
    cat === "All" ? styles : styles.filter((style) => style.category === cat);

  return (
    <section className="cat">
      <style>{css}</style>

      <h1 className="cat__title">Category: Bespoke</h1>

      <div
        className="chips cat__chips"
        role="tablist"
        aria-label="Filter styles"
      >
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={cat === category}
            className={`chip${cat === category ? " is-active" : ""}`}
            onClick={() => setCat(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {!loaded && <p className="cat__empty">Loading styles...</p>}

      {error && loaded && (
        <p className="cat__empty" role="alert">
          Unable to refresh styles. Please try again later.
        </p>
      )}

      <div className="cat__grid">
        {shown.map((style) => (
          <StyleCard key={style.id} style={style} />
        ))}

        {loaded && shown.length === 0 && (
          <p className="cat__empty">No styles in this category yet.</p>
        )}
      </div>

      <div className="cat__cta">
        <h2>Don't see your dream piece?</h2>
        <p>Tell us what you have in mind and we will sketch it with you.</p>
        <a href="#/contact" className="btn btn--pink">
          Start a custom order
        </a>
      </div>
    </section>
  );
}

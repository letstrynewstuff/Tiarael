import { useEffect, useState } from "react";
import { formatPrice } from "../data/products.js";

const VIEW_LABELS = ["Front", "Side", "Back", "Detail"];

const css = `
.pm{position:fixed;inset:0;z-index:100;background:#fff;overflow-y:auto}
.pm__close{position:fixed;top:16px;right:16px;z-index:2;width:48px;height:48px;border:0;border-radius:50%;
  background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.18);font-size:28px;line-height:1;cursor:pointer;color:var(--ink)}
.pm__inner{max-width:1100px;margin:0 auto;padding:72px 20px 56px;display:grid;gap:28px}
.pm__stage{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:#eee}
.pm__stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 25%;
  opacity:0;transition:opacity .3s ease}
.pm__stage img.is-active{opacity:1}
.pm__thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px}
.pm__thumb{padding:0;border:2px solid transparent;border-radius:8px;overflow:hidden;cursor:pointer;
  aspect-ratio:3/4;background:#eee}
.pm__thumb img{width:100%;height:100%;object-fit:cover;object-position:50% 25%}
.pm__thumb.is-active{border-color:var(--ink)}
.pm__name{margin:0 0 8px;font-family:var(--font-serif);font-weight:400;font-size:clamp(32px,8vw,48px);
  line-height:1.15;color:#1d2150}
.pm__price{margin:0 0 20px;font-size:24px;font-weight:600}
.pm__desc{margin:0 0 28px;font-size:18px;line-height:1.7;color:#6f6a66}
.pm__label{margin:0 0 10px;font-size:15px;font-weight:600}
.pm__sizes{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:8px}
.pm__size{min-width:52px;padding:12px 16px;border:1.5px solid #d0c9c3;border-radius:8px;background:#fff;
  font:inherit;font-size:16px;cursor:pointer}
.pm__size.is-active{background:var(--ink);border-color:var(--ink);color:#fff}
.pm__hint{min-height:1.4em;margin:0 0 16px;font-size:15px;color:#c0392b}
.pm__add{width:100%;padding:18px;border:0;border-radius:999px;background:var(--ink);color:#fff;
  font:inherit;font-size:19px;font-weight:500;cursor:pointer;transition:background .2s}
.pm__add:hover{background:#2c232c}
.pop{position:fixed;inset:0;z-index:110;background:rgba(0,0,0,.55);display:grid;place-items:center;padding:20px}
.pop__box{width:100%;max-width:420px;padding:32px 24px;border-radius:16px;background:#fff;text-align:center}
.pop__box h2{margin:0 0 8px;font-family:var(--font-serif);font-weight:500;font-size:28px}
.pop__box p{margin:0 0 24px;color:#6f6a66;font-size:17px}
.pop__actions{display:grid;gap:12px}
.pop__btn{display:block;padding:16px;border-radius:999px;font:inherit;font-size:18px;font-weight:500;
  cursor:pointer;text-align:center}
.pop__btn--ghost{border:2px solid var(--ink);background:#fff;color:var(--ink)}
.pop__btn--solid{border:2px solid var(--ink);background:var(--ink);color:#fff}
@media (min-width:900px){
  .pm__inner{grid-template-columns:1fr 1fr;gap:56px;padding:88px 40px 72px;align-items:start}
  .pm__info{padding-top:12px}
}
@media (prefers-reduced-motion:reduce){.pm__stage img{transition:none}}
`;

export default function ProductModal({ product, onAdd, onClose }) {
  const [view, setView] = useState(0);
  const [size, setSize] = useState(null);
  const [needSize, setNeedSize] = useState(false);
  const [added, setAdded] = useState(false);

  // Escape closes (the popup first, if open). Lock page scroll while open.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (added) setAdded(false);
      else onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [added, onClose]);

  const add = () => {
    if (!size) {
      setNeedSize(true);
      return;
    }
    onAdd?.(product, size);
    setAdded(true);
  };

  return (
    <div
      className="pm"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <style>{css}</style>

      <button
        type="button"
        className="pm__close"
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>

      <div className="pm__inner">
        <div>
          <div className="pm__stage">
            {product.views.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${product.name}, ${VIEW_LABELS[i]} view`}
                className={i === view ? "is-active" : ""}
              />
            ))}
          </div>
          <div className="pm__thumbs" role="tablist" aria-label="Outfit views">
            {product.views.map((src, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === view}
                aria-label={`${VIEW_LABELS[i]} view`}
                className={`pm__thumb${i === view ? " is-active" : ""}`}
                onClick={() => setView(i)}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="pm__info">
          <h2 className="pm__name">{product.name}</h2>
          <p className="pm__price">{formatPrice(product.price)}</p>
          <p className="pm__desc">{product.description}</p>

          <p className="pm__label">Size</p>
          <div className="pm__sizes" role="radiogroup" aria-label="Size">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                className={`pm__size${size === s ? " is-active" : ""}`}
                onClick={() => {
                  setSize(s);
                  setNeedSize(false);
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="pm__hint" role="status">
            {needSize ? "Please choose a size." : ""}
          </p>

          <button type="button" className="pm__add" onClick={add}>
            Add to bag
          </button>
        </div>
      </div>

      {added && (
        <div
          className="pop"
          role="alertdialog"
          aria-modal="true"
          aria-label="Added to bag"
        >
          <div className="pop__box">
            <h2>Added to bag ✓</h2>
            <p>
              {product.name} · Size {size}
            </p>
            <div className="pop__actions">
              <button
                type="button"
                className="pop__btn pop__btn--ghost"
                onClick={onClose}
              >
                Continue shopping
              </button>
              <a
                href="#/checkout"
                className="pop__btn pop__btn--solid"
                autoFocus
              >
                Checkout
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

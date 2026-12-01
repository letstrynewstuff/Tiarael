

import { formatPrice } from "../data/products.js";

// Photo, name, price and a button. Clicking opens the full-screen view.
export default function ProductCard({ product, onOpen }) {
  return (
    <article className="cat-card">
      <button
        type="button"
        className="cat-card__media"
        onClick={onOpen}
        aria-label={`View ${product.name}`}
      >
        <img
          src={product.views[0]}
          alt={`${product.name}, front view`}
          loading="lazy"
          decoding="async"
        />
      </button>
      <h3 className="cat-card__name">{product.name}</h3>
      <p className="cat-card__price">{formatPrice(product.price)}</p>
      <button type="button" className="cat-card__btn" onClick={onOpen}>
        View &amp; Add to Bag
      </button>
    </article>
  );
}
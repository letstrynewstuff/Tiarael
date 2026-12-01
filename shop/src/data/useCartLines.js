// import { useCart } from "./cartStore.js";
// import { useCatalog } from "../data/catalogStore.js"; 

// /** Saved cart lines joined with product details from the catalog. */
// export default function useCartLines() {
//   const { items: stored, ready } = useCart();
//   const { products } = useCatalog();

//   const items = stored
//     .map((s) => {
//       const product = products.find(
//         (p) => String(p.id) === String(s.productId),
//       );
//       if (!product) return null; // product was deleted from the catalog
//       return {
//         key: `${s.productId}|${s.variant}`,
//         productId: s.productId,
//         variant: s.variant,
//         qty: s.quantity,
//         product,
//       };
//     })
//     .filter(Boolean);

//   const total = items.reduce((n, i) => n + i.product.price * i.qty, 0);
//   return { items, total, ready };
// }



import { useCart } from "./cartStore.js";
import { useCatalog } from "./catalogStore.js";

/** Saved cart lines joined with product details from the catalog. */
export default function useCartLines() {
  const { items: stored, ready: cartReady } = useCart();
  const { products, loaded } = useCatalog();

  const items = stored
    .map((s) => {
      const product = products.find(
        (p) => String(p.id) === String(s.productId),
      );

      if (!product) return null;

      return {
        key: `${s.productId}|${s.variant}`,
        productId: s.productId,
        variant: s.variant,
        qty: s.quantity,
        product,
      };
    })
    .filter(Boolean);

  const total = items.reduce((n, i) => n + i.product.price * i.qty, 0);

  return {
    items,
    total,
    ready: cartReady && loaded,
  };
}

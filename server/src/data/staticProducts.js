// The built-in shop items from the website's src/data/products.js (the ones that
// are NOT in the `outfits` table). The server needs its own copy of their prices
// because the browser can never be trusted for them.
//
// Keep ids, names, prices (whole dollars) and sizes identical to products.js.
// If you stop selling these built-in items, empty this list (or hide them with
// hidden_outfits) and only `outfits` rows will be sold.
const LIST = [
  {
    id: "aria-corset-gown",
    name: "Aria Corset Gown",
    price: 420,
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "luna-fringe-mini",
    name: "Luna Fringe Mini",
    price: 285,
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "vesper-satin-dress",
    name: "Vesper Satin Dress",
    price: 340,
    sizes: ["S", "M", "L"],
  },
  {
    id: "celeste-sequin-cape",
    name: "Celeste Sequin Cape Dress",
    price: 510,
    sizes: ["XS", "S", "M"],
  },
  {
    id: "rouge-jumpsuit",
    name: "Rouge Crystal Jumpsuit",
    price: 380,
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "noir-evening-set",
    name: "Noir Evening Set",
    price: 295,
    sizes: ["S", "M", "L", "XL"],
  },
];

export const STATIC_PRODUCTS = new Map(LIST.map((p) => [p.id, p]));

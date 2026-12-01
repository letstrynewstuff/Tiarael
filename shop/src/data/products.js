

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";

// PLACEHOLDER CONTENT: names, prices, descriptions and photos are examples.
// Each outfit needs exactly 4 views (front, side, back, detail).
const P = [img1, img2, img3, img4, img5, img6];
const views = (start) => [0, 1, 2, 3].map((n) => P[(start + n) % P.length]);

export const PRODUCTS = [
  {
    id: "aria-corset-gown",
    name: "Aria Corset Gown",
    price: 420,
    sizes: ["XS", "S", "M", "L"],
    description:
      "A sculpted corset bodice with hand-finished beading, flowing into a floor-length skirt. Made for the entrance everyone remembers.",
    views: views(0),
  },
  {
    id: "luna-fringe-mini",
    name: "Luna Fringe Mini",
    price: 285,
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A playful mini dress finished with crystal-edged fringe that moves with you. Perfect for cocktails, birthdays and celebrations.",
    views: views(3),
  },
  {
    id: "vesper-satin-dress",
    name: "Vesper Satin Dress",
    price: 340,
    sizes: ["S", "M", "L"],
    description:
      "Fluid violet satin cut close to the body with a soft drape. Elegant, comfortable and easy to dress up.",
    views: views(4),
  },
  {
    id: "celeste-sequin-cape",
    name: "Celeste Sequin Cape Dress",
    price: 510,
    sizes: ["XS", "S", "M"],
    description:
      "A sheer sequin cape layered over a corseted column dress. Statement occasionwear with real presence.",
    views: views(5),
  },
  {
    id: "rouge-jumpsuit",
    name: "Rouge Crystal Jumpsuit",
    price: 380,
    sizes: ["XS", "S", "M", "L"],
    description:
      "A boned corset top with a crystal-trimmed neckline and wide, flowing legs. Bold, tailored and confident.",
    views: views(2),
  },
  {
    id: "noir-evening-set",
    name: "Noir Evening Set",
    price: 295,
    sizes: ["S", "M", "L", "XL"],
    description:
      "A runway-ready two-piece in deep black with clean lines and a flattering fit. Wear it together or style the pieces apart.",
    views: views(1),
  },
];

export const formatPrice = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
import { useEffect } from "react";

// Anything matching these fades up as it scrolls into view.
// Add data-reveal to any other element (e.g. Home sections) to opt in.
const REVEAL =
  ".cat-card, .bp, .ci, .cart__sum, .co__form, .co__sum, [data-reveal]";

// Images that blur-and-fade in once they have loaded.
const IMAGES =
  ".cat-card__media img, .bp__media img, .bd__img, .ci__img, .pm__thumb img";

export default function useScrollReveal() {
  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const seen = new WeakSet();

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    const prepEl = (el) => {
      if (seen.has(el)) return;
      seen.add(el);
      const sibs = [...(el.parentElement?.children ?? [])].filter((n) =>
        n.matches(REVEAL),
      );
      el.style.setProperty(
        "--d",
        `${(Math.max(0, sibs.indexOf(el)) % 4) * 90}ms`,
      );
      el.classList.add("reveal");
      io.observe(el);
    };

    const prepImg = (img) => {
      if (seen.has(img)) return;
      seen.add(img);
      img.classList.add("img-fade");
      const show = () => img.classList.add("is-loaded");
      if (img.complete && img.naturalWidth) requestAnimationFrame(show);
      else {
        img.addEventListener("load", show, { once: true });
        img.addEventListener("error", show, { once: true });
      }
    };

    const scan = (root) => {
      if (root.nodeType !== 1) return;
      if (root.matches(REVEAL)) prepEl(root);
      if (root.matches(IMAGES)) prepImg(root);
      root.querySelectorAll(REVEAL).forEach(prepEl);
      root.querySelectorAll(IMAGES).forEach(prepImg);
    };

    scan(document.body);
    const mo = new MutationObserver((muts) =>
      muts.forEach((m) => m.addedNodes.forEach(scan)),
    );
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

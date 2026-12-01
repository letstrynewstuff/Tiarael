import { useEffect, useState } from "react";

const BRAND = "TIARAEL";
const TICK = 170; // ms per letter
const HOLD = 6; // ticks to hold the finished word before restarting
const CYCLE = BRAND.length + HOLD;

const css = `
.bl-wrap{display:grid;justify-items:center;gap:12px;color:#1d2150}
.bl-wrap--block{align-content:center;padding:24px 16px}
.bl-wrap--sm.bl-wrap--block{min-height:120px}
.bl-wrap--md.bl-wrap--block{min-height:220px}
.bl-wrap--lg.bl-wrap--block{min-height:50svh}
.bl-wrap--inline{display:inline-grid;padding:6px 0}
.bl-word{display:flex;justify-content:center;font-family:var(--font-serif,serif);letter-spacing:.14em;
  padding-left:.14em;white-space:nowrap;line-height:1.3}
.bl-wrap--sm .bl-word{font-size:16px}
.bl-wrap--md .bl-word{font-size:clamp(26px,7vw,40px)}
.bl-wrap--lg .bl-word{font-size:clamp(40px,12vw,84px)}
.bl-l{display:inline-block;opacity:0;transform:translateY(.3em);
  transition:opacity .25s ease,transform .25s ease}
.bl-l.is-on{opacity:1;transform:none}
.bl-bar{display:block;height:2px;width:min(160px,40vw);transform-origin:left;transition:transform .17s linear;
  background:linear-gradient(90deg,transparent,var(--pink-dark,#dca3b4),transparent)}
.bl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.bl-overlay{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;
  background:rgba(250,245,240,.82);backdrop-filter:blur(6px);animation:blFade .25s ease both}
@keyframes blFade{from{opacity:0}}
`;

/**
 * size:   "sm" | "md" | "lg"
 * layout: "block" (fills a section) | "inline" (small, sits in text/rows) | "overlay" (full screen)
 */
export default function BrandLoader({
  size = "md",
  layout = "block",
  label = "Loading",
}) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const [tick, setTick] = useState(reduced ? BRAND.length : 0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setTick((t) => (t + 1) % CYCLE), TICK);
    return () => clearInterval(id);
  }, [reduced]);

  const shown = Math.min(tick, BRAND.length);

  const box = (
    <span
      className={`bl-wrap bl-wrap--${size} bl-wrap--${layout === "overlay" ? "inline" : layout}`}
      role="status"
      aria-live="polite"
    >
      <span className="bl-word" aria-hidden="true">
        {[...BRAND].map((ch, i) => (
          <span key={i} className={`bl-l${i < shown ? " is-on" : ""}`}>
            {ch}
          </span>
        ))}
      </span>
      <span
        className="bl-bar"
        aria-hidden="true"
        style={{ transform: `scaleX(${shown / BRAND.length})` }}
      />
      <span className="bl-sr">{label}</span>
    </span>
  );

  return (
    <>
      <style>{css}</style>
      {layout === "overlay" ? (
        <span className="bl-overlay" aria-busy="true">
          {box}
        </span>
      ) : (
        box
      )}
    </>
  );
}

/** A full-page loading state. */
export const PageLoader = () => <BrandLoader layout="block" size="lg" />;

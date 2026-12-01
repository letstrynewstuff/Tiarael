import { useEffect, useRef, useState } from "react";

const BRAND = "TIARAEL";
const STEP = 230; // ms between letters (raise for slower typing)
const START = 250; // ms before the first letter
const END = START + BRAND.length * STEP;

/** How long the loader stays up at minimum, so the full word is always seen. */
export const loaderMinMs = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ? 500
    : END + 900;

const css = `
.ld{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;
  background:radial-gradient(circle at 50% 40%,#fff 0%,var(--cream,#faf5f0) 70%);
  transition:opacity .6s ease,visibility 0s .6s}
.ld.is-leaving{opacity:0;visibility:hidden}
.ld__box{display:grid;justify-items:center;gap:20px;transition:transform .6s ease}
.ld.is-leaving .ld__box{transform:translateY(-12px) scale(1.04)}
.ld__word{display:flex;align-items:center;justify-content:center;font-family:var(--font-serif,serif);
  font-size:clamp(40px,12vw,84px);line-height:1.3;letter-spacing:.14em;color:#1d2150;
  padding-left:.14em;white-space:nowrap}
.ld__l{display:inline-block;overflow:hidden;max-width:0;opacity:0;transform:translateY(.3em);
  animation:ldIn .45s cubic-bezier(.2,.8,.2,1) forwards;
  animation-delay:calc(${START}ms + var(--i) * ${STEP}ms)}
.ld__caret{width:2px;height:.85em;margin-left:.06em;background:var(--pink-dark,#dca3b4);
  animation:ldBlink .9s steps(1) infinite,ldOut .3s ease ${END + 250}ms forwards}
.ld__line{height:2px;width:min(220px,50vw);transform:scaleX(0);
  background:linear-gradient(90deg,transparent,var(--pink-dark,#dca3b4),transparent);
  animation:ldLine .8s ease ${END + 150}ms forwards}
@keyframes ldIn{to{max-width:1.1em;opacity:1;transform:none}}
@keyframes ldBlink{50%{opacity:0}}
@keyframes ldOut{to{opacity:0}}
@keyframes ldLine{to{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){
  .ld__l{animation:none;max-width:1.1em;opacity:1;transform:none}
  .ld__caret,.ld__line{display:none}
}
`;

export default function Loader({ done, onExited }) {
  const [leaving, setLeaving] = useState(false);
  const exitRef = useRef(onExited);
  exitRef.current = onExited;

  // Lock page scroll while the loader is up.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    setLeaving(true);
    const t = setTimeout(() => exitRef.current?.(), 650);
    return () => clearTimeout(t);
  }, [done]);

  return (
    <div
      className={`ld${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-label="Loading TIARAEL"
    >
      <style>{css}</style>
      <div className="ld__box">
        <div className="ld__word" aria-hidden="true">
          {[...BRAND].map((ch, i) => (
            <span key={i} className="ld__l" style={{ "--i": i }}>
              {ch}
            </span>
          ))}
          <span className="ld__caret" />
        </div>
        <div className="ld__line" aria-hidden="true" />
      </div>
    </div>
  );
}

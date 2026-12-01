import { useState } from "react";

const css = `
.au{background:var(--cream);min-height:calc(100svh - var(--nav-h));display:grid;justify-items:center;
  align-content:start;padding:48px 20px 96px}
.au__box{width:100%;max-width:460px;padding:32px 24px;border-radius:16px;background:#fff;border:1px solid rgba(0,0,0,.08)}
.au__title{margin:0 0 8px;text-align:center;font-family:var(--font-serif);font-weight:400;
  font-size:clamp(32px,8vw,44px);line-height:1.2;color:#1d2150}
.au__lead{margin:0 0 28px;text-align:center;color:#6f6a66;font-size:17px;line-height:1.6}
.au__form{display:grid;gap:18px}
.au-field{display:grid;gap:6px}
.au-field label{font-size:15px;font-weight:600}
.au-field input{width:100%;padding:14px;border:1.5px solid #ddd5cf;border-radius:8px;font:inherit;font-size:17px;
  background:#fff;color:var(--ink)}
.au-field input:focus{outline:none;border-color:var(--pink-dark);box-shadow:0 0 0 3px rgba(220,163,180,.3)}
.au-pass{position:relative}
.au-pass input{padding-right:72px}
.au-pass button{position:absolute;right:6px;top:50%;transform:translateY(-50%);padding:8px 12px;border:0;
  background:none;font:inherit;font-size:14px;color:#6f6a66;cursor:pointer;text-decoration:underline}
.au__btn{padding:16px;border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;font-size:18px;
  font-weight:500;cursor:pointer;text-align:center;display:block;width:100%}
.au__btn:disabled{opacity:.55;cursor:wait}
.au__btn--ghost{background:#fff;color:var(--ink);border:2px solid var(--ink)}
.au__err{margin:0;min-height:1.4em;font-size:15px;color:#b3261e}
.au__foot{margin:24px 0 0;text-align:center;color:#6f6a66;font-size:16px}
.au__foot a{color:var(--ink);text-decoration:underline;text-underline-offset:3px;font-weight:500}
`;

export function PasswordField({
  id,
  name = "password",
  label = "Password",
  autoComplete,
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="au-field">
      <label htmlFor={id}>{label}</label>
      <div className="au-pass">
        <input
          id={id}
          name={name}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          required
          minLength={8}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-pressed={show}
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export default function AuthShell({ title, lead, children, footer }) {
  return (
    <section className="au">
      <style>{css}</style>
      <div className="au__box">
        <h1 className="au__title">{title}</h1>
        {lead && <p className="au__lead">{lead}</p>}
        {children}
        {footer && <p className="au__foot">{footer}</p>}
      </div>
    </section>
  );
}

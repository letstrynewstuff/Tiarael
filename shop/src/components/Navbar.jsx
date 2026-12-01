

import { useEffect, useRef, useState } from "react";
import logo from "../assets/logo.png";
import { signOut, useSession } from "../data/authStore.js";
import { useCart } from "../data/cartStore.js";

const LINKS = [
  { label: "Home", href: "#/", path: "/" },
  { label: "Collections", href: "#/shop", path: "/shop" },
  { label: "Blog", href: "#/blog", path: "/blog" },
  { label: "Bespoke", href: "#/bespoke", path: "/bespoke" },
  { label: "About", href: "#/about", path: "/about" },
  { label: "Contact", href: "#/contact", path: "/contact" },
];

const css = `
.navbar__account{display:none;align-items:center;gap:14px;font-size:16px}
.navbar__account a,.navbar__account button{border:0;background:none;padding:0;font:inherit;color:var(--ink);
  cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.navbar__account .navbar__join{padding:9px 18px;border-radius:999px;background:var(--ink);color:#fff;text-decoration:none}
@media (min-width:900px){.navbar__account{display:flex}}
`;

function BagIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 8h12l1 12H5L6 8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9 8V6.5a3 3 0 0 1 6 0V8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar({ route = "/" }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const session = useSession();
  const { count: cartCount } = useCart();

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && setOpen(false);

    document.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;

    if (open) el.removeAttribute("inert");
    else el.setAttribute("inert", "");
  }, [open]);

  const close = () => setOpen(false);
  const firstName = session?.name?.split(" ")[0];

  return (
    <header className="navbar">
      <style>{css}</style>

      <div className="navbar__inner">
        <a href="#/" className="navbar__logo" aria-label="TIARAEL home">
          <img src={logo} alt="TIARAEL" />
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={route === l.path ? "page" : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <div className="navbar__account">
            {session ? (
              <>
                <span>Hi, {firstName}</span>

                {session.role === "admin" && <a href="#/admin">Admin</a>}

                <button type="button" onClick={signOut}>
                  Sign out
                </button>
              </>
            ) : (
              <>
                <a href="#/signin">Sign in</a>
                <a href="#/register" className="navbar__join">
                  Register
                </a>
              </>
            )}
          </div>

          <a
            href="#/cart"
            className="navbar__cart"
            aria-label={`Cart, ${cartCount} items`}
          >
            <BagIcon />
            <span className="navbar__badge">{cartCount}</span>
          </a>

          <button
            type="button"
            className={`navbar__toggle${open ? " is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        inert
        className={`menu${open ? " is-open" : ""}`}
      >
        <nav aria-label="Mobile">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              aria-current={route === l.path ? "page" : undefined}
            >
              {l.label}
            </a>
          ))}

          {session ? (
            <>
              {session.role === "admin" && (
                <a href="#/admin" onClick={close}>
                  Admin
                </a>
              )}

              <a
                href="#/"
                onClick={() => {
                  signOut();
                  close();
                }}
              >
                Sign out ({firstName})
              </a>
            </>
          ) : (
            <>
              <a href="#/signin" onClick={close}>
                Sign in
              </a>

              <a href="#/register" onClick={close}>
                Register
              </a>
            </>
          )}

          <a href="#/bespoke" className="menu__cta" onClick={close}>
            Book an appointment
          </a>
        </nav>
      </div>
    </header>
  );
}

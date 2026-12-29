// import { useState } from "react";
// import AuthShell, { PasswordField } from "../components/AuthShell.jsx";
// import { registerUser, signOut, useSession } from "../data/authStore.js";

// export default function Register() {
//   const session = useSession();
//   const [error, setError] = useState("");
//   const [busy, setBusy] = useState(false);

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     const d = Object.fromEntries(new FormData(e.currentTarget));
//     if (d.password !== d.confirm) {
//       setError("Passwords do not match.");
//       return;
//     }
//     setError("");
//     setBusy(true);
//     const res = await registerUser(d);
//     setBusy(false);
//     if (!res.ok) {
//       setError(res.error);
//       return;
//     }
//     window.location.hash = "#/";
//   };

//   if (session) {
//     return (
//       <AuthShell
//         title="You're signed in"
//         lead={`Signed in as ${session.email}.`}
//       >
//         <div className="au__form">
//           <a href="#/shop" className="au__btn">
//             Browse the collection
//           </a>
//           <button
//             type="button"
//             className="au__btn au__btn--ghost"
//             onClick={signOut}
//           >
//             Sign out
//           </button>
//         </div>
//       </AuthShell>
//     );
//   }

//   return (
//     <AuthShell
//       title="Create an account"
//       lead="Join Tiarael to check out faster and keep up with new pieces."
//       footer={
//         <>
//           Already have an account? <a href="#/signin">Sign in</a>
//         </>
//       }
//     >
//       <form className="au__form" onSubmit={onSubmit} noValidate={false}>
//         <div className="au-field">
//           <label htmlFor="r-name">Full name</label>
//           <input id="r-name" name="name" autoComplete="name" required />
//         </div>
//         <div className="au-field">
//           <label htmlFor="r-email">Email</label>
//           <input
//             id="r-email"
//             name="email"
//             type="email"
//             autoComplete="email"
//             required
//           />
//         </div>
//         <div className="au-field">
//           <label htmlFor="r-phone">Phone (optional)</label>
//           <input id="r-phone" name="phone" type="tel" autoComplete="tel" />
//         </div>
//         <PasswordField
//           id="r-pass"
//           autoComplete="new-password"
//           label="Password (8+ characters)"
//         />
//         <PasswordField
//           id="r-confirm"
//           name="confirm"
//           autoComplete="new-password"
//           label="Confirm password"
//         />

//         <p className="au__err" role="alert">
//           {error}
//         </p>
//         <button type="submit" className="au__btn" disabled={busy}>
//           {busy ? "Creating account…" : "Create account"}
//         </button>
//       </form>
//     </AuthShell>
//   );
// }

import { useState } from "react";
import AuthShell, { PasswordField } from "../components/AuthShell.jsx";
import { registerUser, signOut, useAuth } from "../data/authStore.js";

const NEXT_KEY = "tiarael.next"; // set by App.jsx when a signed-out visitor opens checkout

// Where the visitor was heading before being sent to sign in (e.g. "/checkout"), or null.
function readNext(remove = false) {
  try {
    const v = sessionStorage.getItem(NEXT_KEY);
    if (remove) sessionStorage.removeItem(NEXT_KEY);
    return v && /^\/[a-z/-]*$/.test(v) ? v : null;
  } catch {
    return null;
  }
}

export default function Register() {
  const { user: session, ready } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    if (d.password !== d.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    setBusy(true);
    const res = await registerUser(d);
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    const next = readNext(true);
    window.location.hash = next ? `#${next}` : "#/";
  };

  if (!ready) return null;

  if (session) {
    return (
      <AuthShell
        title="You're signed in"
        lead={`Signed in as ${session.email}.`}
      >
        <div className="au__form">
          <a href="#/shop" className="au__btn">
            Browse the collection
          </a>
          <button
            type="button"
            className="au__btn au__btn--ghost"
            onClick={signOut}
          >
            Sign out
          </button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Create an account"
      lead={
        readNext() === "/checkout"
          ? "Create an account to continue to checkout."
          : "Join Tiarael to check out faster and keep up with new pieces."
      }
      footer={
        <>
          Already have an account? <a href="#/signin">Sign in</a>
        </>
      }
    >
      <form className="au__form" onSubmit={onSubmit}>
        <div className="au-field">
          <label htmlFor="r-name">Full name</label>
          <input id="r-name" name="name" autoComplete="name" required />
        </div>
        <div className="au-field">
          <label htmlFor="r-email">Email</label>
          <input
            id="r-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="au-field">
          <label htmlFor="r-phone">Phone (optional)</label>
          <input id="r-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <PasswordField
          id="r-pass"
          autoComplete="new-password"
          label="Password (8+ characters)"
        />
        <PasswordField
          id="r-confirm"
          name="confirm"
          autoComplete="new-password"
          label="Confirm password"
        />

        <p className="au__err" role="alert">
          {error}
        </p>
        <button type="submit" className="au__btn" disabled={busy}>
          {busy ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
}
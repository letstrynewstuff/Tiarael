// import { useState } from "react";
// import AuthShell, { PasswordField } from "../components/AuthShell.jsx";
// import { signIn, signOut, useSession } from "../data/authStore.js";

// export default function SignIn() {
//   const session = useSession();
//   const [error, setError] = useState("");
//   const [busy, setBusy] = useState(false);

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     const d = Object.fromEntries(new FormData(e.currentTarget));
//     setError("");
//     setBusy(true);
//     const res = await signIn(d);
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
//       title="Welcome back"
//       lead="Sign in to your Tiarael account."
//       footer={
//         <>
//           New here? <a href="#/register">Create an account</a>
//         </>
//       }
//     >
//       <form className="au__form" onSubmit={onSubmit}>
//         <div className="au-field">
//           <label htmlFor="s-email">Email</label>
//           <input
//             id="s-email"
//             name="email"
//             type="email"
//             autoComplete="email"
//             required
//           />
//         </div>
//         <PasswordField id="s-pass" autoComplete="current-password" />

//         <p className="au__err" role="alert">
//           {error}
//         </p>
//         <button type="submit" className="au__btn" disabled={busy}>
//           {busy ? "Signing in…" : "Sign in"}
//         </button>
//       </form>
//     </AuthShell>
//   );
// }

import { useState } from "react";
import AuthShell, { PasswordField } from "../components/AuthShell.jsx";
import { signIn, signOut, useAuth } from "../data/authStore.js";

export default function SignIn() {
  const { user: session, ready } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    setError("");
    setBusy(true);
    const res = await signIn(d);
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    window.location.hash = res.user.role === "admin" ? "#/admin" : "#/";
  };

  if (!ready) return null;

  if (session) {
    return (
      <AuthShell
        title="You're signed in"
        lead={`Signed in as ${session.email}.`}
      >
        <div className="au__form">
          {session.role === "admin" && (
            <a href="#/admin" className="au__btn">
              Go to admin dashboard
            </a>
          )}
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
      title="Welcome back"
      lead="Sign in to your Tiarael account."
      footer={
        <>
          New here? <a href="#/register">Create an account</a>
        </>
      }
    >
      <form className="au__form" onSubmit={onSubmit}>
        <div className="au-field">
          <label htmlFor="s-email">Email</label>
          <input
            id="s-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <PasswordField id="s-pass" autoComplete="current-password" />

        <p className="au__err" role="alert">
          {error}
        </p>
        <button type="submit" className="au__btn" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </AuthShell>
  );
}
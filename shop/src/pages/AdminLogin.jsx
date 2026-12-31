import { useEffect, useState } from "react";
import AuthShell, { PasswordField } from "../components/AuthShell.jsx";
import { adminSignIn, signOut, useAuth } from "../data/authStore.js";

// Staff sign-in at  #/admin/login
// Only accounts with the admin role can sign in here; customers are refused by the server.
export default function AdminLogin() {
  const { user, ready } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Already signed in as an admin: go straight to the dashboard.
  useEffect(() => {
    if (ready && user?.role === "admin") window.location.replace("#/admin");
  }, [ready, user]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    setError("");
    setBusy(true);
    const res = await adminSignIn(d);
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    window.location.hash = "#/admin";
  };

  if (!ready) return null;

  // Signed in as a customer: they need to sign out before using the admin form.
  if (user && user.role !== "admin") {
    return (
      <AuthShell
        title="Admin sign in"
        lead={`You're signed in as ${user.email}, which isn't an admin account.`}
      >
        <div className="au__form">
          <button type="button" className="au__btn" onClick={signOut}>
            Sign out and use an admin account
          </button>
          <a href="#/" className="au__btn au__btn--ghost">
            Back to the store
          </a>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Admin sign in"
      lead="For Tiarael staff only."
      footer={<a href="#/">Back to the store</a>}
    >
      <form className="au__form" onSubmit={onSubmit}>
        <div className="au-field">
          <label htmlFor="a-email">Email</label>
          <input
            id="a-email"
            name="email"
            type="email"
            autoComplete="email"
            autoFocus
            required
          />
        </div>
        <PasswordField id="a-pass" autoComplete="current-password" />

        <p className="au__err" role="alert">
          {error}
        </p>
        <button type="submit" className="au__btn" disabled={busy}>
          {busy ? "Signing in…" : "Sign in to dashboard"}
        </button>
      </form>
    </AuthShell>
  );
}

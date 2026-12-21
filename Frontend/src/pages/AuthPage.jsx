import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthPage({ mode = "login" }) {
  const isSignup = mode === "signup";
  const { user, loading, login, signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (loading) return <p role="status">Checking your account…</p>;
  if (user) return <Navigate to="/" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (isSignup) await signup({ fullName, email, password });
      else await login({ email, password });
      navigate(location.state?.from || "/", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We could not complete that request. Please try again.");
    } finally { setBusy(false); }
  };

  return (
    <section className="auth-page" aria-labelledby="auth-title">
      <div className="auth-card">
        <p className="eyebrow">YOUR PAYSAATHI ACCOUNT</p>
        <h1 id="auth-title">{isSignup ? "Create your account" : "Welcome back"}</h1>
        <p>{isSignup ? "Save your preferences and keep your demo activity together." : "Sign in to continue to your PaySaathi account."}</p>
        <div className="simulation-notice" role="note">PaySaathi is a learning and payment-simulation app. It does not connect to banks or transfer real money.</div>
        <form onSubmit={submit}>
          {isSignup && <label className="auth-field">Full name<input autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} minLength={2} maxLength={80} required /></label>}
          <label className="auth-field">Email address<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={254} required /></label>
          <label className="auth-field">Password<input type="password" autoComplete={isSignup ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} minLength={isSignup ? 10 : 1} maxLength={72} required />{isSignup && <span className="field-hint">Use at least 10 characters.</span>}</label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary auth-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : isSignup ? "Create account" : "Sign in"}</button>
        </form>
        <p className="auth-switch">{isSignup ? "Already have an account?" : "New to PaySaathi?"} <Link to={isSignup ? "/login" : "/signup"}>{isSignup ? "Sign in" : "Create an account"}</Link></p>
      </div>
    </section>
  );
}

import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
export default function AuthPage({ mode = "login" }) {
  const isSignup = mode === "signup";
  const { user, loading, login, signup } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate(), location = useLocation();
  const [fullName,setFullName]=useState(""), [email,setEmail]=useState(""), [password,setPassword]=useState(""), [error,setError]=useState(""), [busy,setBusy]=useState(false);
  if (loading) return <p role="status">{t("checkingAccount")}</p>;
  if (user) return <Navigate to="/" replace />;
  const submit = async (event) => {
    event.preventDefault(); setError(""); setBusy(true);
    try { if (isSignup) await signup({fullName,email,password,preferredLanguage:language}); else await login({email,password}); navigate(location.state?.from || "/",{replace:true}); }
    catch (requestError) { setError(requestError.response?.data?.message || t("authError")); }
    finally { setBusy(false); }
  };
  return <section className="auth-page" aria-labelledby="auth-title"><div className="auth-card">
    <p className="eyebrow">{t("accountEyebrow")}</p><h1 id="auth-title">{isSignup?t("createAccount"):t("welcomeBack")}</h1>
    <p>{isSignup?t("signupIntro"):t("loginIntro")}</p><div className="simulation-notice" role="note">{t("simulationAuth")}</div>
    <form onSubmit={submit}>
      {isSignup && <label className="auth-field">{t("fullName")}<input autoComplete="name" value={fullName} onChange={e=>setFullName(e.target.value)} minLength={2} maxLength={80} required /></label>}
      <label className="auth-field">{t("email")}<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} maxLength={254} required /></label>
      <label className="auth-field">{t("password")}<input type="password" autoComplete={isSignup?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)} minLength={isSignup?10:1} maxLength={72} required />{isSignup&&<span className="field-hint">{t("passwordHint")}</span>}</label>
      {error&&<p className="form-error" role="alert">{error}</p>}
      <button className="button button-primary auth-submit" type="submit" disabled={busy}>{busy?t("pleaseWait"):isSignup?t("create"):t("signIn")}</button>
    </form>
    <p className="auth-switch">{isSignup?t("alreadyAccount"):t("newTo")} <Link to={isSignup?"/login":"/signup"}>{isSignup?t("signIn"):t("createAnAccount")}</Link></p>
  </div></section>;
}

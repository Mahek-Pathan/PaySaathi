import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import api from "../services/api.js";

const navigation = [
  { to: "/", key: "home", end: true },
  { to: "/pay", key: "pay" },
  { to: "/history", key: "history" },
  { to: "/before-you-tap", key: "beforeTap" },
  { to: "/learn", key: "learn" },
  { to: "/practice", key: "practice" },
  { to: "/safety", key: "safety" },
];

const languages = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी" },
  { value: "mr", label: "मराठी" },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const [languageError, setLanguageError] = useState("");
  const navigate = useNavigate();
  useEffect(() => { document.title = t("appTitle"); }, [t]);

  const changeLanguage = async (nextLanguage) => {
    setLanguage(nextLanguage);
    setLanguageError("");
    if (user) {
      try {
        await api.put("/profile/preferences", { preferredLanguage: nextLanguage });
      } catch {
        setLanguageError(nextLanguage === "hi"
          ? "भाषा सेव नहीं हो सकी। यह चयन इस ब्राउज़र में रहेगा।"
          : nextLanguage === "mr"
            ? "भाषा जतन करता आली नाही. ही निवड या ब्राउझरमध्ये राहील."
            : "Language could not be saved to your account. It remains selected on this browser.");
      }
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">{t("skip")}</a>
      <header className="site-header">
        <div className="header-top">
          <Link className="brand" to="/" aria-label={t("welcome")}>
            <span className="brand-mark" aria-hidden="true">P</span>
            <span>PaySaathi</span>
          </Link>
          <div className="header-actions">
            <label className="language-control">
              <span>{t("language")}</span>
              <select value={language} onChange={(event) => changeLanguage(event.target.value)} aria-label={t("language")}>
                {languages.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
            {user
              ? <button className="account-link" type="button" onClick={async () => { await logout(); navigate("/"); }}>{t("signOut")}</button>
              : <Link className="account-link" to="/login">{t("signIn")}</Link>}
            <Link className="emergency-link" to="/safety"><span aria-hidden="true">!</span>{t("emergency")}</Link>
          </div>
        </div>
        <nav className="primary-nav" aria-label={t("mainNavigation")}>
          {navigation.map(({ to, key, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
              {t(key)}
            </NavLink>
          ))}
        </nav>
      </header>
      {languageError && <p className="language-save-error" role="status">{languageError}</p>}
      <main id="main-content" className="page-main" tabIndex="-1">
        <Outlet context={{ language }} />
      </main>
      <footer className="site-footer">
        <p>{t("footer")}</p>
        <Link to="/safety">{t("visitSafety")}</Link>
      </footer>
    </>
  );
}

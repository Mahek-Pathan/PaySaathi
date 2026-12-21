import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

const navigation = [
  { to: "/", label: "Home", end: true },
  { to: "/pay", label: "Pay (Demo)" },
  { to: "/history", label: "History" },
  { to: "/before-you-tap", label: "Before You Tap" },
  { to: "/learn", label: "Learn Digital Payments" },
  { to: "/practice", label: "Scam Awareness Practice" },
  { to: "/safety", label: "Safety Centre" },
];

const languages = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी" },
  { value: "mr", label: "मराठी" },
];

export default function AppLayout() {
  const [language, setLanguage] = useState("en");
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    document.title = "PaySaathi — Safer digital payments";
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="header-top">
          <Link className="brand" to="/" aria-label="PaySaathi home">
            <span className="brand-mark" aria-hidden="true">
              P
            </span>
            <span>PaySaathi</span>
          </Link>
          <div className="header-actions">
            <label className="language-control">
              <span>Language</span>
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
              >
                {languages.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            {user ? (
              <button className="account-link" type="button" onClick={async () => { await logout(); navigate("/"); }}>Sign out</button>
            ) : (
              <Link className="account-link" to="/login">Sign in</Link>
            )}
            <Link className="emergency-link" to="/safety">
              <span aria-hidden="true">!</span>
              Emergency help
            </Link>
          </div>
        </div>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `nav-link${isActive ? " active" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main-content" className="page-main" tabIndex="-1">
        <Outlet context={{ language }} />
      </main>
      <footer className="site-footer">
        <p>PaySaathi helps you learn. Your safety comes first.</p>
        <Link to="/safety">Visit the Safety Centre</Link>
      </footer>
    </>
  );
}

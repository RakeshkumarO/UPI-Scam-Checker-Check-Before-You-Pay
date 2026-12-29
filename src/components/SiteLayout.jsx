import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "../App.jsx";

const navItems = [
  { to: "/check", key: "navCheck", icon: "⌕" },
  { to: "/learn", key: "navLearn", icon: "✳" },
  { to: "/help", key: "navHelp", icon: "↗" },
];

export default function SiteLayout({ children }) {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="site-shell min-h-screen">
      <div className="site-topline">
        <header className="site-header page-width">
          <Link className="brand" to="/check" aria-label={language === "hi" ? "होम" : "Home"}>
            <span className="brand-mark" aria-hidden="true">₹</span>
            <span className="brand-copy">
              <span className="brand-name">{t("brand")}</span>
              <span className="brand-caption">{t("privacy")}</span>
            </span>
          </Link>
          <div className="header-tools">
            <nav className="primary-nav" aria-label={t("menuLabel")}>
              {navItems.map(({ to, key, icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                >
                  <span aria-hidden="true">{icon}</span>{t(key)}
                </NavLink>
              ))}
            </nav>
            <div className="language-switch" role="group" aria-label={t("languageLabel")}>
              <button
                type="button"
                className={language === "en" ? "selected" : ""}
                aria-pressed={language === "en"}
                onClick={() => setLanguage("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={language === "hi" ? "selected" : ""}
                aria-pressed={language === "hi"}
                onClick={() => setLanguage("hi")}
              >
                हि
              </button>
            </div>
          </div>
        </header>
      </div>

      <main className="page-width app-main">
        {children}
      </main>

      <footer className="site-footer page-width">
        <p>{t("footer")} <strong>{t("footerBold")}</strong></p>
        <p><strong>{t("footerHelpTitle")}</strong> {t("footerHelp")}</p>
      </footer>
      <nav className="mobile-nav" aria-label={t("menuLabel")}>
        {navItems.map(({ to, key, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `mobile-nav-link${isActive ? " active" : ""}`}
          >
            <span aria-hidden="true">{icon}</span>{t(key)}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

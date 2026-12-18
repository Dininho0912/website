import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data/resumeData";
import { Icon } from "./Icons";
import { SeasonPicker } from "./SeasonPicker";

export function Header({
  activeSection,
  theme,
  onToggleTheme,
  scrollProgress,
  season,
  autoSeason,
  onSelectSeason,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isDark = theme === "dark";

  return (
    <>
      <div
        id="scroll-progress"
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <header className="site-header">
        <div className="container nav-container">
          <a href="#about" className="brand" aria-label="Resume Home">
            <span className="brand-mark" aria-hidden="true">
              FE
            </span>
            <span className="brand-text">
              <strong>FEUP</strong>
              <span className="brand-sep" aria-hidden="true">
                ·
              </span>
              <span>L.EIC</span>
            </span>
          </a>

          <nav
            className={`site-nav${menuOpen ? " is-open" : ""}`}
            id="site-nav"
            aria-label="Primary Navigation"
          >
            <ul className="nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`nav-link${
                      activeSection === link.id ? " active" : ""
                    }`}
                    data-section={link.id}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <SeasonPicker
              id="header"
              placement="down"
              season={season}
              autoSeason={autoSeason}
              onSelectSeason={onSelectSeason}
            />

            <button
              type="button"
              id="theme-toggle"
              className="icon-btn"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDark}
              title="Toggle theme"
              onClick={onToggleTheme}
            >
              <Icon name="sun" className="icon-sun" />
              <Icon name="moon" className="icon-moon" />
            </button>

            <button
              type="button"
              id="mobile-menu-toggle"
              className="icon-btn mobile-only"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <Icon name="menu" className="icon-menu" />
              <Icon name="close" className="icon-close" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

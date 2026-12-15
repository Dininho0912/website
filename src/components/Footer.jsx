import { useEffect, useRef, useState } from "react";
import { SEASONS } from "../data/resumeData";
import { Icon } from "./Icons";

export function Footer({ season, onSelectSeason }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pickerRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleClickOutside(event) {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function handleBackToTop(event) {
    event.preventDefault();
    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  const currentSeason =
    SEASONS.find((item) => item.id === season) ||
    SEASONS.find((item) => item.isDefault);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-note">
          Tomás Pereira da Silva · Informatics &amp; Computing Engineering · FEUP
        </p>

        <div className="footer-controls">
          <div className="season-picker no-print" ref={pickerRef}>
            <button
              type="button"
              id="season-picker-btn"
              className="btn btn-secondary btn-sm season-btn"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-controls="season-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="season-swatches" aria-hidden="true">
                {currentSeason.swatches.slice(0, 2).map((color) => (
                  <span
                    key={color}
                    className="season-swatch"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </span>
              <span>Palette: {currentSeason.label}</span>
              <Icon name="chevronDown" />
            </button>

            {menuOpen && (
              <div
                id="season-menu"
                className="season-menu"
                role="menu"
                aria-label="Select seasonal color palette"
              >
                {SEASONS.map((option) => {
                  const isActive = option.id === season;
                  const tagText = option.isDefault
                    ? "Default"
                    : !option.hasCustomPalette
                      ? "Uses Default"
                      : null;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isActive}
                      className={`season-option${isActive ? " is-active" : ""}`}
                      onClick={() => {
                        onSelectSeason(option.id);
                        setMenuOpen(false);
                      }}
                    >
                      <span className="season-option-left">
                        <span className="season-swatches" aria-hidden="true">
                          {option.swatches.map((color) => (
                            <span
                              key={color}
                              className="season-swatch"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </span>
                        <span>{option.label}</span>
                      </span>
                      {tagText && <span className="season-tag">{tagText}</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="#top"
            className="back-to-top no-print"
            onClick={handleBackToTop}
          >
            <span>Back to top</span>
            <Icon name="chevronUp" />
          </a>
        </div>
      </div>
    </footer>
  );
}

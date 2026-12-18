import { useEffect, useRef, useState } from "react";
import { SEASONS } from "../data/resumeData";
import { Icon } from "./Icons";

export function SeasonPicker({
  season,
  autoSeason,
  onSelectSeason,
  placement = "up",
  id,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pickerRef = useRef(null);
  const menuId = `season-menu-${id}`;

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

  const currentSeason =
    SEASONS.find((item) => item.id === season) ||
    SEASONS.find((item) => item.isDefault);
  const autoSeasonMeta =
    SEASONS.find((item) => item.id === autoSeason) || currentSeason;
  const triggerSwatches =
    currentSeason.id === "auto"
      ? autoSeasonMeta.swatches
      : currentSeason.swatches;
  const triggerLabel =
    currentSeason.id === "auto"
      ? `Auto (${autoSeasonMeta.label})`
      : currentSeason.label;

  return (
    <div className="season-picker no-print" ref={pickerRef}>
      <button
        type="button"
        id={`season-picker-btn-${id}`}
        className="btn btn-secondary btn-sm season-btn"
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-controls={menuId}
        title="Change color palette"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span className="season-swatches" aria-hidden="true">
          {triggerSwatches.slice(0, 2).map((color) => (
            <span
              key={color}
              className="season-swatch"
              style={{ backgroundColor: color }}
            />
          ))}
        </span>
        <span className="season-btn-label">Palette: {triggerLabel}</span>
        <Icon name="chevronDown" />
      </button>

      {menuOpen && (
        <div
          id={menuId}
          className={`season-menu season-menu-${placement}`}
          role="menu"
          aria-label="Select seasonal color palette"
        >
          {SEASONS.map((option) => {
            const isActive = option.id === season;
            const optionSwatches =
              option.id === "auto" ? autoSeasonMeta.swatches : option.swatches;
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
                    {optionSwatches.map((color) => (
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
  );
}

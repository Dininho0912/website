import { Icon } from "./Icons";
import { SeasonPicker } from "./SeasonPicker";

export function Footer({ season, autoSeason, onSelectSeason }) {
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

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-note">
          Tomás Pereira da Silva · Informatics &amp; Computing Engineering · FEUP
        </p>

        <div className="footer-controls">
          <SeasonPicker
            id="footer"
            placement="up"
            season={season}
            autoSeason={autoSeason}
            onSelectSeason={onSelectSeason}
          />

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

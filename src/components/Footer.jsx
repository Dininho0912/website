import { Icon } from "./Icons";

export function Footer() {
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
        <a
          href="#top"
          className="back-to-top no-print"
          onClick={handleBackToTop}
        >
          <span>Back to top</span>
          <Icon name="chevronUp" />
        </a>
      </div>
    </footer>
  );
}

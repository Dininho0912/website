import { useEffect, useRef, useState } from "react";
import { LANGUAGES } from "../data/resumeData";

export function Languages() {
  const sectionRef = useRef(null);
  const [barsVisible, setBarsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setBarsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setBarsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="languages"
      ref={sectionRef}
      className="section section-alt section-anchor"
    >
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Communication</span>
          <h2 className="section-title">Languages</h2>
        </div>

        <div className="languages-grid">
          {LANGUAGES.map((lang) => (
            <article className="lang-card reveal" key={lang.name}>
              <div className="lang-header">
                <div>
                  <h3 className="lang-name">{lang.name}</h3>
                  <p className="lang-sub">{lang.subtitle}</p>
                </div>
                <span className={`badge ${lang.badgeClass}`}>{lang.badge}</span>
              </div>
              <div className="lang-meter-row">
                <div
                  className="lang-bar"
                  role="progressbar"
                  aria-valuenow={lang.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={lang.ariaLabel}
                >
                  <div
                    className="lang-bar-fill"
                    style={{ width: barsVisible ? `${lang.level}%` : "0%" }}
                  />
                </div>
                <span className="lang-percent">{lang.percentLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

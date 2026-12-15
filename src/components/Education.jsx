import { useState } from "react";
import { FEUP_COURSEWORK } from "../data/resumeData";
import { Icon } from "./Icons";

export function Education() {
  const [courseworkOpen, setCourseworkOpen] = useState(false);

  return (
    <section id="education" className="section section-anchor">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">Education</h2>
        </div>

        <article className="edu-card reveal">
          <div className="edu-timeline-marker" aria-hidden="true">
            <span className="marker-dot" />
          </div>
          <div className="edu-content">
            <div className="edu-top">
              <div>
                <h3 className="edu-degree">
                  Bachelor&apos;s in Informatics and Computing Engineering (L.EIC)
                </h3>
                <p className="edu-institution">
                  FEUP — Faculdade de Engenharia da Universidade do Porto
                  <span className="edu-location"> · Porto, Portugal</span>
                </p>
              </div>
              <span className="badge badge-accent">
                Sep 2023 – Present · Expected Jul 2027
              </span>
            </div>

            <p className="edu-summary">
              Comprehensive engineering curriculum combining computer science
              theory, software architecture, systems programming, databases, web
              and mobile development, data processing, and security fundamentals.
            </p>

            <div className="edu-actions">
              <button
                type="button"
                id="toggle-coursework"
                className="coursework-toggle no-print"
                aria-expanded={courseworkOpen}
                aria-controls="coursework-drawer"
                onClick={() => setCourseworkOpen((prev) => !prev)}
              >
                <span>Core Focus Areas &amp; Coursework</span>
                <Icon name="chevronDown" />
              </button>
            </div>

            <div
              id="coursework-drawer"
              className="coursework-drawer"
              hidden={!courseworkOpen}
            >
              <div className="coursework-grid">
                {FEUP_COURSEWORK.map((item) => (
                  <div className="coursework-item" key={item.title}>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        <article className="edu-card edu-card-secondary reveal">
          <div className="edu-timeline-marker" aria-hidden="true">
            <span className="marker-dot" />
          </div>
          <div className="edu-content">
            <div className="edu-top">
              <div>
                <h3 className="edu-degree">
                  Secondary School — Sciences and Technologies
                </h3>
                <p className="edu-institution">
                  Escola Secundária de Amarante
                  <span className="edu-location"> · Amarante, Porto</span>
                </p>
              </div>
              <span className="badge badge-native">2020 – 2023</span>
            </div>

            <p className="edu-summary">
              Completed the Sciences and Technologies track with an Honorable
              Mention (&quot;Honor Roll&quot; Student).
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

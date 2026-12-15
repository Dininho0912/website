import { Fragment } from "react";
import { PROFILE_METRICS } from "../data/resumeData";
import { Icon } from "./Icons";

export function Hero({ onPrint }) {
  return (
    <section id="about" className="hero-section section-anchor">
      <div className="container hero-grid">
        <div className="hero-content reveal">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>B.Sc. Student · FEUP (Universidade do Porto)</span>
          </div>

          <h1 className="hero-title">
            <span className="editable-name">Tomás Pereira da Silva</span>
            <span className="hero-role">
              Informatics &amp; Computing Engineering Student
            </span>
          </h1>

          <p className="hero-subtitle">
            Undergraduate in{" "}
            <strong>Informatics and Computing Engineering</strong> at{" "}
            <strong>
              FEUP — Faculdade de Engenharia da Universidade do Porto
            </strong>
            .
          </p>

          <p className="hero-description">
            Adaptable and motivated engineering student with strong
            communication skills, creative thinking, and a willingness to learn
            in dynamic environments. Committed to fostering collaboration and
            driving success across software development, data analysis,
            virtualization, and cybersecurity.
          </p>

          <div className="hero-cta no-print">
            <a href="#skills" className="btn btn-primary">
              <span>Explore Skills</span>
              <Icon name="arrowRight" />
            </a>
            <a href="#certificates" className="btn btn-secondary">
              View Certificates
            </a>
            <button
              type="button"
              id="hero-print-btn"
              className="btn btn-ghost"
              onClick={onPrint}
            >
              Print Resume
            </button>
          </div>
        </div>

        <aside className="profile-card reveal" aria-label="Quick Profile Summary">
          <div className="profile-card-header">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="profile-tag">profile.json</span>
          </div>
          <div className="profile-card-body">
            <dl className="profile-metrics">
              {PROFILE_METRICS.map((metric) => (
                <div className="metric-row" key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>
                    {metric.tags
                      ? metric.tags.map((tag, index) => (
                          <Fragment key={tag}>
                            {index > 0 && " · "}
                            <code>{tag}</code>
                          </Fragment>
                        ))
                      : metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}

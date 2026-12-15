import { CERTIFICATES } from "../data/resumeData";
import { Icon } from "./Icons";

export function Certificates() {
  return (
    <section id="certificates" className="section section-anchor">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Credentials &amp; Awards</span>
          <h2 className="section-title">Certificates &amp; Awards</h2>
          <p className="section-subtitle">
            Academic honors, language certifications, and extracurricular
            credentials.
          </p>
        </div>

        <div className="certificates-grid">
          {CERTIFICATES.map((cert, index) => (
            <article
              key={cert.slot}
              className="cert-slot is-filled reveal"
              data-slot={index + 1}
            >
              <div className="cert-slot-top">
                <span className="cert-number">{cert.slot}</span>
                <span className="cert-status-badge">{cert.status}</span>
              </div>
              <div className="cert-slot-body">
                <div className="cert-icon-frame" aria-hidden="true">
                  <Icon name="award" strokeWidth={1.75} />
                </div>
                <h3 className="cert-title">{cert.title}</h3>
                <dl className="cert-meta">
                  <div>
                    <dt>Issuing Organization</dt>
                    <dd>{cert.issuer}</dd>
                  </div>
                  <div>
                    <dt>{cert.dateLabel}</dt>
                    <dd>{cert.date}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

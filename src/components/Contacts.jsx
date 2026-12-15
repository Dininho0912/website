import { CONTACTS } from "../data/resumeData";
import { Icon } from "./Icons";

export function Contacts() {
  return (
    <section id="contacts" className="section section-anchor">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Get in Touch</span>
          <h2 className="section-title">Contacts</h2>
          <p className="section-subtitle">
            Open to internships, academic collaborations, and software
            engineering opportunities.
          </p>
        </div>

        <div className="contacts-grid reveal">
          {CONTACTS.map((contact) => {
            const content = (
              <>
                <div className="contact-icon" aria-hidden="true">
                  <Icon name={contact.icon} />
                </div>
                <div>
                  <span className="contact-label">{contact.label}</span>
                  <span className="contact-value">{contact.value}</span>
                </div>
              </>
            );

            if (contact.href) {
              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="contact-card"
                  {...(contact.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {content}
                </a>
              );
            }

            return (
              <div key={contact.label} className="contact-card">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

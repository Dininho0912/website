import { useMemo, useState } from "react";
import {
  SKILL_CATEGORIES,
  SOFT_SKILLS,
  TECHNICAL_SKILLS,
} from "../data/resumeData";
import { Icon } from "./Icons";

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSkills, setExpandedSkills] = useState(() => new Set());

  const filteredSkills = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return TECHNICAL_SKILLS.filter((skill) => {
      const matchesCategory =
        activeCategory === "all" || skill.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const searchable =
        `${skill.name} ${skill.domain} ${skill.brief} ${skill.detail}`.toLowerCase();
      return searchable.includes(query);
    });
  }, [activeCategory, searchQuery]);

  function toggleSkill(name) {
    setExpandedSkills((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  }

  return (
    <section id="skills" className="section section-alt section-anchor">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Core Competencies</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Filter by domain, search for a technology, or click any card to
            inspect practical capabilities.
          </p>
        </div>

        <div className="skills-toolbar reveal no-print">
          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filter technical skills by category"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  className={`filter-tab${isActive ? " active" : ""}`}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="skills-meta-controls">
            <label className="skill-search-wrap" htmlFor="skill-search">
              <Icon name="search" />
              <input
                type="search"
                id="skill-search"
                placeholder="Search skills..."
                aria-label="Search technical skills"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </label>
            <span id="skills-count" className="skills-count" aria-live="polite">
              Showing {filteredSkills.length} of {TECHNICAL_SKILLS.length} skills
            </span>
          </div>
        </div>

        <div className="skills-grid" id="skills-grid">
          {TECHNICAL_SKILLS.map((skill) => {
            const isVisible = filteredSkills.includes(skill);
            const isExpanded = expandedSkills.has(skill.name);

            return (
              <article
                key={skill.name}
                className={`skill-card reveal${isExpanded ? " is-expanded" : ""}`}
                data-category={skill.category}
                data-name={skill.name}
                tabIndex={0}
                aria-expanded={isExpanded}
                hidden={!isVisible}
                onClick={() => toggleSkill(skill.name)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleSkill(skill.name);
                  }
                }}
              >
                <div className="skill-card-head">
                  <div className="skill-icon" aria-hidden="true">
                    <Icon name={skill.icon} />
                  </div>
                  <span className="skill-domain">{skill.domain}</span>
                </div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-brief">{skill.brief}</p>
                <div className="skill-detail">
                  <p>{skill.detail}</p>
                </div>
              </article>
            );
          })}
        </div>

        <p
          id="skills-empty"
          className="skills-empty"
          hidden={filteredSkills.length > 0}
        >
          No skills match your current search or filter.
        </p>

        <div className="soft-skills-interests reveal">
          <div className="soft-card">
            <h3>Interpersonal &amp; Soft Skills</h3>
            <ul className="pill-list">
              {SOFT_SKILLS.map((softSkill) => (
                <li className="soft-pill" key={softSkill}>
                  {softSkill}
                </li>
              ))}
            </ul>
          </div>
          <div className="soft-card">
            <h3>Hobbies &amp; Interests</h3>
            <p>
              Passionate about the digital world and how society evolves through
              scientific breakthroughs. Enjoys traveling, discovering new
              environments, and learning as much as possible about every new
              place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

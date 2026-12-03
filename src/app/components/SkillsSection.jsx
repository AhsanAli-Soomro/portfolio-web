"use client";

import Reveal from "./Reveal";
import { siteConfig } from "@/config/site";

export default function SkillsSection({ sectionNumber = "03", id = "skills" }) {
  return (
    <section id={id} className="content-section skills-showcase" aria-labelledby="skills-heading">
      <Reveal className="section-heading">
        <div>
          <span className="section-index">{sectionNumber} / Tech Stack &amp; Capabilities</span>
          <h2 id="skills-heading">
            Engineered across<br />games, AI &amp; web.
          </h2>
        </div>
        <p>
          Leading with game engines and practical AI automation pipelines, backed by production full-stack engineering.
        </p>
      </Reveal>

      <div className="skills-pillars-grid">
        {siteConfig.skillGroups.map((group, idx) => (
          <Reveal as="article" className="glass-card skill-pillar-card" delay={idx * 110} key={group.title}>
            <div className="skill-pillar-top">
              <span className="card-number" style={{ position: "static" }}>{group.index}</span>
              <span className="skill-pillar-sub">{group.subtitle}</span>
            </div>
            <h3>{group.title}</h3>
            <div className="project-badges" style={{ marginTop: "14px" }}>
              {group.items.map((skill) => (
                <span className="project-badge" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

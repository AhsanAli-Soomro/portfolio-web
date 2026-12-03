"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IconArrowUpRight, IconMaximize } from "@tabler/icons-react";
import { PROJECT_CATEGORIES, projectsData } from "./data/projects";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";

export default function FeaturedProjects({ limit = 6 }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visibleProjects =
    activeCategory === "All"
      ? projectsData.slice(0, limit)
      : projectsData.filter((p) => p.category === activeCategory);

  const activeProject =
    selectedIndex !== null ? visibleProjects[selectedIndex] : null;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleProjects.length
    );
  };

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleProjects.length) % visibleProjects.length
    );
  };

  return (
    <section
      id="featured-projects"
      className="content-section projects-section"
      aria-labelledby="featured-heading"
    >
      <Reveal className="section-heading project-heading">
        <div>
          <span className="section-index">02 / Selected work</span>
          <h2 id="featured-heading">
            Games, AI workflows<br />&amp; full-stack builds.
          </h2>
        </div>
        <Link href="/Projects" className="text-link">
          View all {projectsData.length} projects <IconArrowUpRight size={18} />
        </Link>
      </Reveal>

      {/* 3-Pillar Category Filter Tabs */}
      <div className="project-filter-bar" role="tablist" aria-label="Filter projects by pillar">
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleCategoryChange(category)}
              className={`filter-pill ${isActive ? "active" : ""}`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project, index) => (
          <Reveal
            as="article"
            className="project-card"
            delay={(index % 3) * 100}
            key={project.slug}
          >
            <Link href={`/Projects/${project.slug}`} aria-label={`Open ${project.title}`}>
              <div className="project-image-wrap">
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.category} project by Ahsan Ali Soomro`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="project-image"
                />
                {project.category && (
                  <span className="project-category-chip">{project.category}</span>
                )}
                <span className="project-open"><IconArrowUpRight /></span>
              </div>
            </Link>
            <div className="project-info">
              <span>{index < 9 ? `0${index + 1}` : index + 1}</span>
              <div>
                <Link href={`/Projects/${project.slug}`}>
                  {project.role && (
                    <div className="project-role-line">{project.role}</div>
                  )}
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </Link>

                {project.techStack?.length > 0 && (
                  <div className="project-badges" aria-label="Tech stack">
                    {project.techStack.map((tech) => (
                      <span className="project-badge" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-card-actions">
                  <Link
                    href={`/Projects/${project.slug}`}
                    className="read-link"
                    style={{ marginTop: 0 }}
                  >
                    {project.cta?.breakdownLabel || "View details"}{" "}
                    <IconArrowUpRight size={15} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="quick-view-btn"
                    aria-label={`Quick preview of ${project.title}`}
                  >
                    <IconMaximize size={14} /> Quick Preview
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setSelectedIndex(null)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}
    </section>
  );
}

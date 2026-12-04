"use client";

import Image from "next/image";
import Link from "next/link";
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandGooglePlay,
  IconBrandLinkedin,
  IconDownload,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react";
import Reveal from "./Reveal";
import { siteConfig } from "@/config/site";

function DevToIcon({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M7.42 10.05c-.18-.12-.46-.23-.84-.23H5.13v4.37h1.43c.39 0 .68-.1.86-.24.23-.17.35-.47.35-.93v-2.04c0-.46-.12-.76-.35-.93zm-1.3 2.99v-1.85h.41c.28 0 .42.14.42.43v.99c0 .29-.14.43-.42.43h-.41zM20.89 3H3.11A2.11 2.11 0 0 0 1 5.11v13.78A2.11 2.11 0 0 0 3.11 21h17.78A2.11 2.11 0 0 0 23 18.89V5.11A2.11 2.11 0 0 0 20.89 3zM8.34 13.91c-.34.49-.9.76-1.63.76H4.13V9.33h2.62c.71 0 1.25.26 1.59.74.27.38.41.9.41 1.55v.74c0 .65-.14 1.17-.41 1.55zm4.84-2.82h-1.92v.87h1.79v.99h-1.79v.91h1.92v1.01h-2.92V9.33h2.92v1.76zm6.69 0l-1.39 3.58h-1.07l-1.39-3.58V14.8h-1.01V9.33h1.49l1.45 3.73 1.45-3.73h1.47v5.47h-1.01v-3.71z" />
    </svg>
  );
}

const experience = [
  {
    role: "Indie Game Developer & AI Workflows Builder",
    company: "AHS Studio (ahsstudio) · Mobile & Steam Releases",
    date: "2024 — Present",
    points: [
      "Developing Dead Trail - Sector 7 (Zombie Jungle Survival), a 3D tactical FPS in Unity 6 (URP) & C# targeting Mobile and Steam with an 8-weapon modular arsenal, ADS alignment, skinned-mesh dismemberment, and shop/inventory systems.",
      "Published Arrow Out live on Google Play Store (com.ahsstudio.arrowout) alongside a 100-in-1 HTML5/Phaser offline arcade suite and 3D Wizard's Chess in Three.js.",
      "Engineered Python-based AI content/video automation pipelines, LLM integrations, and multi-step AI agent workflows.",
    ],
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Verge Systems · WebHR & Product Engineering",
    date: "Apr 2024 — Present",
    points: [
      "Building scalable product interfaces, reusable component systems, and backend integrations with React.js, Next.js, Node.js, and TypeScript.",
      "Improved application performance and Core Web Vitals through state optimization, lazy loading, and caching.",
      "Collaborating with cross-functional product and engineering teams to deliver reliable full-stack features and ETL workflows.",
    ],
  },
  {
    role: "Full-Stack / Frontend Developer & Infrastructure",
    company: "WebSolve · GENTEC Soft",
    date: "Jun 2023 — Jan 2024",
    points: [
      "Built responsive web platforms and client applications across React, JavaScript, PHP, and MySQL/MongoDB.",
      "Reduced system downtime through proactive network monitoring and secure operational infrastructure setup.",
    ],
  },
];

const featuredProjects = [
  {
    title: "Dead Trail: Sector 7 — 3D Tactical Zombie Survival FPS",
    subtitle: "AHS Studio (ahsstudio) · Solo Game Developer & Gameplay Programmer · Unity 6 (URP), C#",
    href: "/Projects/dead-trail",
    points: [
      "Engineered a modular tactical arsenal (Dual Pistols, M4A1 Carbine, Pump Shotgun, AK-47, G36C, FAMAS, SCAR-H, Marksman DMR) with modular optics (Iron Sights, Red Dot, Holo, 2x, 4x, 6x Sniper) and Combat Shop & Armory progression (Coins, Weapon Skins, Loadout Inventory).",
      "Built a real-time skinned-mesh dismemberment system in C# using runtime BakeMesh vertex and bone-weight extraction for physically simulated limb detachment.",
      "Designed the 100-Kill Survival Challenge culminating in the Mutant Alpha Boss encounter, paired with 3D spatial soundscapes and procedural combat feedback.",
      "Developed ergonomic mobile touch HUD controls (virtual joystick, auto-fire, ADS zoom) hardware-optimized for smooth Android and Steam performance in Unity 6 URP.",
    ],
  },
  {
    title: "Arrow Out — Published Mobile Puzzle Game (Google Play)",
    subtitle: "Game Developer & Publisher · Phaser 3, React, HTML5 Canvas",
    href: "/Projects/arrow-out",
    externalUrl: "https://play.google.com/store/apps/details?id=com.ahsstudio.arrowout",
    externalLabel: "Google Play",
    points: [
      "Published and live on Google Play Store (com.ahsstudio.arrowout) with responsive mobile touch controls and smooth level progression.",
      "Engineered clean puzzle mechanics, cross-device UI scaling, and compliant ad mediation (AdMob & Start.io).",
    ],
  },
  {
    title: "AI Content & Workflow Automation Pipelines",
    subtitle: "AI Automation Builder · Python, AI Agents, LLM Integrations, ETL",
    href: "/Projects/ai-content-video-pipeline",
    points: [
      "Built automated AI content/video generation pipelines combining LLM scripting, voice/asset synthesis, and automated rendering.",
      "Designed AI agent workflows and ETL pipelines syncing REST APIs with MySQL/MongoDB data stores.",
    ],
  },
];

const orderedSkills = siteConfig.skillGroups.flatMap((group) => group.items);

export default function Resume() {
  return (
    <main className="inner-page resume-page">
      <header className="resume-header page-container">
        <div className="resume-avatar hero-animate">
          <Image
            src={siteConfig.heroImage}
            alt="Ahsan Ali Soomro (Ahsan Soomro) — Game Developer, AI Workflows Builder & Full-Stack Engineer"
            fill
            priority
            className="about-image"
          />
        </div>
        <div className="resume-intro hero-animate">
          <span className="section-index">Résumé / Experience</span>
          <h1>Ahsan Ali Soomro</h1>
          <p>
            Game Developer (Unity 6 · C# · Godot) · AI Workflows · Full-Stack Engineer
          </p>
          <div className="resume-contact">
            <a href={`mailto:${siteConfig.email}`}><IconMail /> {siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone}`}><IconPhone /> Call</a>
            <span><IconMapPin /> Hyderabad, Pakistan · Remote</span>
          </div>
        </div>
        <a href="/Ahsan Ali Soomro - CV.pdf" download className="button-primary hero-animate">
          Download PDF <IconDownload size={18} />
        </a>
      </header>

      <div className="page-container resume-layout">
        <aside className="resume-sidebar">
          <Reveal className="resume-block">
            <span className="section-index">Profile</span>
            <p>
              Game Developer (Mobile &amp; Steam), AI Automation &amp; Workflows Builder, and Full-Stack Engineer shipping Unity 6/Godot games, LLM automation pipelines, and scalable React/Next.js systems.
            </p>
          </Reveal>
          <Reveal className="resume-block" delay={80}>
            <span className="section-index">Core skills</span>
            <div className="resume-skills">
              {orderedSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </Reveal>
          <Reveal className="resume-block" delay={120}>
            <span className="section-index">Connect</span>
            <div className="resume-links">
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
              >
                <IconBrandLinkedin /> LinkedIn
              </a>
              <a
                href={siteConfig.socialLinks.github}
                target="_blank"
                rel="me noopener noreferrer"
              >
                <IconBrandGithub /> GitHub
              </a>
              <a
                href={siteConfig.socialLinks.googlePlayArrowOut}
                target="_blank"
                rel="me noopener noreferrer"
              >
                <IconBrandGooglePlay /> Google Play (Arrow Out)
              </a>
              <a
                href={siteConfig.socialLinks.devto}
                target="_blank"
                rel="me noopener noreferrer"
              >
                <DevToIcon /> DEV.to
              </a>
            </div>
          </Reveal>
        </aside>

        <div className="resume-main">
          <Reveal>
            <span className="section-index">01 / Experience</span>
            <h2 className="resume-section-title">Where I&apos;ve built &amp; shipped.</h2>
          </Reveal>
          <div className="timeline">
            {experience.map((job, i) => (
              <Reveal as="article" className="timeline-item" delay={i * 100} key={job.role}>
                <span className="timeline-dot" />
                <div className="timeline-top">
                  <div>
                    <h3>{job.role}</h3>
                    <p>{job.company}</p>
                  </div>
                  <time>{job.date}</time>
                </div>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="education-block">
            <span className="section-index">02 / Featured Projects</span>
            <h2 className="resume-section-title">Games, AI &amp; Systems.</h2>
            <div className="timeline">
              {featuredProjects.map((proj, i) => (
                <Reveal as="article" className="timeline-item" delay={i * 100} key={proj.title}>
                  <span className="timeline-dot" />
                  <div className="timeline-top">
                    <div>
                      <h3>{proj.title}</h3>
                      <p>{proj.subtitle}</p>
                    </div>
                    <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                      {proj.externalUrl && (
                        <a
                          href={proj.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link"
                          style={{ fontSize: "12px", whiteSpace: "nowrap" }}
                        >
                          {proj.externalLabel} <IconArrowUpRight size={15} />
                        </a>
                      )}
                      <Link
                        href={proj.href}
                        className="text-link"
                        style={{ fontSize: "12px", whiteSpace: "nowrap", height: "fit-content" }}
                      >
                        Case study <IconArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                  <ul>
                    {proj.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal className="education-block">
            <span className="section-index">03 / Education</span>
            <h2 className="resume-section-title">Learning foundation.</h2>
            <div className="education-card">
              <div>
                <h3>BS Software Engineering</h3>
                <p>Isra University, Hyderabad</p>
              </div>
              <span>2018 — 2022</span>
            </div>
            <div className="education-card">
              <div>
                <h3>Graphic Design Certification</h3>
                <p>Isra University · NAVTTC</p>
              </div>
              <span>2017 — 2018</span>
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}

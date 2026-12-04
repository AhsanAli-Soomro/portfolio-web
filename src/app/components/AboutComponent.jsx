"use client";

import Image from "next/image";
import Link from "next/link";
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandGooglePlay,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";
import Cards from "./Cards";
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

export default function About() {
  return (
    <main className="inner-page">
      <section className="about-hero page-container" aria-labelledby="about-heading">
        <div className="about-copy">
          <span className="section-index hero-animate">About / 01</span>
          <h1 id="about-heading" className="page-title hero-animate">
            Ahsan Ali Soomro
          </h1>
          <p className="page-lead hero-animate">
            Ahsan Ali Soomro (Ahsan Soomro) is a Game Developer (Unity 6 · C# · Godot), AI Automation &amp; Workflows Builder, and Full-Stack Engineer based in Hyderabad, Pakistan. I design and ship Mobile &amp; Steam games, engineer practical AI agent pipelines, and build scalable React/Next.js applications.
          </p>
          <div className="about-actions hero-animate">
            <Link href="/Hire" className="button-primary">
              Remote Roles &amp; Contact <IconArrowUpRight size={18} />
            </Link>
            <a href={`mailto:${siteConfig.email}`} className="button-ghost">
              Email Ahsan <IconMail size={17} />
            </a>
          </div>
          <div className="about-socials hero-animate" aria-label="Professional Profiles">
            <a
              href={siteConfig.socialLinks.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="LinkedIn profile of Ahsan Ali Soomro"
            >
              <IconBrandLinkedin /> LinkedIn
            </a>
            <a
              href={siteConfig.socialLinks.github}
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="GitHub profile of Ahsan Ali Soomro"
            >
              <IconBrandGithub /> GitHub
            </a>
            <a
              href={siteConfig.socialLinks.googlePlayArrowOut}
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="Arrow Out live on Google Play Store"
            >
              <IconBrandGooglePlay /> Arrow Out (Google Play)
            </a>
            <a
              href={siteConfig.socialLinks.devto}
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="DEV.to profile of Ahsan Ali Soomro"
            >
              <DevToIcon /> DEV.to
            </a>
          </div>
        </div>
        <div className="about-portrait hero-animate">
          <div className="about-image-wrap">
            <Image
              src={siteConfig.heroImage}
              alt="Ahsan Ali Soomro (Ahsan Soomro) — Game Developer, AI Workflows Builder & Full-Stack Engineer"
              fill
              priority
              className="about-image"
            />
          </div>
          <div className="experience-badge">
            <strong>4+</strong>
            <span>Years building<br />games &amp; software</span>
          </div>
        </div>
      </section>

      <section className="page-container about-story" aria-labelledby="story-heading">
        <Reveal className="story-heading">
          <span className="section-index">The story / 02</span>
          <h2 id="story-heading">
            Building games, autonomous AI workflows &amp; resilient web systems.
          </h2>
        </Reveal>
        <Reveal className="story-copy" delay={100}>
          <p>
            On the game development front, I build interactive experiences from core mechanics to store deployment—including my live Google Play puzzle title <strong>Arrow Out</strong> and my flagship 3D tactical survival shooter <strong>Dead Trail - Sector 7 (Zombie Jungle Survival)</strong> built in Unity 6 (URP) &amp; C# for Mobile and Steam, alongside Godot 4, Phaser 3, and Three.js builds.
          </p>
          <p>
            In AI &amp; automation, I design practical LLM integrations, autonomous task agents, and Python-powered content/video generation and ETL pipelines that turn repetitive multi-hour production steps into dependable automated workflows.
          </p>
          <p>
            Backed by consolidated full-stack engineering experience across React.js, Next.js, Node.js, TypeScript, PHP, MongoDB, and MySQL, I partner with remote teams and studios worldwide to ship polished software that performs reliably in production.
          </p>
        </Reveal>
      </section>

      <section className="page-container stack-section" aria-labelledby="toolkit-heading">
        <Reveal>
          <span className="section-index">Toolkit / 03</span>
          <h2 id="toolkit-heading" className="subpage-title">
            Skills &amp; Tech Stack.
          </h2>
        </Reveal>
        <div className="skills-pillars-grid" style={{ marginTop: "40px" }}>
          {siteConfig.skillGroups.map((group, idx) => (
            <Reveal
              as="article"
              className="glass-card skill-pillar-card"
              delay={idx * 100}
              key={group.title}
            >
              <div className="skill-pillar-top">
                <span className="card-number" style={{ position: "static" }}>
                  {group.index}
                </span>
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
      <Cards />
    </main>
  );
}

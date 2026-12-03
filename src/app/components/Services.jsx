"use client";

import { IconCpu, IconDeviceGamepad2, IconCode, IconArrowUpRight } from "@tabler/icons-react";
import Reveal from "./Reveal";

const services = [
  {
    number: "01",
    title: "Game Development",
    desc: "Designing and shipping mobile and Steam games using Unity 6 (URP), C#, Godot 4, and Phaser 3 — from combat mechanics and procedural VFX to 60 FPS optimization.",
    icon: IconDeviceGamepad2,
    metric: "Mobile · Steam",
  },
  {
    number: "02",
    title: "AI & Automation",
    desc: "Building practical AI agents, LLM integrations, Python automation scripts, and end-to-end automated content and video production pipelines.",
    icon: IconCpu,
    metric: "AI Agents · LLMs",
  },
  {
    number: "03",
    title: "Full-Stack Engineering",
    desc: "Engineering scalable web platforms, real-time dashboards, and ETL data pipelines with React.js, Next.js, Node.js, TypeScript, PHP, and MongoDB/MySQL.",
    icon: IconCode,
    metric: "React · Next.js",
  },
];

export default function Services() {
  return (
    <section id="services" className="content-section" aria-labelledby="services-heading">
      <Reveal className="section-heading">
        <div>
          <span className="section-index">01 / Core pillars</span>
          <h2 id="services-heading">
            Games, AI workflows<br />&amp; scalable systems.
          </h2>
        </div>
        <p>
          Combining gameplay engineering, intelligent automation, and full-stack web architecture to ship interactive products that perform.
        </p>
      </Reveal>
      <div className="services-grid">
        {services.map((service, index) => {
          const ServiceIcon = service.icon;
          return (
            <Reveal
              as="article"
              className="glass-card service-card"
              delay={index * 130}
              key={service.title}
            >
              <span className="card-number">{service.number}</span>
              <div className="service-icon">
                <ServiceIcon size={27} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <div className="card-footer">
                <span>{service.metric}</span>
                <IconArrowUpRight size={20} />
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

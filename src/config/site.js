/**
 * Centralized Site Configuration & SEO Constants
 *
 * Update SITE_URL here to update canonical URLs, sitemaps, Open Graph,
 * Twitter cards, and JSON-LD structured data site-wide.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ahsanalisoomro.vercel.app";

export const siteConfig = {
  name: "Ahsan Ali Soomro",
  alternateName: "Ahsan Soomro",
  role: "Game Developer (Unity 6 · C# · Godot) | AI Workflows | Full-Stack Engineer",
  shortRole: "Game Developer, AI Workflows & Full-Stack Engineer",
  secondaryRole: "Mobile & Steam Game Developer · AI Automation Builder",
  tagline:
    "Game Developer (Unity 6 · C# · Godot) | Building Mobile & Steam Games + AI Workflows | Full-Stack (React/Next.js)",

  // SEO Metadata
  defaultTitle:
    "Ahsan Ali Soomro — Game Developer (Unity 6 · C# · Godot) | AI Workflows | Full-Stack Engineer",
  titleTemplate: "%s | Ahsan Ali Soomro",
  description:
    "Portfolio of Ahsan Ali Soomro (Ahsan Soomro) — Game Developer (Unity 6, C#, Godot) shipping Mobile & Steam games, AI automation workflows, and full-stack Next.js apps.",
  personDescription:
    "Ahsan Ali Soomro (Ahsan Soomro) is a Game Developer specializing in Unity 6, C#, and Godot, an AI Automation & Workflows Builder, and a Full-Stack Engineer based in Hyderabad, Pakistan, and founder of AHS Studio (ahsstudio).",
  url: SITE_URL,
  ogImage: `${SITE_URL}/ahsan-ali-soomro.jpg`,
  heroImage: "/ahsan-ali-soomro.jpg",
  studio: {
    name: "ahsstudio",
    alternateName: "AHS Studio",
  },
  email: "ahsanalisoomro147@gmail.com",
  phone: "+923173215380",
  googleSiteVerification: "BHq22lYaWsktu4xjtVQSfesRcXb-QFHwQPMbZxMBJhs",

  // Location (city and country only, no street address)
  location: {
    city: "Hyderabad",
    country: "Pakistan",
    addressCountry: "PK",
    display: "Hyderabad, Pakistan",
  },

  // Ordered skills for structured data (knowsAbout) — Game Dev & AI lead first
  skills: [
    "Unity 6 (URP)",
    "C#",
    "Godot 4",
    "Phaser 3",
    "Three.js",
    "Mobile & Steam Game Architecture",
    "UI/UX & Gameplay Systems",
    "AI Agents",
    "Workflow Automation",
    "LLM Integrations",
    "Python",
    "Automated Media/Content Pipelines",
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "PHP",
    "MongoDB",
    "MySQL",
    "ETL Pipelines",
  ],

  // Grouped skill pillars for UI sections
  skillGroups: [
    {
      index: "01",
      title: "Game Development",
      subtitle: "Mobile & Steam Builds",
      items: [
        "Unity 6 (URP)",
        "C#",
        "Godot 4",
        "Phaser 3",
        "Three.js",
        "Mobile & Steam Game Architecture",
        "UI/UX & Gameplay Systems",
      ],
    },
    {
      index: "02",
      title: "AI & Automation",
      subtitle: "Agents & Pipelines",
      items: [
        "AI Agents",
        "Workflow Automation",
        "LLM Integrations",
        "Python",
        "Automated Media/Content Pipelines",
      ],
    },
    {
      index: "03",
      title: "Full-Stack & Data",
      subtitle: "Web Platforms & APIs",
      items: [
        "React.js",
        "Next.js",
        "JavaScript / TypeScript",
        "Node.js",
        "PHP",
        "MongoDB",
        "MySQL",
        "ETL Pipelines",
      ],
    },
  ],

  // Social & Developer Profiles
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/ahsanali-soomro",
    github: "https://github.com/AhsanAli-Soomro",
    googlePlayArrowOut:
      "https://play.google.com/store/apps/details?id=com.ahsstudio.arrowout",
    devto: "https://dev.to/ahsanali_soomro",
    twitter: "https://twitter.com/AhsanAli3860",
    facebook: "https://www.facebook.com/ahsanali.king.92",
    instagram: "https://www.instagram.com/soomroahsan_ali/",
  },

  // Authoritative identity URLs for Person schema sameAs
  sameAs: [
    "https://www.wikidata.org/wiki/Q142378172",
    "https://www.linkedin.com/in/ahsanali-soomro",
    "https://github.com/AhsanAli-Soomro",
    "https://play.google.com/store/apps/details?id=com.ahsstudio.arrowout",
    "https://dev.to/ahsanali_soomro",
    "https://twitter.com/AhsanAli3860",
    "https://www.facebook.com/ahsanali.king.92",
    "https://www.instagram.com/soomroahsan_ali/",
  ],
};

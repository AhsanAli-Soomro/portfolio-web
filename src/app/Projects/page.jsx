import Projects from "../components/Projects";
import { SITE_URL, siteConfig } from "@/config/site";

const pageUrl = `${SITE_URL}/Projects`;

export const metadata = {
  title: "Games, AI & Web Projects — Game Developer | AI Workflows | Full-Stack Engineer",
  description:
    "Explore Mobile & Steam games (Dead Trail - Sector 7, Arrow Out, 3D Wizard's Chess), AI automation workflows, and Full-Stack React/Next.js builds by Ahsan Ali Soomro.",
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    url: pageUrl,
    title: "Projects by Ahsan Ali Soomro — Game Developer | AI Workflows | Full-Stack",
    siteName: siteConfig.name,
    description:
      "Mobile & Steam games built with Unity 6, C#, Godot & Phaser, AI automation pipelines, and Full-Stack React/Next.js applications.",
    images: [
      {
        url: siteConfig.ogImage,
        secureUrl: siteConfig.ogImage,
        width: 1024,
        height: 1024,
        type: "image/jpeg",
        alt: "Projects by Ahsan Ali Soomro — Game Developer, AI Workflows & Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects by Ahsan Ali Soomro — Game Dev, AI Workflows & Full-Stack",
    description:
      "Mobile & Steam games, AI automation pipelines, and full-stack web apps engineered by Ahsan Ali Soomro.",
    images: [siteConfig.ogImage],
  },
  robots: { index: true, follow: true },
};

export default function ProjectsListPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Projects by Ahsan Ali Soomro — Game Developer | AI Workflows | Full-Stack",
    description:
      "Portfolio of Game Development, AI & Automation, and Full-Stack Web projects engineered by Ahsan Ali Soomro.",
    isPartOf: { "@id": `${SITE_URL}#website` },
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: siteConfig.name,
      alternateName: [siteConfig.alternateName],
    },
  };

  return (
    <>
      <script
        id="ld-projects"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Projects />
    </>
  );
}

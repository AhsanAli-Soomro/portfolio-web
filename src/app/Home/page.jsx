import Hero from "../components/Hero";
import Services from "../components/Services";
import FeaturedProjects from "../components/FeaturedProjects";
import SkillsSection from "../components/SkillsSection";
import ContactCta from "../components/ContactCta";
import { SITE_URL, siteConfig } from "@/config/site";

export const metadata = {
  title: siteConfig.defaultTitle,
  description: siteConfig.description,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: siteConfig.defaultTitle,
    siteName: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        secureUrl: siteConfig.ogImage,
        width: 1024,
        height: 1024,
        type: "image/jpeg",
        alt: `${siteConfig.name} — Game Developer (Unity 6 · C# · Godot) | AI Workflows | Full-Stack Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

export default function HomePage() {
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}#webpage`,
    url: SITE_URL,
    name: siteConfig.defaultTitle,
    description: siteConfig.description,
    isPartOf: { "@id": `${SITE_URL}#website` },
    about: { "@id": `${SITE_URL}#person` },
  };

  return (
    <main className="site-shell">
      <script
        id="ld-home"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />
      <div className="site-grid" aria-hidden="true" />
      <div className="orb orb-one" aria-hidden="true" />
      <div className="orb orb-two" aria-hidden="true" />
      <Hero />
      <Services />
      <FeaturedProjects limit={6} />
      <SkillsSection sectionNumber="03" id="skills" />
      <ContactCta />
    </main>
  );
}

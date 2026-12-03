import Resume from "../components/Resume";
import { SITE_URL, siteConfig } from "@/config/site";

const pageUrl = `${SITE_URL}/Resume`;

export const metadata = {
  title: "Résumé — Game Developer (Unity 6 · C# · Godot) | AI Workflows | Full-Stack Engineer",
  description:
    "Résumé of Ahsan Ali Soomro (Ahsan Soomro) — Game Developer (Mobile & Steam), AI Automation & Workflows Builder, and Full-Stack Engineer.",
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "profile",
    url: pageUrl,
    title: "Résumé — Ahsan Ali Soomro | Game Developer, AI Workflows & Full-Stack Engineer",
    siteName: siteConfig.name,
    description:
      "Experience, shipped games, AI automation pipelines, and full-stack engineering skills of Ahsan Ali Soomro.",
    images: [
      {
        url: siteConfig.ogImage,
        secureUrl: siteConfig.ogImage,
        width: 1024,
        height: 1024,
        type: "image/jpeg",
        alt: "Ahsan Ali Soomro — Résumé",
      },
    ],
    firstName: "Ahsan",
    lastName: "Soomro",
  },
  twitter: {
    card: "summary_large_image",
    title: "Résumé — Ahsan Ali Soomro | Game Developer & Full-Stack Engineer",
    description:
      "Mobile & Steam game development, AI workflows, and full-stack engineering experience of Ahsan Ali Soomro.",
    images: [siteConfig.ogImage],
  },
  robots: { index: true, follow: true },
};

export default function ResumePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Résumé — Ahsan Ali Soomro",
        description:
          "Resume/CV of Ahsan Ali Soomro — Game Developer (Unity 6, C#, Godot), AI Workflows Builder, and Full-Stack Engineer.",
        isPartOf: { "@id": `${SITE_URL}#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        about: { "@id": `${SITE_URL}#person` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Resume", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        id="ld-resume"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Resume />
    </>
  );
}

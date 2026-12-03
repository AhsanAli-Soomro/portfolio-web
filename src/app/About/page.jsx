import About from "../components/AboutComponent";
import { SITE_URL, siteConfig } from "@/config/site";

const pageUrl = `${SITE_URL}/About`;

export const metadata = {
  title: "About — Game Developer (Unity 6 · C# · Godot) | AI Workflows | Full-Stack Engineer",
  description:
    "About Ahsan Ali Soomro (Ahsan Soomro) — Game Developer (Mobile & Steam), AI Automation & Workflows Builder, and Full-Stack Engineer based in Hyderabad, Pakistan.",
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "profile",
    url: pageUrl,
    title: "About Ahsan Ali Soomro — Game Developer | AI Workflows | Full-Stack Engineer",
    siteName: siteConfig.name,
    description:
      "Game Developer (Unity 6, C#, Godot 4), AI Automation Pipelines & Agents Builder, and Full-Stack React/Next.js Engineer.",
    images: [
      {
        url: siteConfig.ogImage,
        secureUrl: siteConfig.ogImage,
        width: 1024,
        height: 1024,
        type: "image/jpeg",
        alt: "Ahsan Ali Soomro — Game Developer, AI Workflows & Full-Stack Engineer",
      },
    ],
    firstName: "Ahsan",
    lastName: "Soomro",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Ahsan Ali Soomro — Game Developer | AI Workflows | Full-Stack Engineer",
    description:
      "Game Developer (Unity 6, C#, Godot), AI Automation Pipelines, and Full-Stack React/Next.js Engineer.",
    images: [siteConfig.ogImage],
  },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  const faqs = [
    {
      q: "What game engines and stacks does Ahsan Ali Soomro specialize in?",
      a: "Ahsan builds Mobile and Steam games in Unity 6 (URP), C#, Godot 4, Phaser 3, and Three.js, alongside AI automation pipelines in Python and full-stack apps with React.js, Next.js, Node.js, PHP, MongoDB, and MySQL.",
    },
    {
      q: "What AI and automation systems does Ahsan build?",
      a: "Ahsan engineers AI agents, LLM workflow automation, automated content and video pipelines, and ETL pipelines for businesses and creators.",
    },
    {
      q: "Is Ahsan Ali Soomro open to remote roles and collaborations?",
      a: "Yes. Based in Hyderabad, Pakistan, Ahsan is available for remote Game Developer, AI Workflow, and Full-Stack Engineer roles as well as studio collaborations.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "About Ahsan Ali Soomro — Game Developer | AI Workflows | Full-Stack Engineer",
        description:
          "About Ahsan Ali Soomro (Ahsan Soomro) — Game Developer (Mobile & Steam), AI Automation Builder, and Full-Stack Engineer.",
        isPartOf: { "@id": `${SITE_URL}#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        id="ld-about"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <About />
    </>
  );
}

import Hire from "../components/Hire";
import { SITE_URL, siteConfig } from "@/config/site";

const pageUrl = `${SITE_URL}/Hire`;

export const metadata = {
  title: "Hire & Contact — Game Developer | AI Workflows | Full-Stack Engineer",
  description:
    "Reach out to Ahsan Ali Soomro (Ahsan Soomro) for remote Game Development (Unity 6, C#, Godot), AI Automation Workflows, and Full-Stack React/Next.js roles.",
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    url: pageUrl,
    title: "Hire Ahsan Ali Soomro — Game Developer | AI Workflows | Full-Stack Engineer",
    siteName: siteConfig.name,
    description:
      "Available for remote roles and collaborations in Mobile & Steam Game Development, AI Automation Pipelines, and Full-Stack Engineering.",
    images: [
      {
        url: siteConfig.ogImage,
        secureUrl: siteConfig.ogImage,
        width: 1024,
        height: 1024,
        type: "image/jpeg",
        alt: "Hire Ahsan Ali Soomro — Game Developer, AI Workflows & Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Ahsan Ali Soomro — Game Developer | AI Workflows | Full-Stack",
    description:
      "Open to remote Game Dev, AI Automation, and Full-Stack Engineering roles and collaborations.",
    images: [siteConfig.ogImage],
  },
  robots: { index: true, follow: true },
};

export default function HirePage() {
  const faqs = [
    {
      q: "What roles and collaborations is Ahsan Ali Soomro open to?",
      a: "Ahsan is open to remote Game Developer (Unity 6, C#, Godot), AI Automation & Workflows Builder, and Full-Stack Engineer roles as well as studio collaborations.",
    },
    {
      q: "Is Ahsan available for remote international teams?",
      a: "Yes, Ahsan is based in Hyderabad, Pakistan, and collaborates seamlessly with remote teams across global time zones.",
    },
    {
      q: "How quickly can I expect a response?",
      a: "Ahsan typically responds to new project enquiries and interview requests within 24 hours.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["WebPage", "ContactPage"],
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Hire Ahsan Ali Soomro — Game Developer | AI Workflows | Full-Stack Engineer",
        description:
          "Contact Ahsan Ali Soomro for Game Development, AI Workflow Automation, and Full-Stack Engineering.",
        isPartOf: { "@id": `${SITE_URL}#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        about: { "@id": `${SITE_URL}#person` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Hire", item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        name: "Game Development, AI Workflows & Full-Stack Engineering",
        serviceType: "Software & Game Development",
        areaServed: "Worldwide",
        provider: { "@id": `${SITE_URL}#person` },
        description:
          "Mobile & Steam game development in Unity 6 / C# / Godot, AI agent & content automation pipelines, and Full-Stack React/Next.js systems.",
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: pageUrl,
        },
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
        id="ld-hire"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hire />
    </>
  );
}

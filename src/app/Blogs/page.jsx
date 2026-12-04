import BlogsPage from "../components/BlogsPage";
import { blogsData } from "../components/data/blogs";
import { SITE_URL, siteConfig } from "@/config/site";

const pageUrl = `${SITE_URL}/Blogs`;

export const metadata = {
  title: "Blogs & Articles — Game Dev, AI Workflows & Full-Stack",
  description:
    "Explore technical articles by Ahsan Ali Soomro (Ahsan Soomro) covering Game Development (Unity 6, C#, Godot), AI Automation & Workflows, and Full-Stack Engineering.",
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    url: pageUrl,
    title: "Blogs & Articles by Ahsan Ali Soomro — Game Dev, AI & Full-Stack",
    siteName: siteConfig.name,
    description:
      "Insights and tutorials on Game Development (Unity 6, C#, Godot), AI Automation & Workflows, and Full-Stack React/Next.js Engineering.",
    images: [
      {
        url: siteConfig.ogImage,
        secureUrl: siteConfig.ogImage,
        width: 1024,
        height: 1024,
        type: "image/jpeg",
        alt: "Blogs by Ahsan Ali Soomro (Ahsan Soomro)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs by Ahsan Ali Soomro — Game Dev, AI Workflows & Full-Stack",
    description:
      "Articles and tutorials on Unity 6, C#, Godot, AI automation workflows, and Full-Stack React/Next.js engineering.",
    images: [siteConfig.ogImage],
  },
  robots: { index: true, follow: true },
};

export default function BlogsListPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Blogs & Articles by Ahsan Ali Soomro (Ahsan Soomro)",
        description:
          "Blogs and technical insights by Ahsan Ali Soomro on Next.js, React, TypeScript, and software engineering.",
        isPartOf: { "@id": `${SITE_URL}#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blogs", item: pageUrl },
        ],
      },
      {
        "@type": "Blog",
        "@id": `${pageUrl}#blog`,
        name: "Ahsan Ali Soomro (Ahsan Soomro) — Articles & Insights",
        url: pageUrl,
        description:
          "Technical articles and tutorials by Ahsan Ali Soomro on Next.js, React, TypeScript, and modern web engineering.",
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}#person`,
          name: siteConfig.name,
          alternateName: [siteConfig.alternateName],
          url: SITE_URL,
        },
        blogPost: blogsData.map((b) => ({
          "@type": "BlogPosting",
          headline: b.title,
          url: `${SITE_URL}/Blogs/${b.slug}`,
          description: b.description,
          image: b.image ? `${SITE_URL}${b.image}` : siteConfig.ogImage,
          author: {
            "@type": "Person",
            "@id": `${SITE_URL}#person`,
            name: siteConfig.name,
            alternateName: [siteConfig.alternateName],
            url: SITE_URL,
          },
          datePublished: b.datePublished,
        })),
      },
    ],
  };

  return (
    <>
      <script
        id="ld-blogs"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogsPage />
    </>
  );
}

import { SITE_URL } from "../config/site.js";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "Google-adstxt",
        allow: "/app-ads.txt",
      },
      {
        userAgent: "Mediapartners-Google",
        allow: "/",
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/client-portal/", "/Text"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

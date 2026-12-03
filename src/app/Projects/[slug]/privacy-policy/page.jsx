import { notFound } from "next/navigation";

import { privacyPoliciesData } from "@/app/components/data/privacyPoliciesData";
import PrivacyPolicy from "@/app/components/PrivacyPolicy";
import { SITE_URL } from "@/config/site";

export async function generateStaticParams() {
  return privacyPoliciesData.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const privacyPolicy = privacyPoliciesData.find(
    (item) => item.slug === slug
  );

  if (!privacyPolicy) {
    return {};
  }

  const pageUrl = `${SITE_URL}/Projects/${privacyPolicy.slug}/privacy-policy`;
  const title = `${privacyPolicy.appName} Privacy Policy`;
  const description =
    privacyPolicy.intro ||
    `Read the official privacy policy for ${privacyPolicy.appName}${privacyPolicy.developer ? ` by ${privacyPolicy.developer}` : ""}.`;

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "website",
      url: pageUrl,
      title,
      description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPolicyPage({ params }) {
  const { slug } = await params;

  const privacyPolicy = privacyPoliciesData.find(
    (item) => item.slug === slug
  );

  if (!privacyPolicy) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#f4f7fb] px-4 py-1 mt-10">
      <PrivacyPolicy data={privacyPolicy} />
    </div>
  );
}

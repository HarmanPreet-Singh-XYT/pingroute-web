import type { Metadata } from "next";
import { GITHUB_URL } from "@/lib/links";

const SITE_NAME = "PingRoute";
const SITE_URL = "https://pingroute.harmanita.com";
const DEFAULT_OG_IMAGE = "/images/screenshot-2.png";

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "macOS, Windows, Linux, iOS, Android",
    description:
      "PingRoute is a modern, high-performance network diagnostic and multi-flow telemetry tool combining traceroute and real-time ping monitoring.",
    url: SITE_URL,
    image: `${SITE_URL}/images/screenshot-2.png`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    license: "https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html",
    softwareVersion: "1.0.0",
    downloadUrl: GITHUB_URL,
  };
}

export function pageMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const fullTitle = `${title} — ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      images: [ogImage],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

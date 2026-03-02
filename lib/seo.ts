import type { Metadata } from "next";
import { hero, site } from "@/data/site-content";

interface MetadataInput {
  title?: string;
  description?: string;
  pathname?: string;
  image?: string;
  keywords?: string[];
}

export const toAbsoluteUrl = (pathname: string) =>
  new URL(pathname, site.domain).toString();

export function buildMetadata({
  title,
  description,
  pathname = "/",
  image = hero.backgroundImage,
  keywords = [],
}: MetadataInput = {}): Metadata {
  const fullTitle = title ? `${title} | Shahrisabz Tourism` : site.defaultTitle;
  const finalDescription = description ?? site.description;
  const finalKeywords = [...site.keywords, ...keywords];

  return {
    title: title ?? site.defaultTitle,
    description: finalDescription,
    keywords: finalKeywords,
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      title: fullTitle,
      description: finalDescription,
      type: "website",
      locale: "uz_UZ",
      siteName: site.name,
      url: toAbsoluteUrl(pathname),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title ?? site.defaultTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: finalDescription,
      images: [image],
    },
  };
}

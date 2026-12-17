import type { ComponentProps } from "react";
import type { Faq } from "@/components/landing/content";
import { comparisons, COMPARE_UPDATED } from "@/components/landing/compare";
import { guides, GUIDES_UPDATED } from "@/components/landing/guides";
import { BLOG_UPDATED, posts } from "@/components/landing/blog";
import { DOWNLOAD } from "@/lib/download";

export const SITE_URL = "https://macdissect.com";
export const SITE_NAME = "MacDissect";
/** 1200×630 social preview, shown when a page is shared (Slack, X, iMessage, LinkedIn…). */
export const OG_IMAGE = { url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 };

type HeadOptions = {
  /** Route path, e.g. "/pricing". Used for the canonical URL and og:url. */
  path: string;
  title: string;
  description: string;
  /** Pages that must stay out of search results (sign-in, account, activation). */
  noindex?: boolean;
  /** Schema.org objects rendered as JSON-LD for rich results. */
  jsonLd?: Record<string, unknown>[];
  /** Social preview for pages about another product (defaults to MacDissect's). */
  image?: { url: string; width: number; height: number; alt: string };
  /** og:site_name override for another product's pages. */
  siteName?: string;
};

type MetaTag = ComponentProps<"meta">;

/** Everything a page needs for search engines and link previews, from one place. */
export function pageHead({
  path,
  title,
  description,
  noindex,
  jsonLd = [],
  image = { ...OG_IMAGE, alt: "MacDissect disk space analyzer for Mac" },
  siteName = SITE_NAME,
}: HeadOptions): {
  meta: MetaTag[];
  links: ComponentProps<"link">[];
} {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "robots",
        content: noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
      },
      { property: "og:site_name", content: siteName },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image.url },
      { property: "og:image:width", content: String(image.width) },
      { property: "og:image:height", content: String(image.height) },
      { property: "og:image:alt", content: image.alt },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image.url },
      // TanStack Router renders `script:ld+json` entries as JSON-LD scripts; its meta type doesn't model them.
      ...jsonLd.map((data) => ({ "script:ld+json": data }) as unknown as MetaTag),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Link preview and site name for every Sprigly page. */
export const SPRIGLY_SOCIAL = {
  siteName: "Sprigly",
  image: {
    url: `${SITE_URL}/product/sprigly-og.png`,
    width: 1200,
    height: 630,
    alt: "Sprigly AI calorie counter and macro tracker for iPhone",
  },
};

/** Link preview and site name for every Hand Duel page. */
export const HANDDUEL_SOCIAL = {
  siteName: "Rock Paper Scissors: Hand Duel",
  image: {
    url: `${SITE_URL}/product/handduel-og.png`,
    width: 1200,
    height: 630,
    alt: "Rock Paper Scissors: Hand Duel, the camera hand game for iPhone",
  },
};

export const ASTRAAI_SOCIAL = {
  siteName: "AstraAI",
  image: {
    url: `${SITE_URL}/product/astraai-og.png`,
    width: 1200,
    height: 630,
    alt: "AstraAI, the AI astrologer for iPhone: horoscope, kundli, tarot and compatibility",
  },
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  alternateName: "Mac Dissect",
  url: SITE_URL,
  logo: `${SITE_URL}/og-image.png`,
  sameAs: [
    "https://github.com/BugHunter-Coder/disk-whisperer-mac",
    "https://peerpush.com/p/macdissect",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "Mac Dissect",
  url: SITE_URL,
};

/** The app itself: lets Google show it as software with its price and platform. */
export const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  alternateName: "Mac Dissect",
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  description:
    "Disk space analyzer for Mac: treemap and sunburst views, large file finder, safe cleanup of caches and build files, and disk growth history. Scans stay on your Mac.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "macOS 14 Sonoma or later",
  softwareVersion: DOWNLOAD.version,
  fileSize: DOWNLOAD.size,
  downloadUrl: `${SITE_URL}/download`,
  url: SITE_URL,
  screenshot: [
    `${SITE_URL}/product/explore-treemap.png`,
    `${SITE_URL}/product/explore-sunburst.png`,
    `${SITE_URL}/product/cleanup.png`,
  ],
  offers: [
    { "@type": "Offer", name: "MacDissect Free", price: "0", priceCurrency: "USD" },
    {
      "@type": "Offer",
      name: "MacDissect Pro (lifetime license)",
      price: "10.00",
      priceCurrency: "USD",
      url: `${SITE_URL}/pricing`,
    },
  ],
};

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** A how-to or comparison page, so search engines know who wrote it and when. */
export function articleJsonLd({
  path,
  title,
  description,
  updated,
  published = updated,
  type = "Article",
}: {
  path: string;
  title: string;
  description: string;
  updated: string;
  published?: string;
  type?: "Article" | "BlogPosting";
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    headline: title,
    description,
    url: `${SITE_URL}${path}`,
    image: OG_IMAGE.url,
    datePublished: published,
    dateModified: updated,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

/** Public pages listed in the sitemap. Sign-in, account and activation pages are excluded. */
export const SITEMAP_PAGES: {
  path: string;
  priority: string;
  changefreq: string;
  lastmod: string;
}[] = [
  { path: "/", priority: "1.0", changefreq: "weekly", lastmod: "2026-09-17" },
  { path: "/download", priority: "0.9", changefreq: "weekly", lastmod: "2026-09-17" },
  { path: "/pricing", priority: "0.8", changefreq: "monthly", lastmod: "2026-10-05" },
  { path: "/guides", priority: "0.7", changefreq: "weekly", lastmod: GUIDES_UPDATED },
  ...guides.map((g) => ({
    path: `/guides/${g.slug}`,
    priority: "0.7",
    changefreq: "monthly",
    lastmod: GUIDES_UPDATED,
  })),
  { path: "/blog", priority: "0.7", changefreq: "weekly", lastmod: BLOG_UPDATED },
  ...posts.map((p) => ({
    path: `/blog/${p.slug}`,
    priority: "0.7",
    changefreq: "monthly",
    lastmod: p.updated,
  })),
  ...comparisons.map((c) => ({
    path: `/compare/${c.slug}`,
    priority: "0.6",
    changefreq: "monthly",
    lastmod: COMPARE_UPDATED,
  })),
  { path: "/privacy", priority: "0.4", changefreq: "yearly", lastmod: "2026-09-17" },
  { path: "/products", priority: "0.6", changefreq: "monthly", lastmod: "2026-09-30" },
  { path: "/apps/insectscan", priority: "0.5", changefreq: "monthly", lastmod: "2026-09-21" },
  {
    path: "/apps/insectscan/privacy",
    priority: "0.3",
    changefreq: "yearly",
    lastmod: "2026-09-21",
  },
  {
    path: "/apps/insectscan/support",
    priority: "0.3",
    changefreq: "monthly",
    lastmod: "2026-09-21",
  },
  {
    path: "/apps/insectscan/terms",
    priority: "0.3",
    changefreq: "yearly",
    lastmod: "2026-09-21",
  },
  { path: "/apps/sprigly", priority: "0.7", changefreq: "weekly", lastmod: "2026-09-27" },
  { path: "/apps/sprigly/privacy", priority: "0.3", changefreq: "yearly", lastmod: "2026-09-24" },
  {
    path: "/apps/sprigly/support",
    priority: "0.3",
    changefreq: "monthly",
    lastmod: "2026-09-24",
  },
  { path: "/apps/sprigly/terms", priority: "0.3", changefreq: "yearly", lastmod: "2026-09-24" },
  { path: "/apps/hand-duel", priority: "0.7", changefreq: "weekly", lastmod: "2026-09-28" },
  {
    path: "/apps/hand-duel/privacy",
    priority: "0.3",
    changefreq: "yearly",
    lastmod: "2026-09-28",
  },
  {
    path: "/apps/hand-duel/support",
    priority: "0.3",
    changefreq: "monthly",
    lastmod: "2026-09-28",
  },
  {
    path: "/apps/hand-duel/terms",
    priority: "0.3",
    changefreq: "yearly",
    lastmod: "2026-09-28",
  },
  {
    path: "/apps/photo-cleanup/privacy",
    priority: "0.3",
    changefreq: "yearly",
    lastmod: "2026-12-17",
  },
  {
    path: "/apps/photo-cleanup/support",
    priority: "0.3",
    changefreq: "monthly",
    lastmod: "2026-12-17",
  },
  { path: "/apps/astraai", priority: "0.7", changefreq: "weekly", lastmod: "2026-09-30" },
  { path: "/apps/astraai/privacy", priority: "0.3", changefreq: "yearly", lastmod: "2026-09-30" },
  {
    path: "/apps/astraai/support",
    priority: "0.3",
    changefreq: "monthly",
    lastmod: "2026-09-30",
  },
  { path: "/apps/astraai/terms", priority: "0.3", changefreq: "yearly", lastmod: "2026-09-30" },
];

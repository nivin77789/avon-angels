import { useEffect } from "react";
import {
  SITE_NAME,
  SITE_URL,
  SITE_LOGO_URL,
  ORG_ID,
  WEBSITE_ID,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/data/siteConfig";

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  robots?: string;
  type?: "website" | "article";
  image?: string;
  breadcrumbs?: BreadcrumbSchemaItem[];
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

export const SEOHead = ({
  title,
  description,
  path,
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  type = "website",
  image = SITE_LOGO_URL,
  breadcrumbs,
  schema,
}: SEOHeadProps) => {
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;

  useEffect(() => {
    document.documentElement.lang = "en-GB";
    document.title = title;

    // Basic meta
    setMetaTag('meta[name="description"]', { name: "description", content: description });
    setMetaTag('meta[name="robots"]', { name: "robots", content: robots });

    // Canonical link
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Open Graph
    setMetaTag('meta[property="og:title"]', { property: "og:title", content: title });
    setMetaTag('meta[property="og:description"]', { property: "og:description", content: description });
    setMetaTag('meta[property="og:url"]', { property: "og:url", content: canonicalUrl });
    setMetaTag('meta[property="og:type"]', { property: "og:type", content: type });
    setMetaTag('meta[property="og:image"]', { property: "og:image", content: image });
    setMetaTag('meta[property="og:site_name"]', { property: "og:site_name", content: SITE_NAME });
    setMetaTag('meta[property="og:locale"]', { property: "og:locale", content: "en_GB" });

    // Twitter / X
    setMetaTag('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    setMetaTag('meta[name="twitter:title"]', { name: "twitter:title", content: title });
    setMetaTag('meta[name="twitter:description"]', { name: "twitter:description", content: description });
    setMetaTag('meta[name="twitter:image"]', { name: "twitter:image", content: image });

    // Schema.org JSON-LD @graph
    const existingScripts = document.head.querySelectorAll('script[type="application/ld+json"]');
    existingScripts.forEach((s) => s.remove());

    if (!robots.startsWith("noindex")) {
      const graph: Record<string, unknown>[] = [
        buildOrganizationSchema(),
        buildWebsiteSchema(),
        {
          "@type": "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description,
          inLanguage: "en-GB",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORG_ID },
        },
      ];

      if (breadcrumbs && breadcrumbs.length > 0) {
        graph.push({
          "@type": "BreadcrumbList",
          "@id": `${canonicalUrl}#breadcrumb`,
          itemListElement: breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: `${SITE_URL}${crumb.path === "/" ? "" : crumb.path}`,
          })),
        });
      }

      if (schema) {
        if (Array.isArray(schema)) {
          graph.push(...schema);
        } else {
          graph.push(schema);
        }
      }

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-ld", "true");
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": graph,
      });
      document.head.appendChild(script);
    }
  }, [title, description, canonicalUrl, robots, type, image, breadcrumbs, schema]);

  return null;
};

export default SEOHead;

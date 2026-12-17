export const SITE_URL = "https://mxma.space";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function absoluteUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).href;
}

export const identityGraph = [
  {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Htet Myat Aung",
    url: `${SITE_URL}/`,
    jobTitle: "Frontend Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yangon",
      addressCountry: "MM",
    },
    sameAs: ["https://github.com/ko-htet-myat", "https://linkedin.com/in/htet-myat-aung-hma"],
  },
  {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Htet Myat Aung | Frontend Developer",
    url: `${SITE_URL}/`,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  },
];

export function jsonLd(graph: Record<string, unknown>[]) {
  return {
    type: "application/ld+json",
    // Keep text from terminating the script element during server rendering.
    children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
      /</g,
      "\\u003c",
    ),
  };
}

export function pageHead({
  title,
  description,
  path,
  image = "/og.png",
  imageAlt = "Htet Myat Aung frontend developer portfolio",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: "Htet Myat Aung" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Htet Myat Aung" },
      { property: "og:locale", content: "en_US" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

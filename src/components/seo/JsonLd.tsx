import { capabilities, experience, site, siteUrl } from "@/data/site";

/** Escape "<" so JSON content can't break out of the script tag. */
const serialize = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export function JsonLd() {
  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: site.name,
    alternateName: site.alternateNames,
    jobTitle: site.title,
    description: site.summary,
    url: siteUrl,
    image: `${siteUrl}/logo.png`,
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    sameAs: [site.linkedin, site.github],
    knowsAbout: Array.from(
      new Set(capabilities.flatMap((c) => c.skills.slice(0, 5)))
    ),
    worksFor: {
      "@type": "Organization",
      name: experience[0].company,
    },
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: `${site.name}, ${site.title}`,
        mainEntity: { "@id": `${siteUrl}/#person` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialize(graph) }}
    />
  );
}

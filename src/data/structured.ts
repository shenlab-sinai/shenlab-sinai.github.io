import { site, pi, publicationGroups } from "./lab";
import type { Page } from "./pages";

export function structuredData(page: Page, base: URL) {
  const url = (path: string) => new URL(path, base).href;
  const lab = { "@id": url("/#lab") };
  const director = { "@id": url("/people/#li-shen") };
  const website = { "@id": url("/#website") };
  const institution = { "@type": "CollegeOrUniversity", name: site.institution };
  const papers = page.name === "Publications" ? {
    "@type": "ItemList",
    itemListElement: publicationGroups.flatMap(group => group.papers).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": p.schemaType ?? "ScholarlyArticle",
        name: p.title,
        datePublished: String(p.year),
        author: p.authors.map(({ name }) => ({
          "@type": name.endsWith("Consortium") ? "Organization" : "Person",
          name,
        })),
        citation: p.title + ". " + p.venue + " (" + p.year + ").",
        identifier: p.doi,
        url: p.doi ? "https://doi.org/" + p.doi : p.links?.Paper ?? p.links?.Website,
      },
    })),
  } : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...website, "@type": "WebSite", name: site.name, url: base.href, publisher: lab },
      {
        ...lab, "@type": "ResearchOrganization", name: site.name, url: base.href,
        logo: url("/shen-lab.png"), parentOrganization: institution,
        sameAs: [site.github, site.lab], member: director,
      },
      {
        ...director, "@type": "Person", name: "Li Shen", honorificSuffix: "PhD",
        jobTitle: pi.role, affiliation: institution, worksFor: lab,
        url: url("/people/"), sameAs: [pi.url, site.scholar], image: url("/li-shen.jpg"),
      },
      {
        "@type": papers ? "CollectionPage" : "WebPage",
        name: page.title, description: page.description, url: url(page.path),
        isPartOf: website, about: lab, mainEntity: papers,
      },
    ],
  };
}

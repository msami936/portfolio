import { certifications, education, experience, profile, site } from "@/content/site";

/** schema.org Person + WebSite graph, helping search engines understand the page. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: profile.name,
        url: site.url,
        jobTitle: profile.role,
        description: profile.summary,
        email: `mailto:${profile.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Helsinki", addressCountry: "FI" },
        sameAs: [profile.links.github, profile.links.linkedin],
        alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
        worksFor: { "@type": "CollegeOrUniversity", name: "University of Helsinki" },
        hasOccupation: experience.map((r) => ({ "@type": "Occupation", name: r.title })),
        hasCredential: certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.name,
          recognizedBy: { "@type": "Organization", name: c.issuer },
        })),
        knowsAbout: [
          "Software Engineering",
          "Full-Stack Development",
          "Large Language Models",
          "Retrieval-Augmented Generation",
          "Multi-Agent Systems",
          "React",
          "Next.js",
          "Node.js",
          "Python",
          "Laravel",
          "Docker",
          "Kubernetes",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: `${profile.name} — Portfolio`,
        about: { "@id": `${site.url}/#person` },
        inLanguage: "en",
      },
    ],
  };
}

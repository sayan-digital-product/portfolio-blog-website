import { certifications, education, languages, profile, stack } from "../content/profile";

// schema.org description of the person, so search engines and AI assistants can
// tie this page to the LinkedIn profile and blog. Facts come from the page itself.
export default function StructuredData() {
  const person = {
    "@type": "Person",
    "@id": `${profile.url}/#person`,
    name: profile.name,
    url: `${profile.url}/`,
    image: `${profile.url}${profile.photo}`,
    jobTitle: profile.role,
    description: profile.seoDescription,
    worksFor: { "@type": "Organization", name: profile.company },
    address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    knowsAbout: ["Enterprise architecture", "Generative AI", "Modernisation", "Engineering leadership", ...stack.flatMap((group) => group.items)],
    knowsLanguage: languages,
    hasCredential: certifications.flatMap((group) =>
      group.items.map((cert) => ({
        "@type": "EducationalOccupationalCredential",
        name: cert.name,
        recognizedBy: { "@type": "Organization", name: cert.issuer },
        ...(cert.url && { url: cert.url }),
      })),
    ),
    sameAs: [profile.linkedin, profile.blog],
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${profile.url}/#website`, url: `${profile.url}/`, name: profile.name },
      { "@type": "ProfilePage", "@id": `${profile.url}/#page`, url: `${profile.url}/`, name: profile.seoTitle, mainEntity: person },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

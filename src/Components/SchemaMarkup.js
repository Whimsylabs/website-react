import React from "react";
import { Helmet } from "react-helmet-async";

// Only used by the development shell. Published pages get their complete,
// localised structured data from scripts/metadata-injector.js during SSR.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://whimsylabs.ai/#organization",
  name: "WhimsyLabs",
  url: "https://whimsylabs.ai/",
  logo: "https://whimsylabs.ai/images/logo.png",
};

const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "WhimsyLabs Virtual Laboratory",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Desktop and VR",
  description: "Teachers can adapt a practical, replay the steps a pupil took and review suggested marks.",
  publisher: { "@id": organization["@id"] },
};

export default function SchemaMarkup() {
  const home = typeof window !== "undefined" && window.location.pathname === "/";
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(organization)}</script>
      {home && <script type="application/ld+json">{JSON.stringify(software)}</script>}
    </Helmet>
  );
}

import type { Metadata } from "next";

export type ProductContent = {
  name: string;
  path: string;
  title: string;
  category: string;
  description: string;
  introduction: string;
  image: string;
  imageAlt: string;
  heroImage?: string;
  heroImageAlt?: string;
  overview: { heading: string; paragraphs: string[] };
  features: { title: string; description: string }[];
  workflow: { title: string; description: string }[];
  questions: { question: string; answer: string }[];
};

export const electronicLogbooks: ProductContent = {
  name: "eLogbook",
  path: "/electronic-logbooks",
  title: "Electronic Logbooks for Fisheries",
  category: "Electronic catch reporting",
  description:
    "Electronic logbooks for recording fishing activity and catch data, connected to The Fisheries Manager for fisheries reporting and operational oversight.",
  introduction:
    "Fisheries Technologies provides electronic logbooks for recording fishing activity and catch data. Connected to The Fisheries Manager (TFM), eLogbook brings electronic catch reporting into a shared fisheries management system.",
  heroImage: "/images/products/elogbook-hero-shoreside-review.png",
  heroImageAlt: "Shore-side review of submitted electronic fishing logbooks, with inset views of catch reporting on a commercial vessel and a small-boat smartphone",
  image: "/images/products/elogbook-card-natural.png",
  imageAlt: "Shore-side review of submitted fishing logbooks, with catch reporting on a commercial vessel and small-boat smartphone",
  overview: {
    heading: "Connect fishing activity with fisheries management",
    paragraphs: [
      "Electronic logbooks provide a digital record of fishing activity. Within TFM, eLogbooks form part of the data collection capabilities alongside landing surveys and landing declarations. Together, these sources help fisheries authorities build a connected view of activity at sea and at landing sites.",
      "For fisheries authorities and vessel operators, electronic catch reporting provides a common starting point for reviewing fisheries information. Connecting logbook records with the wider management platform supports operational oversight and the use of catch data in fisheries reporting and analytics.",
      "Reporting requirements differ between fisheries and jurisdictions. A product demonstration is an opportunity to discuss the records, reporting processes and connections needed for your operation.",
    ],
  },
  features: [
    { title: "Fishing activity records", description: "Capture fishing activity in electronic logbooks, bringing vessel reporting into a digital fisheries workflow." },
    { title: "Electronic catch reporting", description: "Record catch data as part of fisheries data collection and reporting." },
    { title: "Connected data collection", description: "Bring electronic logbook information into the same platform as landing surveys and landing declarations." },
    { title: "Operational oversight", description: "Connect reported fisheries data with TFM's wider monitoring, reporting and operational analytics capabilities." },
  ],
  workflow: [
    { title: "Record", description: "Create electronic records of fishing activity and catch data." },
    { title: "Connect", description: "Bring logbook reporting into The Fisheries Manager alongside other fisheries data sources." },
    { title: "Review", description: "Use connected fisheries information to support reporting, operational oversight and decision-making." },
  ],
  questions: [
    { question: "What is an electronic fishing logbook?", answer: "An electronic fishing logbook, or eLogbook, is a digital record of fishing activity and catch data. Fisheries Technologies connects this reporting with The Fisheries Manager." },
    { question: "How does eLogbook relate to TFM?", answer: "Electronic logbooks are part of TFM's data collection capabilities, alongside landing surveys and landing declarations. They connect vessel reporting with the wider fisheries management platform." },
    { question: "Can we discuss our local reporting requirements?", answer: "Yes. Contact Fisheries Technologies to discuss your fisheries, reporting requirements and intended workflows, and request a demonstration of the relevant capabilities." },
  ],
};

export const marineEcosystemMonitoring: ProductContent = {
  name: "ECO",
  path: "/marine-ecosystem-monitoring",
  title: "ECO — Marine Ecosystem Monitoring",
  category: "Environmental & habitat monitoring",
  description:
    "ECO supports marine ecosystem monitoring, marine habitat monitoring and water quality monitoring through connected field surveys, site maps and dashboards.",
  introduction:
    "ECO is the marine ecosystem monitoring module within The Fisheries Manager (TFM). It connects marine habitat monitoring, water quality monitoring and field observations in a shared workspace for understanding ecosystem conditions and changes over time.",
  image: "/images/products/eco-field-monitoring.png",
  imageAlt: "Marine scientist recording water quality observations on a tablet, with coral reef and seagrass monitoring scenes",
  overview: {
    heading: "Bring environmental observations into context",
    paragraphs: [
      "Marine ecosystem monitoring depends on knowing where, when and how observations were collected. ECO links environmental records to monitoring sites and field visits, giving teams the location, timing and fieldwork context needed to compare observations across sites and periods.",
      "The monitoring site register records site identifiers, habitat classifications, geographic coordinates and physical characteristics. Monitoring events connect field visits to these sites, capturing dates, arrival and departure times, survey methods, field conditions and notes.",
      "An overview dashboard brings together indicators, measurement trends, recent events, priority alerts and time since the latest site survey. A geographic map places monitoring sites and observations in context through selectable data layers. Teams can search, filter, review and maintain records for each observation category.",
    ],
  },
  features: [
    { title: "Ocean acidification & water quality", description: "Record pH, water quality and carbonate chemistry measurements linked to monitoring sites and survey events." },
    { title: "Coral reef health", description: "Capture coral cover, bleaching and reef condition to support the review of sensitive marine habitats." },
    { title: "Seagrass monitoring", description: "Record seagrass species, cover, shoot density and epiphyte load in the context of site surveys." },
    { title: "Sargassum observations", description: "Track sargassum presence, density, biomass and removal requirements." },
    { title: "Environmental incidents", description: "Document invasive species, habitat damage, water quality incidents and fishing-related activity." },
    { title: "Maps, dashboards & review", description: "Review geographic data layers, trends and alerts, with Draft, Submitted and Approved event statuses showing recording and review progress." },
  ],
  workflow: [
    { title: "Register monitoring sites", description: "Define locations, habitat classifications and physical characteristics in a shared site register." },
    { title: "Record field visits", description: "Capture survey methods, field conditions and environmental observations against each monitoring event." },
    { title: "Review conditions & trends", description: "Compare sites and periods through maps and dashboards, and prioritise follow-up on habitats and significant incidents." },
  ],
  questions: [
    { question: "What does Marine Ecosystem Monitoring cover?", answer: "ECO supports observations of ocean acidification and water quality, coral reef health, seagrass, sargassum and other environmental incidents. Records are linked to monitoring sites and field visits." },
    { question: "Is ECO part of The Fisheries Manager?", answer: "Yes. ECO is the environmental and habitat monitoring module within TFM." },
    { question: "How does ECO support monitoring decisions?", answer: "ECO connects observations with their fieldwork context so teams can compare sites and periods, identify issues requiring attention and prioritise monitoring. The quality of that overview depends on consistent data entry, monitoring coverage and effective review." },
  ],
};

export function productMetadata(product: ProductContent): Metadata {
  const title = `${product.title} | Fisheries Technologies`;
  const image = "/images/opengraph-fishtech2.png";
  return {
    title: product.title,
    description: product.description,
    alternates: { canonical: product.path },
    openGraph: {
      title,
      description: product.description,
      url: product.path,
      siteName: "Fisheries Technologies",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: product.title }],
    },
    twitter: { card: "summary_large_image", title, description: product.description, images: [image] },
  };
}

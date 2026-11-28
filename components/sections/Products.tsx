import { BookOpen, Layers, Waves } from "lucide-react";
import FeatureCard from "@/components/ui/FeatureCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { electronicLogbooks, marineEcosystemMonitoring } from "@/data/products";

export default function Products() {
  return (
    <section id="products" className="site-section site-section--white">
      <div className="site-container">
        <SectionHeader
          eyebrow="Our Products"
          title={<>Connected tools. <span>Purpose-built for fisheries.</span></>}
          description="Explore The Fisheries Manager, electronic logbooks for fisheries reporting and Marine Ecosystem Monitoring for environmental and habitat observations."
        />
        <div className="projects-grid">
          <FeatureCard
            eyebrow="Fisheries management"
            title="The Fisheries Manager"
            description="An integrated platform connecting fisheries data collection, governance, monitoring, compliance and operational intelligence."
            image="/images/platform/governance.png"
            imageAlt="Illustration of digital fisheries governance and administration"
            icon={Layers}
            href="/#platform"
            items={["Fisheries governance", "Monitoring & compliance", "Operational analytics"]}
          />
          <FeatureCard
            eyebrow="Electronic catch reporting"
            title="Electronic Logbooks — eLogbook"
            description={electronicLogbooks.description}
            image={electronicLogbooks.image}
            imageAlt={electronicLogbooks.imageAlt}
            icon={BookOpen}
            href={electronicLogbooks.path}
            items={["Fishing activity records", "Catch reporting", "Connected fisheries data"]}
          />
          <FeatureCard
            eyebrow="Environment & habitats"
            title="ECO — Marine Ecosystem Monitoring"
            description={marineEcosystemMonitoring.description}
            image={marineEcosystemMonitoring.image}
            imageAlt={marineEcosystemMonitoring.imageAlt}
            icon={Waves}
            href={marineEcosystemMonitoring.path}
            items={["Monitoring sites & field surveys", "Water quality & habitat observations", "Geographic maps & dashboards"]}
          />
        </div>
      </div>
    </section>
  );
}

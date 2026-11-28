import Image from "next/image";
import Link from "next/link";
import { MapPin, ClipboardList, ChartNoAxesCombined, Compass, Microscope, Building2, Check, ChevronDown } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EcoObservationExplorer from "@/components/products/EcoObservationExplorer";
import { marineEcosystemMonitoring as eco, productMetadata } from "@/data/products";

export const metadata = productMetadata(eco);
const demoHref = "mailto:info@fishtech.is?subject=ECO%20marine%20monitoring%20demo";
const workflow = [
  { icon: MapPin, title: "Define monitoring sites", text: "Build a site register with identifiers, habitat classifications, geographic coordinates and physical characteristics." },
  { icon: ClipboardList, title: "Record field observations", text: "Connect site visits with dates, survey methods, field conditions and observations of water quality and marine habitats." },
  { icon: ChartNoAxesCombined, title: "Review conditions & trends", text: "Bring records into maps and dashboards to compare sites, follow changes and prioritise monitoring." },
];

export default function MarineEcosystemMonitoringPage() {
  return (
    <>
      <Header />
      <main className="overflow-hidden bg-white pt-20 text-slate-950">
        <section className="bg-[linear-gradient(180deg,#f4f8ff_0%,#ffffff_100%)] pb-12 pt-8 sm:pb-16 sm:pt-12">
          <div className="site-container">
            <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap gap-2 text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-700">Home</Link><span aria-hidden="true">/</span><Link href="/#products" className="hover:text-blue-700">Our Products</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-slate-800">ECO</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div>
                <span className="section-eyebrow">ECO · Marine Ecosystem Monitoring</span>
                <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl xl:text-7xl">Observe the sea.<br /><span className="text-[#0d5df4]">Understand change.</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Connect monitoring sites, field surveys and environmental observations to understand marine ecosystems through The Fisheries Manager.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={demoHref} className="inline-flex min-h-11 items-center justify-center rounded-full bg-blue-700 px-6 py-3 text-sm font-semibold !text-white no-underline hover:bg-blue-800">Request a demo</a>
                  <Link href="#observations" className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 no-underline hover:border-blue-400">Explore monitoring areas</Link>
                </div>
                <ul className="mt-8 grid gap-3 text-sm text-slate-600">{["Marine habitat & water quality monitoring", "Site registers & field survey records", "Geographic maps, trends & review"].map((text) => <li key={text} className="flex items-center gap-3"><Check size={17} className="shrink-0 text-blue-600" aria-hidden="true" />{text}</li>)}</ul>
              </div>
              <figure className="min-w-0">
                <div className="overflow-hidden rounded-[21px] border border-slate-200 bg-white shadow-xl"><Image src={eco.image} alt={eco.imageAlt} width={1586} height={992} preload sizes="(max-width: 1024px) calc(100vw - 48px), 55vw" className="h-auto w-full" /></div>
                <figcaption className="mt-4 text-sm text-slate-500">Every observation. Connected to a place and a field visit.</figcaption>
              </figure>
            </div>
          </div>
        </section>
        <nav aria-label="On this page" className="border-y border-slate-200 bg-white"><div className="site-container flex flex-wrap gap-x-7 gap-y-1 py-3 text-sm font-semibold text-slate-600">{[["#workflow", "How it works"], ["#observations", "Monitoring areas"], ["#overview", "Maps & review"], ["#users", "Who it supports"], ["#questions", "Questions"]].map(([href, label]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center hover:text-blue-700">{label}</Link>)}</div></nav>

        <section id="workflow" className="site-section site-section--white" aria-labelledby="workflow-heading">
          <div className="site-container">
            <div className="max-w-3xl"><span className="section-eyebrow">A connected workflow</span><h2 id="workflow-heading" className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">From field observations<br /><span className="text-[#0d5df4]">to ecosystem understanding.</span></h2><p className="mt-5 text-lg leading-8 text-slate-600">ECO retains the location, timing and fieldwork context behind environmental records, so teams can compare observations across sites and periods.</p></div>
            <div className="mt-12 grid gap-9 md:grid-cols-3">{workflow.map(({ icon: Icon, title, text }) => <article key={title} className="border-t border-slate-200 pt-6"><Icon size={28} strokeWidth={1.6} className="mb-5 text-blue-600" aria-hidden="true" /><h3 className="text-xl font-semibold tracking-tight">{title}</h3><p className="mt-3 text-base leading-7 text-slate-600">{text}</p></article>)}</div>
          </div>
        </section>

        <section id="observations" className="site-section site-section--soft" aria-labelledby="observations-heading">
          <div className="site-container">
            <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16"><div><span className="section-eyebrow">What ECO monitors</span><h2 id="observations-heading" className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">Water conditions.<br /><span className="text-[#0d5df4]">Habitats. Environmental change.</span></h2></div><p className="max-w-xl text-lg leading-8 text-slate-600">Explore ocean acidification and water quality, coral reef health, seagrass habitats and sargassum monitoring, alongside invasive species, habitat damage and environmental incidents.</p></div>
            <EcoObservationExplorer />
            <p className="mt-8 max-w-4xl text-base leading-7 text-slate-600">Every observation is linked to a monitoring site and field visit, supporting comparisons across locations and over time.</p>
          </div>
        </section>

        <section id="overview" className="site-section site-section--white" aria-labelledby="overview-heading">
          <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-20">
            <div><span className="section-eyebrow">Maps, dashboards & review</span><h2 id="overview-heading" className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">See each record<br /><span className="text-[#0d5df4]">in its wider context.</span></h2><p className="mt-6 text-lg leading-8 text-slate-600">A shared view of monitoring coverage and observations helps teams decide where to look next.</p></div>
            <div className="divide-y divide-slate-200">{[
              ["Geographic context", "Place monitoring sites and observations on a map through selectable data layers, retaining the location behind every record."],
              ["Conditions & measurement trends", "Review indicators, recent events, measurement trends, priority alerts and time since the latest site survey."],
              ["Recording & review progress", "Follow monitoring events through Draft, Submitted and Approved statuses, and search, filter and maintain observation records."],
            ].map(([title, text]) => <div key={title} className="py-6 first:pt-0"><h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 text-base leading-7 text-slate-600">{text}</p></div>)}</div>
          </div>
        </section>

        <section id="users" className="site-section site-section--soft" aria-labelledby="users-heading">
          <div className="site-container">
            <span className="section-eyebrow">In the field. Across the team.</span><h2 id="users-heading" className="mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Different perspectives.<br /><span className="text-[#0d5df4]">A shared evidence base.</span></h2>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">{[
              { icon: Compass, title: "Field monitoring teams", text: "Keep site visits, survey methods and environmental observations together in a consistent monitoring record.", items: ["Site and visit information", "Field conditions and notes", "Structured environmental observations"] },
              { icon: Microscope, title: "Environmental specialists", text: "Review habitat observations and measurements with the fieldwork context needed to interpret changes.", items: ["Water quality and marine habitats", "Comparisons across sites and periods", "Searchable observation records"] },
              { icon: Building2, title: "Resource managers & authorities", text: "Use a shared overview to prioritise monitoring and follow up on sensitive habitats and significant incidents.", items: ["Monitoring coverage and recent surveys", "Geographic maps and dashboards", "Event review and follow-up"] },
            ].map(({ icon: Icon, title, text, items }) => <article key={title} className="feature-card"><div className="p-6 sm:p-8"><Icon size={28} strokeWidth={1.6} className="mb-6 text-blue-600" aria-hidden="true" /><h3 className="text-xl font-semibold tracking-tight">{title}</h3><p className="mt-4 text-base leading-7 text-slate-600">{text}</p><ul className="mt-6 space-y-3 border-t border-slate-200 pt-6 text-sm leading-6 text-slate-600">{items.map((item) => <li key={item} className="flex items-start gap-2"><Check size={16} className="mt-1 shrink-0 text-blue-600" aria-hidden="true" />{item}</li>)}</ul></div></article>)}</div>
          </div>
        </section>

        <section className="site-section site-section--white" aria-labelledby="platform-heading">
          <div className="site-container grid gap-8 lg:grid-cols-2 lg:gap-20"><div><span className="section-eyebrow">Part of The Fisheries Manager</span><h2 id="platform-heading" className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">Marine monitoring.<br /><span className="text-[#0d5df4]">Connected to TFM.</span></h2></div><div><p className="text-lg leading-8 text-slate-600">ECO is the environmental and habitat monitoring module within The Fisheries Manager. It provides a shared information foundation for monitoring operations and informed stewardship of marine resources and ecosystems.</p><p className="mt-5 text-base leading-7 text-slate-600">A reliable overview depends on consistent data entry, sufficient monitoring coverage and effective review.</p><Link href="/#platform" className="mt-6 inline-flex min-h-11 items-center font-semibold text-blue-700 underline-offset-4 hover:underline">Explore the TFM platform</Link></div></div>
        </section>

        <section id="questions" className="site-section site-section--soft" aria-labelledby="questions-heading">
          <div className="site-container grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"><div><span className="section-eyebrow">Questions</span><h2 id="questions-heading" className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">Before we<br />start the conversation.</h2></div><div className="divide-y divide-slate-200 border-y border-slate-200">{eco.questions.map((item) => <details key={item.question} className="group py-5"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">{item.question}<ChevronDown size={20} className="shrink-0 text-blue-600 transition-transform group-open:rotate-180" aria-hidden="true" /></summary><p className="pb-2 pt-4 text-base leading-7 text-slate-600">{item.answer}</p></details>)}</div></div>
        </section>

        <section className="bg-[#07142c] py-16 text-white sm:py-20" aria-labelledby="demo-heading">
          <div className="site-container grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16"><div><p className="text-sm font-semibold uppercase tracking-widest text-blue-300">Let’s talk about your monitoring</p><h2 id="demo-heading" className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">See how ECO<br />could support your team.</h2><p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">Talk to Fisheries Technologies about your monitoring sites, field surveys, marine habitats and environmental reporting needs.</p></div><div className="lg:justify-self-end"><a href={demoHref} className="inline-flex min-h-11 items-center justify-center rounded-full bg-blue-600 px-7 py-4 font-semibold !text-white no-underline hover:bg-blue-500">Request an ECO demo</a><p className="mt-4 text-sm text-slate-300"><a href="mailto:info@fishtech.is" className="underline-offset-4 hover:underline">info@fishtech.is</a></p></div></div>
        </section>
      </main>
      <Footer sectionBase="/" />
    </>
  );
}

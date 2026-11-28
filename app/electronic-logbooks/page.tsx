import Image from "next/image";
import Link from "next/link";
import { BookOpen, ClipboardCheck, FileCheck2, Ship, Smartphone, Building2, Check, ChevronDown } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LogbookInterfaceGallery from "@/components/products/LogbookInterfaceGallery";
import { electronicLogbooks, productMetadata } from "@/data/products";

export const metadata = productMetadata(electronicLogbooks);

const demoHref = "mailto:info@fishtech.is?subject=Electronic%20Logbooks%20demo";
const workflow = [
  { icon: BookOpen, title: "Record fishing activity", description: "Bring fishing activity and catch data into an electronic logbook, connected to the vessel and its trip." },
  { icon: FileCheck2, title: "Prepare logbook reporting", description: "Bring trip details and catch records together to support electronic reporting to fisheries authorities." },
  { icon: ClipboardCheck, title: "Review ashore", description: "Connect logbook submissions with fisheries administration, monitoring and operational oversight in TFM." },
];

export default function ElectronicLogbooksPage() {
  return (
    <>
      <Header />
      <main className="overflow-hidden bg-white pt-20 text-slate-950">
        <section className="bg-[linear-gradient(180deg,#f4f8ff_0%,#ffffff_100%)] pb-12 pt-8 sm:pb-16 sm:pt-12">
          <div className="site-container">
            <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap gap-2 text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-700">Home</Link><span aria-hidden="true">/</span>
              <Link href="/#products" className="hover:text-blue-700">Our Products</Link><span aria-hidden="true">/</span>
              <span aria-current="page" className="text-slate-800">eLogbook</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div>
                <span className="section-eyebrow">Electronic Logbooks for Fisheries</span>
                <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl xl:text-7xl">Record at sea.<br /><span className="text-[#0d5df4]">Connect ashore.</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Electronic catch reporting that connects fishing vessels and fisheries authorities through The Fisheries Manager.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={demoHref} className="inline-flex min-h-11 items-center justify-center rounded-full bg-blue-700 px-6 py-3 text-sm font-semibold !text-white no-underline hover:bg-blue-800">Request a demo</a>
                  <Link href="#interface" className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 no-underline hover:border-blue-400">Explore the interface</Link>
                </div>
                <ul className="mt-8 grid gap-3 text-sm text-slate-600">
                  {["Fishing activity & catch records", "Commercial vessels & small-scale fisheries", "Connected reporting & shoreside review"].map((text) => <li key={text} className="flex items-center gap-3"><Check size={17} className="shrink-0 text-blue-600" aria-hidden="true" />{text}</li>)}
                </ul>
              </div>
              <figure className="min-w-0">
                <div className="overflow-hidden rounded-[21px] border border-slate-200 bg-white shadow-xl">
                  <Image src={electronicLogbooks.image} alt={electronicLogbooks.imageAlt} width={1586} height={992} preload sizes="(max-width: 1024px) calc(100vw - 48px), 55vw" className="h-auto w-full" />
                </div>
                <figcaption className="mt-4 text-sm text-slate-500">One reporting journey. On board and ashore.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <nav aria-label="On this page" className="border-y border-slate-200 bg-white">
          <div className="site-container flex flex-wrap gap-x-7 gap-y-1 py-3 text-sm font-semibold text-slate-600">
            {[["#workflow", "How it works"], ["#interface", "Interface"], ["#users", "Who it supports"], ["#questions", "Questions"]].map(([href, label]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center hover:text-blue-700">{label}</Link>)}
          </div>
        </nav>

        <section id="workflow" className="site-section site-section--white" aria-labelledby="workflow-heading">
          <div className="site-container">
            <div className="max-w-3xl">
              <span className="section-eyebrow">A connected workflow</span>
              <h2 id="workflow-heading" className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">From fishing activity<br /><span className="text-[#0d5df4]">to a shared operational picture.</span></h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">eLogbook brings electronic fishing records into the same management environment as landing surveys, landing declarations and monitoring information.</p>
            </div>
            <div className="mt-12 grid gap-9 md:grid-cols-3">
              {workflow.map(({ icon: Icon, title, description }) => (
                <article key={title} className="border-t border-slate-200 pt-6">
                  <Icon size={28} strokeWidth={1.6} className="mb-5 text-blue-600" aria-hidden="true" />
                  <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-3 text-base leading-7 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="interface" className="site-section site-section--soft" aria-labelledby="interface-heading">
          <div className="site-container">
            <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
              <div><span className="section-eyebrow">Inside the logbook</span><h2 id="interface-heading" className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">A clearer view<br /><span className="text-[#0d5df4]">of every fishing trip.</span></h2></div>
              <p className="max-w-xl text-lg leading-8 text-slate-600">Explore examples of trip information and fishing operations. Review the records in context, from departure and return details to individual catches and positions.</p>
            </div>
            <LogbookInterfaceGallery />
          </div>
        </section>

        <section id="users" className="site-section site-section--white" aria-labelledby="users-heading">
          <div className="site-container">
            <span className="section-eyebrow">On board. On shore.</span>
            <h2 id="users-heading" className="mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Different operations.<br /><span className="text-[#0d5df4]">Connected information.</span></h2>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {[
                { icon: Ship, title: "Commercial vessel operators", text: "Connect electronic records of fishing activity and catch with the wider reporting process.", items: ["Trip and fishing activity records", "Catch reporting", "Connections with fisheries management"] },
                { icon: Smartphone, title: "Small-scale fisheries", text: "Bring catch recording into the digital fisheries workflow, with an approach suited to the operating context.", items: ["Catch data collection", "Small-boat reporting needs", "Connected fisheries information"] },
                { icon: Building2, title: "Fisheries authorities", text: "Review logbook reporting alongside other fisheries data in The Fisheries Manager.", items: ["Electronic logbook submissions", "Links with landing information", "Monitoring and operational oversight"] },
              ].map(({ icon: Icon, title, text, items }) => (
                <article key={title} className="feature-card">
                  <div className="p-6 sm:p-8">
                    <Icon size={28} strokeWidth={1.6} className="mb-6 text-blue-600" aria-hidden="true" />
                    <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                    <p className="mt-4 text-base leading-7 text-slate-600">{text}</p>
                    <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6 text-sm leading-6 text-slate-600">{items.map((item) => <li key={item} className="flex items-start gap-2"><Check size={16} className="mt-1 shrink-0 text-blue-600" aria-hidden="true" />{item}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section site-section--soft" aria-labelledby="platform-heading">
          <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-20">
            <div><span className="section-eyebrow">Part of The Fisheries Manager</span><h2 id="platform-heading" className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">Connect the logbook<br /><span className="text-[#0d5df4]">to the bigger picture.</span></h2><Link href="/#platform" className="mt-7 inline-flex min-h-11 items-center font-semibold text-blue-700 underline-offset-4 hover:underline">Explore the TFM platform</Link></div>
            <div className="divide-y divide-slate-200">
              {[
                ["Fisheries data collection", "Bring electronic logbooks together with landing surveys and landing declarations."],
                ["Vessel administration", "Connect operational records with the fisheries management environment for vessels, fishers, licences and permits."],
                ["Monitoring & operational analytics", "Use connected fisheries data to support oversight, reporting and informed decisions."],
              ].map(([title, text]) => <div key={title} className="py-6 first:pt-0"><h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 text-base leading-7 text-slate-600">{text}</p></div>)}
            </div>
          </div>
        </section>

        <section id="questions" className="site-section site-section--white" aria-labelledby="questions-heading">
          <div className="site-container grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div><span className="section-eyebrow">Questions</span><h2 id="questions-heading" className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">Before we<br />start the conversation.</h2></div>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {electronicLogbooks.questions.map((item) => <details key={item.question} className="group py-5"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">{item.question}<ChevronDown size={20} className="shrink-0 text-blue-600 transition-transform group-open:rotate-180" aria-hidden="true" /></summary><p className="pb-2 pt-4 text-base leading-7 text-slate-600">{item.answer}</p></details>)}
            </div>
          </div>
        </section>

        <section className="bg-[#07142c] py-16 text-white sm:py-20" aria-labelledby="demo-heading">
          <div className="site-container grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div><p className="text-sm font-semibold uppercase tracking-widest text-blue-300">Let’s talk about your operation</p><h2 id="demo-heading" className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">See how eLogbook<br />could work for you.</h2><p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">Reporting requirements vary between fisheries and jurisdictions. Talk to us about your vessels, records and reporting processes.</p></div>
            <div className="lg:justify-self-end"><a href={demoHref} className="inline-flex min-h-11 items-center justify-center rounded-full bg-blue-600 px-7 py-4 font-semibold !text-white no-underline hover:bg-blue-500">Request an eLogbook demo</a><p className="mt-4 text-sm text-slate-300"><a href="mailto:info@fishtech.is" className="underline-offset-4 hover:underline">info@fishtech.is</a></p></div>
          </div>
        </section>
      </main>
      <Footer sectionBase="/" />
    </>
  );
}

"use client";

import { useState } from "react";
import { Droplets, Waves, Leaf, Sprout, TriangleAlert, Check } from "lucide-react";

const categories = [
  { name: "Water quality", icon: Droplets, title: "Ocean acidification & water quality", description: "Connect measurements of marine water conditions to the monitoring site and the field visit where they were collected.", fields: ["pH", "Water quality measurements", "Carbonate chemistry"], context: "Review measurements across sites and periods to understand environmental conditions and changes over time." },
  { name: "Coral reefs", icon: Waves, title: "Coral reef health", description: "Record observations of reef condition alongside the location, timing and methods of the survey.", fields: ["Coral cover", "Bleaching", "Reef condition"], context: "Keep observations of sensitive reef habitats together to support comparison and follow-up surveys." },
  { name: "Seagrass", icon: Leaf, title: "Seagrass monitoring", description: "Document the characteristics of seagrass habitats in the context of a monitoring site and survey event.", fields: ["Species", "Cover", "Shoot density", "Epiphyte load"], context: "Compare habitat observations between visits while retaining the fieldwork context behind each record." },
  { name: "Sargassum", icon: Sprout, title: "Sargassum observations", description: "Bring records of sargassum occurrence and field observations into the shared monitoring workspace.", fields: ["Presence", "Density", "Biomass", "Removal requirements"], context: "Review the extent of observations and recorded removal needs to help prioritise operational follow-up." },
  { name: "Environmental incidents", icon: TriangleAlert, title: "Environmental incidents & other observations", description: "Record significant events affecting marine habitats and keep the observations linked to their site and field visit.", fields: ["Invasive species", "Habitat damage", "Water quality incidents", "Fishing-related activity"], context: "Keep a consistent record of issues requiring attention, with location and timing available for review." },
];

export default function EcoObservationExplorer() {
  const [selected, setSelected] = useState(0);
  const category = categories[selected];
  const Icon = category.icon;
  return (
    <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12">
      <div role="group" aria-label="Explore marine monitoring observation types" className="flex flex-wrap content-start gap-3 lg:flex-col">
        {categories.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={selected === index} aria-controls="eco-observation-detail" onClick={() => setSelected(index)} className={`flex min-h-12 items-center gap-3 rounded-2xl border px-5 py-4 text-left text-sm font-semibold transition-colors ${selected === index ? "border-blue-700 bg-blue-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-400"}`}>
            <item.icon size={20} className="shrink-0" aria-hidden="true" />{item.name}
          </button>
        ))}
      </div>
      <div id="eco-observation-detail" aria-live="polite" className="min-w-0 rounded-[21px] border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <Icon size={32} strokeWidth={1.5} className="mb-6 text-blue-600" aria-hidden="true" />
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{category.title}</h3>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{category.description}</p>
        <p className="mt-7 text-sm font-semibold text-slate-900">What teams can record</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">{category.fields.map((field) => <li key={field} className="flex items-start gap-2 text-base text-slate-600"><Check size={17} className="mt-1 shrink-0 text-blue-600" aria-hidden="true" />{field}</li>)}</ul>
        <p className="mt-8 border-t border-slate-200 pt-6 text-base leading-7 text-slate-600">{category.context}</p>
      </div>
    </div>
  );
}

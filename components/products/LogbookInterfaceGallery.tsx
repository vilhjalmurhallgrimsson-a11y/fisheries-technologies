"use client";

import { useState } from "react";
import Image from "next/image";

const views = [
  {
    label: "Trip overview",
    src: "/images/products/elogbook-trip-overview.png",
    alt: "Electronic logbook trip overview with departure and return details, catch summary and report preparation",
    description: "Bring departure and return details, catch totals and report preparation into one trip overview.",
    width: 1752,
    height: 897,
  },
  {
    label: "Fishing operations",
    src: "/images/products/elogbook-fishing-operations.png",
    alt: "Electronic logbook fishing operations example with haul details, species and catch weights, positions and area crossings",
    description: "Review haul details, catch records and positions together, with a map providing geographic context.",
    width: 1672,
    height: 941,
  },
];

export default function LogbookInterfaceGallery() {
  const [selected, setSelected] = useState(0);
  const view = views[selected];

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3" role="group" aria-label="Choose an electronic logbook interface example">
        {views.map((item, index) => (
          <button key={item.label} type="button" aria-pressed={selected === index} aria-controls="logbook-interface-preview" onClick={() => setSelected(index)} className={`min-h-11 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${selected === index ? "border-blue-700 bg-blue-700 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-blue-400"}`}>
            {item.label}
          </button>
        ))}
      </div>
      <div id="logbook-interface-preview" className="overflow-hidden rounded-[21px] border border-slate-200 bg-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-7">
          <p className="text-sm font-semibold text-slate-900">TFM <span className="mx-2 text-slate-300" aria-hidden="true">/</span> Electronic Logbooks</p>
          <a href={view.src} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-blue-700 underline-offset-4 hover:underline" aria-label={`Open ${view.label.toLowerCase()} image in a new tab`}>View full image</a>
        </div>
        <div className="bg-slate-50 p-2 sm:p-5">
          {views.map((item, index) => (
            <div key={item.src} hidden={selected !== index}>
              <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 1488px) calc(100vw - 64px), 1380px" className="h-auto w-full rounded-lg" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
        <p aria-live="polite" className="max-w-3xl text-base leading-7 text-slate-600">{view.description}</p>
        <p className="text-sm text-slate-500">Illustrative interface examples</p>
      </div>
    </div>
  );
}

"use client";

import { useState, type KeyboardEvent } from "react";
import { X, Check } from "lucide-react";
import { AnimateIn } from "./AnimateIn";

interface ComparisonItem {
  id: string;
  text: string;
}

const problems: ComparisonItem[] = [
  { id: "wait", text: "Long waiting times at salons" },
  { id: "pricing", text: "Uncertain & hidden pricing" },
  { id: "trust", text: "Unverified or low-quality salons" },
  { id: "compare", text: "No way to compare services" },
];

const solutions: ComparisonItem[] = [
  { id: "wait", text: "Live seat availability in real-time" },
  { id: "pricing", text: "100% transparent pricing upfront" },
  { id: "trust", text: "Verified & rated salon partners" },
  { id: "compare", text: "Instant booking, zero phone calls" },
];

type TabView = "before" | "after";

function OldWayCard({ idPrefix }: { idPrefix: "mobile" | "desktop" }) {
  return (
    <div
      id={`${idPrefix}-panel-before`}
      role={idPrefix === "mobile" ? "tabpanel" : undefined}
      aria-labelledby={idPrefix === "mobile" ? "tab-before" : undefined}
      className="rounded-2xl p-8 lg:p-10 h-full bg-white border border-gray-200/60 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:border-red-200 transition-colors duration-300"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-50">
          <X className="w-5 h-5 text-red-600" aria-hidden="true" />
        </div>
        <h3 className="text-lg font-bold text-[#111827]">The Old Way</h3>
      </div>

      <ul className="space-y-4">
        {problems.map((p) => (
          <li key={p.id} className="flex items-start gap-3 group">
            <span className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center mt-0.5 bg-red-50 group-hover:bg-red-100 transition-colors">
              <X className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
            </span>
            <span className="text-[#374151] leading-relaxed">{p.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DigiSaloonWayCard({ idPrefix }: { idPrefix: "mobile" | "desktop" }) {
  return (
    <div
      id={`${idPrefix}-panel-after`}
      role={idPrefix === "mobile" ? "tabpanel" : undefined}
      aria-labelledby={idPrefix === "mobile" ? "tab-after" : undefined}
      className="rounded-2xl p-8 lg:p-10 h-full bg-gradient-to-br from-[#991B1B] to-[#7F1D1D] shadow-[0_16px_48px_rgba(153,27,27,0.22)] hover:-translate-y-1 transition-transform duration-300"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/20 backdrop-blur-sm">
          <Check className="w-5 h-5 text-white" aria-hidden="true" />
        </div>
        <h3 className="text-lg font-bold text-white">The DigiSaloon Way</h3>
      </div>

      <ul className="space-y-4">
        {solutions.map((s) => (
          <li key={s.id} className="flex items-start gap-3 group">
            <span className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center mt-0.5 bg-white/20 group-hover:bg-white/30 transition-colors">
              <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />
            </span>
            <span className="text-white/95 leading-relaxed font-medium">
              {s.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProblemSolution() {
  const [activeTab, setActiveTab] = useState<TabView>("after");
  const [mobileSwitchCount, setMobileSwitchCount] = useState(0);

  const selectTab = (next: TabView) => {
    setActiveTab(next);
    setMobileSwitchCount((c) => c + 1);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      selectTab(activeTab === "before" ? "after" : "before");
    }
  };

  return (
    <section
      aria-labelledby="problem-solution-heading"
      className="py-20 lg:py-28 bg-[#FAFAFA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <AnimateIn direction="up" className="text-center mb-10 lg:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 bg-[#991B1B]/10 border border-[#991B1B]/15">
            <span className="text-sm font-semibold text-[#991B1B] font-sans">
              The Problem &amp; Our Fix
            </span>
          </div>

          <h2
            id="problem-solution-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
          >
            The old way is broken.{" "}
            <span className="text-[#991B1B]">We fixed it.</span>
          </h2>

          <p className="mt-4 max-w-xl mx-auto text-base text-[#6B7280] leading-relaxed font-sans">
            Getting a salon appointment shouldn&apos;t be a chore. DigiSaloon
            reimagines the entire booking experience in Ranchi.
          </p>
        </AnimateIn>

        {/* Mobile Before/After Toggle */}
        <div
          role="tablist"
          aria-label="Compare the old way and the DigiSaloon way"
          className="lg:hidden relative grid grid-cols-2 max-w-sm mx-auto mb-8 p-1 rounded-full bg-gray-200/70 font-sans"
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none rounded-full transition-all duration-300 ease-out shadow-sm col-start-1 row-start-1 ${
              activeTab === "before"
                ? "justify-self-start w-full bg-white"
                : "col-start-2 bg-gradient-to-r from-[#991B1B] to-[#7F1D1D]"
            }`}
          />

          <button
            type="button"
            role="tab"
            id="tab-before"
            aria-selected={activeTab === "before"}
            aria-controls="mobile-panel-before"
            onClick={() => selectTab("before")}
            onKeyDown={handleTabKeyDown}
            className={`relative z-10 col-start-1 row-start-1 py-2.5 px-4 text-sm font-semibold rounded-full transition-colors duration-200 ${
              activeTab === "before"
                ? "text-[#111827]"
                : "text-[#6B7280] hover:text-[#111827]"
            }`}
          >
            The Old Way
          </button>

          <button
            type="button"
            role="tab"
            id="tab-after"
            aria-selected={activeTab === "after"}
            aria-controls="mobile-panel-after"
            onClick={() => selectTab("after")}
            onKeyDown={handleTabKeyDown}
            className={`relative z-10 col-start-2 row-start-1 py-2.5 px-4 text-sm font-semibold rounded-full transition-colors duration-200 ${
              activeTab === "after"
                ? "text-white"
                : "text-[#6B7280] hover:text-[#111827]"
            }`}
          >
            DigiSaloon Way
          </button>
        </div>

        {/* Mobile single-panel view (animated on tab switch) */}
        <div
          key={`${activeTab}-${mobileSwitchCount}`}
          className="lg:hidden font-sans animate-[mobileTabEnter_260ms_ease-out_both] motion-reduce:animate-none"
        >
          {activeTab === "before" ? (
            <OldWayCard idPrefix="mobile" />
          ) : (
            <DigiSaloonWayCard idPrefix="mobile" />
          )}
        </div>

        {/* Desktop two-column grid (AnimateIn mounts once and never re-mounts) */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-6 lg:gap-8 font-sans">
          <AnimateIn direction="left" delay={0.1} className="h-full">
            <OldWayCard idPrefix="desktop" />
          </AnimateIn>

          <AnimateIn direction="right" delay={0.2} className="h-full">
            <DigiSaloonWayCard idPrefix="desktop" />
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

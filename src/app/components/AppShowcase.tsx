import type { CSSProperties } from "react";
import { AnimateIn } from "./AnimateIn";

interface AppScreen {
  id: string;
  label: string;
  src: string;
  alt: string;
}

const screens: AppScreen[] = [
  {
    id: "home",
    label: "Home Screen",
    src: "/App1.webp",
    alt: "DigiSaloon Home Screen interface",
  },
  {
    id: "discovery",
    label: "Salon Discovery",
    src: "/App2.webp",
    alt: "Salon Discovery interface",
  },
  {
    id: "booking",
    label: "Booking Screen",
    src: "/App3.webp",
    alt: "Booking Screen interface",
  },
  {
    id: "confirmed",
    label: "Booking Confirmed",
    src: "/App4.webp",
    alt: "Booking Confirmed screen interface",
  },
  {
    id: "tracking",
    label: "Tracking Screen",
    src: "/App5.webp",
    alt: "Queue Tracking Screen interface",
  },
];

const mobileScrollStyle = {
  WebkitOverflowScrolling: "touch",
} as CSSProperties;

function ScreenCards({ variant }: { variant: "mobile" | "desktop" }) {
  return (
    <>
      {screens.map((screen) => (
        <div
          key={screen.id}
          className={
            variant === "mobile"
              ? "flex flex-col items-center group cursor-default shrink-0 snap-center will-change-transform w-[210px] sm:w-[190px]"
              : "flex flex-col items-center group cursor-default w-full max-w-[220px]"
          }
        >
          {/* Black Phone Bezel Container */}
          <div className="relative w-[210px] h-[420px] sm:w-[185px] sm:h-[375px] lg:w-[190px] lg:h-[390px] rounded-[1.8rem] sm:rounded-[1.5rem] overflow-hidden border-[6px] sm:border-[7px] border-slate-950 bg-slate-950 shadow-lg lg:shadow-[0_20px_50px_rgba(0,0,0,0.15),0_4px_16px_rgba(153,27,27,0.06)] transition-transform duration-300 ease-out lg:hover:-translate-y-2 lg:hover:shadow-[0_28px_60px_rgba(153,27,27,0.2)]">
            {/* Subtle Top Camera Notch Simulation */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-14 sm:w-16 h-3 bg-slate-950 rounded-b-lg z-20 flex items-center justify-center"
            >
              <div className="w-5 sm:w-6 h-1 bg-slate-800 rounded-full" />
            </div>

            {/* App Screen Content Wrapper */}
            <div className="h-full w-full overflow-hidden bg-white rounded-[1.3rem] sm:rounded-[1rem] relative z-10">
              <img
                src={screen.src}
                loading="lazy"
                width="210"
                height="420"
                decoding="async"
                alt={screen.alt}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Screen Label */}
          <p className="mt-3 sm:mt-4 text-sm font-bold text-gray-700 lg:group-hover:text-[#991B1B] transition-colors duration-300 text-center">
            {screen.label}
          </p>
        </div>
      ))}
    </>
  );
}

export function AppShowcase() {
  return (
    <section
      aria-labelledby="app-showcase-heading"
      className="py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-[#FDF2F2] to-[#FAFAFA] overflow-hidden w-full"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimateIn direction="up" className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 bg-[#991B1B]/10 border border-[#991B1B]/15">
            <span className="text-xs sm:text-sm font-semibold text-[#991B1B] font-sans">
              App Preview
            </span>
          </div>

          <h2
            id="app-showcase-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
          >
            Beautiful experience,{" "}
            <span className="text-[#991B1B]">every screen</span>
          </h2>

          <p className="mt-3 sm:mt-4 max-w-lg mx-auto text-sm sm:text-base text-[#6B7280] leading-relaxed font-sans">
            Designed to be effortless. From discovery to confirmed booking in
            under a minute.
          </p>
        </AnimateIn>

        {/* Mobile / Tablet: Native momentum horizontal carousel */}
        <div
          style={mobileScrollStyle}
          className="flex lg:hidden gap-5 overflow-x-auto snap-x snap-proximity touch-pan-x pb-4 -mx-4 px-4 font-sans [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ScreenCards variant="mobile" />
        </div>

        {/* Desktop: 5-column grid */}
        <AnimateIn direction="up" delay={0.05} className="hidden lg:block">
          <div className="grid grid-cols-5 gap-6 xl:gap-8 justify-items-center font-sans">
            <ScreenCards variant="desktop" />
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

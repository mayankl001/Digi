import { Users, Store, Calendar, Star, Building2, CheckCircle2 } from "lucide-react";
import { StaggerChildren } from "./AnimateIn";

const stats = [
  { icon: Users,    value: "150+",   label: "Early Users",          sub: "Pre-registered in Ranchi" },
  { icon: Store,    value: "50+",    label: "Verified Salons",      sub: "Onboarded & ready" },
  { icon: Calendar, value: "500+",   label: "Expected Bookings",    sub: "In launch month" },
  { icon: Star,     value: "4.9★",   label: "Customer Rating",      sub: "Service benchmark" },
];

// Saare 20 salons (Sirf naam, uniform format)
const salonNames = [
  "Naturals",
  "Jawed Habib Hair & Beauty",
  "Ustraa Unisex Salon",
  "BOB The Barber",
  "Hair Tips",
  "In Style",
  "The Beauty Hub",
  "3 Star Mens Salon",
  "BROCODE",
  "Prince The Barber",
  "The Art Salon",
  "Ranchi Hair Port",
  "D2 Launch Professional",
  "RS Unisex Salon",
  "Glow-Ladies Beauty Parlor",
  "PIXI DUST",
  "R Launch",
  "Glam World Ladies",
  "The Beauty Empire",
  "Bio Barber",
];

export function Stats() {
  return (
    <section className="pt-4 pb-24 bg-white overflow-hidden font-sans">
      
      {/* Smooth Sliding Marquee Keyframes */}
      <style>{`
        @keyframes smoothSlide {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-smooth-slide {
          display: flex;
          width: max-content;
          animation: smoothSlide 45s linear infinite;
        }
        .marquee-track-container:hover .animate-smooth-slide {
          animation-play-state: paused;
        }
      `}</style>

      {/* 🌟 UNIFORM SLIDING SALON SHOWCASE */}
      <div className="max-w-full mb-16">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#991B1B]/5 border border-[#991B1B]/15 text-[#991B1B] text-xs font-extrabold tracking-wider uppercase mb-4">
            <Building2 className="w-3.5 h-3.5 text-[#991B1B]" />
            <span>Verified Partner Network</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Ranchi's Elite <span className="text-[#991B1B]">Grooming Hubs</span>
          </h2>
          <p className="text-[#6B7280] text-sm sm:text-base mt-3 leading-relaxed">
            Every partner salon is fully verified and live on DigiSaloon. Hover to pause and explore.
          </p>
        </div>

        {/* Sliding Marquee Track with Edge Fades */}
        <div className="relative w-full overflow-hidden py-4 marquee-track-container">
          {/* Left & Right Smooth Gradient Fade Masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-20" />

          <div className="overflow-hidden flex select-none w-full">
            <div className="animate-smooth-slide flex items-center gap-5">
              
              {/* First Group of 20 Salons */}
              <div className="flex items-center gap-5 shrink-0">
                {salonNames.map((name, index) => (
                  <div 
                    key={`s1-${index}`}
                    className="w-72 p-5 rounded-2xl bg-[#FAFAFA] border border-gray-200/80 hover:border-[#991B1B]/40 hover:bg-white hover:shadow-[0_15px_35px_-10px_rgba(153,27,27,0.15)] transition-all duration-300 group cursor-default flex flex-col justify-between shrink-0"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-[#991B1B]/5 text-[#991B1B] border border-[#991B1B]/10 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-[#991B1B]" />
                          Verified Partner
                        </span>
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      </div>

                      <h3 className="text-base font-bold text-[#111827] group-hover:text-[#991B1B] transition-colors mb-3 truncate">
                        {name}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-gray-200/60 flex items-center justify-between text-[11px] font-semibold text-[#4B5563]">
                      <span className="text-[#6B7280]">Ranchi</span>
                      <span className="text-emerald-600 font-bold flex items-center gap-1">
                        Live Partner
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Duplicate Group for Seamless Infinite Sliding */}
              <div className="flex items-center gap-5 shrink-0" aria-hidden="true">
                {salonNames.map((name, index) => (
                  <div 
                    key={`s2-${index}`}
                    className="w-72 p-5 rounded-2xl bg-[#FAFAFA] border border-gray-200/80 hover:border-[#991B1B]/40 hover:bg-white hover:shadow-[0_15px_35px_-10px_rgba(153,27,27,0.15)] transition-all duration-300 group cursor-default flex flex-col justify-between shrink-0"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-[#991B1B]/5 text-[#991B1B] border border-[#991B1B]/10 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-[#991B1B]" />
                          Verified Partner
                        </span>
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      </div>

                      <h3 className="text-base font-bold text-[#111827] group-hover:text-[#991B1B] transition-colors mb-3 truncate">
                        {name}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-gray-200/60 flex items-center justify-between text-[11px] font-semibold text-[#4B5563]">
                      <span className="text-[#6B7280]">Ranchi</span>
                      <span className="text-emerald-600 font-bold flex items-center gap-1">
                        Live Partner
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* 📊 STATS CARDS SECTION (Heading removed) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerChildren
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7"
          stagger={0.12}
          direction="up"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-3xl p-6 sm:p-8 text-center bg-white border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:border-[#991B1B]/25 hover:shadow-[0_25px_50px_-15px_rgba(153,27,27,0.14)] transition-all duration-300 cursor-default font-sans group"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#991B1B]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="w-13 h-13 rounded-2xl mx-auto mb-5 flex items-center justify-center bg-gradient-to-br from-[#991B1B] to-[#B91C1C] shadow-[0_8px_20px_-4px_rgba(153,27,27,0.35)] group-hover:scale-110 transition-transform duration-300">
                <s.icon className="w-6 h-6 text-white" />
              </div>

              <div className="text-3xl sm:text-4xl font-extrabold text-[#111827] group-hover:text-[#991B1B] transition-colors tracking-tight mb-1.5">
                {s.value}
              </div>

              <div className="text-sm font-bold text-[#111827] mb-1">
                {s.label}
              </div>

              <div className="text-xs font-medium text-[#6B7280]">
                {s.sub}
              </div>
            </div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
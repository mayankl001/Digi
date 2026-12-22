import type { ComponentType } from "react";
import { Clock, Zap, ShieldCheck, Star, Tag, IndianRupee } from "lucide-react";
import { motion } from "motion/react";
import { AnimateIn, StaggerChildren } from "./AnimateIn";

interface FeatureItem {
  id: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  color: string;
  bg: string;
}

const features: FeatureItem[] = [
  {
    id: "live-availability",
    icon: Clock,
    title: "Live Availability",
    desc: "See real-time open slots at every salon. No more calling to check — just pick and book.",
    color: "#991B1B",
    bg: "#FEF2F2",
  },
  {
    id: "instant-booking",
    icon: Zap,
    title: "Instant Booking",
    desc: "Book your appointment in under 30 seconds. Confirmation sent directly to your phone.",
    color: "#D97706",
    bg: "#FFFBEB",
  },
  {
    id: "verified-salons",
    icon: ShieldCheck,
    title: "Verified Salons",
    desc: "Every salon on DigiSaloon is vetted, licensed, and quality-checked before listing.",
    color: "#16A34A",
    bg: "#F0FDF4",
  },
  {
    id: "real-reviews",
    icon: Star,
    title: "Real Reviews",
    desc: "Authentic reviews from verified customers. Know exactly what to expect before you visit.",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    id: "exclusive-offers",
    icon: Tag,
    title: "Exclusive Offers",
    desc: "Access members-only deals, first-visit discounts, and seasonal promotions.",
    color: "#DB2777",
    bg: "#FDF2F8",
  },
  {
    id: "transparent-pricing",
    icon: IndianRupee,
    title: "Transparent Pricing",
    desc: "Zero hidden charges. Full menu with upfront pricing — what you see is what you pay.",
    color: "#0284C7",
    bg: "#F0F9FF",
  },
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <AnimateIn direction="up" className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 bg-[#991B1B]/10 border border-[#991B1B]/15">
            <span className="text-sm font-semibold text-[#991B1B] font-sans">
              Platform Features
            </span>
          </div>

          <h2
            id="features-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight font-sans"
          >
            Everything you need for a{" "}
            <span className="text-[#991B1B]">perfect beauty experience</span>
          </h2>

          <p className="mt-4 max-w-lg mx-auto text-base text-[#6B7280] leading-relaxed font-sans">
            Designed for customers who value their time and salons that want to
            grow.
          </p>
        </AnimateIn>

        {/* Features Staggered Grid */}
        <StaggerChildren
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 font-sans"
          stagger={0.09}
          direction="up"
          delay={0.05}
        >
          {features.map((f) => {
            const Icon = f.icon;

            return (
              <motion.div
                key={f.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="rounded-2xl p-7 cursor-default bg-[#FAFAFA] border border-gray-200/60 transition-[background-color,box-shadow,border-color] duration-300 hover:bg-white hover:shadow-[0_20px_56px_rgba(153,27,27,0.06)] hover:border-[#991B1B]/20 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-sm group-hover:scale-105 transition-transform duration-300"
                  style={{ backgroundColor: f.bg }}
                >
                  <span aria-hidden="true" style={{ color: f.color }}>
                    <Icon className="w-5 h-5" />
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#111827] mb-2">
                  {f.title}
                </h3>

                <p className="text-sm text-[#6B7280] leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}

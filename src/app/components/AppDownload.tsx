import { Sparkles } from "lucide-react";
import { AnimateIn } from "./AnimateIn";
import { motion } from "framer-motion";

export function AppDownload() {
  return (
    <section
      id="download"
      className="py-16 lg:py-24 relative overflow-hidden bg-gradient-to-br from-red-950 via-[#991B1B] to-red-700 font-sans"
    >
      {/* Ambient Animated Background Blobs */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none translate-x-[30%] -translate-y-[30%]"
        style={{ background: "radial-gradient(circle, rgba(232,180,184,0.22) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.7, 0.9, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none -translate-x-[40%] translate-y-[40%]"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.8, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <AnimateIn direction="up">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5 bg-white/15 border border-white/25 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-white/90" />
            <span className="text-sm text-white font-semibold">DigiSaloon is Live Now!</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Experience Luxury Salon Bookings Today
          </h2>
          
          <p className="mb-10 max-w-xl mx-auto text-base sm:text-lg text-white/80 leading-relaxed">
            Download the DigiSaloon app now to discover top salons in Ranchi, skip waiting lines, and book your appointments instantly.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={0.15}>
          <div className="flex items-center justify-center">
            
            {/* Google Play Store Button */}
            <a
              href="https://play.google.com/store/apps/details?id=com.digisaloon"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-white bg-slate-950 hover:bg-slate-900 border border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:-translate-y-1 active:scale-[0.97] transition-all duration-200 no-underline"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a1.36 1.36 0 0 1-.61-.1.97.97 0 0 1-.5-.87V2.784a.97.97 0 0 1 .5-.87 1.36 1.36 0 0 1 .61-.1zM15.208 13.416l2.187 2.187-11.455 6.62a1.05 1.05 0 0 1-1.05 0l10.318-8.807zM17.395 11.23l2.187 2.187-2.187 2.187L15.208 13.416l2.187-2.187zM5.89 2.784l11.455 6.62-2.187 2.187L3.73 3.65a1.05 1.05 0 0 1 1.05 0l1.11-.866z"/>
              </svg>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">Get it on</p>
                <p className="text-base font-bold text-white -mt-0.5">Google Play</p>
              </div>
            </a>

          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
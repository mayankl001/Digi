import React from "react";
import {
  Scissors,
  Target,
  Users,
  Sparkles,
  ShieldCheck,
  Heart,
  Award,
  Linkedin,
  Github,
  ArrowUpRight,
} from "lucide-react";
import { Helmet } from "react-helmet-async";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin: string;
  github?: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Rishabh Kumar Verma",
    role: "Founder & CEO",
    bio: "Spearheading DigiSaloon's overarching vision, strategic partnerships, and business expansion to modernize India's grooming ecosystem.",
    image: "/rishabh.png",
    linkedin: "https://www.linkedin.com/in/rishabh-kumar-101b96314/",
    github: "",
  },
  {
    name: "Mayank Kumar",
    role: "Chief Technology Officer (CTO)",
    bio: "Architecting high-performance booking engines, real-time salon automation tools, and seamless mobile-first user experiences.",
    image: "/mayank.png",
    linkedin: "https://www.linkedin.com/in/mayank-kumar-69a797244/",
    github: "#",
  },
  {
    name: "Birendra Bedia",
    role: "Chief Administrative Officer (CAO)",
    bio: "Directing administrative strategy, legal compliance, and organizational development to strengthen business operations.",
    image: "/birendra.PNG",
    linkedin: "https://www.linkedin.com/in/birendra-bedia-1686b3365/",
    github: "",
  },
  {
    name: "Pankaj Kumar Mahto",
    role: "Chief Marketing Officer (CMO)",
    bio: "Driving brand awareness, customer acquisition, and growth campaigns across Ranchi.",
    image: "/pankaj.png",
    linkedin: "https://www.linkedin.com/in/pankaj-kr-mahto-a4142629b/",
    github: "",
  },
  {
    name: "Tarun Kumar",
    role: "Chief Business Development Officer",
    bio: "Building strategic partnerships, expanding salon networks, and driving revenue growth.",
    image: "/tarun.png",
    linkedin: "https://www.linkedin.com/in/tarun-kumar-47b431348/",
    github: "",
  },
  {
    name: "Sahil Raj Kumar",
    role: "Field Operational Head",
    bio: "Managing on-ground execution, partner onboarding, and seamless field operations.",
    image: "https://ui-avatars.com/api/?name=Sahil+Kumar&background=991B1B&color=fff&size=256",
    linkedin: "#",
    github: "",
  },
];

export function AboutUs() {
  // 🏢 JSON-LD Structured Data for Advanced SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "DigiSaloon",
    "url": "https://digisaloon.in",
    "logo": "https://digisaloon.in/logo.webp",
    "description": "Ranchi's upcoming premium smart salon platform providing zero-wait bookings and business automation tools.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Ranchi",
      "addressRegion": "Jharkhand",
      "addressCountry": "IN"
    },
    "founder": {
      "@type": "Person",
      "name": "Rishabh Kumar Verma",
      "jobTitle": "Founder & CEO"
    },
    "employee": teamMembers.map(member => ({
      "@type": "Person",
      "name": member.name,
      "jobTitle": member.role,
      "sameAs": member.linkedin !== "#" ? member.linkedin : undefined
    }))
  };

  return (
    <>
      {/* 🌐 ADVANCED TECHNICAL SEO METADATA & SCHEMA START */}
      <Helmet>
        <title>About Us | DigiSaloon - Transforming Salon Booking in Ranchi</title>
        <meta 
          name="description" 
          content="Learn about DigiSaloon's journey to digitize the salon and wellness ecosystem in Ranchi. Discover our mission to provide a transparent, zero-wait time booking experience for users and premium business tools for salon owners." 
        />
        <meta name="keywords" content="DigiSaloon, salon booking app Ranchi, smart salon software, salon management Ranchi, Rishabh Kumar Verma, Mayank Kumar DigiSaloon" />
        <link rel="canonical" href="https://digisaloon.in/about" />

        {/* Open Graph / Facebook / LinkedIn */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="About Us | DigiSaloon - Revolutionizing Ranchi's Salon Industry" />
        <meta property="og:description" content="Bridging the gap between luxury grooming and effortless technology. Read about our mission, vision, and core values built for Ranchi." />
        <meta property="og:image" content="https://digisaloon.in/og-image.png" />
        <meta property="og:url" content="https://digisaloon.in/about" />

        {/* Twitter Share Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About DigiSaloon | Empowering Ranchi's Grooming Industry" />
        <meta name="twitter:description" content="Eliminating queues and waiting lines. Learn how DigiSaloon is bringing standard structure and smart automation to your favorite local salons." />
        <meta name="twitter:image" content="https://digisaloon.in/og-image.png" />

        {/* Google Structured Data (JSON-LD) */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      {/* 🌐 TECHNICAL SEO METADATA & SCHEMA END */}

      {/* Embedded Smooth Animation Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="min-h-screen text-[#111827] bg-[#FAFAFA] font-sans overflow-hidden">
        
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 text-center overflow-hidden bg-gradient-to-b from-[#991B1B]/[0.06] via-[#FAFAFA] to-[#FAFAFA]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#991B1B]/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-4xl mx-auto px-4 relative z-10 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 bg-white shadow-xs border border-[#991B1B]/15">
              <Sparkles className="w-3.5 h-3.5 text-[#991B1B]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#991B1B]">
                About DigiSaloon
              </span>
            </div>

            <h1 className="mb-6 font-extrabold text-4xl sm:text-5xl lg:text-7xl tracking-tight text-[#111827] leading-[1.08]">
              Redefining Salon Booking <br />
              <span className="bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#7F1D1D] bg-clip-text text-transparent">
                For The Modern Era
              </span>
            </h1>

            <p className="text-base md:text-xl text-[#4B5563] max-w-2xl mx-auto leading-relaxed">
              DigiSaloon is Ranchi's upcoming premium smart salon platform. We are bridging the gap between luxury grooming and effortless technology.
            </p>
          </div>
        </section>

        {/* Our Mission & Vision */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 md:p-10 rounded-3xl bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#991B1B]/25 hover:shadow-[0_20px_40px_-15px_rgba(153,27,27,0.1)] group animate-fade-in-up">
              <div className="w-12 h-12 rounded-2xl bg-[#991B1B]/5 flex items-center justify-center mb-6 border border-[#991B1B]/15 transition-colors duration-300 group-hover:bg-[#991B1B] group-hover:text-white">
                <Target className="w-6 h-6 text-[#991B1B] group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-[#111827]">Our Mission</h2>
              <p className="text-[#4B5563] leading-relaxed text-sm md:text-base">
                To empower users with a transparent, real-time, and zero-wait salon booking experience. We want to eliminate the traditional hassle of standing in lines, giving you complete control over your time and style.
              </p>
            </div>

            <div className="p-8 md:p-10 rounded-3xl bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#991B1B]/25 hover:shadow-[0_20px_40px_-15px_rgba(153,27,27,0.1)] group animate-fade-in-up">
              <div className="w-12 h-12 rounded-2xl bg-[#991B1B]/5 flex items-center justify-center mb-6 border border-[#991B1B]/15 transition-colors duration-300 group-hover:bg-[#991B1B] group-hover:text-white">
                <Award className="w-6 h-6 text-[#991B1B] group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-[#111827]">Our Vision</h2>
              <p className="text-[#4B5563] leading-relaxed text-sm md:text-base">
                To become India's leading tech partner for the salon and wellness industry, starting right from Ranchi. We aim to help local salon owners digitize their business, maximize revenue, and deliver premium service to every customer.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us / Core Values */}
        <section className="py-20 bg-white border-t border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#111827]">
                What Drives Us
              </h2>
              <p className="text-[#6B7280] max-w-lg mx-auto text-sm md:text-base">
                The core principles that shape the luxury experience we deliver to you.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: ShieldCheck, title: "100% Trust", desc: "Verified salon partners, authentic reviews, and completely upfront, transparent pricing." },
                { icon: Sparkles, title: "Luxury Experience", desc: "Handpicked premium partners to ensure you get the high-end grooming you deserve." },
                { icon: Users, title: "Community First", desc: "Built with love for the people and local businesses of Ranchi." },
                { icon: Heart, title: "Effortless Ease", desc: "Book in under 30 seconds with instant confirmations and zero cancellation drama." },
              ].map((value, idx) => (
                <div
                  key={idx}
                  className="p-7 rounded-2xl border border-gray-100 text-center bg-[#FAFAFA] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#991B1B]/20 hover:shadow-md group animate-fade-in-up"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#991B1B]/5 flex items-center justify-center mx-auto mb-5 border border-[#991B1B]/10 group-hover:bg-[#991B1B] transition-colors">
                    <value.icon className="w-5 h-5 text-[#991B1B] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-[#111827]">{value.title}</h3>
                  <p className="text-[#6B7280] text-xs md:text-sm leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ✨ MEET OUR TEAM SECTION ✨ */}
        <section className="relative py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#991B1B]/[0.03] blur-[100px] rounded-full pointer-events-none" />

          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 bg-white shadow-xs border border-[#991B1B]/15">
              <Users className="w-3.5 h-3.5 text-[#991B1B]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#991B1B]">
                Leadership
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-[#111827] tracking-tight">
              Meet Our <span className="text-[#991B1B]">Team</span>
            </h2>
            <p className="text-[#6B7280] text-sm md:text-base leading-relaxed">
              The passionate minds behind DigiSaloon working to transform Ranchi's salon ecosystem.
            </p>
          </div>

          {/* 3 Columns Equal Grid for All 6 Members */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 text-center flex flex-col items-center justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#991B1B]/25 hover:shadow-[0_20px_40px_-15px_rgba(153,27,27,0.12)] group animate-fade-in-up"
              >
                <div className="flex flex-col items-center w-full">
                  {/* Equal Size Avatar Frame with SEO Alt Text */}
                  <div className="relative mb-6 w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-[#991B1B] via-[#DC2626] to-[#991B1B]/20 shadow-md group-hover:scale-105 transition-transform duration-300">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white p-0.5">
                      <img
                        src={member.image}
                        alt={`${member.name} - ${member.role} at DigiSaloon`}
                        loading="lazy"
                        className="w-full h-full rounded-full object-cover object-top"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            member.name
                          )}&background=991B1B&color=fff&size=256`;
                        }}
                      />
                    </div>
                  </div>

                  {/* Name & Role Badge */}
                  <h3 className="text-xl font-bold text-[#111827] group-hover:text-[#991B1B] transition-colors">
                    {member.name}
                  </h3>
                  <span className="inline-block mt-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-[#991B1B]/5 text-[#991B1B] border border-[#991B1B]/10">
                    {member.role}
                  </span>

                  {/* Bio */}
                  <p className="text-[#4B5563] text-xs md:text-sm mt-4 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                {/* Social Button */}
                <div className="mt-6 pt-4 border-t border-gray-100 w-full flex justify-center">
                  {member.linkedin && member.linkedin !== "#" ? (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#FAFAFA] border border-gray-200 text-[#111827] hover:bg-[#991B1B] hover:text-white hover:border-[#991B1B] transition-all duration-200"
                      aria-label={`${member.name} LinkedIn Profile`}
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>Connect</span>
                      <ArrowUpRight className="w-3 h-3 opacity-70" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-gray-400 bg-gray-50 border border-gray-100 cursor-default">
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>DigiSaloon Team</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
        {/* ✨ MEET OUR TEAM SECTION END ✨ */}

        {/* Premium Stats Banner */}
        <section className="py-20 text-center max-w-5xl mx-auto px-4">
          <div className="p-8 md:p-14 rounded-3xl relative overflow-hidden text-white bg-gradient-to-br from-[#991B1B] via-[#881313] to-[#650D0D] shadow-[0_20px_50px_rgba(153,27,27,0.3)]">
            <Scissors className="w-32 h-32 text-white/[0.06] absolute -top-6 -left-6 rotate-45 pointer-events-none select-none" />
            <Sparkles className="w-24 h-24 text-white/[0.06] absolute -bottom-4 -right-4 pointer-events-none select-none" />

            <h3 className="text-2xl md:text-4xl font-extrabold mb-4 relative z-10 tracking-tight">
              The Momentum is Already Here
            </h3>
            <p className="text-red-100/90 max-w-xl mx-auto mb-10 text-sm md:text-base relative z-10">
              We haven't even officially launched yet, and the numbers speak for themselves. Ranchi is ready for the revolution!
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl mx-auto relative z-10">
              <div className="p-4 rounded-2xl bg-white/[0.07] backdrop-blur-xs border border-white/10">
                <div className="text-3xl md:text-4xl font-extrabold text-white">150+</div>
                <div className="text-xs md:text-sm text-red-200 mt-1 font-medium">Early Users Registered</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.07] backdrop-blur-xs border border-white/10">
                <div className="text-3xl md:text-4xl font-extrabold text-white">50+</div>
                <div className="text-xs md:text-sm text-red-200 mt-1 font-medium">Salon Partners Live</div>
              </div>
              <div className="col-span-2 md:col-span-1 p-4 rounded-2xl bg-white/[0.07] backdrop-blur-xs border border-white/10">
                <div className="text-3xl md:text-4xl font-extrabold text-white">1st</div>
                <div className="text-xs md:text-sm text-red-200 mt-1 font-medium">Smart Platform in Ranchi</div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
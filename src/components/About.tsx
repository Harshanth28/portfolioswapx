"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedSection from "@/components/ui/AnimatedSection";

const cards = [
  {
    title: "For Companies",
    subtitle: "Innovation & Talent Discovery",
    description:
      "Companies need fresh perspectives, innovative solutions, and early access to emerging talent. SwapX connects you with structured innovation programs built around your real business challenges.",
    gradient: "from-primary/15 to-primary/5",
    border: "border-primary/10",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "For Colleges",
    subtitle: "Industry Collaboration",
    description:
      "Academic institutions need stronger industry collaboration to enhance curriculum, improve placement outcomes, and provide students with meaningful real-world experience. SwapX makes this seamless.",
    gradient: "from-accent/15 to-accent/5",
    border: "border-accent/10",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    title: "For Students",
    subtitle: "Real-World Experience",
    description:
      "Students need practical experience solving real business problems. SwapX provides structured programs that build portfolios, develop skills, and create direct pathways to meaningful careers.",
    gradient: "from-primary-light/15 to-primary/5",
    border: "border-primary-light/10",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 15l-2-2m0 0l-2 2m2-2v6m8-10a4 4 0 00-8 0 4 4 0 108 0z" />
      </svg>
    ),
  },
];

export default function About() {
  const missionRef = useRef<HTMLDivElement>(null);
  const missionInView = useInView(missionRef, { once: true, margin: "-60px" });

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 section-gradient-1" />

      <div className="relative z-10 max-w-7xl mx-auto section-padding">
        <AnimatedSection>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary/70 mb-4">
            About SwapX
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground leading-[1.1] max-w-3xl">
            Why SwapX Exists
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            The gap between industry and academia is costing companies fresh
            innovation and students real-world experience. SwapX was built to
            close that gap.
          </p>
        </AnimatedSection>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {cards.map((card, i) => (
            <GlassCard key={card.title} index={i} variant="light">
              <div className="p-6 md:p-8">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-primary mb-5 ${card.border} border`}>
                  {card.icon}
                </div>
                <span className="text-xs font-semibold tracking-widest uppercase text-primary/60">
                  {card.subtitle}
                </span>
                <h3 className="mt-2 font-heading text-xl md:text-2xl font-semibold text-foreground">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>

        <motion.div
          ref={missionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={missionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="mt-16 md:mt-20 max-w-4xl mx-auto text-center"
        >
          <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-purple-50/80 via-white/90 to-orange-50/60 backdrop-blur-2xl border border-purple-100/40 shadow-xl shadow-purple-500/5">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] to-accent/[0.02] rounded-3xl" />
            <svg className="absolute top-4 left-6 w-8 h-8 text-primary/10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
            </svg>
            <p className="relative text-base md:text-lg lg:text-xl text-foreground/80 leading-relaxed font-medium max-w-3xl mx-auto">
              &ldquo;SwapX connects companies, colleges, and students into one
              unified innovation ecosystem — where real business challenges
              become the foundation for structured learning, talent discovery, and
              long-term partnerships.&rdquo;
            </p>
            <div className="relative mt-6 flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-gradient-to-r from-primary/30 to-transparent" />
              <span className="text-xs font-semibold tracking-widest uppercase text-primary/50">
                Our Mission
              </span>
              <span className="w-8 h-px bg-gradient-to-l from-accent/30 to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

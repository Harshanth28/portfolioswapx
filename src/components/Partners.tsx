"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function Partners() {
  return (
    <section
      id="partners"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 section-gradient-dark" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto section-padding">
        <AnimatedSection className="text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary/70 mb-4">
            Founding Partner Program
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.1] max-w-4xl mx-auto">
            Be Among the First to Shape the Future
          </h2>
          <p className="mt-4 text-base md:text-lg text-white/50 leading-relaxed max-w-2xl mx-auto">
            SwapX is currently onboarding its founding partners. As a Founding
            Partner, you will help define and build the innovation ecosystem
            from the ground up.
          </p>
        </AnimatedSection>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          <PartnerCard
            type="industry"
            title="Industry Partner"
            subtitle="For Companies & Organizations"
            description="Submit real business challenges, access top student talent, and build your future workforce. Founding Industry Partners receive priority challenge placement and dedicated ecosystem support."
            gradient="from-primary/20 to-primary/5"
            icon={
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            }
          />
          <PartnerCard
            type="academic"
            title="Academic Partner"
            subtitle="For Colleges & Universities"
            description="Integrate real industry challenges into your curriculum, enhance placement outcomes, and offer students transformative learning experiences."
            gradient="from-accent/20 to-accent/5"
            icon={
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            }
          />
        </div>

        <AnimatedSection delay={0.4} className="mt-16 text-center">
          <p className="text-white/40 text-sm max-w-xl mx-auto leading-relaxed">
            SwapX is currently in its pilot phase. By becoming a Founding Partner,
            you will directly influence the platform&apos;s direction, features, and
            community. No prior partnerships are claimed — this is an invitation
            to build with us.
          </p>
        </AnimatedSection>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

function PartnerCard({
  type,
  title,
  subtitle,
  description,
  gradient,
  icon,
}: {
  type: "industry" | "academic";
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  icon: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative p-8 md:p-10 rounded-3xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-xl hover:border-primary/20 hover:shadow-[0_0_40px_rgba(124,58,237,0.08)] transition-all duration-500 hover:-translate-y-1"
    >
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-primary mb-6`}>
        {icon}
      </div>

      <span className="text-xs font-semibold tracking-widest uppercase text-primary/60">
        {subtitle}
      </span>
      <h3 className="mt-2 font-heading text-2xl md:text-3xl font-semibold text-white">
        {title}
      </h3>
      <p className="mt-3 text-sm md:text-base text-white/50 leading-relaxed">
        {description}
      </p>

      <a
        href="#contact"
        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white text-sm font-medium transition-all duration-300 hover:bg-white/20 group-hover:shadow-[0_0_20px_rgba(108,59,213,0.15)]"
      >
        {type === "industry"
          ? "Become Industry Partner"
          : "Become Academic Partner"}
        <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
    </motion.div>
  );
}

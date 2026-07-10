"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";

const steps = [
  { label: "Company Submits", subtitle: "A real business challenge" },
  { label: "Challenge Structured", subtitle: "Scope, goals & timeline" },
  { label: "SwapX Orchestrates", subtitle: "Program design & matching" },
  { label: "Partner College Engages", subtitle: "Faculty & curriculum integration" },
  { label: "Student Teams Innovate", subtitle: "Mentored problem-solving" },
  { label: "Solutions Delivered", subtitle: "Outcomes & talent discovery" },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 section-gradient-dark-alt" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-accent/10" />

      <div className="relative z-10 max-w-7xl mx-auto section-padding">
        <AnimatedSection className="text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary/70 mb-4">
            How It Works
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.1] max-w-3xl mx-auto">
            From Challenge to Innovation
          </h2>
          <p className="mt-4 text-base md:text-lg text-white/50 leading-relaxed max-w-2xl mx-auto">
            A structured six-step flow that turns business challenges into
            student-powered innovation outcomes.
          </p>
        </AnimatedSection>

        <div className="mt-16 md:mt-20 relative">
          {/* Connection line */}
          <div className="absolute top-12 left-8 right-8 h-px bg-gradient-to-r from-primary/20 via-primary-light/30 to-accent/20 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {steps.map((step, i) => (
              <StepCard key={step.label} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

function StepCard({
  step,
  index,
}: {
  step: { label: string; subtitle: string };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 40, scale: 0.95 }
      }
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative p-6 md:p-8 rounded-2xl glass border border-white/[0.06] hover:border-primary/20 hover:-translate-y-1 transition-all duration-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.1)]"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
          <span className="font-heading text-sm font-bold text-white/80">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div>
          <h4 className="font-heading text-base md:text-lg font-semibold text-white">
            {step.label}
          </h4>
          <p className="mt-1 text-sm text-white/40">{step.subtitle}</p>
        </div>
      </div>
    </motion.div>
  );
}

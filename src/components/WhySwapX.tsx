"use client";

import GlassCard from "@/components/ui/GlassCard";
import AnimatedSection from "@/components/ui/AnimatedSection";

const features = [
  {
    title: "Real Business Challenges",
    subtitle: "Not Hypothetical",
    description:
      "Companies submit actual problems they need solved. Students work on what matters. Everyone wins.",
    gradient: "from-primary/15 to-primary/5",
    border: "border-primary/10",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    title: "Talent Discovery",
    subtitle: "Beyond Resumes",
    description:
      "Identify high-potential students through demonstrated performance on real projects. Move beyond CVs and GPAs.",
    gradient: "from-accent/15 to-accent/5",
    border: "border-accent/10",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    title: "Industry-Academia Collaboration",
    subtitle: "Structured & Measurable",
    description:
      "Systematic partnerships aligned with academic goals and industry needs. Impact that can be measured.",
    gradient: "from-primary-light/15 to-primary/5",
    border: "border-primary-light/10",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    title: "Future Workforce Development",
    subtitle: "Your Talent Pipeline",
    description:
      "Build your talent pipeline early. Students graduate ready to contribute, with hands-on experience on your real projects.",
    gradient: "from-orange-200/20 to-primary/5",
    border: "border-orange-200/20",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
];

export default function WhySwapX() {
  return (
    <section id="why-swapx" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 section-gradient-2" />

      <div className="relative z-10 max-w-7xl mx-auto section-padding">
        <AnimatedSection>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary/70 mb-4">
            Why SwapX
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground leading-[1.1] max-w-3xl">
            Built for Impact
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Four pillars that make SwapX the definitive platform for
            industry-academia innovation.
          </p>
        </AnimatedSection>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {features.map((feature, i) => (
            <GlassCard key={feature.title} index={i} variant="light">
              <div className="p-6 md:p-8">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-primary mb-5 ${feature.border} border`}>
                  {feature.icon}
                </div>
                <span className="text-xs font-semibold tracking-widest uppercase text-primary/60">
                  {feature.subtitle}
                </span>
                <h3 className="mt-2 font-heading text-xl md:text-2xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

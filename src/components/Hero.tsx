"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    function handleMouseMove(e: MouseEvent) {
      const rect = container!.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      container!.style.setProperty("--mouse-x", String(x));
      container!.style.setProperty("--mouse-y", String(y));
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
      style={
        {
          "--mouse-x": 0,
          "--mouse-y": 0,
        } as React.CSSProperties
      }
    >
      {/* Animated gradient orbs - larger, more vibrant */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-primary/12 via-primary-light/8 to-purple-300/5 blur-[120px] animate-aurora" />
        <div
          className="absolute bottom-[-15%] right-[-8%] w-[55%] h-[55%] rounded-full bg-gradient-to-br from-accent/10 via-pink/8 to-orange-200/5 blur-[120px] animate-aurora"
          style={{ animationDelay: "-4s", animationDuration: "15s" }}
        />
        <div
          className="absolute top-[20%] right-[5%] w-[35%] h-[35%] rounded-full bg-gradient-to-br from-cyan/8 via-primary/6 to-purple-200/5 blur-[100px] animate-aurora"
          style={{ animationDelay: "-8s", animationDuration: "18s" }}
        />
        <div
          className="absolute bottom-[20%] left-[5%] w-[30%] h-[30%] rounded-full bg-gradient-to-br from-pink/10 via-rose/8 to-accent/5 blur-[100px] animate-aurora"
          style={{ animationDelay: "-2s", animationDuration: "14s" }}
        />
      </div>

      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#7C3AED" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      {/* Floating glass elements - larger with gradient colors */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-56 h-56 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-primary/10 via-primary-light/5 to-transparent backdrop-blur-xl top-[5%] left-[3%] border border-purple-300/20"
          animate={{
            x: [0, 30, 0, -25, 0],
            y: [0, -25, 0, 30, 0],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-accent/10 via-pink/5 to-transparent backdrop-blur-xl bottom-[10%] right-[5%] border border-accent/20"
          animate={{
            x: [0, -30, 0, 25, 0],
            y: [0, 25, 0, -30, 0],
          }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-cyan/10 via-primary/5 to-transparent backdrop-blur-xl top-[30%] right-[20%] border border-cyan/20"
          animate={{
            x: [0, 20, 0, -15, 0],
            y: [0, -15, 0, 20, 0],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-24 h-24 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-pink/10 via-rose/5 to-transparent backdrop-blur-xl bottom-[25%] left-[10%] border border-pink/20"
          animate={{
            x: [0, -15, 0, 20, 0],
            y: [0, 20, 0, -15, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Animated network SVG - more visible */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          className="w-full h-full opacity-[0.08]"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
          >
            {[
              { x: 100, y: 200 },
              { x: 400, y: 100 },
              { x: 800, y: 150 },
              { x: 1100, y: 250 },
              { x: 200, y: 500 },
              { x: 600, y: 350 },
              { x: 1000, y: 450 },
              { x: 300, y: 700 },
              { x: 700, y: 600 },
              { x: 900, y: 700 },
            ].map((node, i) => (
              <motion.circle
                key={`n${i}`}
                cx={node.x}
                cy={node.y}
                r={3}
                fill={i % 4 === 0 ? "#7C3AED" : i % 4 === 1 ? "#A78BFA" : i % 4 === 2 ? "#F59E0B" : "#F472B6"}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.7, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
              />
            ))}
            {[
              [0, 1], [1, 2], [2, 3], [0, 4], [1, 5],
              [2, 6], [3, 7], [4, 5], [5, 6], [6, 9],
              [4, 7], [5, 8], [7, 8], [8, 9], [0, 5],
            ].map(([from, to], i) => {
              const pts = [
                { x: 100, y: 200 }, { x: 400, y: 100 }, { x: 800, y: 150 },
                { x: 1100, y: 250 }, { x: 200, y: 500 }, { x: 600, y: 350 },
                { x: 1000, y: 450 }, { x: 300, y: 700 }, { x: 700, y: 600 },
                { x: 900, y: 700 },
              ];
              return (
                <motion.line
                  key={`l${i}`}
                  x1={pts[from].x}
                  y1={pts[from].y}
                  x2={pts[to].x}
                  y2={pts[to].y}
                  stroke={i % 3 === 0 ? "#7C3AED" : i % 3 === 1 ? "#F59E0B" : "#F472B6"}
                  strokeWidth="0.7"
                  initial={{ opacity: 0, pathLength: 0 }}
                  animate={{ opacity: 0.25, pathLength: 1 }}
                  transition={{ delay: 0.8 + i * 0.04, duration: 1.2 }}
                />
              );
            })}
          </motion.g>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 text-center pt-28 pb-20">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 md:mb-8 relative"
        >
          {/* Soft ambient glow behind logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-56 h-56 md:w-80 md:h-80 rounded-full bg-gradient-to-r from-primary/15 via-pink/10 to-accent/10 blur-[80px] animate-breathe" />
          </div>
          {/* Animated gradient border ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-44 h-44 md:w-72 md:h-72 rounded-full border-2 border-transparent bg-gradient-to-r from-primary/20 via-pink/20 via-accent/20 to-cyan/20 animate-gradient rounded-full" style={{ WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))', mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))' }} />
          </div>
          <div className="relative inline-flex items-center justify-center p-3 md:p-5 bg-white/80 backdrop-blur-2xl rounded-2xl md:rounded-3xl shadow-2xl shadow-primary/15 border border-purple-200/40 hover:shadow-primary/25 hover:border-primary/30 transition-all duration-500 gradient-glow">
            <Image
              src="/swapx_logo.png"
              alt="SwapX"
              width={400}
              height={135}
              priority
              className="h-16 md:h-24 lg:h-28 w-auto object-contain"
            />
          </div>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-purple-100/30 text-xs font-medium tracking-wider uppercase text-primary/70 mb-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Now Onboarding Founding Partners
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold tracking-tight text-foreground leading-[1.05] max-w-5xl mx-auto"
        >
          Transforming{" "}
          <span className="text-gradient-hero">Real Business Challenges</span>
          <br />
          into{" "}
          <span className="text-gradient-accent">Student Innovation</span>.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 md:mt-8 text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          SwapX is an Industry-Academia Innovation Ecosystem that bridges
          companies, colleges, and students — transforming real business
          challenges into structured innovation programs.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#partners"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-light text-white font-medium rounded-2xl text-base md:text-lg overflow-hidden shadow-xl shadow-primary/20 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/30 hover:scale-[1.03] active:scale-[0.98] cta-glow"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-primary-light via-pink to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10">Become a Founding Partner</span>
            <svg
              className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#about"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white/70 backdrop-blur-md border border-purple-100/30 text-foreground/80 font-medium rounded-2xl text-base md:text-lg shadow-sm transition-all duration-500 hover:bg-white hover:shadow-lg hover:border-primary/30 hover:text-primary hover:scale-[1.02]"
          >
            Learn More
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border border-purple-300/40 bg-white/30 backdrop-blur-sm flex items-start justify-center p-1.5 shadow-sm"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent"
          />
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white/80 via-white/40 to-transparent" />
    </section>
  );
}

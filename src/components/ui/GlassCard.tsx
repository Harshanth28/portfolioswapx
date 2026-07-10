"use client";

import { useRef, ReactNode, useState } from "react";
import { motion, useInView } from "framer-motion";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  index?: number;
  hoverEffect?: boolean;
  variant?: "light" | "dark";
}

export default function GlassCard({
  children,
  className = "",
  delay = 0,
  index = 0,
  hoverEffect = true,
  variant = "light",
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current || !hoverEffect) return;
    const rect = ref.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  const variantStyles =
    variant === "light"
      ? "bg-white/90 backdrop-blur-xl border border-purple-100/30 shadow-lg shadow-purple-500/5"
      : "bg-white/[0.05] backdrop-blur-xl border border-white/[0.08]";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.7,
        delay: delay + index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-2xl transition-all duration-500 ${variantStyles} ${
        hoverEffect
          ? "hover:border-purple-200/50 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1"
          : ""
      } ${className}`}
    >
      {hoverEffect && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(108,59,213,0.06), transparent 60%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

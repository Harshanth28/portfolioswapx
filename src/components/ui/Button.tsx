"use client";

import { ReactNode, useState } from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  icon,
}: ButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const baseStyles =
    "relative inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-500 cursor-pointer select-none";

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variants = {
    primary:
      "bg-primary text-white hover:shadow-[0_0_30px_rgba(108,59,213,0.3)]",
    secondary:
      "glass-light text-foreground hover:bg-white/80 border border-black/[0.08]",
    ghost:
      "text-foreground/60 hover:text-foreground hover:bg-black/[0.04]",
  };

  const content = (
    <motion.span
      className={`${baseStyles} ${sizeStyles[size]} ${variants[variant]} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {variant === "primary" && (
        <span
          className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500"
          style={{
            opacity: isHovered ? 1 : 0,
            background:
              "linear-gradient(135deg, rgba(108,59,213,0.2), rgba(249,115,22,0.1))",
          }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {icon && <span className="w-4 h-4">{icon}</span>}
        {children}
      </span>
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    );
  }

  return <button onClick={onClick} className="inline-block">{content}</button>;
}

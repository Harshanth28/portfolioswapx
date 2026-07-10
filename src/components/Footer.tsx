"use client";

import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06] bg-secondary bg-gradient-to-b from-secondary via-[#1A1040] to-secondary">
      <div className="max-w-7xl mx-auto section-padding py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <a href="#" className="flex items-center">
              <Image
                src="/swapx_logo.png"
                alt="SwapX"
                width={160}
                height={54}
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-white/40 max-w-sm leading-relaxed">
              Industry-Academia Innovation Ecosystem bridging companies,
              colleges, and students.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "About", href: "#about" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "Why SwapX", href: "#why-swapx" },
                { label: "Partners", href: "#partners" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white/70 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:partnership.swapx@gmail.com"
                  className="text-sm text-white/40 hover:text-white/70 transition-colors duration-300"
                >
                  partnership.swapx@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+918438386610"
                  className="text-sm text-white/40 hover:text-white/70 transition-colors duration-300"
                >
                  +91 84383 86610
                </a>
              </li>
              <li>
                <a
                  href="tel:+919092535911"
                  className="text-sm text-white/40 hover:text-white/70 transition-colors duration-300"
                >
                  +91 90925 35911
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/company/swapx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/40 hover:text-white/70 transition-colors duration-300"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {year} SwapX. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Innovation Ecosystem &middot; Pilot Phase
          </p>
        </div>
      </div>
    </footer>
  );
}

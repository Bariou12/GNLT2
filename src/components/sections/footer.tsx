"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const masonicIconUrl =
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/svgs/912px-Masonic_SquareCompassesG_svg-871x1024-1.png";

const links = [
  {
    heading: "Organisation",
    items: [
      { label: "Historique", href: "https://glnt.tg/historique/" },
      { label: "Les GGMM", href: "https://glnt.tg/les-ggmm/" },
      { label: "Les Rites", href: "https://glnt.tg/les-rites/" },
    ],
  },
  {
    heading: "Références",
    items: [
      { label: "Textes fondamentaux", href: "https://glnt.tg/textes-fondamentaux/" },
      { label: "Contact", href: "https://glnt.tg/contact/" },
    ],
  },
];

const Footer: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "#060608" }}
    >
      {/* Top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.4), transparent)" }}
      />

      <div className="container py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10 opacity-70">
                <Image
                  src={masonicIconUrl}
                  alt="Masonic Symbol"
                  fill
                  className="object-contain"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </div>
              <div>
                <div
                  className="text-[#c9a84c] font-semibold"
                  style={{ fontFamily: "Cinzel, serif", fontSize: "14px", letterSpacing: "0.15em" }}
                >
                  G∴L∴N∴T∴
                </div>
                <div
                  className="text-[#4a4040]"
                  style={{ fontFamily: "Montserrat, sans-serif", fontSize: "9px", letterSpacing: "0.2em" }}
                >
                  Grande Loge Nationale Togolaise
                </div>
              </div>
            </div>
            <p
              className="text-[#4a4040] leading-relaxed max-w-xs"
              style={{ fontFamily: "Montserrat, sans-serif", fontSize: "12px", fontWeight: 300 }}
            >
              Fraternité, Sagesse et Lumière au service de la République Togolaise et du rayonnement de la Franc-Maçonnerie régulière.
            </p>
          </motion.div>

          {/* Links Columns */}
          {links.map((group, gIndex) => (
            <motion.div
              key={group.heading}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 + gIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-4 h-px bg-[#c9a84c] opacity-60" />
                <span
                  className="text-[#c9a84c] text-[9px] tracking-[0.35em] uppercase opacity-70"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {group.heading}
                </span>
              </div>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[#3a3030] hover:text-[#c9a84c] transition-colors duration-300 text-[11px] tracking-widest uppercase"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(201,168,76,0.08)" }}
        >
          <span
            className="text-[#2a2020] text-[10px] tracking-widest uppercase"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            © 2025 — G∴L∴N∴T∴ — Tous droits réservés
          </span>
          <div className="flex items-center gap-2">
            <div className="w-4 h-px bg-[#c9a84c] opacity-20" />
            <span
              className="text-[#2a2020] text-[9px] tracking-widest uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Sagesse · Unité · Lumière
            </span>
            <div className="w-4 h-px bg-[#c9a84c] opacity-20" />
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const masonicIcon =
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/svgs/912px-Masonic_SquareCompassesG_svg-871x1024-1.png";

const columns = [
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
  {
    heading: "Rejoindre",
    items: [
      { label: "Faire une demande", href: "https://glnt.tg/contact/" },
      { label: "Nos valeurs", href: "https://glnt.tg/historique/" },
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
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent 0%, #c9a84c 30%, #e8c97a 50%, #c9a84c 70%, transparent 100%)" }}
      />

      {/* Masonic watermark */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none"
        style={{
          backgroundImage: `url('${masonicIcon}')`,
          backgroundPosition: "right center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "320px",
          opacity: 0.025,
          filter: "invert(1)",
        }}
      />

      <div className="container py-20 lg:py-28">
        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 lg:gap-8 mb-16 lg:mb-20">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10 opacity-60">
                <Image
                  src={masonicIcon}
                  alt="G∴L∴N∴T∴"
                  fill
                  className="object-contain"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </div>
              <div>
                <div
                  className="font-semibold"
                  style={{ fontFamily: "Cinzel, serif", fontSize: "13px", letterSpacing: "0.18em", color: "#c9a84c" }}
                >
                  G∴L∴N∴T∴
                </div>
                <div
                  style={{ fontFamily: "Montserrat", fontSize: "8px", letterSpacing: "0.2em", color: "#3a3030", textTransform: "uppercase", fontWeight: 300 }}
                >
                  Grande Loge Nationale Togolaise
                </div>
              </div>
            </div>

            <p
              className="leading-relaxed mb-8"
              style={{ fontFamily: "Montserrat", fontSize: "12px", color: "#504040", fontWeight: 300, maxWidth: "240px" }}
            >
              Fraternité, Sagesse et Lumière au service de la République Togolaise et du rayonnement de la Franc-Maçonnerie régulière.
            </p>

            {/* Tagline */}
            <div className="flex items-center gap-3">
              <div className="w-4 h-px" style={{ background: "#c9a84c", opacity: 0.4 }} />
              <span
                style={{ fontFamily: "Montserrat", fontSize: "9px", letterSpacing: "0.3em", color: "#3a3030", textTransform: "uppercase" }}
              >
                Depuis 1998
              </span>
            </div>
          </motion.div>

          {/* Link columns */}
          {columns.map((col, gi) => (
            <motion.div
              key={col.heading}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease, delay: 0.1 + gi * 0.08 }}
            >
              {/* Heading */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-px" style={{ background: "#c9a84c", opacity: 0.5 }} />
                <span
                  className="text-[9px] tracking-[0.35em] uppercase"
                  style={{ fontFamily: "Montserrat", color: "#c9a84c", opacity: 0.6 }}
                >
                  {col.heading}
                </span>
              </div>

              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="group flex items-center gap-2 transition-all duration-300"
                      style={{ fontFamily: "Montserrat", fontSize: "11px", letterSpacing: "0.1em", color: "#504040", textTransform: "uppercase" }}
                    >
                      <span
                        className="block w-0 h-px transition-all duration-400 group-hover:w-4"
                        style={{ background: "#c9a84c", flexShrink: 0 }}
                      />
                      <span className="transition-colors duration-300 group-hover:text-[#c9a84c]">{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(201,168,76,0.07)" }}
        >
          <span
            style={{ fontFamily: "Montserrat", fontSize: "10px", letterSpacing: "0.2em", color: "#2a2020", textTransform: "uppercase" }}
          >
            © 2025 — G∴L∴N∴T∴ — Tous droits réservés
          </span>

          <div className="flex items-center gap-3">
            <div className="w-4 h-px" style={{ background: "rgba(201,168,76,0.2)" }} />
            <span
              style={{ fontFamily: "Montserrat", fontSize: "9px", letterSpacing: "0.3em", color: "#2a2020", textTransform: "uppercase" }}
            >
              Sagesse · Unité · Lumière
            </span>
            <div className="w-4 h-px" style={{ background: "rgba(201,168,76,0.2)" }} />
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

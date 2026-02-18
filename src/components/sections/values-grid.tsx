"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const values = [
  {
    title: "La Sagesse",
    subtitle: "Wisdom",
    description:
      "L'aspiration à la compréhension profonde et à l'exercice du jugement éclairé, guidant chaque Frère vers la lumière intérieure.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/wisdom-2.png",
    number: "I",
  },
  {
    title: "L'Unité",
    subtitle: "Unity",
    description:
      "L'engagement envers la fraternité universelle et l'unité parmi les diverses cultures et croyances du monde.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/Unity-3.png",
    number: "II",
  },
  {
    title: "La Lumière",
    subtitle: "Light",
    description:
      "La quête perpétuelle de la connaissance et de l'illumination intellectuelle et spirituelle.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/Light-4.png",
    number: "III",
  },
];

const ValuesGrid: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-32 lg:py-44"
      style={{ background: "#0b0b0e" }}
    >
      {/* Top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.25), transparent)" }}
      />

      <div className="container">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
          className="mb-20 lg:mb-28"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px" style={{ background: "linear-gradient(90deg, #c9a84c, transparent)" }} />
            <span
              className="text-[9px] tracking-[0.4em] uppercase"
              style={{ fontFamily: "Montserrat", color: "#c9a84c", fontWeight: 500 }}
            >
              Nos Principes
            </span>
          </div>
          <div className="flex items-end justify-between gap-8 flex-wrap">
            <h2
              className="font-light"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(30px, 4vw, 56px)",
                color: "#f0ebe0",
                letterSpacing: "-0.01em",
              }}
            >
              Les Piliers de la Fraternité
            </h2>
            <a
              href="https://glnt.tg/historique/"
              className="group flex items-center gap-3 shrink-0 mb-2"
              style={{ fontFamily: "Montserrat", fontSize: "10px", letterSpacing: "0.25em", color: "#706050", textTransform: "uppercase" }}
            >
              <span className="transition-colors duration-300 group-hover:text-[#c9a84c]">En savoir plus</span>
              <span
                className="block h-px transition-all duration-500 group-hover:w-10"
                style={{ width: "24px", background: "#c9a84c" }}
              />
            </a>
          </div>
        </motion.div>

        {/* Values — alternating bold rows */}
        <div className="space-y-0">
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease, delay: 0.15 + index * 0.15 }}
              className="group relative grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-0 py-12 lg:py-16 border-t cursor-default"
              style={{ borderColor: "rgba(201,168,76,0.08)" }}
            >
              {/* Hover fill */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(201,168,76,0.03) 0%, transparent 100%)" }}
              />

              {/* Left — number + title */}
              <div className="flex items-center gap-6 lg:gap-10">
                {/* Roman numeral */}
                <span
                  className="shrink-0 font-light select-none transition-colors duration-500 group-hover:text-[rgba(201,168,76,0.15)]"
                  style={{
                    fontFamily: "Cinzel, serif",
                    fontSize: "clamp(40px, 6vw, 80px)",
                    color: "rgba(255,255,255,0.04)",
                    lineHeight: 1,
                    minWidth: "80px",
                    textAlign: "right",
                  }}
                >
                  {item.number}
                </span>

                <div>
                  <h3
                    className="font-light transition-colors duration-400 group-hover:text-[#c9a84c]"
                    style={{
                      fontFamily: "Cormorant Garamond, serif",
                      fontSize: "clamp(28px, 3.5vw, 48px)",
                      color: "#f0ebe0",
                      letterSpacing: "-0.01em",
                      lineHeight: 1.1,
                    }}
                  >
                    {item.title}
                  </h3>
                  <div
                    className="mt-1 text-[9px] tracking-[0.35em] uppercase"
                    style={{ fontFamily: "Montserrat", color: "#c9a84c", opacity: 0.5 }}
                  >
                    {item.subtitle}
                  </div>
                </div>
              </div>

              {/* Center — icon */}
              <div className="hidden lg:flex items-center justify-center px-12">
                <div
                  className="relative w-16 h-16 transition-all duration-700 group-hover:scale-110"
                  style={{ filter: "brightness(0) invert(1) opacity(0.15)", animation: "float 4s ease-in-out infinite" }}
                >
                  <Image src={item.icon} alt={item.title} fill className="object-contain" />
                </div>
              </div>

              {/* Right — description */}
              <div className="mt-6 lg:mt-0 lg:pl-10">
                <div
                  className="w-6 h-px mb-4 transition-all duration-500 group-hover:w-12"
                  style={{ background: "rgba(201,168,76,0.3)" }}
                />
                <p
                  className="leading-relaxed transition-colors duration-500 group-hover:text-[#a09080]"
                  style={{
                    fontFamily: "Montserrat",
                    fontSize: "13px",
                    color: "#504040",
                    fontWeight: 300,
                    lineHeight: "1.9",
                    maxWidth: "400px",
                  }}
                >
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Last border */}
        <div className="border-t" style={{ borderColor: "rgba(201,168,76,0.08)" }} />

      </div>
    </section>
  );
};

export default ValuesGrid;

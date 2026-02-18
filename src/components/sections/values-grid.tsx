"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const values = [
  {
    title: "La Sagesse",
    subtitle: "Wisdom",
    description:
      "L'aspiration à la compréhension profonde et à l'exercice du jugement éclairé, guidant chaque Frère vers la lumière intérieure.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/wisdom-2.png",
    number: "01",
  },
  {
    title: "L'Unité",
    subtitle: "Unity",
    description:
      "L'engagement envers la fraternité universelle et l'unité parmi les diverses cultures et croyances du monde.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/Unity-3.png",
    number: "02",
  },
  {
    title: "La Lumière",
    subtitle: "Light",
    description:
      "La quête perpétuelle de la connaissance et de l'illumination intellectuelle et spirituelle.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/Light-4.png",
    number: "03",
  },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const ValuesGrid: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="relative py-32 lg:py-44 overflow-hidden"
      style={{ background: "#0d0d10" }}
    >
      {/* Subtle top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.2), transparent)" }}
      />

      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-10 h-px bg-[#c9a84c] opacity-50" />
            <span
              className="text-[#c9a84c] text-[9px] tracking-[0.4em] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Nos Principes
            </span>
            <div className="w-10 h-px bg-[#c9a84c] opacity-50" />
          </div>
          <h2
            className="text-[#e8e0d0] font-light"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(32px, 4vw, 56px)",
            }}
          >
            Les Piliers de la Fraternité
          </h2>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px"
          style={{ background: "rgba(201,168,76,0.1)" }}>
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2 + index * 0.15,
              }}
              className="group relative flex flex-col items-center text-center p-12 lg:p-16 overflow-hidden"
              style={{ background: "#0d0d10" }}
            >
              {/* Hover background glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background: "radial-gradient(ellipse at center bottom, rgba(201,168,76,0.06) 0%, transparent 70%)",
                }}
              />

              {/* Number */}
              <span
                className="absolute top-6 right-8 text-[#1a1a1a] text-5xl font-bold select-none transition-colors duration-500 group-hover:text-[rgba(201,168,76,0.08)]"
                style={{ fontFamily: "Cinzel, serif" }}
              >
                {item.number}
              </span>

              {/* Icon */}
              <div className="relative w-20 h-20 mb-8 transition-transform duration-500 group-hover:-translate-y-1">
                <Image
                  src={item.icon}
                  alt={item.title}
                  fill
                  className="object-contain"
                  style={{ filter: "brightness(0) invert(1) opacity(0.7)" }}
                />
                {/* Gold tint on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <Image
                    src={item.icon}
                    alt=""
                    fill
                    className="object-contain"
                    style={{ filter: "brightness(0) sepia(1) saturate(2) hue-rotate(5deg) brightness(0.9) opacity(0.85)" }}
                  />
                </div>
              </div>

              {/* Title */}
              <h3
                className="text-[#e8e0d0] font-light mb-1 transition-colors duration-300 group-hover:text-[#c9a84c]"
                style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "28px" }}
              >
                {item.title}
              </h3>
              <span
                className="text-[#c9a84c] text-[9px] tracking-[0.35em] uppercase mb-6 opacity-60"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {item.subtitle}
              </span>

              {/* Gold line */}
              <div className="w-8 h-px bg-[#c9a84c] opacity-40 mb-6 transition-all duration-500 group-hover:w-14 group-hover:opacity-70" />

              {/* Description */}
              <p
                className="text-[#6a6060] leading-relaxed transition-colors duration-300 group-hover:text-[#8a8070]"
                style={{ fontFamily: "Montserrat, sans-serif", fontSize: "13px", fontWeight: 300, lineHeight: "1.8" }}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesGrid;

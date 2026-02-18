"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const masonicSvg =
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/svgs/912px-Masonic_SquareCompassesG_svg-871x1024-1.png";

const MissionStatement: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
    transition: { duration: 1.1, ease, delay },
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-36 lg:py-48"
      style={{ background: "#0a0a0c" }}
    >
      {/* Watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          backgroundImage: `url('${masonicSvg}')`,
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "560px",
          opacity: 0.025,
          filter: "grayscale(1) invert(1)",
        }}
      />

      {/* Decorative horizontal lines */}
      <motion.div
        {...fadeUp(0)}
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.3), transparent)" }}
      />
      <motion.div
        {...fadeUp(0)}
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.3), transparent)" }}
      />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">

          {/* Eyebrow label */}
          <motion.div {...fadeUp(0.1)} className="flex items-center justify-center gap-4 mb-10">
            <div className="w-12 h-px bg-[#c9a84c] opacity-60" />
            <span
              className="text-[#c9a84c] text-[9px] tracking-[0.4em] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Notre Fondement
            </span>
            <div className="w-12 h-px bg-[#c9a84c] opacity-60" />
          </motion.div>

          {/* Sub-heading */}
          <motion.p
            {...fadeUp(0.2)}
            className="text-[#8a8070] text-xs tracking-[0.25em] uppercase mb-8"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Nous œuvrons pour l'harmonie, pas pour la discorde.
          </motion.p>

          {/* Main Quote */}
          <motion.h2
            {...fadeUp(0.3)}
            className="text-[#e8e0d0] font-light leading-[1.1] mb-8"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(38px, 5.5vw, 72px)",
            }}
          >
            Sous l'équerre et le compas…
            <br />
            <em className="text-[#c9a84c]">s'éveille la Sagesse.</em>
          </motion.h2>

          {/* Gold divider */}
          <motion.div {...fadeUp(0.4)} className="flex items-center justify-center gap-3 my-10">
            <div className="w-16 h-px bg-[#c9a84c] opacity-40" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] opacity-60" />
            <div className="w-16 h-px bg-[#c9a84c] opacity-40" />
          </motion.div>

          {/* Description */}
          <motion.p
            {...fadeUp(0.5)}
            className="text-[#8a8070] leading-relaxed max-w-2xl mx-auto mb-12"
            style={{ fontFamily: "Montserrat, sans-serif", fontSize: "15px", fontWeight: 300, letterSpacing: "0.02em" }}
          >
            En naviguant dans un monde dominé par le matérialisme et les conflits,
            nous cultivons la fraternité et l'unité comme antidotes à la division.
            La Grande Loge Nationale Togolaise porte ces valeurs comme un flambeau.
          </motion.p>

          {/* CTA */}
          <motion.div {...fadeUp(0.6)}>
            <a
              href="https://glnt.tg/textes-fondamentaux/"
              className="group inline-flex items-center gap-4 transition-all duration-300"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span
                className="px-8 py-3.5 text-[10px] tracking-[0.3em] uppercase text-[#c9a84c] transition-all duration-300 group-hover:bg-[#c9a84c] group-hover:text-black"
                style={{ border: "1px solid rgba(201,168,76,0.4)" }}
              >
                Lire les textes fondamentaux
              </span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default MissionStatement;

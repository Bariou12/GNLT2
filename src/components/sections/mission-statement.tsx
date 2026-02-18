"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const masonicSvg =
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/svgs/912px-Masonic_SquareCompassesG_svg-871x1024-1.png";
const bgImage =
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/banner-01-5.jpg";

const stats = [
  { value: "1998", label: "Année de fondation" },
  { value: "3", label: "Rites pratiqués" },
  { value: "∞", label: "Fraternité universelle" },
];

const MissionStatement: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 50 },
    animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 },
    transition: { duration: 1.1, ease, delay },
  });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: "#08080a" }}
    >
      {/* Top border gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)" }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[700px]">

        {/* ── LEFT: Image side ── */}
        <div className="relative overflow-hidden order-2 lg:order-1" style={{ minHeight: "500px" }}>
          <motion.div className="absolute inset-0 scale-110" style={{ y: imageY }}>
            <Image
              src={bgImage}
              alt="GLNT Mission"
              fill
              className="object-cover object-center"
            />
          </motion.div>
          {/* Dark overlay */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, rgba(8,8,10,0.3) 0%, rgba(8,8,10,0.0) 100%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, transparent 60%, rgba(8,8,10,1) 100%)" }} />

          {/* Masonic symbol — watermark on image */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{
              backgroundImage: `url('${masonicSvg}')`,
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              backgroundSize: "300px",
              opacity: 0.06,
              filter: "invert(1)",
            }}
          />

          {/* Stats overlay at bottom of image */}
          <motion.div
            {...fadeUp(0.5)}
            className="absolute bottom-0 left-0 right-0 p-8"
            style={{ background: "linear-gradient(0deg, rgba(8,8,10,0.95) 0%, transparent 100%)" }}
          >
            <div className="flex items-end gap-8">
              {stats.map((s, i) => (
                <div key={i}>
                  <div
                    className="font-light leading-none"
                    style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "36px", color: "#c9a84c" }}
                  >
                    {s.value}
                  </div>
                  <div
                    className="mt-1 text-[9px] tracking-[0.25em] uppercase"
                    style={{ fontFamily: "Montserrat", color: "#706050" }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── RIGHT: Text side ── */}
        <div
          className="order-1 lg:order-2 flex flex-col justify-center px-8 lg:px-16 xl:px-20 py-24 lg:py-32"
          style={{ background: "#08080a" }}
        >
          {/* Eyebrow */}
          <motion.div {...fadeUp(0.1)} className="flex items-center gap-4 mb-10">
            <div className="w-8 h-px" style={{ background: "linear-gradient(90deg, #c9a84c, transparent)" }} />
            <span
              className="text-[9px] tracking-[0.4em] uppercase"
              style={{ fontFamily: "Montserrat", color: "#c9a84c", fontWeight: 500 }}
            >
              Notre Fondement
            </span>
          </motion.div>

          {/* Large quote */}
          <motion.h2
            {...fadeUp(0.2)}
            className="font-light leading-[1.05] mb-8"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(32px, 4.5vw, 62px)",
              color: "#f0ebe0",
              letterSpacing: "-0.01em",
            }}
          >
            Sous l'équerre<br />
            et le compas…<br />
            <em
              className="not-italic"
              style={{ color: "#c9a84c" }}
            >
              s'éveille la Sagesse.
            </em>
          </motion.h2>

          {/* Gold divider */}
          <motion.div {...fadeUp(0.3)} className="flex items-center gap-3 my-8">
            <div className="w-12 h-px" style={{ background: "linear-gradient(90deg, #c9a84c, transparent)" }} />
            <div className="w-1.5 h-1.5" style={{ background: "#c9a84c", borderRadius: 0 }} />
          </motion.div>

          {/* Sub-text */}
          <motion.p
            {...fadeUp(0.35)}
            className="mb-4 text-sm leading-relaxed"
            style={{ fontFamily: "Montserrat", color: "#706050", fontWeight: 300, letterSpacing: "0.02em", maxWidth: "460px" }}
          >
            Nous œuvrons pour l'harmonie, pas pour la discorde.
          </motion.p>

          <motion.p
            {...fadeUp(0.4)}
            className="mb-10 leading-relaxed"
            style={{ fontFamily: "Montserrat", fontSize: "13px", color: "#504040", fontWeight: 300, letterSpacing: "0.02em", maxWidth: "460px" }}
          >
            En naviguant dans un monde dominé par le matérialisme et les conflits,
            nous cultivons la fraternité et l'unité comme antidotes à la division.
            La Grande Loge Nationale Togolaise porte ces valeurs comme un flambeau.
          </motion.p>

          {/* CTA */}
          <motion.div {...fadeUp(0.5)}>
            <a
              href="https://glnt.tg/textes-fondamentaux/"
              className="group inline-flex items-center gap-4 transition-all duration-300"
              style={{ fontFamily: "Montserrat", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#c9a84c" }}
            >
              <span
                className="h-px block transition-all duration-500 group-hover:w-16"
                style={{ width: "32px", background: "linear-gradient(90deg, #c9a84c, #e8c97a)" }}
              />
              Lire les textes fondamentaux
            </a>
          </motion.div>
        </div>

      </div>

      {/* Bottom border */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)" }}
      />
    </section>
  );
};

export default MissionStatement;

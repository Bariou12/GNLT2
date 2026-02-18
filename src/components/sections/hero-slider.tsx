"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const backgroundImage =
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/banner-01-5.jpg";
const logoImage =
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/cropped-logo-1-1.png";

// Simple stagger animation variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 scale-110"
        style={{ y: bgY }}
      >
        <Image
          src={backgroundImage}
          alt="Hero background"
          fill
          className="object-cover object-center"
          priority
        />
      </motion.div>

      {/* Multi-layer overlay */}
      <div className="absolute inset-0 bg-black/60" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(10,10,12,1) 0%, rgba(10,10,12,0.2) 30%, rgba(0,0,0,0) 60%)",
        }}
      />

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px",
        }}
      />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col justify-center"
      >
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            {/* Eyebrow */}
            <motion.div variants={lineVariants} className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-[#c9a84c]" />
              <span
                className="text-[#c9a84c] text-[10px] tracking-[0.35em] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Assemblée Générale
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              variants={lineVariants}
              className="text-white font-light leading-[1.1] mb-6"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(42px, 6vw, 84px)",
              }}
            >
              Assemblée Générale{" "}
              <em className="text-[#c9a84c] not-italic">Solennelle</em>
              <br />
              d'Installation
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={lineVariants}
              className="text-[#b8a898] font-light mb-10 text-lg"
              style={{ fontFamily: "Montserrat, sans-serif", letterSpacing: "0.05em" }}
            >
              Grande Loge Nationale Togolaise — 18 janvier 2025
            </motion.p>

            {/* CTA */}
            <motion.div variants={lineVariants} className="flex items-center gap-6">
              <a
                href="https://glnt.tg/historique/"
                className="group inline-flex items-center gap-3 text-[#c9a84c] transition-all duration-300"
                style={{ fontFamily: "Montserrat, sans-serif", fontSize: "11px", letterSpacing: "0.25em" }}
              >
                <span className="w-8 h-px bg-[#c9a84c] transition-all duration-300 group-hover:w-12" />
                <span className="uppercase">Découvrir notre histoire</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Logo + Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4"
      >
        <div className="relative w-14 h-14 opacity-60">
          <Image src={logoImage} alt="GLNT Logo" fill className="object-contain" />
        </div>
        <div className="flex flex-col items-center gap-1">
          <div
            className="w-px h-8 bg-[#c9a84c] opacity-50"
            style={{ animation: "scrollPulse 2s ease-in-out infinite" }}
          />
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(1); }
          50% { opacity: 0.8; transform: scaleY(1.3); }
        }
      `}</style>
    </section>
  );
}

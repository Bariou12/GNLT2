"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const bgImage =
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/banner-01-5.jpg";
const logoImage =
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/cropped-logo-1-1.png";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const slides = [
  {
    eyebrow: "Assemblée Générale — 2025",
    title: "Assemblée Générale",
    titleAccent: "Solennelle",
    subtitle: "d'Installation",
    description: "Grande Loge Nationale Togolaise",
    cta: { label: "Découvrir notre histoire", href: "https://glnt.tg/historique/" },
    number: "01",
  },
  {
    eyebrow: "Notre Mission",
    title: "Fraternité,",
    titleAccent: "Sagesse",
    subtitle: "& Lumière",
    description: "Depuis notre fondation, au service de la République",
    cta: { label: "Notre mission", href: "https://glnt.tg/historique/" },
    number: "02",
  },
  {
    eyebrow: "Les Rites",
    title: "Traditions",
    titleAccent: "Maçonniques",
    subtitle: "Régulières",
    description: "Les rites pratiqués au sein de la G∴L∴N∴T∴",
    cta: { label: "Explorer les rites", href: "https://glnt.tg/les-rites/" },
    number: "03",
  },
];

export default function HeroSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], ["0%", "8%"]);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section ref={sectionRef} className="relative w-full h-screen min-h-[600px] overflow-hidden">

      {/* Parallax Background */}
      <motion.div className="absolute inset-0 scale-[1.08]" style={{ y: bgY }}>
        <Image
          src={bgImage}
          alt="Hero"
          fill
          className="object-cover object-center"
          priority
        />
      </motion.div>

      {/* Layered Overlays */}
      <div className="absolute inset-0" style={{ background: "rgba(8,8,10,0.55)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, rgba(8,8,10,0.85) 0%, rgba(8,8,10,0.3) 55%, transparent 100%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(8,8,10,1) 0%, rgba(8,8,10,0.0) 40%)" }} />

      {/* Vertical gold line — left accent */}
      <div
        className="absolute left-0 top-0 w-px h-full opacity-40"
        style={{ background: "linear-gradient(to bottom, transparent 0%, #c9a84c 30%, #c9a84c 70%, transparent 100%)", left: "calc(2rem + 48px)" }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 h-full flex flex-col justify-center"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <div className="container">
          <div className="flex items-start gap-16">

            {/* Slide number — large decorative */}
            <div className="hidden xl:flex flex-col items-center gap-3 pt-4 shrink-0">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`num-${current}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, ease }}
                  className="text-[10px] tracking-[0.3em] uppercase"
                  style={{ fontFamily: "Cinzel", color: "rgba(201,168,76,0.5)", writingMode: "vertical-lr", letterSpacing: "0.3em" }}
                >
                  {slide.number} / 0{slides.length}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Main content */}
            <div className="max-w-3xl">

              {/* Eyebrow */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`eyebrow-${current}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.7, ease }}
                  className="flex items-center gap-4 mb-8"
                >
                  <div className="w-10 h-px" style={{ background: "linear-gradient(90deg, #c9a84c, transparent)" }} />
                  <span
                    className="text-[9px] tracking-[0.4em] uppercase"
                    style={{ fontFamily: "Montserrat", color: "#c9a84c", fontWeight: 500 }}
                  >
                    {slide.eyebrow}
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Title */}
              <AnimatePresence mode="wait">
                <motion.h1
                  key={`title-${current}`}
                  initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -30, filter: "blur(4px)" }}
                  transition={{ duration: 0.9, ease, delay: 0.05 }}
                  className="font-light leading-[1.0] mb-3"
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "clamp(48px, 7vw, 96px)",
                    color: "#f0ebe0",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {slide.title}{" "}
                  <em className="not-italic" style={{ color: "#c9a84c" }}>{slide.titleAccent}</em>
                  <br />
                  <span style={{ color: "#f0ebe0", opacity: 0.7 }}>{slide.subtitle}</span>
                </motion.h1>
              </AnimatePresence>

              {/* Description */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={`desc-${current}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.7, ease, delay: 0.15 }}
                  className="mb-10 font-light"
                  style={{
                    fontFamily: "Montserrat",
                    fontSize: "14px",
                    letterSpacing: "0.08em",
                    color: "#706050",
                  }}
                >
                  {slide.description}
                </motion.p>
              </AnimatePresence>

              {/* CTA */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`cta-${current}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease, delay: 0.2 }}
                  className="flex items-center gap-8"
                >
                  <a
                    href={slide.cta.href}
                    className="group inline-flex items-center gap-4"
                    style={{ fontFamily: "Montserrat", fontSize: "10px", letterSpacing: "0.3em", color: "#c9a84c", textTransform: "uppercase" }}
                  >
                    <span
                      className="block h-px transition-all duration-500 group-hover:w-16"
                      style={{ width: "32px", background: "linear-gradient(90deg, #c9a84c, #e8c97a)" }}
                    />
                    <span className="transition-opacity duration-300 group-hover:opacity-70">{slide.cta.label}</span>
                  </a>
                </motion.div>
              </AnimatePresence>

            </div>
          </div>

          {/* Slide indicators */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="relative h-px transition-all duration-500 overflow-hidden"
                style={{
                  width: i === current ? "40px" : "16px",
                  background: i === current ? "#c9a84c" : "rgba(201,168,76,0.25)",
                }}
              >
                {i === current && (
                  <motion.span
                    className="absolute inset-0"
                    style={{ background: "#e8c97a", transformOrigin: "left" }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 6, ease: "linear" }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 right-8 flex flex-col items-center gap-3 z-10"
      >
        <span
          className="text-[8px] tracking-[0.4em] uppercase"
          style={{ fontFamily: "Montserrat", color: "rgba(201,168,76,0.4)", writingMode: "vertical-lr" }}
        >
          Défiler
        </span>
        <div
          className="w-px h-10"
          style={{
            background: "linear-gradient(to bottom, #c9a84c, transparent)",
            animation: "scrollPulse 2.5s ease-in-out infinite",
          }}
        />
      </motion.div>

      {/* Logo watermark — bottom center */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="relative w-12 h-12 opacity-20">
          <Image src={logoImage} alt="GLNT" fill className="object-contain" />
        </div>
      </motion.div>

    </section>
  );
}

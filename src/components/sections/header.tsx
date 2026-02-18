"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const navLinks = [
  { label: "Historique", href: "https://glnt.tg/historique/" },
  { label: "Les GGMM", href: "https://glnt.tg/les-ggmm/" },
  { label: "Les Rites", href: "https://glnt.tg/les-rites/" },
  { label: "Textes Fondamentaux", href: "https://glnt.tg/textes-fondamentaux/" },
  { label: "Contact", href: "https://glnt.tg/contact/" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 50);
  });

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* Noise overlay for the whole page */}
      <div className="noise-overlay" />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease, delay: 0.1 }}
        className="fixed top-0 left-0 w-full z-[99] transition-all duration-700"
        style={{
          background: scrolled
            ? "rgba(8,8,10,0.92)"
            : "linear-gradient(180deg, rgba(8,8,10,0.8) 0%, transparent 100%)",
          backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.1)" : "none",
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <a href="https://glnt.tg" className="flex items-center gap-3 group shrink-0">
              <div className="relative w-9 h-9 shrink-0">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/cropped-logo-1-1.png"
                  alt="GLNT"
                  fill
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="font-semibold tracking-[0.18em]"
                  style={{ fontFamily: "Cinzel, serif", fontSize: "12px", color: "#c9a84c" }}
                >
                  G∴L∴N∴T∴
                </span>
                <span
                  className="mt-0.5 tracking-[0.2em] uppercase"
                  style={{ fontFamily: "Montserrat, sans-serif", fontSize: "8px", color: "#706050", fontWeight: 300 }}
                >
                  Grande Loge Nationale Togolaise
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.slice(0, 4).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative group py-1"
                  style={{ fontFamily: "Montserrat, sans-serif", fontSize: "10px", letterSpacing: "0.18em", color: "#a09080", fontWeight: 400, textTransform: "uppercase" }}
                >
                  <span className="transition-colors duration-300 group-hover:text-[#f0ebe0]">{link.label}</span>
                  <span
                    className="absolute bottom-0 left-0 h-px bg-[#c9a84c] transition-all duration-400"
                    style={{ width: "0%", transition: "width 0.4s cubic-bezier(0.22,1,0.36,1)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.width = "100%")}
                  />
                  <span
                    className="absolute inset-0"
                    onMouseEnter={(e) => {
                      const line = e.currentTarget.previousSibling as HTMLElement;
                      if (line) line.style.width = "100%";
                    }}
                    onMouseLeave={(e) => {
                      const line = e.currentTarget.previousSibling as HTMLElement;
                      if (line) line.style.width = "0%";
                    }}
                  />
                </a>
              ))}

              {/* Divider */}
              <div className="w-px h-4 bg-[#c9a84c] opacity-20" />

              {/* CTA */}
              <a
                href="https://glnt.tg/contact/"
                className="group relative overflow-hidden px-5 py-2.5 text-[9px] tracking-[0.25em] uppercase font-medium transition-all duration-500"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  color: "#c9a84c",
                  border: "1px solid rgba(201,168,76,0.35)",
                }}
              >
                <span
                  className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400"
                  style={{ background: "#c9a84c", transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)" }}
                />
                <span className="relative z-10 transition-colors duration-300 group-hover:text-black">Rejoindre</span>
              </a>
            </nav>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden relative z-10 w-10 h-10 flex items-center justify-center text-[#c9a84c]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X size={20} />
                  </motion.span>
                ) : (
                  <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-[98] flex flex-col"
            style={{ background: "#08080a" }}
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }} />

            <div className="flex-1 flex flex-col justify-center px-8">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3 mb-12"
              >
                <div className="w-6 h-px bg-[#c9a84c]" />
                <span style={{ fontFamily: "Montserrat", fontSize: "9px", letterSpacing: "0.35em", color: "#c9a84c" }}>Navigation</span>
              </motion.div>

              {/* Links */}
              <nav className="space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.5, ease, delay: 0.25 + i * 0.07 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-center gap-5 py-4 border-b"
                      style={{ borderColor: "rgba(201,168,76,0.06)" }}
                    >
                      <span
                        className="text-[10px] tracking-widest"
                        style={{ fontFamily: "Cinzel", color: "#c9a84c", opacity: 0.4, minWidth: "2rem" }}
                      >
                        0{i + 1}
                      </span>
                      <span
                        className="text-2xl font-light transition-colors duration-300 group-hover:text-[#c9a84c]"
                        style={{ fontFamily: "Cormorant Garamond, serif", color: "#f0ebe0" }}
                      >
                        {link.label}
                      </span>
                    </a>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom info */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-12 text-[10px] tracking-widest uppercase"
                style={{ fontFamily: "Montserrat", color: "#3a3030" }}
              >
                G∴L∴N∴T∴ — République Togolaise
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;

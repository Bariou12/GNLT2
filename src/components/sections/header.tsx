"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const navItems = [
  {
    label: "G∴L∴N∴T∴",
    href: "#",
    children: [
      { label: "Historique", href: "https://glnt.tg/historique/" },
      { label: "Les GGMM", href: "https://glnt.tg/les-ggmm/" },
      { label: "Textes fondamentaux", href: "https://glnt.tg/textes-fondamentaux/" },
      { label: "Les Rites", href: "https://glnt.tg/les-rites/" },
    ],
  },
  { label: "Contact", href: "https://glnt.tg/contact/" },
];

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 w-full z-[99] transition-all duration-500"
        style={{
          background: isSticky
            ? "rgba(10,10,12,0.96)"
            : "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)",
          backdropFilter: isSticky ? "blur(12px)" : "none",
          borderBottom: isSticky ? "1px solid rgba(201,168,76,0.15)" : "none",
        }}
      >
        <div className="container h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="https://glnt.tg" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 shrink-0">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/cropped-logo-1-1.png"
                alt="GLNT Logo"
                fill
                className="object-contain transition-opacity duration-300 group-hover:opacity-80"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span
                style={{ fontFamily: "Cinzel, serif", fontSize: "13px", letterSpacing: "0.15em" }}
                className="text-[#c9a84c] font-semibold leading-tight"
              >
                G∴L∴N∴T∴
              </span>
              <span
                style={{ fontFamily: "Montserrat, sans-serif", fontSize: "9px", letterSpacing: "0.25em" }}
                className="text-[#b8a898] uppercase tracking-widest leading-tight"
              >
                Grande Loge Nationale Togolaise
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {item.children ? (
                  <>
                    <button className="flex items-center gap-1.5 group py-1">
                      <span
                        style={{ fontFamily: "Cinzel, serif", fontSize: "11px", letterSpacing: "0.2em" }}
                        className="text-[#b8a898] uppercase group-hover:text-[#c9a84c] transition-colors duration-300"
                      >
                        {item.label}
                      </span>
                      <ChevronDown
                        size={12}
                        className="text-[#c9a84c] transition-transform duration-300"
                        style={{ transform: openDropdown === item.label ? "rotate(180deg)" : "rotate(0deg)" }}
                      />
                    </button>

                    <AnimatePresence>
                      {openDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-full left-0 mt-2 w-56 py-2"
                          style={{
                            background: "rgba(10,10,12,0.97)",
                            border: "1px solid rgba(201,168,76,0.2)",
                            backdropFilter: "blur(16px)",
                          }}
                        >
                          {item.children.map((child) => (
                            <a
                              key={child.label}
                              href={child.href}
                              className="flex items-center px-5 py-3 text-[11px] tracking-widest uppercase text-[#8a8070] hover:text-[#c9a84c] hover:bg-white/[0.03] transition-all duration-200"
                              style={{ fontFamily: "Montserrat, sans-serif" }}
                            >
                              <span className="w-4 h-px bg-[#c9a84c] mr-3 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                              {child.label}
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <a
                    href={item.href}
                    style={{ fontFamily: "Cinzel, serif", fontSize: "11px", letterSpacing: "0.2em" }}
                    className="text-[#b8a898] uppercase hover:text-[#c9a84c] transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}

            {/* Gold accent line */}
            <div className="w-px h-5 bg-[#c9a84c] opacity-30" />

            <a
              href="https://glnt.tg/contact/"
              className="px-5 py-2 text-[10px] tracking-widest uppercase transition-all duration-300 hover:bg-[#c9a84c] hover:text-black"
              style={{
                fontFamily: "Montserrat, sans-serif",
                border: "1px solid rgba(201,168,76,0.5)",
                color: "#c9a84c",
              }}
            >
              Rejoindre
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-[#c9a84c] p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[98] flex flex-col pt-24 px-8"
            style={{ background: "rgba(10,10,12,0.98)", backdropFilter: "blur(20px)" }}
          >
            {/* Gold divider */}
            <div className="w-10 h-px bg-[#c9a84c] mb-10" />

            {navItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="mb-2"
              >
                {item.children ? (
                  <div>
                    <div
                      className="py-4 text-[#c9a84c] text-xl font-light border-b border-white/5"
                      style={{ fontFamily: "Cormorant Garamond, serif" }}
                    >
                      {item.label}
                    </div>
                    <div className="pl-4 mt-2 space-y-1">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="block py-2.5 text-[11px] tracking-widest uppercase text-[#8a8070] hover:text-[#c9a84c] transition-colors"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="block py-4 text-[#b8a898] text-xl font-light border-b border-white/5 hover:text-[#c9a84c] transition-colors"
                    style={{ fontFamily: "Cormorant Garamond, serif" }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;

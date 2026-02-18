"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[99] bg-white transition-all duration-300 ${
        isSticky ? "shadow-[0px_2px_10px_0px_rgba(0,0,0,0.08)]" : ""
      }`}
    >
      <div className="container max-w-[1140px] h-[132px] flex items-center justify-between px-4">
        {/* Left Section: Logo & Titles */}
        <div className="flex items-center gap-2">
          {/* Logo */}
          <div className="relative w-[92px] h-[92px] shrink-0">
            <a href="https://glnt.tg">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/7934785f-850e-4a58-9af3-d9bca6dc6cf5-glnt-tg/assets/images/cropped-logo-1-1.png"
                alt="GLNT Logo"
                fill
                className="object-contain"
                priority
              />
            </a>
          </div>

          {/* Heading Titles */}
          <div className="flex flex-col justify-center ml-2">
            <a 
              href="https://glnt.tg" 
              className="font-serif font-bold text-[35px] leading-tight text-[#D4B74E] whitespace-nowrap"
            >
              G∴L∴N∴T∴
            </a>
            <h2 className="font-serif text-[24px] font-bold leading-[1.2] text-[#1D438A] mt-[-4px]">
              Grande Loge Nationale <br /> Togolaise
            </h2>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.label} className="relative group">
                {item.children ? (
                  <div 
                    className="flex items-center gap-1 cursor-pointer py-4"
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                  >
                    <span className="font-sans text-[15px] font-bold uppercase tracking-tight text-[#333333] hover:text-[#4a90e2] transition-colors">
                      {item.label}
                    </span>
                    <ChevronDown className="w-4 h-4 text-[#333333]" />
                    
                    {/* Dropdown Menu */}
                    <div className={`absolute top-full right-0 w-56 bg-white shadow-lg border-t-2 border-[#4a90e2] transition-opacity duration-200 ${isDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                      <ul className="py-2">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a
                              href={child.href}
                              className="block px-6 py-3 text-[14px] font-bold uppercase tracking-tight text-[#333333] hover:bg-[#f2f5f7] hover:text-[#4a90e2] transition-colors"
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="font-sans text-[15px] font-bold uppercase tracking-tight text-[#333333] hover:text-[#4a90e2] transition-colors py-4 inline-block"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-[#333333]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl overflow-hidden pb-6">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.label} className="border-b border-gray-50 last:border-0">
                {item.children ? (
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between px-6 py-4 font-sans text-[15px] font-bold uppercase text-[#333333]">
                      <span>{item.label}</span>
                      <ChevronDown size={18} />
                    </div>
                    <ul className="bg-[#f9f9f9]">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            className="block px-10 py-3 text-[14px] font-medium text-[#333333] border-b border-gray-100 last:border-0"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="block px-6 py-4 font-sans text-[15px] font-bold uppercase text-[#333333]"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
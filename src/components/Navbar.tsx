"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Highlights", href: "#highlights" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollLockRef = useRef<string | null>(null);
  const scrollLockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const sectionMap = new Map(navLinks.map((link) => [link.name.toLowerCase(), link.name]));
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);

        if (visibleEntries.length > 0) {
          const bestEntry = visibleEntries.reduce((previous, current) =>
            current.intersectionRatio > previous.intersectionRatio ? current : previous
          );
          const nextSection = sectionMap.get(bestEntry.target.id);

          if (nextSection) {
            if (scrollLockRef.current && scrollLockRef.current !== nextSection) {
              return;
            }

            setActiveSection(nextSection);

            if (scrollLockRef.current === nextSection) {
              scrollLockRef.current = null;

              if (scrollLockTimerRef.current) {
                clearTimeout(scrollLockTimerRef.current);
                scrollLockTimerRef.current = null;
              }
            }
          }
        }
      },
      {
        root: null,
        rootMargin: "-38% 0px -48% 0px",
        threshold: [0, 0.15, 0.3, 0.5, 0.75, 1],
      }
    );

    navLinks.forEach((link) => {
      const element = document.getElementById(link.name.toLowerCase());
      if (element) observer.observe(element);
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();

      if (scrollLockTimerRef.current) {
        clearTimeout(scrollLockTimerRef.current);
        scrollLockTimerRef.current = null;
      }
    };
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, linkName: string, href: string) => {
    event.preventDefault();
    scrollLockRef.current = linkName;
    setActiveSection(linkName);
    setMobileMenuOpen(false);

    if (scrollLockTimerRef.current) {
      clearTimeout(scrollLockTimerRef.current);
    }
    scrollLockTimerRef.current = setTimeout(() => {
      scrollLockRef.current = null;
      scrollLockTimerRef.current = null;
    }, 1400);

    const target = document.querySelector(href);
    if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`relative flex items-center justify-between transition-all duration-300 rounded-2xl ${
          scrolled ? "bg-secondary/70 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)] border border-white/5 py-3 px-6" : "bg-transparent py-2"
        }`}>
          <Link href="#home" className="text-lg font-semibold text-white tracking-[0.2em] z-10 uppercase">
            Vedant Waghunde
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 relative z-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.name, link.href)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  activeSection === link.name ? "text-background" : "text-subtext hover:text-white"
                }`}
              >
                {activeSection === link.name && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-accent rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden relative z-50 text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-[2px] bg-white rounded-full transition-transform duration-300 origin-left ${mobileMenuOpen ? "rotate-45" : ""}`} />
              <span className={`w-full h-[2px] bg-white rounded-full transition-opacity duration-300 ${mobileMenuOpen ? "opacity-0" : "opacity-100"}`} />
              <span className={`w-full h-[2px] bg-white rounded-full transition-transform duration-300 origin-left ${mobileMenuOpen ? "-rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-6 right-6 mt-2 p-4 bg-secondary/95 backdrop-blur-lg rounded-2xl border border-white/5 shadow-2xl md:hidden z-40"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.name, link.href)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === link.name ? "bg-accent text-background" : "text-subtext hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Главная", href: "#home" },
  { label: "Решения", href: "#business-value" },
  { label: "Процесс", href: "#process" },
  { label: "Возможности", href: "#benefits" },
  { label: "Контакты", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = links
        .map((link) => link.href.replace("#", ""))
        .filter(Boolean);
      const visible = sections.find((id) => {
        const element = document.getElementById(id);
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= 180 && rect.bottom >= 180;
      });
      if (visible) setActiveSection(visible);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      role="banner"
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-white/10 bg-[#050816]/80 backdrop-blur-2xl" : "border-transparent bg-transparent"}`}
    >
      <div className="mx-auto flex max-w-1440 items-center justify-between px-6 py-4 lg:px-10 lg:py-5">
        <Link
          href="#home"
          className="text-lg font-semibold uppercase tracking-[0.35em] text-slate-100"
          onClick={handleNavClick}
        >
          NeuroXen
        </Link>

        <nav
          className="hidden items-center gap-8 text-sm text-slate-300 md:flex"
          aria-label="Primary navigation"
        >
          {links.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative px-1 py-2 transition duration-300 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 ${isActive ? "text-cyan-200" : ""}`}
                onClick={handleNavClick}
              >
                {link.label}
                <span
                  className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gradient-to-r from-cyan-400 to-sky-400 transition-transform duration-300 ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02, y: -2 }}
            transition={{ duration: 0.3 }}
            className="button-secondary hidden px-4 py-2.5 text-sm font-medium md:inline-flex"
            onClick={handleNavClick}
          >
            Получить консультацию
          </motion.a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-100 backdrop-blur-xl md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#050816]/95 backdrop-blur-2xl md:hidden"
          >
            <nav
              className="mx-auto flex max-w-1440 flex-col gap-2 px-6 py-5"
              aria-label="Mobile navigation"
            >
              {links.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 ${isActive ? "bg-cyan-400/10 text-cyan-200" : "text-slate-200 hover:bg-white/5 hover:text-cyan-200"}`}
                    onClick={handleNavClick}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="button-primary mt-2 px-4 py-3 text-sm"
                onClick={handleNavClick}
              >
                Получить консультацию
              </motion.a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

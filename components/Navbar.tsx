"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#hero", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#programs", label: "Programs" },
    { href: "#strengths", label: "Why JGU" },
    { href: "#testimonials", label: "Alumni" },
    { href: "#campus", label: "Campus" },
  ];

  const close = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ink-950/95 backdrop-blur-xl border-b border-gold-500/10 py-3"
            : "py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 relative flex-shrink-0">
              <div className="absolute inset-0 border-2 border-gold-500 rotate-45 group-hover:rotate-90 transition-transform duration-500" />
              <div className="absolute inset-[8px] bg-gold-500 rotate-45 group-hover:rotate-[135deg] transition-transform duration-500" />
              <span className="absolute inset-0 flex items-center justify-center font-display font-black text-ink-950 text-sm z-10">JG</span>
            </div>
            <div>
              <p className="font-display font-bold text-white text-lg leading-none">JG University</p>
              <p className="font-mono text-gold-500 text-[10px] tracking-[0.15em] uppercase">Since 1965</p>
            </div>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8 list-none">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-white/55 hover:text-gold-300 text-sm font-medium tracking-wide transition-colors duration-200 relative group"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-500 group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex">
            <a href="#cta" className="btn-primary text-sm py-2.5 px-6">
              Apply Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col gap-[5px] p-2"
            aria-label="Menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-40 w-72 bg-ink-900 border-l border-white/8 flex flex-col pt-24 px-8 pb-8 transition-transform duration-400 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              className="text-white/65 hover:text-gold-300 text-xl font-medium transition-colors border-b border-white/5 pb-4"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="mt-auto">
          <a href="#cta" onClick={close} className="btn-primary w-full justify-center">
            Apply Now →
          </a>
        </div>
      </div>
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-black/50" onClick={close} />
      )}
    </>
  );
}

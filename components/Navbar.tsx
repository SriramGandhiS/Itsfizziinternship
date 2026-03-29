"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.1, ease: "power3.out" }
    );

    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      id="main-nav"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        padding: scrolled ? "0.75rem 0" : "1.25rem 0",
        background: scrolled ? "rgba(14,14,14,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.04)" : "none",
      }}
    >
      <div className="section-container flex items-center justify-between">
        {/* Logo */}
        <a href="#" id="nav-logo" className="flex items-center gap-2">
          <span
            className="text-lg font-bold tracking-wider"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.15em", color: "var(--text-white)" }}
          >
            ITZFIZZ
          </span>
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Work", "About", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              id={`nav-${link.toLowerCase()}`}
              className="relative text-sm transition-colors duration-300"
              style={{
                color: "var(--text-muted)",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.03em",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-white)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

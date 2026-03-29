"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ClosingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(tagRef.current,
        { opacity: 0, y: 20, filter: "blur(6px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, ease: "power3.out" }
      );

      // Each word block animates
      const words = headingRef.current?.querySelectorAll(".word-block");
      if (words) {
        tl.fromTo(words,
          { opacity: 0, y: 60, rotateX: -40, filter: "blur(6px)" },
          { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.12, ease: "power4.out" },
          "-=0.3"
        );
      }

      tl.fromTo(subRef.current,
        { opacity: 0, y: 15, filter: "blur(8px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, ease: "power3.out" },
        "-=0.3"
      );

      tl.fromTo(btnRef.current,
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.7)" },
        "-=0.2"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative flex flex-col items-center justify-center text-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)",
        padding: "6rem 2rem",
      }}
    >
      <div className="grid-bg" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div ref={tagRef} className="opacity-0 mb-8">
          <span
            className="inline-block text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded-full border"
            style={{
              color: "var(--text-muted)",
              borderColor: "var(--glass-border)",
              fontFamily: "var(--font-mono)",
              background: "var(--glass-bg)",
              backdropFilter: "blur(12px)",
            }}
          >
            READY TO BEGIN?
          </span>
        </div>

        <h2
          ref={headingRef}
          className="mb-8"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            letterSpacing: "0.08em",
            lineHeight: 1.05,
            color: "var(--text-white)",
            perspective: "600px",
          }}
        >
          <span className="word-block block" style={{ whiteSpace: "nowrap" }}>THE FUTURE</span>
          <span className="word-block block" style={{ whiteSpace: "nowrap", color: "var(--accent-green)" }}>MOVES FAST.</span>
        </h2>

        <p
          ref={subRef}
          className="opacity-0 mb-10 mx-auto"
          style={{
            maxWidth: "420px",
            color: "var(--text-muted)",
            fontFamily: "var(--font-body)",
            fontSize: "0.95rem",
            lineHeight: 1.7,
          }}
        >
          Join thousands already accelerating with ITZFIZZ.
          Let us build something extraordinary together.
        </p>

        <div ref={btnRef} className="opacity-0">
          <a
            href="#hero"
            id="cta-get-started"
            data-cursor-hover
            className="magnetic-btn inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium"
            style={{
              background: "var(--text-white)",
              color: "var(--bg-primary)",
              fontFamily: "var(--font-body)",
              letterSpacing: "0.02em",
            }}
          >
            Get Started
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      <div className="relative z-10 w-full mt-auto pt-16">
        <div className="section-container flex items-center justify-between py-6" style={{ borderTop: "1px solid var(--border-subtle)" }}>
          <span className="text-xs" style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
            &copy; 2024 ITZFIZZ
          </span>
          <span className="text-xs" style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
            All rights reserved
          </span>
        </div>
      </div>
    </section>
  );
}

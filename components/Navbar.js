"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const LINKS = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, delay: 2.2, ease: "power3.out" },
    );

    const onScroll = () => {
      if (!navRef.current) return;
      const scrolled = window.scrollY > 60;
      navRef.current.style.background = scrolled
        ? "rgba(6,6,8,0.84)"
        : "rgba(6,6,8,0.58)";
      navRef.current.style.backdropFilter = scrolled
        ? "blur(18px)"
        : "blur(14px)";
      navRef.current.style.borderColor = scrolled
        ? "rgba(255,255,255,0.12)"
        : "rgba(255,255,255,0.07)";
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed left-0 right-0 z-50"
      style={{
        top: "0.8rem",
        padding: "0 0.625rem",
      }}
    >
      <div
        ref={navRef}
        className="opacity-0"
        style={{
          width: "min(1120px, 100%)",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "auto minmax(0, 1fr) auto",
          alignItems: "center",
          gap: "0.9rem",
          padding: "0.7rem clamp(0.85rem, 2vw, 1.25rem)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "999px",
          background: "rgba(6,6,8,0.58)",
          backdropFilter: "blur(14px)",
          transition:
            "background 0.35s, border-color 0.35s, backdrop-filter 0.35s",
        }}
      >
        <a
          href="#"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "1rem",
            color: "var(--green)",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          MV<span style={{ color: "var(--white)" }}>.</span>
        </a>

        <ul
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(0.6rem, 2.2vw, 2rem)",
            listStyle: "none",
            whiteSpace: "nowrap",
            overflowX: "auto",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.76rem",
                  color: "var(--fog)",
                  letterSpacing: "0.11em",
                  textTransform: "uppercase",
                  transition: "color 0.25s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--white)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--fog)")
                }
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.76rem",
            color: "var(--green)",
            border: "1px solid var(--green)",
            padding: "0.44rem 1rem",
            borderRadius: "999px",
            letterSpacing: "0.08em",
            whiteSpace: "nowrap",
            transition: "background 0.25s, color 0.25s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--green)";
            e.currentTarget.style.color = "var(--bg)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "var(--green)";
          }}
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
}

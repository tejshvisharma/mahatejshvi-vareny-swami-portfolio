"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const LINKS = [
  { label: "Skills",   href: "#skills"   },
  { label: "Projects", href: "#projects" },
  { label: "About",    href: "#about"    },
  { label: "Contact",  href: "#contact"  },
];

export default function Navbar() {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, delay: 2.2, ease: "power3.out" }
    );

    const onScroll = () => {
      if (!navRef.current) return;
      const scrolled = window.scrollY > 60;
      navRef.current.style.background = scrolled
        ? "rgba(6,6,8,0.82)"
        : "transparent";
      navRef.current.style.backdropFilter = scrolled ? "blur(18px)" : "none";
      navRef.current.style.borderBottomColor = scrolled
        ? "rgba(255,255,255,0.05)"
        : "transparent";
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between opacity-0"
      style={{
        padding: "1.1rem var(--px)",
        borderBottom: "1px solid transparent",
        transition: "background 0.4s, backdrop-filter 0.4s, border-color 0.4s",
      }}
    >
      
      <a href="#" style={{
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        fontSize: "1.1rem",
        color: "var(--green)",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
      }}>
        MV<span style={{ color: "var(--white)" }}>.</span>
      </a>

      <ul className="hidden md:flex gap-9 list-none">
        {LINKS.map(l => (
          <li key={l.label}>
            <a href={l.href} style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.82rem",
              color: "var(--fog)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              transition: "color 0.25s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--white)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--fog)")}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <a href="#contact" style={{
        fontFamily: "var(--font-body)",
        fontSize: "0.82rem",
        color: "var(--green)",
        border: "1px solid var(--green)",
        padding: "0.5rem 1.25rem",
        borderRadius: "100px",
        letterSpacing: "0.08em",
        transition: "background 0.25s, color 0.25s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = "var(--green)";
        e.currentTarget.style.color = "var(--bg)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "var(--green)";
      }}
      >
        Hire Me
      </a>
    </nav>
  );
}

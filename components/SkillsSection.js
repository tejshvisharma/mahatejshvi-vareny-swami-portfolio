"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  {
    label: "Languages",
    color: "var(--sky)",
    skills: [
      { name: "JavaScript", icon: "JS", level: 92 },
      { name: "TypeScript", icon: "TS", level: 80 },
      { name: "Java",       icon: "☕", level: 72 },
      { name: "C++",        icon: "C+", level: 68 },
    ],
  },
  {
    label: "Frontend",
    color: "var(--green)",
    skills: [
      { name: "React",       icon: "⚛",  level: 90 },
      { name: "Tailwind CSS",icon: "◈",  level: 88 },
      { name: "GSAP",        icon: "✦",  level: 82 },
      { name: "Next.js",     icon: "▲",  level: 78 },
    ],
  },
  {
    label: "Backend",
    color: "var(--amber)",
    skills: [
      { name: "Node.js",     icon: "⬡",  level: 88 },
      { name: "Express",     icon: "⇌",  level: 86 },
      { name: "REST APIs",   icon: "⊕",  level: 84 },
      { name: "JWT + RBAC",  icon: "🔐", level: 82 },
    ],
  },
  {
    label: "Database & Tools",
    color: "var(--sky)",
    skills: [
      { name: "MongoDB",     icon: "🍃", level: 85 },
      { name: "PostgreSQL",  icon: "🐘", level: 74 },
      { name: "Git",         icon: "⎇",  level: 88 },
      { name: "Docker",      icon: "🐳", level: 65 },
    ],
  },
];

export default function SkillsSection() {
  const sectionRef  = useRef(null);
  const headingRef  = useRef(null);
  const groupsRef   = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 48, filter: "blur(4px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 1.0, ease: "expo.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );

      groupsRef.current.forEach((cards, gi) => {
        if (!cards?.length) return;
        gsap.fromTo(cards,
          { opacity: 0, y: 36, scale: 0.96 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 0.65,
            ease: "power3.out",
            stagger: { each: 0.08, ease: "power1.inOut" },
            scrollTrigger: {
              trigger: cards[0].closest?.(".category-group") ?? cards[0],
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{ padding: "var(--py) var(--px)", background: "var(--bg)" }}
    >
      
      <div ref={headingRef} style={{ opacity: 0, marginBottom: "4rem" }}>
        <span style={{
          display: "block", marginBottom: "0.75rem",
          fontFamily: "var(--font-mono)", fontSize: "0.7rem",
          color: "var(--green)", letterSpacing: "0.28em", textTransform: "uppercase",
        }}>
          ── 02 / Skills
        </span>
        <h2 style={{
          fontFamily: "var(--font-display)", fontWeight: 800,
          fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
          lineHeight: 1,
          color: "var(--white)",
        }}>
          Tech<br />
          <span style={{ color: "var(--green)" }}>Arsenal</span>
        </h2>
      </div>

      
      <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
        {CATEGORIES.map((cat, gi) => (
          <div key={cat.label} className="category-group">
            
            <div style={{
              display: "flex", alignItems: "center", gap: "0.75rem",
              marginBottom: "1.2rem",
            }}>
              <div style={{ width: "24px", height: "2px", background: cat.color, borderRadius: "1px" }} />
              <span style={{
                fontFamily: "var(--font-mono)", fontSize: "0.72rem",
                color: cat.color, letterSpacing: "0.18em", textTransform: "uppercase",
              }}>
                {cat.label}
              </span>
            </div>

            
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
              gap: "0.85rem",
            }}>
              {cat.skills.map((skill, si) => (
                <div
                  key={skill.name}
                  ref={el => {
                    if (!groupsRef.current[gi]) groupsRef.current[gi] = [];
                    groupsRef.current[gi][si] = el;
                  }}
                  style={{
                    opacity: 0, willChange: "transform, opacity",
                    padding: "1.25rem 1.3rem",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "14px",
                    transition: "border-color 0.3s, box-shadow 0.3s, transform 0.25s",
                    cursor: "default",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = cat.color;
                    e.currentTarget.style.boxShadow = `0 0 24px ${cat.color}18`;
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <span style={{
                    display: "block", marginBottom: "0.65rem",
                    fontSize: "1.5rem",
                  }}>
                    {skill.icon}
                  </span>
                  <p style={{
                    fontFamily: "var(--font-body)", fontWeight: 500,
                    fontSize: "0.9rem", color: "var(--white)", marginBottom: "0.75rem",
                  }}>
                    {skill.name}
                  </p>

                  
                  <div style={{
                    height: "3px", borderRadius: "2px",
                    background: "var(--raised)", overflow: "hidden",
                  }}>
                    <div style={{
                      height: "100%", borderRadius: "2px",
                      width: `${skill.level}%`,
                      background: cat.color,
                      opacity: 0.75,
                    }} />
                  </div>
                  <span style={{
                    display: "block", marginTop: "0.4rem",
                    fontFamily: "var(--font-mono)", fontSize: "0.65rem",
                    color: "var(--fog)",
                  }}>
                    {skill.level}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

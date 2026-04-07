"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    num: "01",
    title: "Projectify",
    subtitle: "Full-Stack Task Management System",
    description:
      "Built a complete task management system with JWT authentication, Role-Based Access Control, and scalable REST APIs. Implemented secure token handling using HTTP-only cookies and structured the backend with MVC architecture for maintainability.",
    highlights: [
      "JWT auth with HTTP-only cookie storage",
      "RBAC — Admin, Manager, Member roles",
      "MVC architecture with Express + MongoDB",
      "Protected routes, token refresh logic",
    ],
    tags: ["Node.js", "Express", "MongoDB", "React", "JWT", "RBAC"],
    accent: "var(--green)",
    mockupBg: "#020e07",
    link: "https://github.com/tejshvisharma/projectify",
  },
  {
    num: "02",
    title: "CodeClash",
    subtitle: "Real-Time Competitive Coding Platform",
    description:
      "Developed a competitive coding platform with real-time code execution powered by the Judge0 API. Features include user dashboards, problem filtering by difficulty/tags, submission history, and performance optimisations for fast evaluation turnaround.",
    highlights: [
      "Judge0 API for multi-language code execution",
      "Real-time verdict feedback via polling",
      "Problem dashboard with tag + difficulty filters",
      "Submission history & performance analytics",
    ],
    tags: ["React", "Node.js", "Judge0 API", "PostgreSQL", "Docker"],
    accent: "var(--sky)",
    mockupBg: "#020810",
    link: "https://github.com/tejshvisharma/codeclash",
  },
];

const SECTION_H = `${PROJECTS.length * 100}vh`;

export default function ProjectsSection() {
  const sectionRef  = useRef(null);
  const trackRef    = useRef(null);
  const contentRef  = useRef(null);
  const mockupRef   = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef   = useRef(0);
  const isAnimating = useRef(false);

  const switchTo = useCallback((idx) => {
    if (isAnimating.current || idx === activeRef.current) return;
    isAnimating.current = true;

    const tl = gsap.timeline({
      onComplete: () => { isAnimating.current = false; },
    });

    tl.to(contentRef.current, {
      opacity: 0, y: -24, duration: 0.28, ease: "power2.in",
    });

    tl.call(() => {
      activeRef.current = idx;
      setActive(idx);
    });

    tl.fromTo(contentRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.45, ease: "expo.out" }
    );
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        pin: trackRef.current,
        anticipatePin: 1,
        fastScrollEnd: true,
        onUpdate: (self) => {
          const idx = Math.min(
            Math.floor(self.progress * PROJECTS.length),
            PROJECTS.length - 1
          );
          if (idx !== activeRef.current) switchTo(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [switchTo]);

  const p = PROJECTS[active];

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ height: SECTION_H, position: "relative" }}
    >
      <div
        ref={trackRef}
        className="sticky top-0 w-full"
        style={{
          height: "100vh",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          overflow: "hidden",
          background: "var(--bg)",
        }}
      >
        
        <div style={{
          display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "0 var(--px) 0 var(--px)",
          borderRight: "1px solid var(--border)",
        }}>
          
          <span style={{
            fontFamily: "var(--font-mono)", fontSize: "0.7rem",
            color: "var(--fog)", letterSpacing: "0.28em",
            textTransform: "uppercase", marginBottom: "2.5rem",
            display: "block",
          }}>
            ── 03 / Work
          </span>

          
          <div ref={contentRef}>
            
            <span style={{
              fontFamily: "var(--font-display)", fontWeight: 800,
              fontSize: "clamp(4rem, 8vw, 7rem)",
              color: p.accent, lineHeight: 1,
              opacity: 0.18,
              display: "block",
              marginBottom: "0.25rem",
            }}>
              {p.num}
            </span>

            <p style={{
              fontFamily: "var(--font-mono)", fontSize: "0.72rem",
              color: p.accent, letterSpacing: "0.18em",
              textTransform: "uppercase", marginBottom: "0.6rem",
            }}>
              {p.subtitle}
            </p>

            <h3 style={{
              fontFamily: "var(--font-display)", fontWeight: 800,
              fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
              color: "var(--white)", lineHeight: 1.05,
              marginBottom: "1.25rem",
            }}>
              {p.title}
            </h3>

            <p style={{
              fontFamily: "var(--font-body)", fontWeight: 300,
              fontSize: "0.95rem", lineHeight: 1.75,
              color: "var(--mist)", marginBottom: "1.5rem",
            }}>
              {p.description}
            </p>

            
            <ul style={{ listStyle: "none", marginBottom: "1.75rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              {p.highlights.map(h => (
                <li key={h} style={{
                  fontFamily: "var(--font-body)", fontSize: "0.85rem",
                  color: "var(--mist)", display: "flex", alignItems: "flex-start", gap: "0.6rem",
                }}>
                  <span style={{ color: p.accent, marginTop: "0.15em", flexShrink: 0 }}>→</span>
                  {h}
                </li>
              ))}
            </ul>

            
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
              {p.tags.map(t => (
                <span key={t} style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.68rem",
                  color: p.accent,
                  border: `1px solid ${p.accent}35`,
                  padding: "0.3rem 0.75rem", borderRadius: "100px",
                  background: `${p.accent}0a`,
                }}>
                  {t}
                </span>
              ))}
            </div>

            <a href={p.link} style={{
              fontFamily: "var(--font-body)", fontWeight: 500,
              fontSize: "0.85rem", color: p.accent,
              display: "inline-flex", alignItems: "center", gap: "0.4rem",
              transition: "gap 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.gap = "0.75rem")}
            onMouseLeave={e => (e.currentTarget.style.gap = "0.4rem")}
            >
              View Project →
            </a>
          </div>

          
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "3rem" }}>
            {PROJECTS.map((_, i) => (
              <div key={i} style={{
                height: "4px", borderRadius: "2px",
                width: i === active ? "28px" : "8px",
                background: i === active ? p.accent : "var(--border-hi)",
                transition: "width 0.4s ease, background 0.4s ease",
              }} />
            ))}
          </div>
        </div>

        
        <div
          ref={mockupRef}
          style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "3rem",
            background: p.mockupBg,
            transition: "background 0.6s ease",
          }}
        >
          
          <div style={{
            width: "100%", maxWidth: "380px",
            borderRadius: "18px", overflow: "hidden",
            border: `1px solid ${p.accent}25`,
            background: "var(--surface)",
            boxShadow: `0 0 60px ${p.accent}10, 0 40px 80px rgba(0,0,0,0.5)`,
          }}>
            
            <div style={{
              display: "flex", alignItems: "center", gap: "0.45rem",
              padding: "0.8rem 1rem",
              borderBottom: `1px solid ${p.accent}15`,
              background: "var(--raised)",
            }}>
              {["#ff5f57","#febc2e","#28c840"].map(c => (
                <span key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />
              ))}
              <div style={{
                flex: 1, height: "22px", borderRadius: "5px", marginLeft: "0.5rem",
                display: "flex", alignItems: "center", paddingLeft: "0.6rem",
                background: "var(--border)",
                fontFamily: "var(--font-mono)", fontSize: "0.64rem",
                color: "var(--fog)",
              }}>
                {p.title.toLowerCase()}.app
              </div>
            </div>

            
            <div style={{ padding: "1.25rem" }}>
              
              <div style={{
                height: "36px", borderRadius: "8px", marginBottom: "1rem",
                background: `${p.accent}18`,
                display: "flex", alignItems: "center", paddingLeft: "1rem", gap: "0.5rem",
              }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: p.accent }} />
                <span style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: p.accent,
                }}>
                  {p.title}
                </span>
              </div>

              
              {[85, 70, 90, 60, 75].map((w, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: "0.75rem",
                  marginBottom: "0.7rem",
                }}>
                  <div style={{
                    width: "30px", height: "30px", borderRadius: "7px", flexShrink: 0,
                    background: i === 0 ? p.accent : "var(--raised)",
                    opacity: i === 0 ? 0.85 : 1,
                  }} />
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "5px" }}>
                    <div style={{ height: "8px", borderRadius: "4px", width: `${w}%`, background: "var(--raised)" }} />
                    <div style={{ height: "6px", borderRadius: "4px", width: `${w - 22}%`, background: "var(--border)", opacity: 0.7 }} />
                  </div>
                  {i === 0 && (
                    <span style={{
                      fontFamily: "var(--font-mono)", fontSize: "0.6rem",
                      color: p.accent, border: `1px solid ${p.accent}40`,
                      padding: "2px 8px", borderRadius: "100px",
                    }}>
                      live
                    </span>
                  )}
                </div>
              ))}

              
              <div style={{
                marginTop: "1rem", paddingTop: "0.9rem",
                borderTop: "1px solid var(--border)",
                display: "flex", gap: "0.5rem",
              }}>
                {["Submit", "Run", "Reset"].map((label, i) => (
                  <div key={label} style={{
                    flex: i === 0 ? 2 : 1,
                    height: "28px", borderRadius: "6px",
                    background: i === 0 ? p.accent : "var(--raised)",
                    opacity: i === 0 ? 0.9 : 1,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span style={{
                      fontFamily: "var(--font-mono)", fontSize: "0.6rem",
                      color: i === 0 ? "var(--bg)" : "var(--fog)",
                    }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

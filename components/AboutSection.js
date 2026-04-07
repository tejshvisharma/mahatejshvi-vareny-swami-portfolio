"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "I'm a Full-Stack MERN developer obsessed with clean architecture, security, and building systems that scale — looking for a real-world internship to grow fast.";

const WORDS = STATEMENT.split(" ");

const FACTS = [
  { icon: "🎓", label: "Education",  value: "B.E. CSE · 2023–2027" },
  { icon: "📍", label: "Location",   value: "Vaishali, Bihar, India" },
  { icon: "🔒", label: "Focused on", value: "JWT auth, RBAC, secure APIs" },
  { icon: "⚡", label: "Currently",  value: "Open to Full-Stack Internships" },
  { icon: "📚", label: "Learning",   value: "WebSockets, Docker, System Design" },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const blobRef    = useRef(null);
  const wordsRef   = useRef([]);
  const cardRef    = useRef(null);
  const factsRef   = useRef([]);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(blobRef.current, {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(headingRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 0.9, ease: "expo.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(wordsRef.current,
        { opacity: 0.1, y: 4 },
        {
          opacity: 1, y: 0,
          stagger: { each: 0.035, ease: "power1.inOut" },
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "center 25%",
            scrub: 1.5,
          },
        }
      );

      gsap.fromTo(cardRef.current,
        { opacity: 0, x: 60, filter: "blur(4px)" },
        {
          opacity: 1, x: 0, filter: "blur(0px)",
          duration: 1.0, ease: "expo.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(factsRef.current,
        { opacity: 0, x: 20 },
        {
          opacity: 1, x: 0,
          duration: 0.55,
          ease: "power2.out",
          stagger: { each: 0.09, ease: "power1.out" },
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        padding: "var(--py) var(--px)",
        background: "var(--bg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      
      <div
        ref={blobRef}
        aria-hidden
        style={{
          position: "absolute",
          top: "5%",
          right: "-15%",
          width: "clamp(320px, 50vw, 700px)",
          height: "clamp(320px, 50vw, 700px)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,229,160,0.055) 0%, transparent 68%)",
          pointerEvents: "none",
          zIndex: 0,
          willChange: "transform",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        
        <span
          ref={headingRef}
          style={{
            opacity: 0,
            display: "block",
            marginBottom: "0.75rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--green)",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
          }}
        >
          ── 04 / About
        </span>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(2rem, 5vw, 6rem)",
            alignItems: "start",
          }}
        >
          
          <div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
                color: "var(--white)",
                lineHeight: 1.05,
                marginBottom: "2rem",
              }}
            >
              The
              <br />
              <span style={{ color: "var(--green)" }}>Builder</span>
            </h2>

            
            <p
              aria-label={STATEMENT}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(1.1rem, 2vw, 1.45rem)",
                lineHeight: 1.8,
                fontWeight: 300,
              }}
            >
              {WORDS.map((word, i) => (
                <span
                  key={i}
                  ref={(el) => (wordsRef.current[i] = el)}
                  style={{
                    display: "inline-block",
                    marginRight: "0.3em",
                    opacity: 0.1,
                    color: "var(--mist)",
                    willChange: "opacity, transform",
                  }}
                >
                  {word}
                </span>
              ))}
            </p>

            
            <div
              style={{
                marginTop: "2.5rem",
                padding: "1rem 1.25rem",
                borderLeft: "2px solid var(--green)",
                background: "var(--surface)",
                borderRadius: "0 10px 10px 0",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  color: "var(--mist)",
                  lineHeight: 1.7,
                }}
              >
                <span style={{ color: "var(--green)" }}>Coursework: </span>
                DSA · DBMS · Operating Systems · Computer Networks · OOP
              </p>
            </div>
          </div>

          
          <div
            ref={cardRef}
            style={{
              opacity: 0,
              willChange: "transform, opacity",
              background: "var(--surface)",
              border: "1px solid var(--border-hi)",
              borderRadius: "20px",
              padding: "2rem",
              boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
            }}
          >
            
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                background: "var(--green)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.3rem",
                color: "var(--bg)",
                marginBottom: "1.25rem",
              }}
            >
              MV
            </div>

            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "1.2rem",
                color: "var(--white)",
                marginBottom: "0.25rem",
              }}
            >
              Mahatejshvi Vareny Swami
            </h3>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "var(--green)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "1.75rem",
              }}
            >
              Full-Stack Developer · MERN
            </p>

            
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.9rem",
              }}
            >
              {FACTS.map((f, i) => (
                <div
                  key={f.label}
                  ref={(el) => (factsRef.current[i] = el)}
                  style={{
                    opacity: 0,
                    willChange: "transform, opacity",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.85rem",
                    paddingBottom: "0.9rem",
                    borderBottom:
                      i < FACTS.length - 1 ? "1px solid var(--border)" : "none",
                  }}
                >
                  <span
                    style={{
                      fontSize: "1rem",
                      flexShrink: 0,
                      marginTop: "1px",
                    }}
                  >
                    {f.icon}
                  </span>
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.65rem",
                        color: "var(--fog)",
                        textTransform: "uppercase",
                        letterSpacing: "0.15em",
                        marginBottom: "0.2rem",
                      }}
                    >
                      {f.label}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.88rem",
                        color: "var(--mist)",
                      }}
                    >
                      {f.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            
            <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
              {[
                { label: "GitHub", href: "https://www.github.com/tejshvisharma" },
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/mahatejshvi-vareny-swami/",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    color: "var(--fog)",
                    border: "1px solid var(--border-hi)",
                    padding: "0.45rem 1rem",
                    borderRadius: "100px",
                    transition: "color 0.2s, border-color 0.2s",
                    letterSpacing: "0.08em",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--green)";
                    e.currentTarget.style.borderColor = "var(--green)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--fog)";
                    e.currentTarget.style.borderColor = "var(--border-hi)";
                  }}
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

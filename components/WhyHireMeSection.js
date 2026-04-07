"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    title: "I Build Interfaces People Remember",
    summary:
      "I care about the feeling of a product, not just the look. I use motion, spacing, and hierarchy with intention so the experience feels polished and confident from the first scroll.",
    proof:
      "Proof: this portfolio is designed as a guided story, not a random set of sections.",
    accent: "var(--green)",
  },
  {
    title: "I Balance Creativity with Performance",
    summary:
      "I enjoy building rich interactions, but I never ignore performance. My animations are smooth because I rely on efficient patterns that keep the UI responsive on real devices.",
    proof:
      "Proof: transform-based GSAP patterns and scroll orchestration tuned for smoothness.",
    accent: "var(--sky)",
  },
  {
    title: "I Think Like a Product Engineer",
    summary:
      "I build with outcomes in mind. From architecture to UI details, I focus on clarity, usability, and business value, not just shipping features quickly.",
    proof:
      "Proof: each section here is intentional: identity, depth, delivery, and clear call-to-action.",
    accent: "var(--amber)",
  },
];

const SIGNALS = [
  "I bring creativity without losing usability",
  "I care about performance as much as visuals",
  "I communicate clearly and collaborate well",
];

export default function WhyHireMeSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const leftRef = useRef(null);
  const panelRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 40, filter: "blur(4px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -32 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        panelRef.current,
        { opacity: 0, x: 34, rotate: -1.8 },
        {
          opacity: 1,
          x: 0,
          rotate: 0,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: {
            trigger: panelRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 30, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.58,
          ease: "power2.out",
          stagger: { each: 0.1, ease: "power1.inOut" },
          scrollTrigger: {
            trigger: cardsRef.current[0],
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-hire"
      ref={sectionRef}
      style={{
        padding: "var(--py) var(--px)",
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 18%, rgba(0,229,160,0.08), transparent 44%), radial-gradient(circle at 82% 72%, rgba(56,192,255,0.08), transparent 42%)",
          pointerEvents: "none",
        }}
      />

      <div
        ref={headingRef}
        style={{ position: "relative", zIndex: 1, opacity: 0 }}
      >
        <span
          style={{
            display: "block",
            marginBottom: "0.8rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--green)",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
          }}
        >
          -- Recruiter Lens
        </span>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "clamp(2.3rem, 5.4vw, 4.9rem)",
            lineHeight: 0.95,
            color: "var(--white)",
            marginBottom: "2.6rem",
          }}
        >
          Why
          <span style={{ color: "var(--green)" }}> Hire Me</span>
        </h2>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: "clamp(1.2rem, 3.2vw, 3.5rem)",
          marginBottom: "2.2rem",
        }}
      >
        <div
          ref={leftRef}
          style={{
            opacity: 0,
            padding: "1.4rem 1.5rem",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 1.7vw, 1.2rem)",
              lineHeight: 1.75,
              color: "var(--mist)",
              fontWeight: 300,
            }}
          >
            I am not just building components, I am building trust. I focus on
            crafting frontend experiences that{" "}
            <span style={{ color: "var(--green)" }}>
              show both creativity and engineering depth
            </span>
            . Recruiters often decide quickly, so I design every section to
            communicate clarity, execution quality, and ownership from the first
            impression.
          </p>

          <div
            style={{ marginTop: "1.25rem", display: "grid", gap: "0.55rem" }}
          >
            {SIGNALS.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.65rem",
                  color: "var(--mist)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9rem",
                }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "var(--green)",
                    boxShadow: "0 0 10px rgba(0,229,160,0.45)",
                    flexShrink: 0,
                  }}
                />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div
          ref={panelRef}
          style={{
            opacity: 0,
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid var(--border-hi)",
            background: "var(--surface)",
            boxShadow: "0 24px 54px rgba(0,0,0,0.42)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.48rem",
              padding: "0.78rem 0.95rem",
              background: "var(--raised)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <span
                key={c}
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: c,
                }}
              />
            ))}
            <span
              style={{
                marginLeft: "0.5rem",
                fontFamily: "var(--font-mono)",
                fontSize: "0.67rem",
                color: "var(--fog)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              recruiter-readiness.log
            </span>
          </div>

          <div
            style={{ padding: "1rem 1.15rem", display: "grid", gap: "0.55rem" }}
          >
            {[
              "First impression: clean, intentional, and recruiter-friendly",
              "Technical base: MERN, authentication, and scalable APIs",
              "Execution style: detail-oriented with smooth interactions",
              "Team value: accountable, curious, and internship-ready",
            ].map((line, idx) => (
              <div
                key={line}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  lineHeight: 1.7,
                  color: idx === 0 ? "var(--green)" : "var(--mist)",
                }}
              >
                <span style={{ color: "var(--fog)" }}>$ </span>
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "0.85rem",
        }}
      >
        {PILLARS.map((item, i) => (
          <div
            key={item.title}
            ref={(el) => (cardsRef.current[i] = el)}
            style={{
              opacity: 0,
              padding: "1.1rem 1.05rem 1.2rem",
              borderRadius: "14px",
              border: `1px solid ${item.accent}44`,
              background:
                "linear-gradient(170deg, var(--surface), rgba(22,22,28,0.78))",
              boxShadow: `0 0 0 1px ${item.accent}14 inset`,
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-mono)",
                fontSize: "0.66rem",
                color: item.accent,
                letterSpacing: "0.13em",
                textTransform: "uppercase",
              }}
            >
              Impact 0{i + 1}
            </p>
            <h3
              style={{
                margin: "0.55rem 0 0.58rem",
                fontFamily: "var(--font-display)",
                fontSize: "1.15rem",
                lineHeight: 1.25,
                color: "var(--white)",
              }}
            >
              {item.title}
            </h3>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-body)",
                fontSize: "0.89rem",
                lineHeight: 1.65,
                color: "var(--mist)",
              }}
            >
              {item.summary}
            </p>
            <p
              style={{
                margin: "0.76rem 0 0",
                fontFamily: "var(--font-mono)",
                fontSize: "0.66rem",
                color: "var(--fog)",
              }}
            >
              {item.proof}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

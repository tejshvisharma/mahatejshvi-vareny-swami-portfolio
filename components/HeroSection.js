"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const NAME_1 = "MAHATE".split("");
const NAME_2 = "JSHVI".split("");

const CHIPS = [
  { val: "MERN",    label: "Stack",          accent: "var(--green)" },
  { val: "JWT",     label: "Auth",           accent: "var(--amber)" },
  { val: "RBAC",    label: "Security",       accent: "var(--sky)"   },
  { val: "2+",      label: "Shipped projects", accent: "var(--green)" },
];

const TERMINAL_LINES = [
  { prefix: "$", text: " node server.js",       color: "var(--green)",  cls: "type-line-1" },
  { prefix: "✓", text: " Server running :5000",  color: "var(--green)",  cls: "type-line-2" },
  { prefix: "✓", text: " MongoDB connected",     color: "var(--sky)",    cls: "type-line-3" },
];

export default function HeroSection() {
  const sectionRef  = useRef(null);
  const trackRef    = useRef(null);

  const badgeRef    = useRef(null);
  const nameWrapRef = useRef(null);
  const lettersRef  = useRef([]);
  const subRef      = useRef(null);
  const ctaRef      = useRef(null);
  const chipsRef    = useRef([]);

  const terminalRef = useRef(null);
  const lineRef     = useRef(null);
  const dotsRef     = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      tl.fromTo(badgeRef.current,
        { opacity: 0, y: -18, filter: "blur(4px)" },
        { opacity: 1, y: 0,   filter: "blur(0px)", duration: 0.7 }
      );

      tl.fromTo(lettersRef.current,
        { opacity: 0, y: 90, skewX: -12, rotateX: -30 },
        {
          opacity: 1,
          y: 0,
          skewX: 0,
          rotateX: 0,
          duration: 0.75,
          stagger: { each: 0.055, ease: "power2.inOut" },
          force3D: true,
        },
        "-=0.35"
      );

      tl.fromTo(subRef.current,
        { opacity: 0, y: 22, filter: "blur(6px)" },
        { opacity: 1, y: 0,  filter: "blur(0px)", duration: 0.7 },
        "-=0.3"
      );

      tl.fromTo(ctaRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.4"
      );

      tl.fromTo(terminalRef.current,
        { opacity: 0, y: -50, rotate: -5, scale: 0.95 },
        { opacity: 1, y: 0,  rotate: 0,  scale: 1,
          duration: 1.1, ease: "back.out(1.6)", force3D: true },
        "-=0.9"
      );

      tl.fromTo(chipsRef.current,
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.5,
          stagger: { each: 0.1, ease: "power1.out" },
        },
        "-=0.4"
      );

      gsap.to(terminalRef.current, {
        y: "+=14",
        duration: 3.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1.8,
        force3D: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      const scrollTL = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 2,
          pin: trackRef.current,
          anticipatePin: 1,
          fastScrollEnd: true,
        },
      });

      scrollTL.to(terminalRef.current, {
        y: -100,
        rotate: 7,
        scale: 0.94,
        ease: "none",
        duration: 1,
        overwrite: "auto",
      }, 0);

      scrollTL.to(lineRef.current, {
        scaleY: 1,
        ease: "none",
        duration: 1,
      }, 0);

      scrollTL.to(lettersRef.current, {
        opacity: 0.08,
        y: -30,
        stagger: { each: 0.03 },
        ease: "none",
        duration: 0.7,
        overwrite: "auto",
      }, 0.1);

      scrollTL.to([subRef.current, ctaRef.current], {
        opacity: 0,
        y: -24,
        ease: "none",
        duration: 0.32,
        overwrite: "auto",
      }, 0.52);

      chipsRef.current.forEach((chip, i) => {
        if (!chip) return;
        scrollTL.fromTo(chip,
          { opacity: 0, x: 24 },
          { opacity: 1, x: 0, ease: "power2.out", duration: 0.3 },
          0.18 + i * 0.1
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{ height: "220vh", position: "relative" }}
    >
      
      <div
        ref={trackRef}
        className="sticky top-0 w-full overflow-hidden"
        style={{ height: "100vh", background: "var(--bg)" }}
      >
        
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            pointerEvents: "none",
          }}
        />

        
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "-20%",
            left: "-10%",
            width: "60vw",
            height: "60vw",
            background:
              "radial-gradient(circle, rgba(0,229,160,0.07) 0%, transparent 65%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        
        <div
          aria-hidden
          style={{
            position: "absolute",
            bottom: "-20%",
            right: "-10%",
            width: "50vw",
            height: "50vw",
            background:
              "radial-gradient(circle, rgba(240,160,48,0.05) 0%, transparent 65%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        
        <div
          style={{
            position: "relative",
            zIndex: 2,
            height: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "center",
            gap: "3rem",
            padding: "0 var(--px)",
          }}
        >
          
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}
          >
            
            <span
              ref={badgeRef}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.6rem",
                opacity: 0,
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "var(--green)",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "var(--green)",
                  boxShadow: "0 0 10px var(--green)",
                  animation: "blink 2s ease-in-out infinite",
                }}
              />
              Full-Stack Developer (MERN)
            </span>

            
            
            
            <div ref={nameWrapRef} style={{ perspective: "900px" }}>
              
              <div
                style={{
                  display: "flex",
                  gap: "0.03em",
                  flexWrap: "nowrap",
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "clamp(3.4rem, 8.5vw, 8.5rem)",
                  lineHeight: 0.88,
                  letterSpacing: "-0.04em",
                  color: "var(--white)",
                }}
              >
                {NAME_1.map((char, i) => (
                  <span
                    key={`a${i}`}
                    ref={(el) => (lettersRef.current[i] = el)}
                    style={{
                      display: "inline-block",
                      opacity: 0,
                      willChange: "transform, opacity",
                    }}
                  >
                    {char}
                  </span>
                ))}
              </div>

              
              <div
                style={{
                  display: "flex",
                  gap: "0.03em",
                  flexWrap: "nowrap",
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "clamp(3.4rem, 8.5vw, 8.5rem)",
                  lineHeight: 0.88,
                  letterSpacing: "-0.04em",
                  paddingLeft:
                    "clamp(1.5rem, 4vw, 4rem)" ,
                }}
              >
                {NAME_2.map((char, i) => (
                  <span
                    key={`b${i}`}
                    ref={(el) => (lettersRef.current[NAME_1.length + i] = el)}
                    style={{
                      display: "inline-block",
                      opacity: 0,
                      color:
                        i < 2 ? "var(--green)" : "var(--white)" ,
                      willChange: "transform, opacity",
                    }}
                  >
                    {char}
                  </span>
                ))}
                
                <span
                  style={{ color: "var(--green)", display: "inline-block" }}
                >
                  .
                </span>
              </div>
            </div>

            
            <p
              ref={subRef}
              style={{
                opacity: 0,
                maxWidth: "420px",
                fontFamily: "var(--font-body)",
                fontSize: "clamp(0.92rem, 1.4vw, 1.08rem)",
                lineHeight: 1.7,
                color: "var(--mist)",
                fontWeight: 300,
              }}
            >
              Building secure, scalable MERN applications with JWT auth, RBAC,
              and real-time systems — currently seeking a Full-Stack Internship.
            </p>

            
            <div
              ref={ctaRef}
              style={{
                opacity: 0,
                display: "flex",
                flexWrap: "wrap",
                gap: "0.85rem",
              }}
            >
              <a
                href="#projects"
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 500,
                  fontSize: "0.88rem",
                  background: "var(--green)",
                  color: "var(--bg)",
                  padding: "0.75rem 1.8rem",
                  borderRadius: "100px",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  boxShadow: "0 4px 20px rgba(0,229,160,0.28)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 28px rgba(0,229,160,0.38)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 20px rgba(0,229,160,0.28)";
                }}
              >
                View Projects ↓
              </a>
              <a
                href="https://mahatejshvi.tiiny.site"
                target="_blank"
                rel="noreferrer"
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 400,
                  fontSize: "0.88rem",
                  color: "var(--mist)",
                  border: "1px solid var(--border-hi)",
                  padding: "0.75rem 1.8rem",
                  borderRadius: "100px",
                  transition: "border-color 0.2s, color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--mist)";
                  e.currentTarget.style.color = "var(--white)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-hi)";
                  e.currentTarget.style.color = "var(--mist)";
                }}
              >
                Download Résumé ↗
              </a>
            </div>

            
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.6rem",
                paddingTop: "0.4rem",
              }}
            >
              {CHIPS.map((chip, i) => (
                <div
                  key={chip.val}
                  ref={(el) => (chipsRef.current[i] = el)}
                  style={{
                    opacity: 0,
                    willChange: "transform, opacity",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.7rem",
                    background: "var(--raised)",
                    border: `1px solid ${chip.accent}30`,
                    padding: "0.5rem 1rem",
                    borderRadius: "10px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "1.15rem",
                      color: chip.accent,
                      lineHeight: 1,
                    }}
                  >
                    {chip.val}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.68rem",
                      color: "var(--fog)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {chip.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            
            
            <div
              ref={lineRef}
              style={{
                position: "absolute",
                left: 0,
                top: "10%",
                width: "1px",
                height: "80%",
                background:
                  "linear-gradient(180deg, transparent, var(--green), transparent)",
                transformOrigin: "top center",
                transform: "scaleY(0)",
                willChange: "transform",
              }}
            />

            
            <div
              ref={terminalRef}
              style={{
                opacity: 0,
                willChange: "transform, opacity",
                width: "min(480px, 90%)",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid var(--border-hi)",
                background: "var(--surface)",
                boxShadow: `
                  0 0 0 1px rgba(0,229,160,0.08),
                  0 30px 60px rgba(0,0,0,0.55),
                  0 0 80px rgba(0,229,160,0.04)
                `,
              }}
            >
              
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.85rem 1.1rem",
                  background: "var(--raised)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <span
                    key={c}
                    style={{
                      width: "11px",
                      height: "11px",
                      borderRadius: "50%",
                      background: c,
                      flexShrink: 0,
                    }}
                  />
                ))}
                <span
                  style={{
                    flex: 1,
                    textAlign: "center",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    color: "var(--fog)",
                  }}
                >
                  mahatejshvi@portfolio:~
                </span>
              </div>

              
              <div style={{ padding: "1.4rem 1.6rem", minHeight: "220px" }}>
                
                {TERMINAL_LINES.map((line, i) => (
                  <div
                    key={i}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.82rem",
                      lineHeight: 2.1,
                      animation: `fade-row 0.3s ease ${0.9 + i * 1.2}s both`,
                    }}
                  >
                    <span style={{ color: "var(--fog)", userSelect: "none" }}>
                      {line.prefix}&nbsp;
                    </span>
                    <span
                      className={`type-line ${line.cls}`}
                      style={{ color: line.color }}
                    >
                      {line.text}
                    </span>
                  </div>
                ))}

                
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.82rem",
                    marginTop: "0.5rem",
                    display: "flex",
                    alignItems: "center",
                    animation: "fade-row 0.3s ease 4.4s both",
                  }}
                >
                  <span style={{ color: "var(--green)" }}>$ </span>
                  <span
                    className="cursor-blink"
                    style={{
                      display: "inline-block",
                      width: "9px",
                      height: "16px",
                      background: "var(--green)",
                      marginLeft: "4px",
                      borderRadius: "2px",
                    }}
                  />
                </div>

                
                <div
                  style={{
                    marginTop: "1.5rem",
                    background: "var(--raised)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    padding: "1rem 1.2rem",
                    animation: "fade-row 0.5s ease 5s both",
                  }}
                >
                  
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      color: "var(--fog)",
                      marginBottom: "0.6rem",
                    }}
                  >
                    {`// JWT middleware — Projectify`}
                  </div>
                  
                  {[
                    {
                      tokens: [
                        { t: "const", c: "var(--sky)" },
                        { t: " verifyToken ", c: "var(--green)" },
                        { t: "= (req, res, next)", c: "var(--mist)" },
                      ],
                    },
                    {
                      tokens: [
                        { t: "  const", c: "var(--sky)" },
                        { t: " token", c: "var(--amber)" },
                        { t: " = req.cookies.jwt", c: "var(--mist)" },
                      ],
                    },
                    {
                      tokens: [
                        { t: "  jwt", c: "var(--mist)" },
                        { t: ".verify", c: "var(--green)" },
                        { t: "(token, SECRET)", c: "var(--fog)" },
                      ],
                    },
                  ].map((row, ri) => (
                    <div
                      key={ri}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.72rem",
                        lineHeight: 1.9,
                      }}
                    >
                      {row.tokens.map((tok, ti) => (
                        <span key={ti} style={{ color: tok.c }}>
                          {tok.t}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            
            {[
              {
                label: "Node.js",
                top: "10%",
                right: "-8%",
                delay: "2.2s",
                accent: "var(--green)",
              },
              {
                label: "MongoDB",
                top: "70%",
                right: "-6%",
                delay: "2.5s",
                accent: "var(--amber)",
              },
              {
                label: "Express",
                top: "85%",
                left: "5%",
                delay: "2.8s",
                accent: "var(--sky)",
              },
            ].map((b) => (
              <div
                key={b.label}
                style={{
                  position: "absolute",
                  top: b.top,
                  right: b.right,
                  left: b.left,
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.68rem",
                  color: b.accent,
                  border: `1px solid ${b.accent}40`,
                  background: "rgba(6,6,8,0.85)",
                  padding: "0.35rem 0.75rem",
                  borderRadius: "100px",
                  backdropFilter: "blur(8px)",
                  animation: `fade-row 0.5s ease ${b.delay} both`,
                  zIndex: 5,
                }}
              >
                {b.label}
              </div>
            ))}
          </div>
        </div>

        
        <div
          style={{
            position: "absolute",
            bottom: "1.8rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.4rem",
            opacity: 0.28,
            zIndex: 3,
            animation: "fade-row 0.6s ease 2.4s both",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: "var(--fog)",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            scroll
          </span>
          <div
            style={{
              width: "1px",
              height: "36px",
              background: "linear-gradient(to bottom, var(--fog), transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

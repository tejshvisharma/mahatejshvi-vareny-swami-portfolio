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
const CODECLASH_SNIPPET = [
  "def solve(nums, target):",
  "    seen = {}",
  "    for i, x in enumerate(nums):",
  "        y = target - x",
  "        if y in seen:",
  "            return [seen[y], i]",
  "        seen[x] = i",
  "",
  "print(solve([2,7,11,15], 9))",
];

const PROJECTIFY_BOARD = [
  {
    title: "Backlog",
    tone: "#8fb5ff",
    cards: [
      { key: "PRJ-104", text: "Role matrix for tenant teams", tag: "RBAC" },
      { key: "PRJ-119", text: "Token rotation edge cases", tag: "Auth" },
    ],
  },
  {
    title: "In Progress",
    tone: "#f7cb62",
    cards: [
      { key: "PRJ-128", text: "Audit log export endpoint", tag: "API" },
      { key: "PRJ-133", text: "Task board drag interactions", tag: "UI" },
    ],
  },
  {
    title: "Review",
    tone: "#79c7ff",
    cards: [
      { key: "PRJ-137", text: "Refresh token revoke flow", tag: "Security" },
    ],
  },
  {
    title: "Done",
    tone: "#5de3aa",
    cards: [{ key: "PRJ-121", text: "HTTP-only cookie hardening", tag: "JWT" }],
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const contentRef = useRef(null);
  const mockupRef = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const isAnimating = useRef(false);

  const switchTo = useCallback((idx) => {
    if (isAnimating.current || idx === activeRef.current) return;
    isAnimating.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating.current = false;
      },
    });

    tl.to(contentRef.current, {
      opacity: 0,
      y: -24,
      duration: 0.28,
      ease: "power2.in",
    });

    tl.call(() => {
      activeRef.current = idx;
      setActive(idx);
    });

    tl.fromTo(
      contentRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.45, ease: "expo.out" },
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
            PROJECTS.length - 1,
          );
          if (idx !== activeRef.current) switchTo(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [switchTo]);

  const p = PROJECTS[active];
  const isCodeClash = p.title === "CodeClash";
  const isProjectify = p.title === "Projectify";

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
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 var(--px) 0 var(--px)",
            borderRight: "1px solid var(--border)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: "var(--fog)",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              marginBottom: "2.5rem",
              display: "block",
            }}
          >
            ── 03 / Work
          </span>

          <div ref={contentRef}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(4rem, 8vw, 7rem)",
                color: p.accent,
                lineHeight: 1,
                opacity: 0.18,
                display: "block",
                marginBottom: "0.25rem",
              }}
            >
              {p.num}
            </span>

            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: p.accent,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginBottom: "0.6rem",
              }}
            >
              {p.subtitle}
            </p>

            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                color: "var(--white)",
                lineHeight: 1.05,
                marginBottom: "1.25rem",
              }}
            >
              {p.title}
            </h3>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 300,
                fontSize: "0.95rem",
                lineHeight: 1.75,
                color: "var(--mist)",
                marginBottom: "1.5rem",
              }}
            >
              {p.description}
            </p>

            <ul
              style={{
                listStyle: "none",
                marginBottom: "1.75rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.55rem",
              }}
            >
              {p.highlights.map((h) => (
                <li
                  key={h}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    color: "var(--mist)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.6rem",
                  }}
                >
                  <span
                    style={{
                      color: p.accent,
                      marginTop: "0.15em",
                      flexShrink: 0,
                    }}
                  >
                    →
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginBottom: "2rem",
              }}
            >
              {p.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    color: p.accent,
                    border: `1px solid ${p.accent}35`,
                    padding: "0.3rem 0.75rem",
                    borderRadius: "100px",
                    background: `${p.accent}0a`,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={p.link}
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.85rem",
                color: p.accent,
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                transition: "gap 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.gap = "0.75rem")}
              onMouseLeave={(e) => (e.currentTarget.style.gap = "0.4rem")}
            >
              View Project →
            </a>
          </div>

          <div style={{ display: "flex", gap: "0.5rem", marginTop: "3rem" }}>
            {PROJECTS.map((_, i) => (
              <div
                key={i}
                style={{
                  height: "4px",
                  borderRadius: "2px",
                  width: i === active ? "28px" : "8px",
                  background: i === active ? p.accent : "var(--border-hi)",
                  transition: "width 0.4s ease, background 0.4s ease",
                }}
              />
            ))}
          </div>
        </div>

        <div
          ref={mockupRef}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "3rem",
            background: p.mockupBg,
            transition: "background 0.6s ease",
          }}
        >
          {isCodeClash ? (
            <div
              style={{
                width: "100%",
                maxWidth: "460px",
                borderRadius: "18px",
                overflow: "hidden",
                border: "1px solid rgba(56,192,255,0.35)",
                background: "linear-gradient(175deg, #050912, #07121d)",
                boxShadow:
                  "0 0 80px rgba(56,192,255,0.16), 0 36px 90px rgba(0,0,0,0.55)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.7rem 0.95rem",
                  borderBottom: "1px solid rgba(56,192,255,0.18)",
                  background: "rgba(22,36,54,0.55)",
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
                <div
                  style={{
                    marginLeft: "0.4rem",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.63rem",
                    letterSpacing: "0.08em",
                    color: "rgba(160,160,176,0.95)",
                  }}
                >
                  codeclash | contest-room | live-judge
                </div>
              </div>

              <div style={{ padding: "1rem 1rem 0.85rem" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    alignItems: "center",
                    gap: "0.8rem",
                    marginBottom: "0.8rem",
                  }}
                >
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.62rem",
                        letterSpacing: "0.12em",
                        color: "var(--sky)",
                        textTransform: "uppercase",
                      }}
                    >
                      Weekly Rated Contest
                    </p>
                    <p
                      style={{
                        margin: "0.35rem 0 0",
                        fontFamily: "var(--font-display)",
                        fontSize: "1.08rem",
                        color: "#d8f2ff",
                        lineHeight: 1.2,
                      }}
                    >
                      Two Sum Speed Round
                    </p>
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      color: "#ffe9a6",
                      border: "1px solid rgba(255,201,94,0.4)",
                      borderRadius: "100px",
                      padding: "0.34rem 0.62rem",
                      background: "rgba(255,201,94,0.12)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Time Left 00:41:22
                  </div>
                </div>

                <div
                  style={{
                    border: "1px solid rgba(56,192,255,0.22)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    background: "rgba(4,10,18,0.92)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.55rem",
                      padding: "0.55rem 0.75rem",
                      background: "rgba(12,24,39,0.86)",
                      borderBottom: "1px solid rgba(56,192,255,0.18)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.62rem",
                        color: "#b3e7ff",
                        letterSpacing: "0.1em",
                      }}
                    >
                      problem: arrays / hash-map
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.58rem",
                        color: "#79f3c8",
                        border: "1px solid rgba(121,243,200,0.42)",
                        borderRadius: "100px",
                        padding: "0.12rem 0.45rem",
                      }}
                    >
                      Easy
                    </span>
                  </div>

                  <div style={{ padding: "0.7rem 0.8rem" }}>
                    {CODECLASH_SNIPPET.map((line, i) => (
                      <div
                        key={i}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "22px 1fr",
                          gap: "0.7rem",
                          marginBottom: "0.24rem",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.58rem",
                            color: "rgba(120,148,171,0.9)",
                            textAlign: "right",
                          }}
                        >
                          {i + 1}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.63rem",
                            color: line.startsWith("def")
                              ? "#9fd7ff"
                              : "#d6deeb",
                            whiteSpace: "pre",
                          }}
                        >
                          {line || " "}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: "0.75rem",
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    gap: "0.55rem",
                  }}
                >
                  <div
                    style={{
                      borderRadius: "10px",
                      background: "rgba(0,229,160,0.12)",
                      border: "1px solid rgba(0,229,160,0.4)",
                      padding: "0.52rem 0.65rem",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.6rem",
                        color: "#86ffd2",
                        letterSpacing: "0.08em",
                      }}
                    >
                      VERDICT
                    </div>
                    <div
                      style={{
                        marginTop: "0.2rem",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.76rem",
                        color: "#d7ffee",
                      }}
                    >
                      Accepted (21/21) | runtime 88ms
                    </div>
                  </div>
                  <div
                    style={{
                      borderRadius: "10px",
                      background: "rgba(56,192,255,0.12)",
                      border: "1px solid rgba(56,192,255,0.38)",
                      padding: "0.52rem 0.7rem",
                      minWidth: "112px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.58rem",
                        color: "#b8eaff",
                        letterSpacing: "0.08em",
                      }}
                    >
                      QUEUE
                    </div>
                    <div
                      style={{
                        marginTop: "0.18rem",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.74rem",
                        color: "#d8f2ff",
                      }}
                    >
                      Judge0 312ms
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: "0.8rem",
                    paddingTop: "0.75rem",
                    borderTop: "1px solid rgba(56,192,255,0.2)",
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: "0.5rem",
                  }}
                >
                  {[
                    { k: "Solved", v: "247" },
                    { k: "Rating", v: "1532" },
                    { k: "Streak", v: "19d" },
                  ].map((item) => (
                    <div
                      key={item.k}
                      style={{
                        background: "rgba(10,18,31,0.7)",
                        border: "1px solid rgba(56,192,255,0.16)",
                        borderRadius: "8px",
                        padding: "0.46rem 0.5rem",
                      }}
                    >
                      <p
                        style={{
                          margin: 0,
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.56rem",
                          color: "#87b4d3",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        {item.k}
                      </p>
                      <p
                        style={{
                          margin: "0.18rem 0 0",
                          fontFamily: "var(--font-display)",
                          fontSize: "0.93rem",
                          color: "#d7f1ff",
                          lineHeight: 1,
                        }}
                      >
                        {item.v}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : isProjectify ? (
            <div
              style={{
                width: "100%",
                maxWidth: "500px",
                borderRadius: "18px",
                overflow: "hidden",
                border: "1px solid rgba(0,229,160,0.34)",
                background: "linear-gradient(175deg, #04110b, #071b12)",
                boxShadow:
                  "0 0 80px rgba(0,229,160,0.14), 0 38px 90px rgba(0,0,0,0.56)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.7rem 0.95rem",
                  borderBottom: "1px solid rgba(0,229,160,0.18)",
                  background: "rgba(9,30,20,0.72)",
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
                <div
                  style={{
                    marginLeft: "0.4rem",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.63rem",
                    letterSpacing: "0.08em",
                    color: "rgba(183,210,196,0.95)",
                  }}
                >
                  projectify | sprint board | release v1.4
                </div>
              </div>

              <div style={{ padding: "1rem 0.95rem 0.9rem" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    gap: "0.8rem",
                    alignItems: "center",
                    marginBottom: "0.75rem",
                  }}
                >
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.62rem",
                        letterSpacing: "0.12em",
                        color: "var(--green)",
                        textTransform: "uppercase",
                      }}
                    >
                      Sprint 14 / Team Velocity
                    </p>
                    <p
                      style={{
                        margin: "0.35rem 0 0",
                        fontFamily: "var(--font-display)",
                        fontSize: "1.05rem",
                        color: "#dbfff1",
                        lineHeight: 1.2,
                      }}
                    >
                      Secure Task Ops and Access Control
                    </p>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.64rem",
                      color: "#0d2619",
                      borderRadius: "100px",
                      padding: "0.32rem 0.58rem",
                      background: "rgba(0,229,160,0.78)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    82% Complete
                  </span>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                    gap: "0.4rem",
                    marginBottom: "0.72rem",
                  }}
                >
                  {[
                    { k: "Story Pts", v: "34/42" },
                    { k: "Blocked", v: "2" },
                    { k: "Deploy", v: "Green" },
                    { k: "Bugs", v: "5" },
                  ].map((item) => (
                    <div
                      key={item.k}
                      style={{
                        border: "1px solid rgba(0,229,160,0.2)",
                        background: "rgba(8,21,15,0.86)",
                        borderRadius: "8px",
                        padding: "0.4rem 0.42rem",
                      }}
                    >
                      <p
                        style={{
                          margin: 0,
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.54rem",
                          color: "#85a594",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        {item.k}
                      </p>
                      <p
                        style={{
                          margin: "0.15rem 0 0",
                          fontFamily: "var(--font-display)",
                          fontSize: "0.86rem",
                          color: "#d3f7e8",
                          lineHeight: 1,
                        }}
                      >
                        {item.v}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    border: "1px solid rgba(0,229,160,0.22)",
                    borderRadius: "12px",
                    background: "rgba(5,14,10,0.92)",
                    padding: "0.62rem",
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                      gap: "0.45rem",
                    }}
                  >
                    {PROJECTIFY_BOARD.map((col) => (
                      <div
                        key={col.title}
                        style={{
                          borderRadius: "8px",
                          border: `1px solid ${col.tone}33`,
                          background: "rgba(9,22,15,0.75)",
                          minHeight: "180px",
                          padding: "0.42rem",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            marginBottom: "0.4rem",
                          }}
                        >
                          <p
                            style={{
                              margin: 0,
                              fontFamily: "var(--font-mono)",
                              fontSize: "0.54rem",
                              color: col.tone,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                            }}
                          >
                            {col.title}
                          </p>
                          <span
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: "0.52rem",
                              color: "#a6c7b8",
                            }}
                          >
                            {col.cards.length}
                          </span>
                        </div>

                        <div style={{ display: "grid", gap: "0.34rem" }}>
                          {col.cards.map((card) => (
                            <div
                              key={card.key}
                              style={{
                                borderRadius: "7px",
                                background: "rgba(13,31,22,0.95)",
                                border: "1px solid rgba(164,214,192,0.18)",
                                padding: "0.35rem",
                              }}
                            >
                              <p
                                style={{
                                  margin: 0,
                                  fontFamily: "var(--font-mono)",
                                  fontSize: "0.5rem",
                                  color: "#8db6a3",
                                }}
                              >
                                {card.key}
                              </p>
                              <p
                                style={{
                                  margin: "0.15rem 0 0",
                                  fontFamily: "var(--font-body)",
                                  fontSize: "0.57rem",
                                  lineHeight: 1.35,
                                  color: "#d2f4e6",
                                }}
                              >
                                {card.text}
                              </p>
                              <span
                                style={{
                                  display: "inline-block",
                                  marginTop: "0.24rem",
                                  fontFamily: "var(--font-mono)",
                                  fontSize: "0.47rem",
                                  color: "#0f271b",
                                  background: "rgba(0,229,160,0.82)",
                                  borderRadius: "100px",
                                  padding: "0.1rem 0.35rem",
                                }}
                              >
                                {card.tag}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div
              style={{
                width: "100%",
                maxWidth: "380px",
                borderRadius: "18px",
                overflow: "hidden",
                border: `1px solid ${p.accent}25`,
                background: "var(--surface)",
                boxShadow: `0 0 60px ${p.accent}10, 0 40px 80px rgba(0,0,0,0.5)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.8rem 1rem",
                  borderBottom: `1px solid ${p.accent}15`,
                  background: "var(--raised)",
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
                <div
                  style={{
                    flex: 1,
                    height: "22px",
                    borderRadius: "5px",
                    marginLeft: "0.5rem",
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: "0.6rem",
                    background: "var(--border)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.64rem",
                    color: "var(--fog)",
                  }}
                >
                  {p.title.toLowerCase()}.app
                </div>
              </div>

              <div style={{ padding: "1.25rem" }}>
                <div
                  style={{
                    height: "36px",
                    borderRadius: "8px",
                    marginBottom: "1rem",
                    background: `${p.accent}18`,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: "1rem",
                    gap: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: p.accent,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.68rem",
                      color: p.accent,
                    }}
                  >
                    {p.title}
                  </span>
                </div>

                {[85, 70, 90, 60, 75].map((w, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      marginBottom: "0.7rem",
                    }}
                  >
                    <div
                      style={{
                        width: "30px",
                        height: "30px",
                        borderRadius: "7px",
                        flexShrink: 0,
                        background: i === 0 ? p.accent : "var(--raised)",
                        opacity: i === 0 ? 0.85 : 1,
                      }}
                    />
                    <div
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        gap: "5px",
                      }}
                    >
                      <div
                        style={{
                          height: "8px",
                          borderRadius: "4px",
                          width: `${w}%`,
                          background: "var(--raised)",
                        }}
                      />
                      <div
                        style={{
                          height: "6px",
                          borderRadius: "4px",
                          width: `${w - 22}%`,
                          background: "var(--border)",
                          opacity: 0.7,
                        }}
                      />
                    </div>
                    {i === 0 && (
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.6rem",
                          color: p.accent,
                          border: `1px solid ${p.accent}40`,
                          padding: "2px 8px",
                          borderRadius: "100px",
                        }}
                      >
                        live
                      </span>
                    )}
                  </div>
                ))}

                <div
                  style={{
                    marginTop: "1rem",
                    paddingTop: "0.9rem",
                    borderTop: "1px solid var(--border)",
                    display: "flex",
                    gap: "0.5rem",
                  }}
                >
                  {["Submit", "Run", "Reset"].map((label, i) => (
                    <div
                      key={label}
                      style={{
                        flex: i === 0 ? 2 : 1,
                        height: "28px",
                        borderRadius: "6px",
                        background: i === 0 ? p.accent : "var(--raised)",
                        opacity: i === 0 ? 0.9 : 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.6rem",
                          color: i === 0 ? "var(--bg)" : "var(--fog)",
                        }}
                      >
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

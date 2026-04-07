"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_EMAIL = "tejshvisharma27@gmail.com";
const CONTACT_PHONE_E164 = "+919430412075";
const CONTACT_PHONE_LABEL = "+91 94304 12075";

export default function ContactSection() {
  const sectionRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const linksRef = useRef(null);
  const footRef = useRef(null);

  const emailHref = `mailto:${CONTACT_EMAIL}?subject=Full-Stack%20Internship%20Opportunity`;
  const phoneHref = `tel:${CONTACT_PHONE_E164}`;

  const openEmail = () => {
    window.location.href = emailHref;
  };

  const openPhone = () => {
    window.location.href = phoneHref;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        line1Ref.current,
        { opacity: 0, x: -80, filter: "blur(4px)" },
        { opacity: 1, x: 0, filter: "blur(0px)", duration: 1.0 },
      )
        .fromTo(
          line2Ref.current,
          { opacity: 0, x: 80, filter: "blur(4px)" },
          { opacity: 1, x: 0, filter: "blur(0px)", duration: 1.0 },
          "-=0.75",
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.5",
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.4",
        )
        .fromTo(
          linksRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.3",
        )
        .fromTo(
          footRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          "-=0.2",
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        padding: "var(--py) var(--px)",
        background: "var(--bg)",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "280px",
          background:
            "radial-gradient(ellipse, rgba(0,229,160,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <span
          style={{
            display: "block",
            marginBottom: "3rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--fog)",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
          }}
        >
          ── 05 / Contact
        </span>

        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "clamp(3.5rem, 12vw, 11rem)",
            lineHeight: 0.88,
            letterSpacing: "-0.04em",
            marginBottom: "2.5rem",
          }}
        >
          <div ref={line1Ref} style={{ opacity: 0, color: "var(--white)" }}>
            LET'S
          </div>
          <div ref={line2Ref} style={{ opacity: 0, color: "var(--green)" }}>
            BUILD.
          </div>
        </div>

        <p
          ref={subRef}
          style={{
            opacity: 0,
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "1rem",
            lineHeight: 1.75,
            color: "var(--mist)",
            maxWidth: "460px",
            margin: "0 auto 2.5rem",
          }}
        >
          I'm actively looking for a Full-Stack Development Internship. Let's
          talk about how I can contribute to your team.
        </p>

        <div
          ref={ctaRef}
          style={{
            opacity: 0,
            display: "flex",
            flexWrap: "wrap",
            gap: "0.85rem",
            justifyContent: "center",
            marginBottom: "3.5rem",
          }}
        >
          <a
            href={emailHref}
            aria-label={`Send email to ${CONTACT_EMAIL}`}
            title={`Email ${CONTACT_EMAIL}`}
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 500,
              fontSize: "0.92rem",
              background: "var(--green)",
              color: "var(--bg)",
              padding: "0.85rem 2.2rem",
              borderRadius: "100px",
              boxShadow: "0 4px 24px rgba(0,229,160,0.3)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 10px 32px rgba(0,229,160,0.42)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 24px rgba(0,229,160,0.3)";
            }}
            onClick={openEmail}
          >
            Send Email
          </a>
          <a
            href={phoneHref}
            aria-label={`Call ${CONTACT_PHONE_LABEL}`}
            title={`Call ${CONTACT_PHONE_LABEL}`}
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "0.92rem",
              color: "var(--mist)",
              border: "1px solid var(--border-hi)",
              padding: "0.85rem 2.2rem",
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
            onClick={openPhone}
          >
            {CONTACT_PHONE_LABEL}
          </a>
        </div>

        <div
          ref={linksRef}
          style={{
            opacity: 0,
            display: "flex",
            flexWrap: "wrap",
            gap: "2.5rem",
            justifyContent: "center",
            paddingTop: "2rem",
            borderTop: "1px solid var(--border)",
          }}
        >
          {[
            { label: "GitHub", href: "https://github.com/tejshvisharma" },
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/mahatejshvi-vareny-swami/",
            },
            { label: "Resume", href: "https://mahatejshvi.tiiny.site" },
            { label: "Vaishali, Bihar", href: "#", plain: true },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.plain ? undefined : "_blank"}
              rel={s.plain ? undefined : "noreferrer"}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: s.plain ? "var(--fog)" : "var(--fog)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                transition: "color 0.2s",
                cursor: s.plain ? "default" : "pointer",
              }}
              onMouseEnter={(e) =>
                !s.plain && (e.currentTarget.style.color = "var(--green)")
              }
              onMouseLeave={(e) =>
                !s.plain && (e.currentTarget.style.color = "var(--fog)")
              }
            >
              {s.label}
            </a>
          ))}
        </div>

        <p
          ref={footRef}
          style={{
            opacity: 0,
            marginTop: "3rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "var(--border-hi)",
            letterSpacing: "0.1em",
          }}
        >
          © 2026 Mahatejshvi Vareny Swami · Built with Next.js + GSAP
          ScrollTrigger
        </p>
      </div>
    </section>
  );
}

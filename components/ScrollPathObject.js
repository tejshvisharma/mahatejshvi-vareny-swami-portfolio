"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GUIDE_STOPS = [
  {
    id: "hero",
    label: "01 / Hero",
    message:
      "Behind the scenes: this intro runs on a pinned 220vh scroll stage with scrub smoothing for cinematic motion without jank.",
    desktopX: 0.8,
    mobileX: 0.84,
    viewportY: 0.14,
    sectionFocus: 0.38,
  },
  {
    id: "skills",
    label: "02 / Skills",
    message:
      "Not obvious at first glance: each skill group reveals with its own trigger, so the cadence adapts to your reading speed.",
    desktopX: 0.24,
    mobileX: 0.2,
    viewportY: 0.32,
    sectionFocus: 0.26,
  },
  {
    id: "projects",
    label: "03 / Projects",
    message:
      "This section is a pinned storyboard: project data switches through out-then-in timelines, giving app-like scene transitions.",
    desktopX: 0.8,
    mobileX: 0.82,
    viewportY: 0.5,
    sectionFocus: 0.48,
  },
  {
    id: "why-hire",
    label: "04 / Why Hire Me",
    message:
      "Recruiter insight: this block is optimized for fast evaluation by converting design craft into hiring-relevant signals.",
    desktopX: 0.24,
    mobileX: 0.2,
    viewportY: 0.61,
    sectionFocus: 0.44,
  },
  {
    id: "about",
    label: "05 / About",
    message:
      "Micro-detail: the statement fades in word-by-word on scroll, mirroring how the engineering story is intentionally constructed.",
    desktopX: 0.76,
    mobileX: 0.2,
    viewportY: 0.68,
    sectionFocus: 0.5,
  },
  {
    id: "contact",
    label: "06 / Contact",
    message:
      "Final note: this CTA uses mirrored headline motion and staged timing to feel like a closing sequence, not a static footer.",
    desktopX: 0.54,
    mobileX: 0.56,
    viewportY: 0.86,
    sectionFocus: 0.58,
  },
];

const HOLD_WINDOW = 0.014;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const smoothstep = (t) => t * t * (3 - 2 * t);

function getAngle(a, b) {
  return Math.atan2(b.y - a.y, b.x - a.x) * (180 / Math.PI);
}

function getPointFromAnchors(progress, anchors, stopProgresses) {
  if (!anchors.length) {
    return { x: 0, y: 0, angle: 0 };
  }

  if (anchors.length === 1) {
    return { ...anchors[0], angle: 0 };
  }

  if (progress <= stopProgresses[0]) {
    return {
      ...anchors[0],
      angle: getAngle(anchors[0], anchors[1]),
    };
  }

  const last = anchors.length - 1;
  if (progress >= stopProgresses[last]) {
    return {
      ...anchors[last],
      angle: getAngle(anchors[last - 1], anchors[last]),
    };
  }

  for (let i = 0; i < stopProgresses.length; i += 1) {
    if (Math.abs(progress - stopProgresses[i]) <= HOLD_WINDOW) {
      const prev = anchors[Math.max(0, i - 1)];
      const next = anchors[Math.min(last, i + 1)];
      return {
        ...anchors[i],
        angle: getAngle(prev, next),
      };
    }
  }

  for (let i = 0; i < last; i += 1) {
    const segStart = stopProgresses[i] + HOLD_WINDOW;
    const segEnd = stopProgresses[i + 1] - HOLD_WINDOW;

    if (progress <= segStart) {
      return {
        ...anchors[i],
        angle: getAngle(anchors[i], anchors[i + 1]),
      };
    }

    if (progress < segEnd) {
      const rawT = (progress - segStart) / Math.max(0.0001, segEnd - segStart);
      const t = smoothstep(clamp(rawT, 0, 1));
      const a = anchors[i];
      const b = anchors[i + 1];

      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        angle: getAngle(a, b),
      };
    }
  }

  return {
    ...anchors[last],
    angle: getAngle(anchors[last - 1], anchors[last]),
  };
}

function getActiveStopIndex(progress, stops) {
  let index = 0;
  for (let i = 0; i < stops.length; i += 1) {
    if (progress >= stops[i]) {
      index = i;
    }
  }
  return index;
}

export default function ScrollPathObject() {
  const objectRef = useRef(null);
  const bubbleRef = useRef(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBubbleVisible, setIsBubbleVisible] = useState(false);

  useEffect(() => {
    if (!objectRef.current || !bubbleRef.current) return;

    let measuredAnchors = [];
    let stopProgresses = GUIDE_STOPS.map(
      (_, idx) => idx / (GUIDE_STOPS.length - 1),
    );
    let labelProgresses = GUIDE_STOPS.map(
      (_, idx) => idx / (GUIDE_STOPS.length - 1),
    );
    let currentProgress = 0;

    const measurePath = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw <= 900;

      measuredAnchors = GUIDE_STOPS.map((stop) => ({
        x: (isMobile ? stop.mobileX : stop.desktopX) * vw,
        y: stop.viewportY * vh,
      }));
    };

    const measureStops = () => {
      const maxScroll = Math.max(1, ScrollTrigger.maxScroll(window));
      stopProgresses = GUIDE_STOPS.map((stop, idx) => {
        const section = document.getElementById(stop.id);

        if (!section) {
          return idx / (GUIDE_STOPS.length - 1);
        }

        const rect = section.getBoundingClientRect();
        const targetScroll =
          window.scrollY +
          rect.top +
          rect.height * stop.sectionFocus -
          window.innerHeight * stop.viewportY;

        return clamp(targetScroll / maxScroll, 0, 1);
      });

      for (let i = 1; i < stopProgresses.length; i += 1) {
        stopProgresses[i] = Math.max(
          stopProgresses[i],
          stopProgresses[i - 1] + 0.012,
        );
      }
      stopProgresses[stopProgresses.length - 1] = Math.min(
        1,
        stopProgresses[stopProgresses.length - 1],
      );

      labelProgresses = GUIDE_STOPS.map((stop, idx) => {
        const section = document.getElementById(stop.id);

        if (!section) {
          return idx / (GUIDE_STOPS.length - 1);
        }

        const rect = section.getBoundingClientRect();
        const entryScroll =
          window.scrollY + rect.top - window.innerHeight * 0.46;
        return clamp(entryScroll / maxScroll, 0, 1);
      });

      for (let i = 1; i < labelProgresses.length; i += 1) {
        labelProgresses[i] = Math.max(
          labelProgresses[i],
          labelProgresses[i - 1] + 0.006,
        );
      }
      labelProgresses[labelProgresses.length - 1] = Math.min(
        1,
        labelProgresses[labelProgresses.length - 1],
      );
    };

    const positionElements = (progress) => {
      if (!measuredAnchors.length) return;

      currentProgress = progress;

      const point = getPointFromAnchors(
        progress,
        measuredAnchors,
        stopProgresses,
      );
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      gsap.set(objectRef.current, {
        x: point.x,
        y: point.y,
        rotate: clamp(point.angle * 0.28, -18, 18),
      });

      const bubbleWidth = Math.min(320, vw - 24);
      const stickLeftSide = point.x > vw * 0.58;
      const bubbleX = stickLeftSide ? point.x - bubbleWidth - 22 : point.x + 54;
      const bubbleY = point.y - 52;

      bubbleRef.current.dataset.side = stickLeftSide ? "left" : "right";

      gsap.set(bubbleRef.current, {
        x: clamp(bubbleX, 12, vw - bubbleWidth - 12),
        y: clamp(bubbleY, 12, vh - 116),
        width: bubbleWidth,
      });
    };

    measurePath();
    measureStops();

    gsap.set(objectRef.current, {
      xPercent: -50,
      yPercent: -50,
      x: measuredAnchors[0].x,
      y: measuredAnchors[0].y,
      rotate: 0,
      transformOrigin: "50% 50%",
    });

    gsap.set(bubbleRef.current, {
      x: 16,
      y: 16,
    });

    const shell = objectRef.current.querySelector(".guide-bot-shell");
    const bubbleInner = bubbleRef.current.querySelector(
      ".scroll-path-bubble-inner",
    );
    const floatBot = shell
      ? gsap.to(shell, {
          y: "+=8",
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        })
      : null;
    const floatBubble = bubbleInner
      ? gsap.to(bubbleInner, {
          y: "+=5",
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        })
      : null;

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "max",
      scrub: 1.1,
      onUpdate: (self) => {
        currentProgress = self.progress;
        positionElements(currentProgress);

        const nextIndex = getActiveStopIndex(
          currentProgress + 0.01,
          labelProgresses,
        );
        if (nextIndex !== activeIndexRef.current) {
          activeIndexRef.current = nextIndex;
          setActiveIndex(nextIndex);
        }
      },
    });

    positionElements(trigger.progress);

    let resizeFrame = null;
    const handleResize = () => {
      if (resizeFrame) {
        cancelAnimationFrame(resizeFrame);
      }

      resizeFrame = requestAnimationFrame(() => {
        measurePath();
        measureStops();
        positionElements(currentProgress);
        ScrollTrigger.refresh();
      });
    };

    const onRefreshInit = () => {
      measurePath();
      measureStops();
      positionElements(currentProgress);
    };

    window.addEventListener("resize", handleResize);
    ScrollTrigger.addEventListener("refreshInit", onRefreshInit);

    return () => {
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
      if (resizeFrame) {
        cancelAnimationFrame(resizeFrame);
      }
      if (floatBot) {
        floatBot.kill();
      }
      if (floatBubble) {
        floatBubble.kill();
      }
      trigger.kill();
    };
  }, []);

  useEffect(() => {
    if (!isBubbleVisible) return;
    if (!bubbleRef.current) return;

    const inner = bubbleRef.current.querySelector(".scroll-path-bubble-inner");
    if (!inner) return;

    gsap.fromTo(
      inner,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.34, ease: "power2.out" },
    );
  }, [activeIndex, isBubbleVisible]);

  const active = GUIDE_STOPS[activeIndex] ?? GUIDE_STOPS[0];

  return (
    <div className="scroll-path-layer">
      <button
        type="button"
        ref={objectRef}
        className="scroll-path-object guide-bot-button"
        onClick={() => setIsBubbleVisible((prev) => !prev)}
        aria-label={isBubbleVisible ? "Hide section note" : "Show section note"}
        aria-expanded={isBubbleVisible}
      >
        <span className="guide-bot-aura" aria-hidden />
        <div className="guide-bot-shell" aria-hidden>
          <span className="guide-bot-antenna" />
          <div className="guide-bot-screen">
            <span className="guide-bot-eye eye-left" />
            <span className="guide-bot-eye eye-right" />
          </div>
          <div className="guide-bot-base" />
        </div>
      </button>

      <div
        ref={bubbleRef}
        className={`scroll-path-bubble${isBubbleVisible ? " is-visible" : ""}`}
        aria-hidden={!isBubbleVisible}
      >
        <div className="scroll-path-bubble-inner">
          <p className="scroll-path-bubble-label">{active.label}</p>
          <p className="scroll-path-bubble-text">{active.message}</p>
        </div>
      </div>
    </div>
  );
}

# Mahatejshvi Portfolio - Scroll-Driven Hero Animation Case Study

This portfolio is built to showcase motion design and frontend animation engineering for recruiter evaluation.

It was developed around the assignment objective: recreate a premium scroll-driven hero experience with smooth motion, clear interaction logic, and production-aware performance.

Primary implementation in this repository uses GSAP + ScrollTrigger for precise scroll control. The motion architecture and sequencing decisions are also aligned with Framer Motion animation principles (staggering, orchestration, transform-first rendering).

## What Recruiters Should Evaluate First

In under 60 seconds, you can validate:

1. Motion quality: intro sequencing, staggered reveals, and smooth scroll-linked transitions.
2. Interaction logic: pinned hero stage, scroll progress mapping, and section-aware transitions.
3. Engineering discipline: transform-first animation strategy, controlled reflows, and cleanup via scoped animation contexts.
4. Communication design: visual hierarchy, typography, and information flow tailored for first-impression impact.

## Assignment Context

### Assignment

Scroll-Driven Hero Section Animation

### Objective

Evaluate frontend animation skills, scroll-based interactions, and smooth UI behavior using modern web technologies.

### Reference

https://paraschaturvedi.github.io/car-scroll-animation

## Requirement Coverage

### 1) Hero Section Layout

- First-screen hero presentation with prominent branded headline.
- High-impact KPI-style chips and supporting micro-content.
- Structured to maximize above-the-fold clarity.

### 2) Initial Load Animation

- Headline uses staggered reveal with opacity + transform motion.
- Supporting content enters in sequenced layers.
- Timing and easing tuned for premium feel, not abrupt transitions.

### 3) Scroll-Based Core Animation

- Hero is pinned and animated by scroll progress.
- Primary visual element responds directly to user scroll.
- Motion is progress-linked, not autoplay, preserving interaction intent.

### 4) Motion and Performance Guidelines

- Animations use transform/opacity-first strategies.
- Scroll work is delegated to optimized GSAP/ScrollTrigger pipelines.
- Avoids heavy per-frame layout thrashing patterns.
- Uses component-scoped setup/cleanup to prevent animation leaks.

## Tech Stack

- Next.js 14
- React 18
- Tailwind CSS
- GSAP 3 + ScrollTrigger

Note: Framer Motion is part of my animation design toolkit. This implementation prioritizes GSAP for fine-grained scroll orchestration in this assignment.

## Key Implementation Highlights

- Hero uses a staged intro timeline (badge, headline, supporting copy, CTA, visual card).
- ScrollTrigger pinning drives cinematic scroll progression in the hero.
- Scroll-linked visual transitions are tuned with scrub and easing to reduce jitter.
- Navigation and section transitions are choreographed to keep reading flow intentional.
- Cross-section guided object movement demonstrates advanced scroll mapping and interpolation strategy.

## Project Structure

```txt
app/
	layout.js
	page.js
components/
	Navbar.js
	HeroSection.js
	ScrollPathObject.js
	SkillsSection.js
	ProjectsSection.js
	WhyHireMeSection.js
	AboutSection.js
	ContactSection.js
```

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for Production

```bash
npm run build
npm run start
```

## Engineering Notes

- Client-side animation code is isolated in interactive components.
- Scroll math and interpolation are separated from presentation for maintainability.
- The codebase is organized by section to support iterative motion tuning.

## Recruiter-Facing Summary

This project demonstrates my ability to translate visual direction into performant frontend motion systems. It combines design sensitivity (timing, rhythm, hierarchy) with implementation rigor (scroll synchronization, easing control, and lifecycle-safe animation setup).

If you are hiring for frontend roles that require polished interactions, animation fluency, and production-ready React architecture, this portfolio reflects that capability directly.

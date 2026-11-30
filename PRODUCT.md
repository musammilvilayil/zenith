# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: business owners and decision-makers in Kerala and across India** (local shops, service businesses, startups, clinics, professionals) who need a business website, an online store, a website redesign or custom software (booking systems, dashboards, portals, internal tools). They usually arrive from a Google search such as "website development company in Kerala/Kollam/Kochi", compare two or three studios, and want to know what it will cost, how long it takes and whether the studio is trustworthy before they enquire.
- **Secondary: computing students (BCA, BTech, MCA)** in Kerala and India who need final-year software project development, documentation and a code walkthrough they can explain at viva. They arrive from searches like "BCA final year project Kerala" and decide quickly on WhatsApp.
- Confirmed: the home page speaks to businesses first; students get a clear, separate path.

## Product Purpose

Zenith Softworks is an independent digital development studio in Kollam, Kerala. It builds business websites, e-commerce stores, custom web software and website redesigns for clients across India, and supports students with academic software projects. Success is a qualified enquiry (form, WhatsApp or email) from a visitor who already understands how Zenith works.

## Positioning

Requirement first, not template first: every project starts with the client's users, workflow and success measure, then a written scope (features, timeline, estimate) is agreed before work begins, followed by visible milestones and a handover the client can understand and run. Small studio, direct contact with the people building the work, remote delivery across India with in-person discussion in Kerala where feasible.

## Operating Context

- Enquiry paths: `/contact/?type=business` and `/contact/?type=student` (form posts to `api/enquiry.js` on Vercel, with a WhatsApp fallback), WhatsApp `+91 94976 65504`, email `info@zenithsoftworks.in`.
- Business decisions are made by comparing quotations, timelines and past work; students decide on deadline, course fit and whether they will understand the code.
- Local SEO matters: city landing pages (Kollam, Kochi, Trivandrum, Calicut), service pages, 18 long-form resource articles, FAQ and BlogPosting structured data, prerendered static HTML per route.

## Capabilities and Constraints

- Services: website development, e-commerce development, custom software development, website redesign; student projects for BCA, BTech, MCA, Python, AI/ML and full-stack web.
- Pricing is custom: quotations follow a requirement discussion. No public price list.
- Stack (existing): React 19, React Router 7, Vite 6, Tailwind CSS v4, static prerendering (`scripts/prerender-routes.mjs`), Vercel hosting with clean URLs and trailing slashes. GSAP and Anime.js are installed.
- Every current URL, title, description, canonical and structured-data block must survive a redesign (`scripts/check-routes.mjs` guards this). Legacy redirects in `vercel.json` stay.
- Hidden/noindex surfaces that still work: `/student-project-ideas/` (500-idea library with filters), `/student-project-ideas/sustainability/`, `/talent/`.

## Brand Commitments

- Name: Zenith Softworks. Voice: plain, direct, honest, no hype; British/Indian English spelling (organisation, optimise).
- Logo (pinned by the user, 2026-11-29): the glowing blue Z with the ZENITH SOFTWORKS lockup, source `.taste-skill/brand/zenith-logo-source.png` (1254px, drawn on black). It is always shown on its own black tile, never on a light ground with the glow cut out. Derived files: `src/assets/brand/zenith-z.webp`, `src/assets/brand/zenith-lockup.webp`, favicons and `public/icon-512.png`.
- Everything else in the visual identity (layout, type, palette, motion) was confirmed open for the redesign.

## Evidence on Hand

- Four projects, confirmed by the user on 2026-11-30 as BCA and BTech final-year projects Zenith developed for students (not paid business-client work; an earlier answer called them client projects): MEGHAM (cloud file management), CareMatrix (hospital intelligence), She Shield (mobile + IoT safety), Projexify (project collaboration). Never present them as business client work. Images in `src/assets/images/work-*.webp` are illustrative renders, not product screenshots.
- Business address: Kadappa, Mynagappally, Kollam, Kerala 690519.
- Long-form content: 18 resource articles (`src/data/insights.js`, `insightsExtra.js`), four location pages (`src/data/locations.js`), FAQs per service.
- Absent, never fabricate: testimonials, client names or logos beyond the four projects, ratings, project counts, years in business, team size, team photos, prices, guarantees of rankings or grades.

## Product Principles

1. Clarity before persuasion: a visitor should understand what Zenith does, how it works and what happens next without reading everything.
2. Scope in writing: every page should make the written-scope, visible-milestones, understandable-handover promise concrete.
3. Honest proof only: show real work and real process; no invented numbers or social proof.
4. Two audiences, two doors: businesses lead; students get a dedicated, equally careful path.
5. Fast and findable: static HTML, small assets, preserved SEO metadata on every route.

## Accessibility & Inclusion

WCAG 2.2 AA: visible focus, 44px targets, reduced-motion support, no text below 12px, readable on low-end Android phones over mobile data (many visitors are on mobile).

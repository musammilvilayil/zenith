import { useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
import { Link } from "react-router";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  FileText,
  Layers,
  Rocket,
  X,
} from "lucide-react";
import zMark from "@/assets/brand/zenith-z.webp";
import PageHead from "@/components/layout/PageHead";
import Faq from "@/components/ui/Faq";
import {
  ConcentricArcs,
  ScrollManifesto,
  SpotlightCard,
  VaultButton,
  WhyVaultShowcase,
  ZenithPixelCluster,
} from "@/components/ui/VaultPrimitives";
import { HOME_FAQ } from "@/data/homeFaq";
import studioWebsitesImg from "@/assets/images/studio-websites.webp";
import studioEcommerceImg from "@/assets/images/studio-ecommerce.webp";
import studioSoftwareImg from "@/assets/images/studio-software.webp";
import studioRedesignImg from "@/assets/images/studio-redesign.webp";
import studioStudentsImg from "@/assets/images/studio-students.webp";
import heroArchImg from "@/assets/images/hero-architecture.webp";

const STACK_LOGOS = [
  "React",
  "Next.js",
  "Vite",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "GSAP",
  "Tailwind CSS",
  "Vercel",
];

const RISK_FIX_ROWS = [
  {
    risk: "Template Bloat",
    detail: "Hand-engineered architecture shaped around your exact workflow.",
    fix: "Custom Scope",
  },
  {
    risk: "Slow Page Loads",
    detail: "Static prerendering, WebP pipelines, and lean JS bundles.",
    fix: "Sub-Second Speed",
  },
  {
    risk: "Scope Drift",
    detail: "Every deliverable, milestone, and timeline agreed in writing upfront.",
    fix: "Written Spec",
  },
  {
    risk: "Invisible on Search",
    detail: "Semantic HTML, canonicals, JSON-LD schema, and clean URLs.",
    fix: "Technical SEO",
  },
  {
    risk: "Broken Mobile UX",
    detail: "Touch-first responsive layouts verified cleanly on real viewports.",
    fix: "Mobile Precision",
  },
  {
    risk: "Agency Middlemen",
    detail: "Talk directly with the engineers designing and shipping your code.",
    fix: "Direct Access",
  },
  {
    risk: "Black-Box Handover",
    detail: "Readable repositories, agreed docs, and walkthroughs at launch.",
    fix: "Full Ownership",
  },
];

const PILLAR_CARDS = [
  {
    num: "01",
    title: "Discover & diagnose",
    desc: "We study your business goals, users, constraints and existing workflows before recommending layouts or tools.",
    Icon: Compass,
  },
  {
    num: "02",
    title: "Written scope first",
    desc: "Every feature, milestone, and technical boundary is documented clearly in writing before a single line of code is written.",
    Icon: FileText,
  },
  {
    num: "03",
    title: "Editorial UI architecture",
    desc: "Restrained typography, disciplined spacing, and responsive layouts built to reinforce clarity rather than decorate noise.",
    Icon: Layers,
  },
  {
    num: "04",
    title: "Inspectable engineering",
    desc: "Modular frontend, APIs, and database design reviewed at live staging milestones so nothing surprises you at launch.",
    Icon: Code2,
  },
  {
    num: "05",
    title: "Launch & clean handover",
    desc: "Technical SEO checks, performance passes, live deployment, and a practical walkthrough so your team owns what ships.",
    Icon: Rocket,
  },
];

const EXPLORE_TABS = [
  { id: "all", label: "Featured" },
  { id: "websites", label: "Websites" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "software", label: "Software" },
  { id: "students", label: "Students" },
];

const EXPLORE_CARDS = {
  all: [
    {
      title: "Business Websites",
      desc: "Fast, editorial company sites and landing pages engineered for qualified enquiries and search clarity.",
      href: "/business/website-development/",
      image: studioWebsitesImg,
      alt: "Minimalist studio workstation displaying clean web interface code",
    },
    {
      title: "E-commerce Systems",
      desc: "Structured product catalogues, responsive checkout flows, payment integrations, and order dashboards.",
      href: "/business/ecommerce-development/",
      image: studioEcommerceImg,
      alt: "Minimal monochrome product presentation representing e-commerce design",
    },
    {
      title: "Custom Web Software",
      desc: "Internal dashboards, booking platforms, client portals, and workflow tools built around real operations.",
      href: "/business/custom-software-development/",
      image: studioSoftwareImg,
      alt: "Dark 3D geometric cube network representing modular software architecture",
    },
    {
      title: "Website Redesigns",
      desc: "Structural UX overhauls, mobile responsiveness, Core Web Vitals speed, and safe 301 SEO migrations.",
      href: "/business/website-redesign/",
      image: studioRedesignImg,
      alt: "Dramatic obsidian glass towers representing architectural redesign precision",
    },
  ],
  websites: [
    {
      title: "Corporate & Brand Sites",
      desc: "Editorial positioning, responsive grids, and direct WhatsApp & form lead capture built from scratch.",
      href: "/business/website-development/",
      image: studioWebsitesImg,
      alt: "Studio frontend workstation",
    },
    {
      title: "Technical SEO Foundations",
      desc: "Static prerendering, canonical URLs, JSON-LD schema, XML sitemaps, and optimized WebP assets.",
      href: "/business/website-development/",
      image: studioRedesignImg,
      alt: "Architectural glass precision",
    },
    {
      title: "High-Speed Redesigns",
      desc: "Replace slow legacy templates with a crisp modern frontend while preserving search rankings.",
      href: "/business/website-redesign/",
      image: heroArchImg,
      alt: "Obsidian and cobalt architectural glass form",
    },
    {
      title: "Shipped Live Portfolio",
      desc: "Inspect 5 live production websites and 4 product engineering case studies in our interactive explorer.",
      href: "/projects/",
      image: studioSoftwareImg,
      alt: "Modular digital network geometry",
    },
  ],
  ecommerce: [
    {
      title: "Product Catalogue UX",
      desc: "Clean category browsing, variant filtering, and fast mobile product pages built for shoppers.",
      href: "/business/ecommerce-development/",
      image: studioEcommerceImg,
      alt: "Minimalist monochrome product showcase",
    },
    {
      title: "Checkout & Payments",
      desc: "Reliable cart logic, payment gateway integration, and clear order confirmation workflows.",
      href: "/business/ecommerce-development/",
      image: heroArchImg,
      alt: "Precision cobalt and obsidian glass sculpture",
    },
    {
      title: "Order & Inventory Admin",
      desc: "Manage products, stock states, and incoming customer orders through a clean tailored admin panel.",
      href: "/business/custom-software-development/",
      image: studioSoftwareImg,
      alt: "Connected software nodes",
    },
    {
      title: "Retail Brand Presence",
      desc: "Explore shipped retail and direct-to-consumer websites inside our interactive portfolio.",
      href: "/projects/",
      image: studioWebsitesImg,
      alt: "Web engineering studio desk",
    },
  ],
  software: [
    {
      title: "MEGHAM Cloud Vault",
      desc: "Unified cloud file workspace with structured vaults, role-based access control, and audit clarity.",
      href: "/projects/megham/",
      image: studioSoftwareImg,
      alt: "Modular cloud architecture nodes",
    },
    {
      title: "CareMatrix Intelligence",
      desc: "Hospital operations intelligence and forecasting workspace built for clinical & admin teams.",
      href: "/projects/carematrix/",
      image: heroArchImg,
      alt: "Structured cobalt glass system",
    },
    {
      title: "She Shield IoT Safety",
      desc: "Connected wearable trigger and mobile coordination workflow for rapid trusted-contact alerts.",
      href: "/projects/she-shield/",
      image: studioStudentsImg,
      alt: "Dark developer engineering environment",
    },
    {
      title: "Projexify Collaboration",
      desc: "Focused team planning, milestone ownership, and delivery visibility without enterprise clutter.",
      href: "/projects/projexify/",
      image: studioRedesignImg,
      alt: "Precision architectural structure",
    },
  ],
  students: [
    {
      title: "BCA Final-Year Projects",
      desc: "Python, full-stack web, and database applications matched cleanly to syllabus and submission timelines.",
      href: "/student-projects/bca-project-development/",
      image: studioStudentsImg,
      alt: "Dark coding editor setup",
    },
    {
      title: "BTech Software & IoT",
      desc: "Feasibility-checked full-stack, AI/ML, and connected hardware/IoT systems built for live demos.",
      href: "/student-projects/btech-project-development/",
      image: studioSoftwareImg,
      alt: "Connected hardware and software network",
    },
    {
      title: "MCA System Architecture",
      desc: "Advanced web applications, REST APIs, database design, and walkthroughs for confident viva defence.",
      href: "/student-projects/mca-project-development/",
      image: studioWebsitesImg,
      alt: "Full-stack development workstation",
    },
    {
      title: "500 Project Ideas Library",
      desc: "Searchable directory of practical software, AI/ML, web, and IoT project topics by course and domain.",
      href: "/student-project-ideas/",
      image: heroArchImg,
      alt: "Abstract cobalt and obsidian geometry",
    },
  ],
};

const TRACK_MODES = {
  business: {
    left: {
      name: "Websites & E-commerce",
      subtitle: "For growing brands, startups & service teams",
      badge: "Written Quotation",
      focus: "Scoped to your exact site & store goals",
      features: [
        "Responsive editorial websites & landing systems",
        "Online stores with catalogues, cart & checkout",
        "Technical SEO, canonicals & static prerendering",
        "Direct WhatsApp & server-validated enquiry APIs",
        "Clean Git repository handover & launch checks",
      ],
      ctaLabel: "Discuss a Website",
      ctaHref: "/contact/?type=business&service=Business%20website",
    },
    right: {
      name: "Custom Software & Systems",
      subtitle: "For teams building tailored digital products",
      tag: "Full-Stack Engineering",
      badge: "Tailored Architecture",
      focus: "Engineered around your actual workflow",
      features: [
        "Custom dashboards, booking apps & client portals",
        "Role-based access control & relational databases",
        "REST APIs & third-party service integrations",
        "Staging demos at every visible milestone",
        "Maintainable, documented codebase you own",
        "Optional post-launch maintenance & iteration",
      ],
      ctaLabel: "Start a Software Project",
      ctaHref: "/contact/?type=business&service=Custom%20software%20development",
      note: "Every commercial engagement starts with a clear written scope.",
    },
  },
  academic: {
    left: {
      name: "Software Projects",
      subtitle: "For BCA, BTech & MCA computing students",
      badge: "Syllabus-Matched",
      focus: "Feasibility checked before scope sign-off",
      features: [
        "Python, React, Node.js, SQL & AI/ML applications",
        "Clean modular code structured for review",
        "Agreed synopsis & report documentation support",
        "Step-by-step architecture & code walkthrough",
        "Viva defence preparation & live demo setup",
      ],
      ctaLabel: "Discuss Software Track",
      ctaHref: "/contact/?type=student",
    },
    right: {
      name: "Hardware, IoT & AI Systems",
      subtitle: "For interdisciplinary BTech & engineering teams",
      tag: "Dedicated Academic Track",
      badge: "End-to-End Prototype",
      focus: "Hardware sensors paired with live software",
      features: [
        "Microcontroller & sensor hardware integration",
        "Companion real-time web or mobile dashboards",
        "Dataset validation & practical ML model workflows",
        "Testing milestones ahead of college reviews",
        "Complete technical explanation for every member",
        "Browse 500 vetted topic ideas before deciding",
      ],
      ctaLabel: "Student Project Enquiry",
      ctaHref: "/contact/?type=student",
      note: "Separate academic desk — never mixed with commercial business queues.",
    },
  },
};

export default function HomePage() {
  const [exploreTab, setExploreTab] = useState("all");
  const [trackMode, setTrackMode] = useState("business");
  const [dotBurstCount, setDotBurstCount] = useState(0);
  const [pillStyle, setPillStyle] = useState({ left: 5, width: 102 });
  const [trackPillStyle, setTrackPillStyle] = useState({ left: 4, width: 96 });
  const [processProgress, setProcessProgress] = useState(0);
  const [exploreSlideIdx, setExploreSlideIdx] = useState(0);
  const heroRef = useRef(null);
  const dotRef = useRef(null);
  const tabListRef = useRef(null);
  const exploreGridRef = useRef(null);
  const trackToggleRef = useRef(null);
  const tracksGridRef = useRef(null);
  const pillarSectionRef = useRef(null);
  const pillarTrackRef = useRef(null);

  // Measure sliding white tab pill in #explore + crisp Anime.js card cascade
  useEffect(() => {
    const syncPill = () => {
      const list = tabListRef.current;
      if (!list) return;
      const activeBtn = list.querySelector('[aria-selected="true"]');
      if (activeBtn) {
        setPillStyle({
          left: activeBtn.offsetLeft,
          width: activeBtn.offsetWidth,
        });
      }
    };

    syncPill();
    window.addEventListener("resize", syncPill, { passive: true });

    const grid = exploreGridRef.current;
    if (grid) {
      grid.scrollTo({ left: 0, behavior: "instant" });
      setExploreSlideIdx(0);
    }

    if (
      grid &&
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      import("animejs").then(({ animate, stagger }) => {
        const cards = grid.querySelectorAll(".v-explore-card");
        if (cards.length) {
          animate(cards, {
            translateY: [18, 0],
            opacity: [0, 1],
            duration: 520,
            delay: stagger(65),
            ease: "outExpo",
          });
        }
      });
    }

    return () => window.removeEventListener("resize", syncPill);
  }, [exploreTab]);

  // Mobile vertical scroll-filling spine progress for #process (< 1024px)
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const section = pillarSectionRef.current;
    if (!section) return undefined;

    let rafId = 0;
    const updateMobileSpine = () => {
      rafId = 0;
      if (window.innerWidth >= 1024) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const total = Math.max(1, rect.height - vh * 0.45);
      const progressed = Math.min(1, Math.max(0, (vh * 0.55 - rect.top) / total));
      setProcessProgress(progressed);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateMobileSpine);
    };

    updateMobileSpine();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Measure sliding active pill in #tracks + smooth card refresh
  useEffect(() => {
    const group = trackToggleRef.current;
    if (group) {
      const activeBtn = group.querySelector('[aria-checked="true"]');
      if (activeBtn) {
        setTrackPillStyle({
          left: activeBtn.offsetLeft,
          width: activeBtn.offsetWidth,
        });
      }
    }

    const grid = tracksGridRef.current;
    if (
      grid &&
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      import("animejs").then(({ animate, stagger }) => {
        const tiers = grid.querySelectorAll(".v-tier__list li");
        if (tiers.length) {
          animate(tiers, {
            translateX: [-10, 0],
            opacity: [0.25, 1],
            duration: 420,
            delay: stagger(28),
            ease: "outExpo",
          });
        }
      });
    }
  }, [trackMode]);

  // Subtle pointer-reactive parallax on Hero concentric arcs + dot-grid aura
  const handleHeroMove = (e) => {
    const el = heroRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const nx = px / rect.width - 0.5;
    const ny = py / rect.height - 0.5;
    el.style.setProperty("--hx", `${px.toFixed(1)}px`);
    el.style.setProperty("--hy", `${py.toFixed(1)}px`);
    el.style.setProperty("--arc-x", `${(nx * -30).toFixed(1)}px`);
    el.style.setProperty("--arc-y", `${(ny * -20).toFixed(1)}px`);
  };

  // Interactive Zenith pixel-burst easter egg on clicking the glowing period!
  const triggerPixelBurst = () => {
    setDotBurstCount((c) => c + 1);
    const host = dotRef.current;
    if (!host || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    import("animejs").then(({ animate }) => {
      const particles = [...host.querySelectorAll(".v-burst-px")];
      particles.forEach((px, idx) => {
        const angle = (idx / particles.length) * Math.PI * 2 + 0.3;
        const dist = 34 + (idx % 3) * 18;
        animate(px, {
          translateX: [0, Math.cos(angle) * dist],
          translateY: [0, Math.sin(angle) * dist],
          scale: [0.3, 1.15, 0],
          opacity: [1, 1, 0],
          rotate: [0, (idx % 2 ? 1 : -1) * 90],
          duration: 680,
          ease: "outExpo",
        });
      });
    });
  };

  // GSAP horizontal scroll-scrubbed pillar track on desktop (exact vault.hyperiux.com #uikit-section)
  // Uses useIsomorphicLayoutEffect so ScrollTrigger pin-spacer cleanup runs synchronously before React unmounts DOM nodes.
  useIsomorphicLayoutEffect(() => {
    const section = pillarSectionRef.current;
    const track = pillarTrackRef.current;
    if (!section || !track || typeof window === "undefined") return undefined;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.innerWidth < 1024
    ) {
      return undefined;
    }

    let cancelled = false;
    let ctx;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          const getDistance = () =>
            Math.max(0, track.scrollWidth - section.clientWidth + 96);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${Math.max(900, getDistance() * 1.15)}`,
              scrub: 0.75,
              pin: true,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => setProcessProgress(self.progress),
            },
          });
        }, section);
      }
    );

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const currentExploreCards = EXPLORE_CARDS[exploreTab] || EXPLORE_CARDS.all;
  const activeTracks = TRACK_MODES[trackMode];
  const activeStageIndex = Math.min(4, Math.floor(processProgress * 4.99));

  const handleExploreScroll = () => {
    const grid = exploreGridRef.current;
    if (!grid || typeof window === "undefined" || window.innerWidth >= 820) return;
    const slides = grid.querySelectorAll(".v-explore-card");
    if (!slides.length) return;
    const stepW = slides[0].offsetWidth || 1;
    const idx = Math.min(
      slides.length - 1,
      Math.max(0, Math.round(grid.scrollLeft / stepW))
    );
    setExploreSlideIdx((prev) => (prev === idx ? prev : idx));
  };

  const stepExploreSlide = (delta) => {
    const grid = exploreGridRef.current;
    if (!grid) return;
    const slides = grid.querySelectorAll(".v-explore-card");
    if (!slides.length) return;
    const nextIdx = Math.min(
      slides.length - 1,
      Math.max(0, exploreSlideIdx + delta)
    );
    const target = slides[nextIdx];
    if (target) {
      grid.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
      setExploreSlideIdx(nextIdx);
    }
  };

  return (
    <>
      <PageHead />

      {/* 01 — HERO: Exact vault.hyperiux.com Full-Viewport Dark Dot-Matrix + Zenith Identity */}
      <section
        ref={heroRef}
        className="v-hero"
        id="hero"
        aria-labelledby="home-hero-title"
        onPointerMove={handleHeroMove}
      >
        <div className="v-hero__aura" aria-hidden="true" />
        <div className="v-hero__bg" aria-hidden="true">
          <ConcentricArcs variant="hero" />
        </div>

        <div className="v-container v-hero__content">
          <div className="v-hero__row">
            <div className="v-hero__left">
              <div className="v-hero__sig" data-hero-fade>
                <img
                  src={zMark}
                  alt=""
                  width="22"
                  height="22"
                  loading="eager"
                  decoding="sync"
                />
                <span>ZENITH SOFTWORKS · INDEPENDENT TECHNOLOGY STUDIO</span>
                <ZenithPixelCluster />
              </div>
              <h1 id="home-hero-title" className="v-display">
                <span className="v-line-mask">
                  <span data-hero-line>Ideas Into Digital</span>
                </span>
                <span className="v-line-mask">
                  <span data-hero-line>Products Built</span>
                </span>
                <span className="v-line-mask">
                  <span data-hero-line>
                    With <span className="v-grad-text">Purpose</span>
                    <button
                      ref={dotRef}
                      type="button"
                      className="v-hero__dot-btn"
                      aria-label="Trigger Zenith pixel spark"
                      title={
                        dotBurstCount
                          ? `Zenith craft spark ×${dotBurstCount}`
                          : "Click for a Zenith spark"
                      }
                      onClick={triggerPixelBurst}
                    >
                      .
                      <span className="v-burst-layer" aria-hidden="true">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <i className="v-burst-px" key={i} />
                        ))}
                      </span>
                    </button>
                  </span>
                </span>
              </h1>
            </div>

            <div className="v-hero__right" data-hero-fade>
              <p className="v-hero__lede">
                Zenith Softworks designs and engineers websites, e-commerce
                platforms, and custom web software for teams that care about
                speed, clarity, and source code they truly own.
              </p>
              <div className="v-hero__actions">
                <VaultButton to="/projects/" variant="dark">
                  Explore Portfolio
                </VaultButton>
                <VaultButton to="/contact/?type=business" variant="primary">
                  Start a Project
                </VaultButton>
              </div>
            </div>
          </div>

          {/* Tech Trust Marquee Strip (vault.hyperiux.com hero base) */}
          <div className="v-hero__marquee-wrap">
            <p className="v-hero__marquee-label">
              Engineered on the modern stack your product can scale on
            </p>
            <div className="v-marquee" aria-hidden="true">
              <div className="v-marquee__track">
                {[...STACK_LOGOS, ...STACK_LOGOS].map((tech, i) => (
                  <span className="v-marquee__item" key={`${tech}-${i}`}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — WHY ZENITH: Light #f4f4f4 Sticky Split Interactive Showcase */}
      <WhyVaultShowcase />

      {/* 03 — CENTERED SCROLL-ILLUMINATED EDITORIAL MANIFESTO */}
      <ScrollManifesto text="Websites, e-commerce platforms, custom business software, and guided academic systems — scoped in writing before a single line of code is written. No bloated templates. No agency middlemen. It is clean, inspectable software your team genuinely owns." />

      {/* 04 — RISKS VS. WHAT ZENITH FIXES (7 Glassmorphic Tension Rows) */}
      <section
        className="v-section v-section--dark v-risks"
        id="standards"
        aria-labelledby="standards-title"
      >
        <div className="v-container">
          <div className="v-center-head">
            <h2 id="standards-title" className="v-h1" data-reveal="heading">
              Great Software Is <span className="v-grad-text">Harder</span> Than
              It Looks
            </h2>
            <p className="v-body-lg">
              Anyone can assemble a template. What breaks in production is
              everything around it — speed, mobile structure, search hygiene,
              and maintainability. Zenith engineers those standards by default.
            </p>
          </div>

          <div
            className="v-risks__table"
            role="list"
            aria-label="Common web software risks and how Zenith prevents them"
          >
            <div className="v-risks__cols" aria-hidden="true">
              <span>The Risks</span>
              <span>What Zenith Fixes</span>
            </div>

            {RISK_FIX_ROWS.map((row) => (
              <div className="v-risk-row" role="listitem" key={row.risk}>
                <div className="v-risk-row__left">
                  <span className="v-risk-row__name">{row.risk}</span>
                  <span className="v-risk-badge v-risk-badge--bad" aria-hidden="true">
                    <X size={14} strokeWidth={2.4} />
                  </span>
                </div>
                <p className="v-risk-row__mono">{row.detail}</p>
                <div className="v-risk-row__right">
                  <span className="v-risk-row__name">{row.fix}</span>
                  <span className="v-risk-badge v-risk-badge--ok" aria-hidden="true">
                    <Check size={14} strokeWidth={2.4} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — PINNED HORIZONTAL PROCESS TRACK (5 Staggered Cards with Electric-Blue Top Bars) */}
      <div className="v-pillars-shell">
        <section
          ref={pillarSectionRef}
          className="v-section v-section--dark v-pillars"
          id="process"
          aria-labelledby="process-title"
        >
        <div className="v-pillars__viewport">
          <div className="v-container v-pillars__head">
            <div className="v-pillars__head-top">
              <div>
                <span className="v-eyebrow">
                  <i aria-hidden="true" /> How Zenith Builds
                </span>
                <h2 id="process-title" className="v-h2" style={{ marginTop: 10 }}>
                  Five disciplined stages from discovery to handover.
                </h2>
              </div>

              <div className="v-pillars__prog" aria-hidden="true">
                <span className="v-pillars__prog-num">
                  0{Math.min(5, Math.floor(processProgress * 4.99) + 1)}
                </span>
                <div className="v-pillars__prog-bar">
                  <i style={{ width: `${Math.max(20, processProgress * 100)}%` }} />
                </div>
                <span className="v-pillars__prog-total">05</span>
              </div>
            </div>
          </div>

          <div ref={pillarTrackRef} className="v-pillars__track">
            <span className="v-pillars__spine" aria-hidden="true">
              <i
                style={{
                  transform: `scaleY(${Math.max(0.08, processProgress)})`,
                }}
              />
            </span>
            {PILLAR_CARDS.map((card, idx) => {
              const Icon = card.Icon;
              const isReached = idx <= activeStageIndex;
              return (
                <SpotlightCard
                  as="article"
                  tilt
                  className={`v-pillar-card v-pillar-card--s${idx}${isReached ? " is-reached" : ""}`}
                  key={card.num}
                >
                  <div className="v-pillar-card__bar" aria-hidden="true" />
                  <div className="v-pillar-card__top">
                    <div className="v-pillar-card__icon-row">
                      <span className="v-pillar-card__icon" aria-hidden="true">
                        <Icon size={34} strokeWidth={1.5} />
                      </span>
                      <span className="v-pillar-card__num">{card.num}</span>
                    </div>
                    <h3 className="v-pillar-card__title">{card.title}</h3>
                  </div>
                  <p className="v-pillar-card__desc">{card.desc}</p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
        </section>
      </div>

      {/* 06 — INTERACTIVE CAPABILITIES & WORK EXPLORER (2x2 Horizontal Split Dark Grid) */}
      <section
        className="v-section v-section--dark v-explore"
        id="explore"
        aria-labelledby="explore-title"
      >
        <div className="v-container">
          <div className="v-center-head">
            <h2 id="explore-title" className="v-h1" data-reveal="heading">
              Explore Capabilities &amp;{" "}
              <span className="v-grad-text">Digital Systems.</span>
            </h2>
            <p className="v-body-lg">
              Focused websites, online commerce, custom business tools, and a
              separate academic project track — engineered down to the details.
            </p>
          </div>

          {/* Glass Tablist Switcher with Animated Sliding White Pill */}
          <div className="v-explore__tabs-wrap">
            <div
              ref={tabListRef}
              className="v-explore__tabs"
              role="tablist"
              aria-label="Filter capabilities by track"
            >
              <span
                className="v-explore__pill"
                aria-hidden="true"
                style={{
                  transform: `translateX(${pillStyle.left - 5}px)`,
                  width: `${pillStyle.width}px`,
                }}
              />
              {EXPLORE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={exploreTab === tab.id}
                  className={`v-explore__tab${exploreTab === tab.id ? " is-active" : ""}`}
                  onClick={() => setExploreTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2x2 Desktop Split Grid · Edge-to-Edge Swipe Editorial Filmstrip on Mobile */}
          <div
            ref={exploreGridRef}
            className="v-explore__grid"
            onScroll={handleExploreScroll}
          >
            {currentExploreCards.map((item, idx) => (
              <SpotlightCard
                as="article"
                tilt
                className="v-explore-card"
                key={`${exploreTab}-${item.title}`}
                data-cursor="EXPLORE"
              >
                <div className="v-explore-card__media">
                  <span className="v-explore-card__idx" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <img
                    src={item.image}
                    alt={item.alt}
                    width="1200"
                    height="800"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="v-explore-card__body">
                  <div>
                    <h3 className="v-h3">{item.title}</h3>
                    <p className="v-explore-card__desc">{item.desc}</p>
                  </div>
                  <Link to={item.href} className="v-underline-link">
                    Explore
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Mobile-Only Editorial Filmstrip Progress + Stepper HUD */}
          <div className="v-explore__mob-hud" aria-label="Slide controls">
            <span className="v-explore__mob-count">
              0{exploreSlideIdx + 1} / 0{currentExploreCards.length}
            </span>
            <div className="v-explore__mob-bar" aria-hidden="true">
              <i
                style={{
                  width: `${((exploreSlideIdx + 1) / currentExploreCards.length) * 100}%`,
                }}
              />
            </div>
            <div className="v-explore__mob-arrows">
              <button
                type="button"
                aria-label="Previous capability slide"
                disabled={exploreSlideIdx === 0}
                onClick={() => stepExploreSlide(-1)}
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next capability slide"
                disabled={exploreSlideIdx >= currentExploreCards.length - 1}
                onClick={() => stepExploreSlide(1)}
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="v-explore__foot">
            <VaultButton to="/projects/" variant="primary">
              Open Interactive Portfolio (9 Projects)
            </VaultButton>
          </div>
        </div>
      </section>

      {/* 07 — ENGAGEMENT TRACKS: Light #f4f4f4 2-Column White vs #111 Contrast (Zero Prices) */}
      <section
        className="v-section v-section--light v-tracks"
        id="tracks"
        aria-labelledby="tracks-title"
      >
        <div className="v-container">
          <div className="v-tracks__head">
            <h2 id="tracks-title" className="v-h1" data-reveal="heading">
              Focused Tracks.
              <br />
              <span className="v-grad-text">Written Scope.</span>
            </h2>

            <div
              ref={trackToggleRef}
              className="v-track-toggle"
              role="radiogroup"
              aria-label="Select engagement track"
            >
              <span
                className="v-track-toggle__pill"
                aria-hidden="true"
                style={{
                  transform: `translateX(${trackPillStyle.left - 4}px)`,
                  width: `${trackPillStyle.width}px`,
                }}
              />
              <button
                type="button"
                role="radio"
                aria-checked={trackMode === "business"}
                className={trackMode === "business" ? "is-active" : ""}
                onClick={() => setTrackMode("business")}
              >
                Business
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={trackMode === "academic"}
                className={trackMode === "academic" ? "is-active" : ""}
                onClick={() => setTrackMode("academic")}
              >
                Academic{" "}
                <span className="v-track-toggle__tag">BCA · BTech · MCA</span>
              </button>
            </div>
          </div>

          <div ref={tracksGridRef} className="v-tracks__grid" data-reveal="stagger">
            {/* Left Crisp White Card */}
            <SpotlightCard as="article" className="v-tier v-tier--light">
              <div className="v-tier__top">
                <h3>{activeTracks.left.name}</h3>
                <p className="v-tier__sub">{activeTracks.left.subtitle}</p>
                <div className="v-tier__scope">
                  <strong>{activeTracks.left.badge}</strong>
                  <span>{activeTracks.left.focus}</span>
                </div>
              </div>

              <ul className="v-tier__list">
                {activeTracks.left.features.map((feat) => (
                  <li key={feat}>
                    <span className="v-check-sq" aria-hidden="true">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="v-tier__foot">
                <VaultButton
                  to={activeTracks.left.ctaHref}
                  variant="light-outline"
                >
                  {activeTracks.left.ctaLabel}
                </VaultButton>
              </div>
            </SpotlightCard>

            {/* Right High-Contrast Dark #111 Card */}
            <SpotlightCard as="article" className="v-tier v-tier--dark">
              <span className="v-tier__corner-tag">
                {activeTracks.right.tag}
              </span>
              <div className="v-tier__top">
                <h3>{activeTracks.right.name}</h3>
                <p className="v-tier__sub">{activeTracks.right.subtitle}</p>
                <div className="v-tier__scope">
                  <strong>{activeTracks.right.badge}</strong>
                  <span>{activeTracks.right.focus}</span>
                </div>
              </div>

              <ul className="v-tier__list">
                {activeTracks.right.features.map((feat) => (
                  <li key={feat}>
                    <span className="v-check-sq" aria-hidden="true">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="v-tier__foot">
                <VaultButton to={activeTracks.right.ctaHref} variant="primary">
                  {activeTracks.right.ctaLabel}
                </VaultButton>
                <p className="v-tier__note">{activeTracks.right.note}</p>
              </div>
            </SpotlightCard>
          </div>

          {/* 4-Item Inline Electric-Blue Trust Strip */}
          <ul className="v-trust-strip" aria-label="Studio guarantees">
            {[
              "Written scope before development",
              "Direct access to engineers",
              "Clean source code ownership",
              "Remote-first milestone delivery",
            ].map((item) => (
              <li key={item}>
                <span className="v-check-sq" aria-hidden="true">
                  <Check size={11} strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 08 — FAQ ACCORDION: Light #f4f4f4 Centered Hairline Accordion */}
      <section
        className="v-section v-section--light v-faq-sec"
        id="faq"
        aria-labelledby="faq-title"
      >
        <div className="v-container v-faq-sec__inner">
          <h2 id="faq-title" className="v-h1 v-faq-sec__title">
            Questions, <span className="v-accent-text">Answered.</span>
          </h2>

          <Faq items={HOME_FAQ} defaultOpenFirst />

          <div className="v-faq-sec__foot">
            <Link to="/resources/" className="v-underline-link v-underline-link--dark">
              Read technical guides &amp; insights
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

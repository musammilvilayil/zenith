import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Heart,
  Layers,
  Monitor,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Faq from "@/components/ui/Faq";
import {
  VaultButton,
  ZenithPixelCluster,
} from "@/components/ui/VaultPrimitives";
import { LIVE_WEBSITE_WORK } from "@/data/liveWebsiteWork";
import { CASE_STUDIES } from "@/data/work";

const WEBSITE_DOMAIN_MAP = {
  "mama-coco": "Brand & Retail",
  poonkavanam: "Garden & Services",
  "aishwariyam-jewellery": "Brand & Retail",
  "vilayil-gardens": "Garden & Services",
  growxpace: "Company",
};

const CASE_DOMAIN_MAP = {
  megham: "Cloud & SaaS",
  carematrix: "Healthcare & AI",
  "she-shield": "Mobile & IoT",
  projexify: "Cloud & SaaS",
};

const ALL_PROJECTS = [
  ...LIVE_WEBSITE_WORK.map((site, idx) => ({
    id: `web-${site.slug}`,
    slug: site.slug,
    order: String(idx + 1).padStart(2, "0"),
    kind: "website",
    kindLabel: "Live Website",
    domain: WEBSITE_DOMAIN_MAP[site.slug] || "Website",
    title: site.name,
    category: site.category,
    credit: site.credit,
    summary: site.description,
    problem: site.problem,
    solution: site.solution,
    stack: site.stack,
    image: site.image,
    imageAlt: site.imageAlt,
    imageWidth: 1280,
    imageHeight: 800,
    liveUrl: site.liveUrl,
    repositoryUrl: site.repositoryUrl || null,
    caseStudyUrl: null,
    enquiryHref: `/contact/?type=business&service=${encodeURIComponent("Business website")}`,
  })),
  ...CASE_STUDIES.map((cs, idx) => ({
    id: `cs-${cs.slug}`,
    slug: cs.slug,
    order: String(LIVE_WEBSITE_WORK.length + idx + 1).padStart(2, "0"),
    kind: "software",
    kindLabel: "Product System",
    domain: CASE_DOMAIN_MAP[cs.slug] || "Software",
    title: cs.title,
    category: cs.category,
    credit: cs.scope,
    summary: cs.summary,
    problem: cs.problem,
    solution: cs.solution,
    stack: cs.stack,
    image: cs.image,
    imageAlt: cs.imageAlt,
    imageWidth: 1376,
    imageHeight: 768,
    liveUrl: null,
    repositoryUrl: null,
    caseStudyUrl: `/projects/${cs.slug}/`,
    enquiryHref: `/contact/?type=business&service=${encodeURIComponent("Custom software development")}`,
  })),
];

const CATEGORIES = [
  "All",
  ...Array.from(new Set(ALL_PROJECTS.map((item) => item.domain))),
];

const TYPE_FILTERS = [
  { id: "all", label: "All Works" },
  { id: "website", label: "Live Websites Only" },
  { id: "software", label: "Product Systems Only" },
];

const PORTFOLIO_FAQ = [
  [
    "Are the portfolio websites live in production?",
    "Yes. Every item marked Live Website links straight to its real deployed site — click any screenshot card or Open Live button to test it yourself, and inspect the public GitHub repo where available.",
  ],
  [
    "What is the difference between Live Websites and Product Systems?",
    "Live Websites are shipped production brand and business websites you can visit immediately. Product Systems are deeper custom software architectures (cloud storage, hospital intelligence, IoT safety, and team collaboration) documented as detailed case studies.",
  ],
  [
    "Can Zenith build a tailored site or software product similar to these?",
    "Yes. We never resell a client's site as a template — every engagement starts from a written scope shaped around your brand, content, workflows, and technical goals.",
  ],
  [
    "Do we receive full ownership of the codebase on launch?",
    "Yes. Clean source code, deployment setup, and practical walkthrough documentation are handed over cleanly on completion.",
  ],
];

/**
 * Exact vault.hyperiux.com/templates–architected Portfolio Showcase:
 * 1. Dark Split Hero + Corridor/Grid switcher + Category Pills + Filter Popover
 * 2. Interactive 3D Perspective Corridor Hallway (walk via scroll or arrow controls,
 *    hover frames, click to open live site or inspect in slide-over drawer)
 * 3. Light #f4f4f4 "All Works." 2-Column Crisp White Card Grid with 3D translateZ
 *    push on hover, top-right badge, bottom-left dark glass tech pills, and
 *    bottom-right 3-button staggered slide-up hover action cluster
 * 4. Right-Side Dark Slide-Over Quick-Preview Drawer (<dialog>) with Desktop/Mobile
 *    toggle, full Challenge & Solution specs, Bookmarking & More Works strip
 * 5. "One Studio. Full Ownership." 3-row delivery model + FAQ
 */
export default function WorkPage() {
  const [viewMode, setViewMode] = useState("corridor");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState("all");
  const [filterOpen, setFilterOpen] = useState(false);
  const [corridorIdx, setCorridorIdx] = useState(0);
  const [savedIds, setSavedIds] = useState([]);
  const [drawerId, setDrawerId] = useState(null);
  const [drawerDevice, setDrawerDevice] = useState("desktop");
  const [drawerTab, setDrawerTab] = useState("overview");
  const corridorRef = useRef(null);

  const filteredProjects = useMemo(() => {
    return ALL_PROJECTS.filter((p) => {
      if (activeType !== "all" && p.kind !== activeType) return false;
      if (activeCategory !== "All" && p.domain !== activeCategory) return false;
      return true;
    });
  }, [activeType, activeCategory]);

  // Keep corridor index in bounds when filters narrow list
  useEffect(() => {
    setCorridorIdx(0);
  }, [activeCategory, activeType]);

  // Scroll-driven Corridor walk on desktop when Corridor view is active
  useEffect(() => {
    if (viewMode !== "corridor" || typeof window === "undefined") {
      return undefined;
    }
    const el = corridorRef.current;
    if (!el || filteredProjects.length <= 1) return undefined;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const next = Math.min(
        filteredProjects.length - 1,
        Math.round(progress * (filteredProjects.length - 1))
      );
      setCorridorIdx(next);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [viewMode, filteredProjects.length]);

  const activeCorridorProject =
    filteredProjects[corridorIdx] || filteredProjects[0] || ALL_PROJECTS[0];

  const drawerProject = useMemo(
    () => ALL_PROJECTS.find((p) => p.id === drawerId) || null,
    [drawerId]
  );

  const relatedProjects = useMemo(() => {
    if (!drawerProject) return [];
    return ALL_PROJECTS.filter((p) => p.id !== drawerProject.id).slice(0, 2);
  }, [drawerProject]);

  const openDrawer = (project) => {
    setDrawerId(project.id);
    setDrawerDevice("desktop");
    setDrawerTab("overview");
  };

  const closeDrawer = () => setDrawerId(null);

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    if (!drawerProject || typeof window === "undefined") return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setDrawerId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerProject]);

  const stepCorridor = (delta) => {
    if (!filteredProjects.length) return;
    setCorridorIdx(
      (i) => (i + delta + filteredProjects.length) % filteredProjects.length
    );
  };

  return (
    <>
      <PageHead />

      {/* 01 — DARK SPLIT HERO + CORRIDOR/GRID CONTROLS (Exact vault.hyperiux.com/templates top) */}
      <section className="tpl-hero v-section--dark" aria-labelledby="page-title">
        <div className="v-container">
          <Breadcrumbs />

          <div className="tpl-hero__grid">
            <h1 id="page-title" className="v-display tpl-hero__title">
              Shipped Work.
              <br />
              <span className="v-grad-text">Built To Last.</span>
            </h1>

            <p className="v-body-lg tpl-hero__copy">
              Real production websites and engineered software systems built
              from written specifications. Walk the 3D gallery corridor or
              switch to the showcase grid — click any website preview to launch
              the live site, or open the quick-inspect drawer.
            </p>
          </div>

          {/* Exact Controls Bar: Corridor|Grid toggle left · Category pills + Filter popover right */}
          <div className="tpl-controls">
            <div
              className="tpl-view-switch"
              role="radiogroup"
              aria-label="Portfolio showcase mode"
            >
              <button
                type="button"
                role="radio"
                aria-checked={viewMode === "corridor"}
                className={viewMode === "corridor" ? "is-active" : ""}
                onClick={() => setViewMode("corridor")}
              >
                Corridor
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={viewMode === "grid"}
                className={viewMode === "grid" ? "is-active" : ""}
                onClick={() => setViewMode("grid")}
              >
                Grid
              </button>
            </div>

            <div className="tpl-controls__right">
              <div
                className="tpl-cats"
                role="group"
                aria-label="Filter projects by domain"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={activeCategory === cat}
                    className={`tpl-cat-btn${activeCategory === cat ? " is-active" : ""}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="tpl-filter-wrap">
                <button
                  type="button"
                  className={`tpl-filter-btn${filterOpen || activeType !== "all" ? " is-active" : ""}`}
                  aria-expanded={filterOpen}
                  aria-label="Filter by project type"
                  onClick={() => setFilterOpen((v) => !v)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
                {filterOpen && (
                  <div className="tpl-popover" role="menu">
                    <span className="tpl-popover__label">Show Track</span>
                    {TYPE_FILTERS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={activeType === f.id}
                        className={activeType === f.id ? "is-active" : ""}
                        onClick={() => {
                          setActiveType(f.id);
                          setFilterOpen(false);
                        }}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — INTERACTIVE 3D PERSPECTIVE CORRIDOR (Exact vault.hyperiux.com/templates Corridor Mode) */}
      {viewMode === "corridor" && filteredProjects.length > 0 && (
        <section
          ref={corridorRef}
          className="tpl-corridor"
          aria-label="Interactive 3D portfolio corridor"
        >
          <div className="tpl-corridor__sticky">
            {/* Perspective glowing Electric-Blue floor grid */}
            <div className="tpl-corridor__floor" aria-hidden="true" />

            {/* 3D Floating Browser Frames receding down the corridor */}
            <div className="tpl-corridor__stage">
              {filteredProjects.map((project, idx) => {
                const rel = idx - corridorIdx;
                // Render visible corridor window (-1 behind, 0 focal, +1/+2/+3 receding ahead)
                if (rel < -1 || rel > 3) return null;
                const isLeft = idx % 2 === 0;
                const isFocal = rel === 0;
                const tx = isFocal
                  ? isLeft
                    ? -11
                    : 11
                  : (isLeft ? -1 : 1) * (18 + rel * 10);
                const tz = isFocal ? 40 : rel < 0 ? 340 : -rel * 270;
                const ry = isLeft ? 16 : -16;
                const opacity = rel < 0 ? 0 : Math.max(0.18, 1 - rel * 0.28);

                return (
                  <div
                    key={project.id}
                    className={`tpl-cframe${isFocal ? " is-focal" : ""}`}
                    style={{
                      transform: `translate3d(${tx}vw, ${rel * -14}px, ${tz}px) rotateY(${ry}deg)`,
                      opacity,
                      zIndex: 20 - Math.abs(rel),
                    }}
                    onMouseEnter={() => {
                      if (rel > 0 && rel <= 2) setCorridorIdx(idx);
                    }}
                  >
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tpl-cframe__link"
                        data-cursor="OPEN LIVE"
                        aria-label={`Open ${project.title} live website`}
                      >
                        <div className="browser-chrome">
                          <span className="browser-chrome__dots" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="browser-chrome__url">
                            {project.liveUrl.replace(/^https?:\/\//, "")}
                          </span>
                          <span className="browser-chrome__open">
                            Live <ExternalLink size={11} aria-hidden="true" />
                          </span>
                        </div>
                        <div className="tpl-cframe__media">
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            width={project.imageWidth}
                            height={project.imageHeight}
                            loading={idx < 3 ? "eager" : "lazy"}
                          />
                        </div>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="tpl-cframe__link"
                        data-cursor="INSPECT"
                        onClick={() => openDrawer(project)}
                      >
                        <div className="browser-chrome">
                          <span className="browser-chrome__dots" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="browser-chrome__url">
                            zenith / {project.slug}
                          </span>
                          <span className="browser-chrome__open">
                            System <Layers size={11} aria-hidden="true" />
                          </span>
                        </div>
                        <div className="tpl-cframe__media">
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            width={project.imageWidth}
                            height={project.imageHeight}
                            loading="lazy"
                          />
                        </div>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom-Left Subtle Index + Prev/Next Walk Controls */}
            <div className="tpl-corridor__index">
              <div className="tpl-corridor__step-btns">
                <button
                  type="button"
                  aria-label="Previous project in corridor"
                  onClick={() => stepCorridor(-1)}
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next project in corridor"
                  onClick={() => stepCorridor(1)}
                >
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
              <span className="tpl-corridor__idx-num">
                {String(corridorIdx + 1).padStart(2, "0")}
              </span>
              <span className="tpl-corridor__idx-name">
                {activeCorridorProject.title}
              </span>
            </div>

            {/* Bottom-Center Helper Hint */}
            <p className="tpl-corridor__hint">
              Scroll to walk the corridor · Hover a frame · Click screenshot to
              launch live
            </p>

            {/* Bottom-Right Dark Bordered HUD Info Card (Exact Hyperiux Corridor Card) */}
            <aside className="tpl-hud" aria-label="Focused project details">
              <div className="tpl-hud__prog">
                <span>{String(corridorIdx + 1).padStart(2, "0")}</span>
                <div className="tpl-hud__bar">
                  <i
                    style={{
                      width: `${((corridorIdx + 1) / filteredProjects.length) * 100}%`,
                    }}
                  />
                </div>
                <span>{String(filteredProjects.length).padStart(2, "0")}</span>
              </div>

              <p className="tpl-hud__meta">
                {activeCorridorProject.domain} ·{" "}
                {activeCorridorProject.kindLabel}
              </p>

              <div className="tpl-hud__title-row">
                <h2>{activeCorridorProject.title}</h2>
                <div className="tpl-hud__pills">
                  {activeCorridorProject.stack.slice(0, 3).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>

              <p className="tpl-hud__desc">{activeCorridorProject.summary}</p>

              <div className="tpl-hud__actions">
                <button
                  type="button"
                  className="vbtn vbtn--dark vbtn--sm"
                  onClick={() => openDrawer(activeCorridorProject)}
                >
                  <Eye size={13} aria-hidden="true" /> Quick Inspect
                </button>
                {activeCorridorProject.liveUrl ? (
                  <a
                    href={activeCorridorProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vbtn vbtn--primary vbtn--sm"
                  >
                    Open Live <ExternalLink size={12} aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to={activeCorridorProject.caseStudyUrl}
                    className="vbtn vbtn--primary vbtn--sm"
                  >
                    Case Study <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* 03 — LIGHT CANVAS "ALL WORKS." 2-COLUMN SHOWCASE GRID (Exact vault.hyperiux.com/templates cards) */}
      <section
        className="v-section v-section--light tpl-catalog"
        id="all-works"
        aria-labelledby="all-works-title"
      >
        <div className="v-container">
          <div className="tpl-catalog__head">
            <h2 id="all-works-title" className="v-h1">
              All <span className="v-accent-text">Works.</span>
            </h2>
            <p className="tpl-catalog__count">
              {filteredProjects.length} of {ALL_PROJECTS.length} projects
              {savedIds.length > 0 && ` · ${savedIds.length} saved`}
            </p>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="tpl-empty">
              <Sparkles size={22} aria-hidden="true" />
              <h3>No projects in this filter yet</h3>
              <VaultButton
                variant="primary"
                onClick={() => {
                  setActiveCategory("All");
                  setActiveType("all");
                }}
              >
                Reset Filters
              </VaultButton>
            </div>
          ) : (
            <div className="tpl-grid" id="live-websites">
              {filteredProjects.map((project, idx) => {
                const isWebsite = project.kind === "website";
                const isSaved = savedIds.includes(project.id);
                return (
                  <article className="tpl-card" key={project.id}>
                    {/* Exact 16:10 Preview Container with Hover Badges & 3-Button Slide-Up Cluster */}
                    <div className="tpl-card__preview">
                      {isWebsite ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tpl-card__media-link"
                          data-cursor="OPEN LIVE"
                          aria-label={`Open ${project.title} live website in a new tab`}
                        >
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            width={project.imageWidth}
                            height={project.imageHeight}
                            loading={idx < 2 ? "eager" : "lazy"}
                            decoding="async"
                          />
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="tpl-card__media-link"
                          data-cursor="INSPECT"
                          aria-label={`Preview ${project.title} details`}
                          onClick={() => openDrawer(project)}
                        >
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            width={project.imageWidth}
                            height={project.imageHeight}
                            loading={idx < 2 ? "eager" : "lazy"}
                            decoding="async"
                          />
                        </button>
                      )}

                      {/* Top-Right Crisp White Badge */}
                      <span className="tpl-card__tier">
                        {project.kindLabel}
                      </span>

                      {/* Bottom-Left Dark Translucent Tech Pills */}
                      <div
                        className="tpl-card__techs"
                        aria-label={`${project.title} technologies`}
                      >
                        {project.stack.slice(0, 3).map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>

                      {/* Bottom-Right Staggered 3-Button Slide-Up Hover Cluster */}
                      <div className="tpl-card__hover-bar">
                        <button
                          type="button"
                          className={`tpl-card__hbtn${isSaved ? " is-saved" : ""}`}
                          aria-label={
                            isSaved
                              ? `Remove ${project.title} from saved`
                              : `Save ${project.title}`
                          }
                          aria-pressed={isSaved}
                          onClick={() => toggleSave(project.id)}
                        >
                          <Heart
                            size={15}
                            fill={isSaved ? "currentColor" : "none"}
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          className="tpl-card__hbtn"
                          aria-label={`Quick inspect ${project.title}`}
                          onClick={() => openDrawer(project)}
                        >
                          <Eye size={15} aria-hidden="true" />
                        </button>

                        {isWebsite ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tpl-card__hbtn tpl-card__hbtn--primary"
                            aria-label={`Launch ${project.title} live website`}
                          >
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={project.caseStudyUrl}
                            className="tpl-card__hbtn tpl-card__hbtn--primary"
                            aria-label={`Open ${project.title} case study`}
                          >
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Exact Card Metadata & Action Body (Zero Prices) */}
                    <div className="tpl-card__body">
                      <div className="tpl-card__top">
                        <div>
                          <h3 className="tpl-card__title">
                            {isWebsite ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {project.title}
                              </a>
                            ) : (
                              <Link to={project.caseStudyUrl}>
                                {project.title}
                              </Link>
                            )}
                          </h3>
                          <p className="tpl-card__submeta">
                            <span>{project.domain}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.category}</span>
                          </p>
                        </div>

                        <div className="tpl-card__right-tag">
                          <strong>{project.order}</strong>
                          <span>{isWebsite ? "Production" : "Architecture"}</span>
                        </div>
                      </div>

                      <div className="tpl-card__bottom">
                        <p className="tpl-card__desc">{project.summary}</p>
                        {isWebsite ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tpl-card__cta"
                          >
                            <ExternalLink size={14} aria-hidden="true" />
                            <span>Open Live</span>
                          </a>
                        ) : (
                          <Link
                            to={project.caseStudyUrl}
                            className="tpl-card__cta"
                          >
                            <ArrowUpRight size={15} aria-hidden="true" />
                            <span>Case Study</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* 04 — "ONE STUDIO. FULL OWNERSHIP." 3-ROW LIGHT DELIVERY MODEL (Zero Prices!) */}
          <div className="tpl-model">
            <div className="tpl-model__left">
              <ZenithPixelCluster className="z-pixels--mb" />
              <h2 className="v-h1">
                One Scope.
                <br />
                <span className="v-accent-text">Zero Guesswork.</span>
              </h2>
              <p className="v-body-lg">
                Every website and custom software build in this portfolio
                followed the same three-stage ownership model — clear scope,
                visible staging milestones, and clean source handover.
              </p>
              <div style={{ marginTop: 24 }}>
                <VaultButton to="/contact/?type=business" variant="primary">
                  Request a Written Scope
                </VaultButton>
              </div>
            </div>

            <div className="tpl-model__rows">
              <div className="tpl-model__row">
                <div className="tpl-model__metric">
                  <strong>01</strong>
                  <span>Written spec first</span>
                </div>
                <div>
                  <h3>Fixed Scope &amp; Deliverables</h3>
                  <p>
                    Features, layout direction, timeline, and custom quotation
                    agreed clearly in writing before coding starts.
                  </p>
                </div>
              </div>

              <div className="tpl-model__row">
                <div className="tpl-model__metric">
                  <strong>02</strong>
                  <span>Live staging previews</span>
                </div>
                <div>
                  <h3>Inspect Real Progress</h3>
                  <p>
                    Review working builds on real mobile and desktop links at
                    every milestone — direct access to your engineers.
                  </p>
                </div>
              </div>

              <div className="tpl-model__row tpl-model__row--dark">
                <div className="tpl-model__metric">
                  <strong>100%</strong>
                  <span>Source ownership</span>
                </div>
                <div>
                  <h3>Clean Handover &amp; Launch</h3>
                  <p>
                    Maintainable Git repository, technical SEO validation,
                    Vercel/cloud launch, and practical team walkthrough.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 05 — PORTFOLIO FAQ */}
          <div className="tpl-faq">
            <h2 className="v-h1 tpl-faq__title">
              Questions, <span className="v-accent-text">Answered.</span>
            </h2>
            <Faq items={PORTFOLIO_FAQ} defaultOpenFirst />
          </div>
        </div>
      </section>

      {/* RIGHT-SIDE DARK SLIDE-OVER QUICK-PREVIEW DRAWER (Exact vault.hyperiux.com/templates <dialog>) */}
      {drawerProject && (
        <div
          className="tpl-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tpl-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div className="tpl-drawer">
            <header className="tpl-drawer__head">
              <span className="tpl-drawer__cat">{drawerProject.domain}</span>
              <div className="tpl-drawer__head-right">
                <div
                  className="pf-device-toggle"
                  role="group"
                  aria-label="Preview viewport frame"
                >
                  <button
                    type="button"
                    className={drawerDevice === "desktop" ? "is-active" : ""}
                    onClick={() => setDrawerDevice("desktop")}
                    aria-pressed={drawerDevice === "desktop"}
                  >
                    <Monitor size={13} aria-hidden="true" /> Desktop
                  </button>
                  <button
                    type="button"
                    className={drawerDevice === "mobile" ? "is-active" : ""}
                    onClick={() => setDrawerDevice("mobile")}
                    aria-pressed={drawerDevice === "mobile"}
                  >
                    <Smartphone size={13} aria-hidden="true" /> Mobile
                  </button>
                </div>
                <button
                  type="button"
                  className="pf-modal__close"
                  aria-label="Close quick preview drawer"
                  onClick={closeDrawer}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div className="tpl-drawer__scroll">
              {/* Preview Frame */}
              <div className="tpl-drawer__stage">
                <div
                  className={`pf-modal__device pf-modal__device--${drawerDevice}`}
                >
                  {drawerDevice === "desktop" ? (
                    <div className="browser-chrome">
                      <span className="browser-chrome__dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="browser-chrome__url">
                        {drawerProject.liveUrl
                          ? drawerProject.liveUrl.replace(/^https?:\/\//, "")
                          : `zenithsoftworks.in/projects/${drawerProject.slug}/`}
                      </span>
                    </div>
                  ) : (
                    <div className="pf-phone-notch" aria-hidden="true">
                      <span />
                    </div>
                  )}

                  {drawerProject.liveUrl ? (
                    <a
                      href={drawerProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${drawerProject.title} live website`}
                    >
                      <img
                        src={drawerProject.image}
                        alt={drawerProject.imageAlt}
                        width={drawerProject.imageWidth}
                        height={drawerProject.imageHeight}
                      />
                    </a>
                  ) : (
                    <img
                      src={drawerProject.image}
                      alt={drawerProject.imageAlt}
                      width={drawerProject.imageWidth}
                      height={drawerProject.imageHeight}
                    />
                  )}
                </div>
              </div>

              {/* Stack + Credit Row */}
              <div className="tpl-drawer__meta-row">
                <div className="tpl-drawer__pills">
                  {drawerProject.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <span className="tpl-drawer__credit">
                  {drawerProject.credit}
                </span>
              </div>

              {/* Title + Badge */}
              <div className="tpl-drawer__title-row">
                <h2 id="tpl-drawer-title">{drawerProject.title}</h2>
                <span className="tpl-drawer__badge">
                  {drawerProject.kindLabel}
                </span>
              </div>

              {/* Overview / Challenge & Solution tabs */}
              <div className="pf-modal__tabs" style={{ marginTop: 18 }}>
                <button
                  type="button"
                  className={drawerTab === "overview" ? "is-active" : ""}
                  onClick={() => setDrawerTab("overview")}
                >
                  Overview
                </button>
                <button
                  type="button"
                  className={drawerTab === "breakdown" ? "is-active" : ""}
                  onClick={() => setDrawerTab("breakdown")}
                >
                  Challenge &amp; Solution
                </button>
              </div>

              {drawerTab === "overview" ? (
                <p className="tpl-drawer__desc">{drawerProject.summary}</p>
              ) : (
                <div className="tpl-drawer__breakdown">
                  <div>
                    <span className="pf-modal__kicker">Challenge</span>
                    <p>{drawerProject.problem}</p>
                  </div>
                  <div>
                    <span className="pf-modal__kicker">Solution</span>
                    <p>{drawerProject.solution}</p>
                  </div>
                </div>
              )}

              {/* Exact 4-Button Action Cluster */}
              <div className="tpl-drawer__actions">
                <button
                  type="button"
                  className={`tpl-drawer__heart${savedIds.includes(drawerProject.id) ? " is-saved" : ""}`}
                  aria-label="Save project"
                  onClick={() => toggleSave(drawerProject.id)}
                >
                  <Heart
                    size={16}
                    fill={
                      savedIds.includes(drawerProject.id)
                        ? "currentColor"
                        : "none"
                    }
                    aria-hidden="true"
                  />
                </button>

                {drawerProject.liveUrl && (
                  <VaultButton
                    href={drawerProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="vbtn--sm"
                  >
                    Open Live
                  </VaultButton>
                )}

                {drawerProject.caseStudyUrl && (
                  <VaultButton
                    to={drawerProject.caseStudyUrl}
                    variant="primary"
                    className="vbtn--sm"
                    onClick={closeDrawer}
                  >
                    Full Case Study
                  </VaultButton>
                )}

                {drawerProject.repositoryUrl && (
                  <VaultButton
                    href={drawerProject.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="dark"
                    className="vbtn--sm"
                  >
                    GitHub
                  </VaultButton>
                )}

                <VaultButton
                  to={drawerProject.enquiryHref}
                  variant="dark"
                  className="vbtn--sm"
                  onClick={closeDrawer}
                >
                  Build Similar
                </VaultButton>
              </div>

              {/* More Works 2-Card Strip (Exact Hyperiux Drawer bottom) */}
              <div className="tpl-drawer__more">
                <h3>More Works</h3>
                <div className="tpl-drawer__more-grid">
                  {relatedProjects.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      className="tpl-drawer__more-card"
                      onClick={() => openDrawer(rel)}
                    >
                      <img
                        src={rel.image}
                        alt={rel.imageAlt}
                        width={rel.imageWidth}
                        height={rel.imageHeight}
                      />
                      <span>
                        <strong>{rel.title}</strong>
                        <small>{rel.domain}</small>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

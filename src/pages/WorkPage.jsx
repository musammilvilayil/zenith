import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Github,
  Layers,
  LayoutGrid,
  List,
  Monitor,
  Search,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import PageHero from "@/components/ui/PageHero";
import { SpotlightCard } from "@/components/ui/MotionPrimitives";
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

const TYPE_TABS = [
  { id: "all", label: "All Work", count: ALL_PROJECTS.length },
  {
    id: "website",
    label: "Live Websites",
    count: LIVE_WEBSITE_WORK.length,
  },
  {
    id: "software",
    label: "Product Systems",
    count: CASE_STUDIES.length,
  },
];

const DOMAINS = [
  "All",
  ...Array.from(new Set(ALL_PROJECTS.map((item) => item.domain))),
];

export default function WorkPage() {
  const [activeType, setActiveType] = useState("all");
  const [activeDomain, setActiveDomain] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [hoveredId, setHoveredId] = useState(ALL_PROJECTS[0].id);
  const [inspectedId, setInspectedId] = useState(null);
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [modalTab, setModalTab] = useState("overview");

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_PROJECTS.filter((project) => {
      if (activeType !== "all" && project.kind !== activeType) return false;
      if (activeDomain !== "All" && project.domain !== activeDomain) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        project.title,
        project.category,
        project.domain,
        project.summary,
        project.problem,
        project.solution,
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeType, activeDomain, searchQuery]);

  const activePreviewProject = useMemo(() => {
    const found = filteredProjects.find((p) => p.id === hoveredId);
    return found || filteredProjects[0] || ALL_PROJECTS[0];
  }, [filteredProjects, hoveredId]);

  const inspectedIndex = useMemo(() => {
    if (!inspectedId) return -1;
    return filteredProjects.findIndex((p) => p.id === inspectedId);
  }, [filteredProjects, inspectedId]);

  const inspectedProject =
    inspectedIndex >= 0 ? filteredProjects[inspectedIndex] : null;

  const openInspector = (project) => {
    setInspectedId(project.id);
    setPreviewDevice("desktop");
    setModalTab("overview");
  };

  const closeInspector = () => setInspectedId(null);

  const stepInspector = (delta) => {
    if (!filteredProjects.length || inspectedIndex < 0) return;
    const nextIdx =
      (inspectedIndex + delta + filteredProjects.length) %
      filteredProjects.length;
    setInspectedId(filteredProjects[nextIdx].id);
    setPreviewDevice("desktop");
    setModalTab("overview");
  };

  // Keyboard navigation + body scroll lock for Quick Inspect modal
  useEffect(() => {
    if (!inspectedProject || typeof window === "undefined") return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setInspectedId(null);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepInspector(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepInspector(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [inspectedProject, inspectedIndex, filteredProjects]);

  const resetFilters = () => {
    setActiveType("all");
    setActiveDomain("All");
    setSearchQuery("");
  };

  const hasActiveFilter =
    activeType !== "all" || activeDomain !== "All" || searchQuery.trim() !== "";

  return (
    <>
      <PageHead />
      <main className="vault-portfolio">
        <section className="vp-hero">
          <div className="wrap">
            <div className="vp-eyebrow"><span className="vh-live-dot"/> ZENITH SOFTWORKS <span>· WORK ARCHIVE</span></div>
            <h1>Selected work.<br/><em>Real-world</em><br/>digital craft.</h1>
            <div className="vp-hero__bottom">
              <p>Websites, product interfaces and software systems shaped around real people, real briefs and the work that needs to get done.</p>
              <a href="#portfolio-explorer" className="vp-jump">Browse the archive <ArrowDownRight size={18}/></a>
            </div>
            <div className="vp-hero__facts"><span><b>${LIVE_WEBSITE_WORK.length}</b> live websites</span><span><b>${CASE_STUDIES.length}</b> product systems</span><span>Independent studio · Kerala, India</span></div>
          </div>
        </section>

      {/* INTERACTIVE PORTFOLIO EXPLORER */}
      <section
        className="section pf-section"
        id="portfolio-explorer"
        aria-labelledby="portfolio-explorer-title"
      >
        <div className="wrap">
          <h2 id="portfolio-explorer-title" className="sr-only">
            Interactive portfolio explorer
          </h2>

          {/* Control Bar: Type Tabs, Live Search, View Toggle */}
          <div className="pf-controls">
            <div className="pf-controls__top">
              <div
                className="pf-tabs"
                role="tablist"
                aria-label="Filter projects by type"
              >
                {TYPE_TABS.map((tab) => {
                  const active = activeType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`pf-tab${active ? " is-active" : ""}`}
                      onClick={() => {
                        setActiveType(tab.id);
                        setActiveDomain("All");
                      }}
                    >
                      <span>{tab.label}</span>
                      <span className="pf-tab__count">{tab.count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pf-controls__right">
                <label className="pf-search">
                  <Search size={16} aria-hidden="true" />
                  <span className="sr-only">Search projects or stack</span>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search project, domain, tech..."
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="pf-search__clear"
                      aria-label="Clear search"
                      onClick={() => setSearchQuery("")}
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  )}
                </label>

                <div
                  className="pf-view-toggle"
                  role="group"
                  aria-label="Portfolio layout view"
                >
                  <button
                    type="button"
                    className={`pf-view-btn${viewMode === "grid" ? " is-active" : ""}`}
                    aria-pressed={viewMode === "grid"}
                    onClick={() => setViewMode("grid")}
                  >
                    <LayoutGrid size={15} aria-hidden="true" />
                    <span>Showcase</span>
                  </button>
                  <button
                    type="button"
                    className={`pf-view-btn${viewMode === "list" ? " is-active" : ""}`}
                    aria-pressed={viewMode === "list"}
                    onClick={() => setViewMode("list")}
                  >
                    <List size={15} aria-hidden="true" />
                    <span>Index</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Domain Filter Chips + Live Count */}
            <div className="pf-controls__bottom">
              <div
                className="pf-domains"
                role="group"
                aria-label="Filter projects by domain"
              >
                {DOMAINS.map((domain) => {
                  const active = activeDomain === domain;
                  return (
                    <button
                      key={domain}
                      type="button"
                      className={`pf-chip${active ? " is-active" : ""}`}
                      aria-pressed={active}
                      onClick={() => setActiveDomain(domain)}
                    >
                      {domain}
                    </button>
                  );
                })}
              </div>

              <div className="pf-status">
                <span>
                  Showing <strong>{filteredProjects.length}</strong> of{" "}
                  {ALL_PROJECTS.length}
                </span>
                {hasActiveFilter && (
                  <button
                    type="button"
                    className="pf-reset"
                    onClick={resetFilters}
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* EMPTY STATE */}
          {filteredProjects.length === 0 ? (
            <div className="pf-empty">
              <Sparkles size={26} aria-hidden="true" />
              <h3>No matching projects found</h3>
              <p>
                Try clearing your search or switching back to all project
                domains.
              </p>
              <button
                type="button"
                className="btn btn--blue btn--sm"
                onClick={resetFilters}
              >
                Show all {ALL_PROJECTS.length} projects
              </button>
            </div>
          ) : viewMode === "grid" ? (
            /* SHOWCASE GRID VIEW */
            <div className="pf-grid" id="live-websites">
              {filteredProjects.map((project, idx) => {
                const isWebsite = project.kind === "website";
                return (
                  <div
                    className="pf-stack-slot"
                    key={project.id}
                    style={{ "--stack-index": idx }}
                  >
                  <SpotlightCard
                    as="article"
                    className={`pf-card${idx === 0 && filteredProjects.length > 2 ? " pf-card--featured" : ""}`}
                  >
                    {/* Clickable Screenshot / Visual Frame */}
                    <div className="pf-card__media">
                      {isWebsite ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live website in a new tab`}
                          className="pf-frame shot-link"
                        >
                          <div className="browser-chrome">
                            <span
                              className="browser-chrome__dots"
                              aria-hidden="true"
                            >
                              <i />
                              <i />
                              <i />
                            </span>
                            <span className="browser-chrome__url">
                              {project.liveUrl.replace(/^https?:\/\//, "")}
                            </span>
                            <span className="browser-chrome__open">
                              Live <ExternalLink size={12} aria-hidden="true" />
                            </span>
                          </div>
                          <div className="pf-frame__viewport">
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              width={project.imageWidth}
                              height={project.imageHeight}
                              loading={idx < 2 ? "eager" : "lazy"}
                              decoding="async"
                            />
                            <span className="pf-frame__hover-cta">
                              Open Live Site{" "}
                              <ExternalLink size={13} aria-hidden="true" />
                            </span>
                          </div>
                        </a>
                      ) : (
                        <Link
                          to={project.caseStudyUrl}
                          aria-label={`Read ${project.title} product case study`}
                          className="pf-frame pf-frame--software"
                        >
                          <div className="browser-chrome browser-chrome--dark">
                            <span
                              className="browser-chrome__dots"
                              aria-hidden="true"
                            >
                              <i />
                              <i />
                              <i />
                            </span>
                            <span className="browser-chrome__url">
                              case-study / {project.slug}
                            </span>
                            <span className="browser-chrome__open">
                              System <Layers size={12} aria-hidden="true" />
                            </span>
                          </div>
                          <div className="pf-frame__viewport">
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              width={project.imageWidth}
                              height={project.imageHeight}
                              loading={idx < 2 ? "eager" : "lazy"}
                              decoding="async"
                            />
                            <span className="pf-frame__hover-cta">
                              Read Case Study{" "}
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </span>
                          </div>
                        </Link>
                      )}
                    </div>

                    {/* Card Details */}
                    <div className="pf-card__body">
                      <div className="pf-card__meta">
                        <span
                          className={`pf-badge${isWebsite ? " pf-badge--live" : " pf-badge--system"}`}
                        >
                          {project.kindLabel}
                        </span>
                        <span className="pf-card__domain">
                          {project.domain}
                        </span>
                        <span className="pf-card__num">{project.order}</span>
                      </div>

                      <h3 className="pf-card__title">
                        {isWebsite ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {project.title}
                          </a>
                        ) : (
                          <Link to={project.caseStudyUrl}>{project.title}</Link>
                        )}
                      </h3>

                      <p className="pf-card__summary">{project.summary}</p>

                      {/* Clickable stack pills that also act as quick filters */}
                      <div
                        className="pf-card__stack"
                        aria-label={`${project.title} technology stack`}
                      >
                        {project.stack.map((tech) => (
                          <button
                            key={tech}
                            type="button"
                            className="pf-stack-btn"
                            title={`Filter portfolio by ${tech}`}
                            onClick={() => setSearchQuery(tech)}
                          >
                            {tech}
                          </button>
                        ))}
                      </div>

                      <div className="pf-card__actions">
                        <button
                          type="button"
                          className="btn btn--soft-blue btn--sm"
                          onClick={() => openInspector(project)}
                        >
                          <Eye size={15} aria-hidden="true" /> Quick Inspect
                        </button>

                        {isWebsite ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--ghost-dark btn--sm"
                          >
                            Visit Live{" "}
                            <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={project.caseStudyUrl}
                            className="btn btn--ghost-dark btn--sm"
                          >
                            Case Study{" "}
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </Link>
                        )}

                        {project.repositoryUrl && (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pf-icon-link"
                            aria-label={`${project.title} GitHub repository`}
                            title="GitHub repository"
                          >
                            <Github size={16} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                  </div>
                );
              })}
            </div>
          ) : (
            /* INTERACTIVE EDITORIAL INDEX VIEW (with Sticky Live Hover Stage on Desktop) */
            <div className="pf-index-layout" id="case-studies">
              <div className="pf-index-rows" role="list">
                {filteredProjects.map((project) => {
                  const isActive = activePreviewProject?.id === project.id;
                  const isWebsite = project.kind === "website";
                  return (
                    <article
                      key={project.id}
                      role="listitem"
                      className={`pf-index-row${isActive ? " is-active" : ""}`}
                      onMouseEnter={() => setHoveredId(project.id)}
                      onFocus={() => setHoveredId(project.id)}
                    >
                      <span className="pf-index-row__num">{project.order}</span>
                      <div className="pf-index-row__main">
                        <div className="pf-index-row__top">
                          <h3>{project.title}</h3>
                          <span
                            className={`pf-badge${isWebsite ? " pf-badge--live" : " pf-badge--system"}`}
                          >
                            {project.kindLabel}
                          </span>
                        </div>
                        <p className="pf-index-row__cat">
                          {project.category} · {project.domain}
                        </p>
                        <p className="pf-index-row__desc">{project.summary}</p>
                      </div>

                      <div className="pf-index-row__actions">
                        <button
                          type="button"
                          className="btn btn--soft-blue btn--sm"
                          onClick={() => openInspector(project)}
                        >
                          <Eye size={14} aria-hidden="true" /> Inspect
                        </button>
                        {isWebsite ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tlink"
                          >
                            Live <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link to={project.caseStudyUrl} className="tlink">
                            Case study{" "}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Sticky Live Preview Panel for Index View */}
              {activePreviewProject && (
                <aside
                  className="pf-index-preview"
                  aria-label="Selected project preview"
                >
                  <div className="pf-index-preview__card">
                    {activePreviewProject.liveUrl ? (
                      <a
                        href={activePreviewProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pf-frame shot-link"
                        aria-label={`Open ${activePreviewProject.title} live website`}
                      >
                        <div className="browser-chrome">
                          <span
                            className="browser-chrome__dots"
                            aria-hidden="true"
                          >
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="browser-chrome__url">
                            {activePreviewProject.liveUrl.replace(
                              /^https?:\/\//,
                              ""
                            )}
                          </span>
                          <span className="browser-chrome__open">
                            Live <ExternalLink size={12} aria-hidden="true" />
                          </span>
                        </div>
                        <div className="pf-frame__viewport">
                          <img
                            src={activePreviewProject.image}
                            alt={activePreviewProject.imageAlt}
                            width={activePreviewProject.imageWidth}
                            height={activePreviewProject.imageHeight}
                          />
                        </div>
                      </a>
                    ) : (
                      <Link
                        to={activePreviewProject.caseStudyUrl}
                        className="pf-frame pf-frame--software"
                      >
                        <div className="browser-chrome browser-chrome--dark">
                          <span
                            className="browser-chrome__dots"
                            aria-hidden="true"
                          >
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="browser-chrome__url">
                            case-study / {activePreviewProject.slug}
                          </span>
                        </div>
                        <div className="pf-frame__viewport">
                          <img
                            src={activePreviewProject.image}
                            alt={activePreviewProject.imageAlt}
                            width={activePreviewProject.imageWidth}
                            height={activePreviewProject.imageHeight}
                          />
                        </div>
                      </Link>
                    )}

                    <div className="pf-index-preview__body">
                      <p className="label">{activePreviewProject.category}</p>
                      <h3>{activePreviewProject.title}</h3>
                      <p className="muted small">
                        {activePreviewProject.solution}
                      </p>
                      <div className="pf-card__stack">
                        {activePreviewProject.stack.map((tech) => (
                          <span className="stack-pill" key={tech}>
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="actions" style={{ marginTop: 16 }}>
                        <button
                          type="button"
                          className="btn btn--blue btn--sm"
                          onClick={() => openInspector(activePreviewProject)}
                        >
                          <Eye size={14} aria-hidden="true" /> Quick Inspect
                        </button>
                        {activePreviewProject.liveUrl ? (
                          <a
                            href={activePreviewProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--ghost-dark btn--sm"
                          >
                            Visit Live{" "}
                            <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={activePreviewProject.caseStudyUrl}
                            className="btn btn--ghost-dark btn--sm"
                          >
                            Read Case Study{" "}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </aside>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="vp-studio section">
        <div className="wrap vp-studio__grid">
          <p className="vh-label">A NOTE FROM THE STUDIO / 02</p>
          <div><h2>Every project starts<br/>with <em>a real question.</em></h2><p>What should become easier? What needs to be clearer? What will make this useful after launch? We use those questions to guide design decisions and engineering choices.</p></div>
        </div>
      </section>
      <section className="vp-principles section">
        <div className="wrap">
          <div className="vh-section-head"><p className="vh-label">HOW WE APPROACH THE WORK / 03</p><h2>Thoughtful by design.<br/><span>Practical by nature.</span></h2></div>
          <div className="vp-principle-list">
            <article><span>01</span><h3>Clarity before complexity</h3><p>We align the purpose, audience and scope before choosing the tools.</p></article>
            <article><span>02</span><h3>Details that serve people</h3><p>Typography, motion and interface states support the experience instead of distracting from it.</p></article>
            <article><span>03</span><h3>Engineering you can own</h3><p>Maintainable implementation, transparent milestones and a clean handover matter.</p></article>
          </div>
        </div>
      </section>
      </main>

      {/* INTERACTIVE QUICK-INSPECT MODAL */}
      {inspectedProject && (
        <div
          className="pf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pf-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeInspector();
          }}
        >
          <div className="pf-modal">
            {/* Modal Header */}
            <header className="pf-modal__head">
              <div className="pf-modal__title-wrap">
                <span
                  className={`pf-badge${inspectedProject.kind === "website" ? " pf-badge--live" : " pf-badge--system"}`}
                >
                  {inspectedProject.kindLabel}
                </span>
                <h2 id="pf-modal-title">{inspectedProject.title}</h2>
                <span className="pf-modal__sub">
                  {inspectedProject.category} · {inspectedProject.credit}
                </span>
              </div>

              <div className="pf-modal__head-controls">
                {/* Desktop vs Mobile Frame Preview Switch */}
                <div
                  className="pf-device-toggle"
                  role="group"
                  aria-label="Preview viewport frame"
                >
                  <button
                    type="button"
                    className={previewDevice === "desktop" ? "is-active" : ""}
                    onClick={() => setPreviewDevice("desktop")}
                    aria-pressed={previewDevice === "desktop"}
                  >
                    <Monitor size={14} aria-hidden="true" /> Desktop
                  </button>
                  <button
                    type="button"
                    className={previewDevice === "mobile" ? "is-active" : ""}
                    onClick={() => setPreviewDevice("mobile")}
                    aria-pressed={previewDevice === "mobile"}
                  >
                    <Smartphone size={14} aria-hidden="true" /> Mobile
                  </button>
                </div>

                <button
                  type="button"
                  className="pf-modal__close"
                  aria-label="Close project inspector"
                  onClick={closeInspector}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Modal Body: Visual Stage + Interactive Detail Tabs */}
            <div className="pf-modal__grid">
              <div className="pf-modal__stage">
                <div
                  className={`pf-modal__device pf-modal__device--${previewDevice}`}
                >
                  {previewDevice === "desktop" ? (
                    <div className="browser-chrome">
                      <span
                        className="browser-chrome__dots"
                        aria-hidden="true"
                      >
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="browser-chrome__url">
                        {inspectedProject.liveUrl
                          ? inspectedProject.liveUrl.replace(/^https?:\/\//, "")
                          : `zenithsoftworks.in/projects/${inspectedProject.slug}/`}
                      </span>
                    </div>
                  ) : (
                    <div className="pf-phone-notch" aria-hidden="true">
                      <span />
                    </div>
                  )}

                  {inspectedProject.liveUrl ? (
                    <a
                      href={inspectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pf-modal__img-link"
                      aria-label={`Launch ${inspectedProject.title} live website`}
                    >
                      <img
                        src={inspectedProject.image}
                        alt={inspectedProject.imageAlt}
                        width={inspectedProject.imageWidth}
                        height={inspectedProject.imageHeight}
                      />
                    </a>
                  ) : (
                    <img
                      src={inspectedProject.image}
                      alt={inspectedProject.imageAlt}
                      width={inspectedProject.imageWidth}
                      height={inspectedProject.imageHeight}
                    />
                  )}
                </div>

                {inspectedProject.liveUrl && (
                  <p className="pf-modal__hint">
                    Click the preview frame to launch the live website in a new
                    tab.
                  </p>
                )}
              </div>

              <div className="pf-modal__details">
                <div
                  className="pf-modal__tabs"
                  role="tablist"
                  aria-label="Project details"
                >
                  {[
                    ["overview", "Overview"],
                    ["breakdown", "Challenge & Solution"],
                    ["stack", "Tech & Scope"],
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={modalTab === id}
                      className={modalTab === id ? "is-active" : ""}
                      onClick={() => setModalTab(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="pf-modal__panel">
                  {modalTab === "overview" && (
                    <div className="pf-modal__prose">
                      <p className="pf-modal__lede">
                        {inspectedProject.summary}
                      </p>
                      <dl className="pf-modal__facts">
                        <div>
                          <dt>Discipline</dt>
                          <dd>{inspectedProject.domain}</dd>
                        </div>
                        <div>
                          <dt>Category</dt>
                          <dd>{inspectedProject.category}</dd>
                        </div>
                        <div>
                          <dt>Engagement</dt>
                          <dd>{inspectedProject.credit}</dd>
                        </div>
                      </dl>
                    </div>
                  )}

                  {modalTab === "breakdown" && (
                    <div className="pf-modal__prose">
                      <div className="pf-modal__block">
                        <span className="label">The Challenge</span>
                        <p>{inspectedProject.problem}</p>
                      </div>
                      <div className="pf-modal__block">
                        <span className="label">The Solution</span>
                        <p>{inspectedProject.solution}</p>
                      </div>
                    </div>
                  )}

                  {modalTab === "stack" && (
                    <div className="pf-modal__prose">
                      <span className="label">Engineering Stack</span>
                      <div
                        className="stack-pills"
                        style={{ marginTop: 12, marginBottom: 20 }}
                      >
                        {inspectedProject.stack.map((tech) => (
                          <span className="stack-pill" key={tech}>
                            {tech}
                          </span>
                        ))}
                      </div>
                      <p className="muted small">
                        Every project is scoped in writing before engineering
                        begins, with milestone reviews and clean ownership
                        handover.
                      </p>
                    </div>
                  )}
                </div>

                {/* Modal Action Buttons */}
                <div className="pf-modal__actions">
                  {inspectedProject.liveUrl && (
                    <a
                      href={inspectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--blue btn--sm"
                    >
                      Open Live Website{" "}
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                  {inspectedProject.caseStudyUrl && (
                    <Link
                      to={inspectedProject.caseStudyUrl}
                      className="btn btn--blue btn--sm"
                      onClick={closeInspector}
                    >
                      Full Case Study{" "}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  )}
                  {inspectedProject.repositoryUrl && (
                    <a
                      href={inspectedProject.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost-dark btn--sm"
                    >
                      <Github size={14} aria-hidden="true" /> GitHub
                    </a>
                  )}
                  <Link
                    to={inspectedProject.enquiryHref}
                    className="tlink"
                    onClick={closeInspector}
                  >
                    Build something similar{" "}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Modal Footer: Keyboard Stepper */}
            <footer className="pf-modal__foot">
              <button
                type="button"
                className="pf-step-btn"
                onClick={() => stepInspector(-1)}
                disabled={filteredProjects.length <= 1}
              >
                <ChevronLeft size={16} aria-hidden="true" /> Previous
              </button>
              <span className="pf-modal__counter">
                {String(inspectedIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredProjects.length).padStart(2, "0")}
                <small> · Use ← → keys</small>
              </span>
              <button
                type="button"
                className="pf-step-btn"
                onClick={() => stepInspector(1)}
                disabled={filteredProjects.length <= 1}
              >
                Next <ChevronRight size={16} aria-hidden="true" />
              </button>
            </footer>
          </div>
        </div>
      )}

      <CtaBanner
        kicker="Have a project in mind?"
        title="Let's scope your website or software product."
        primaryLabel="Start a Project"
        primaryHref="/contact/?type=business"
      />
    </>
  );
}

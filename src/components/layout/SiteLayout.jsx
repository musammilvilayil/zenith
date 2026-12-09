import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { ArrowRight, ArrowUp, Menu, Plus, Search, X } from "lucide-react";
import zMark from "@/assets/brand/zenith-z.webp";
import ScrollStory from "@/components/layout/ScrollStory";
import ZenithLoader from "@/components/ui/ZenithLoader";
import {
  ConcentricArcs,
  VaultButton,
  VaultScrollChrome,
  ZenithCommandPalette,
  ZenithPixelCluster,
} from "@/components/ui/VaultPrimitives";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { NAV_LINKS, SITE } from "@/data/site";

const SERVICE_DROPDOWN = [
  { href: "/business/", label: "All Business Services", desc: "Overview of commercial tracks" },
  { href: "/business/website-development/", label: "Website Development", desc: "Company sites & landing systems" },
  { href: "/business/ecommerce-development/", label: "E-commerce Development", desc: "Catalogues, checkout & orders" },
  { href: "/business/custom-software-development/", label: "Custom Software", desc: "Dashboards, portals & APIs" },
  { href: "/business/website-redesign/", label: "Website Redesign", desc: "UX, speed & technical SEO reset" },
];

const STUDENT_DROPDOWN = [
  { href: "/student-projects/", label: "Student Overview", desc: "BCA, BTech & MCA project track" },
  { href: "/student-projects/bca-project-development/", label: "BCA Projects", desc: "Web, Python & database apps" },
  { href: "/student-projects/btech-project-development/", label: "BTech Projects", desc: "Full-stack, AI/ML & IoT systems" },
  { href: "/student-projects/mca-project-development/", label: "MCA Projects", desc: "Advanced systems & APIs" },
  { href: "/student-project-ideas/", label: "500 Project Ideas", desc: "Searchable topic directory" },
];

const FOOTER_MATRIX = {
  studio: [
    { href: "/projects/", label: "Interactive Portfolio" },
    { href: "/about/", label: "About Zenith" },
    { href: "/resources/", label: "Insights & Guides" },
    { href: "/contact/", label: "Start a Project" },
  ],
  capabilitiesLeft: [
    { href: "/business/", label: "All Services" },
    { href: "/business/website-development/", label: "Website Development" },
    { href: "/business/ecommerce-development/", label: "E-commerce Stores" },
    { href: "/business/custom-software-development/", label: "Custom Software" },
    { href: "/business/website-redesign/", label: "Website Redesign" },
  ],
  capabilitiesRight: [
    { href: "/projects/megham/", label: "MEGHAM Cloud" },
    { href: "/projects/carematrix/", label: "CareMatrix AI" },
    { href: "/projects/she-shield/", label: "She Shield IoT" },
    { href: "/projects/projexify/", label: "Projexify" },
  ],
  academic: [
    { href: "/student-projects/", label: "Academic Track" },
    { href: "/student-projects/bca-project-development/", label: "BCA Projects" },
    { href: "/student-projects/btech-project-development/", label: "BTech Projects" },
    { href: "/student-projects/mca-project-development/", label: "MCA Projects" },
    { href: "/student-project-ideas/", label: "500 Project Ideas" },
  ],
  legal: [
    { href: "/privacy/", label: "Privacy Policy" },
    { href: "/terms/", label: "Terms of Use" },
  ],
};

function primaryAction(pathname) {
  if (pathname.startsWith("/student-project")) {
    return { href: "/contact/?type=student", label: "Student Enquiry" };
  }
  return { href: "/contact/?type=business", label: "Start a Project" };
}

export default function SiteLayout({ children }) {
  const [open, setOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [navHidden, setNavHidden] = useState(false);
  const [briefEmail, setBriefEmail] = useState("");
  const lastScrollY = useRef(0);
  const footerEmblemRef = useRef(null);
  const { pathname, hash } = useLocation();
  const action = primaryAction(pathname);
  const year = new Date().getFullYear();

  useEffect(() => {
    setOpen(false);
    setCmdOpen(false);
    setOpenMenu(null);
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  // Global ⌘K / Ctrl+K shortcut for Zenith Command Palette
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Vault-style auto-hide header on scroll down, reveal on scroll up
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 90) {
        setNavHidden(false);
      } else if (y > lastScrollY.current + 10) {
        setNavHidden(true);
        setOpenMenu(null);
      } else if (y < lastScrollY.current - 6) {
        setNavHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const activeWhatsapp = pathname.startsWith("/student-project")
    ? SITE.whatsappStudentHref
    : SITE.whatsappHref;

  const handleQuickStart = (e) => {
    e.preventDefault();
    const target = briefEmail.trim()
      ? `/contact/?type=business&email=${encodeURIComponent(briefEmail.trim())}`
      : "/contact/?type=business";
    window.location.assign(target);
  };

  const handleEmblemMove = (e) => {
    const el = footerEmblemRef.current;
    if (!el || typeof window === "undefined") return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--emx", `${x.toFixed(1)}px`);
    el.style.setProperty("--emy", `${y.toFixed(1)}px`);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rx = (y / rect.height - 0.5) * -12;
      const ry = (x / rect.width - 0.5) * 12;
      el.style.setProperty("--erx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ery", `${ry.toFixed(2)}deg`);
    }
  };

  const handleEmblemLeave = () => {
    const el = footerEmblemRef.current;
    if (!el) return;
    el.style.setProperty("--erx", "0deg");
    el.style.setProperty("--ery", "0deg");
  };

  const scrollToTop = () => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      <ZenithLoader />
      <a className="skip" href="#main-content">
        Skip to content
      </a>

      {/* Exact Hyperiux Vault Fixed Floating Swiss Navigation */}
      <header
        className={`v-header${navHidden && !open ? " is-hidden" : ""}`}
        data-site-header="true"
      >
        <div className="v-header__inner">
          {/* Left: Enlarged Transparent Electric-Blue Z + Tracked Wordmark */}
          <Link to="/" className="v-brand" aria-label="Zenith Softworks home">
            <img
              src={zMark}
              alt=""
              width="44"
              height="44"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="v-brand__mark"
            />
            <span className="v-brand__word" translate="no">
              ZENITH<span className="v-brand__dot">.</span>
            </span>
          </Link>

          {/* Center: Floating Frosted Dark Glass Navigation Strip */}
          <nav
            className="v-nav"
            aria-label="Main navigation"
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div
              className={`v-nav__item v-nav__item--has-drop${openMenu === "services" ? " is-open" : ""}`}
              onMouseEnter={() => setOpenMenu("services")}
            >
              <NavLink
                to="/business/"
                className={({ isActive }) =>
                  `v-nav__link${isActive ? " is-active" : ""}`
                }
              >
                <span className="v-nav__roll">
                  <span>Services</span>
                  <span aria-hidden="true">Services</span>
                </span>
                <span className="v-nav__plus" aria-hidden="true">
                  <Plus size={12} strokeWidth={2.2} />
                </span>
              </NavLink>
              <div className="v-nav__drop" role="region" aria-label="Services menu">
                {SERVICE_DROPDOWN.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="v-nav__drop-link"
                    onClick={() => setOpenMenu(null)}
                  >
                    <strong>{item.label}</strong>
                    <span>{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>

            <NavLink
              to="/projects/"
              className={({ isActive }) =>
                `v-nav__link${isActive ? " is-active" : ""}`
              }
              onMouseEnter={() => setOpenMenu(null)}
            >
              <span className="v-nav__roll">
                <span>Portfolio</span>
                <span aria-hidden="true">Portfolio</span>
              </span>
            </NavLink>

            <div
              className={`v-nav__item v-nav__item--has-drop${openMenu === "students" ? " is-open" : ""}`}
              onMouseEnter={() => setOpenMenu("students")}
            >
              <NavLink
                to="/student-projects/"
                className={({ isActive }) =>
                  `v-nav__link${isActive ? " is-active" : ""}`
                }
              >
                <span className="v-nav__roll">
                  <span>Students</span>
                  <span aria-hidden="true">Students</span>
                </span>
                <span className="v-nav__plus" aria-hidden="true">
                  <Plus size={12} strokeWidth={2.2} />
                </span>
              </NavLink>
              <div className="v-nav__drop" role="region" aria-label="Student projects menu">
                {STUDENT_DROPDOWN.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="v-nav__drop-link"
                    onClick={() => setOpenMenu(null)}
                  >
                    <strong>{item.label}</strong>
                    <span>{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>

            <NavLink
              to="/resources/"
              className={({ isActive }) =>
                `v-nav__link${isActive ? " is-active" : ""}`
              }
              onMouseEnter={() => setOpenMenu(null)}
            >
              <span className="v-nav__roll">
                <span>Insights</span>
                <span aria-hidden="true">Insights</span>
              </span>
            </NavLink>

            <NavLink
              to="/about/"
              className={({ isActive }) =>
                `v-nav__link${isActive ? " is-active" : ""}`
              }
              onMouseEnter={() => setOpenMenu(null)}
            >
              <span className="v-nav__roll">
                <span>About</span>
                <span aria-hidden="true">About</span>
              </span>
            </NavLink>
          </nav>

          {/* Right: ⌘K Quick Jump + WhatsApp Glass Control + Sharp Electric-Blue ■ CTA */}
          <div className="v-header__controls">
            <button
              type="button"
              className="v-cmd-trigger"
              onClick={() => setCmdOpen(true)}
              aria-label="Open quick jump search (Ctrl+K or Command+K)"
            >
              <Search size={14} aria-hidden="true" />
              <kbd>⌘K</kbd>
            </button>
            <a
              className="v-icon-ctl"
              href={activeWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Zenith Softworks on WhatsApp"
              title="WhatsApp"
            >
              <WhatsAppIcon size={17} />
            </a>
            <VaultButton
              to={action.href}
              variant="primary"
              className="v-header__cta"
            >
              {action.label}
            </VaultButton>
            <button
              type="button"
              className="v-menu-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Dark Swiss Mobile Navigation Drawer */}
      {open && (
        <nav id="mobile-nav" className="v-mobile-nav" aria-label="Mobile navigation">
          <ul>
            {NAV_LINKS.map((link, idx) => (
              <li key={link.href}>
                <Link
                  className="v-mobile-nav__link"
                  to={link.href}
                  aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                >
                  <span>
                    <small>0{idx + 1}</small>
                    {link.label}
                  </span>
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="v-mobile-nav__foot">
            <VaultButton to={action.href} variant="primary" className="vbtn--full">
              {action.label}
            </VaultButton>
            <VaultButton
              href={activeWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              variant="dark"
              className="vbtn--full"
            >
              Chat on WhatsApp
            </VaultButton>
          </div>
        </nav>
      )}

      <main id="main-content" tabIndex="-1">
        {children}
      </main>

      <ScrollStory />
      <VaultScrollChrome />
      <ZenithCommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />

      {/* Architectural Dark Dot-Matrix Footer with Interactive Zenith Z Emblem & Monogram */}
      <footer className="v-footer" id="footer">
        <div className="v-footer__arcs" aria-hidden="true">
          <ConcentricArcs variant="footer" />
        </div>

        <div className="v-container v-footer__inner">
          {/* Upper Split Conversion Stage + Interactive Sculptural Zenith Z Emblem */}
          <div className="v-footer__stage">
            <div className="v-footer__hero">
              <div className="v-footer__brand-sig">
                <img
                  src={zMark}
                  alt=""
                  width="36"
                  height="36"
                  decoding="async"
                  className="v-footer__sig-mark"
                />
                <span>ZENITH SOFTWORKS</span>
                <ZenithPixelCluster />
              </div>
              <h2 className="v-footer__headline">
                {pathname.startsWith("/student-project")
                  ? "Build an Academic Project You Actually Understand."
                  : "Build a Digital Product Worth Remembering."}
              </h2>
              <div className="v-footer__actions">
                <VaultButton to="/projects/" variant="dark">
                  Explore Portfolio
                </VaultButton>
                <VaultButton to={action.href} variant="primary">
                  {action.label}
                </VaultButton>
              </div>
              <p className="v-footer__tagline">
                The internet has enough forgettable websites. Give your product
                clarity, speed, and engineering craft.
              </p>
            </div>

            {/* Interactive 3D Pointer-Reactive Zenith Z Logo Emblem (click to return top) */}
            <div className="v-footer__emblem-wrap">
              <button
                ref={footerEmblemRef}
                type="button"
                className="v-footer__emblem"
                data-cursor="TOP"
                aria-label="Zenith Softworks emblem — scroll back to top"
                onPointerMove={handleEmblemMove}
                onPointerLeave={handleEmblemLeave}
                onClick={scrollToTop}
              >
                <span className="v-footer__emblem-glow" aria-hidden="true" />
                <span className="v-footer__corner v-footer__corner--tl" aria-hidden="true" />
                <span className="v-footer__corner v-footer__corner--tr" aria-hidden="true" />
                <span className="v-footer__corner v-footer__corner--bl" aria-hidden="true" />
                <span className="v-footer__corner v-footer__corner--br" aria-hidden="true" />
                <span className="v-footer__emblem-orbit" aria-hidden="true" />
                <span className="v-footer__emblem-sparks" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>

                <span className="v-footer__emblem-top">
                  <span>ZENITH · MARK</span>
                  <span>01</span>
                </span>

                <div className="v-footer__emblem-core">
                  <img
                    src={zMark}
                    alt=""
                    width="144"
                    height="144"
                    loading="lazy"
                    decoding="async"
                    className="v-footer__emblem-logo"
                  />
                </div>

                <span className="v-footer__emblem-foot">
                  <span>BACK TO TOP</span>
                  <span className="v-footer__emblem-arrow" aria-hidden="true">
                    <ArrowUp size={13} strokeWidth={2.2} />
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Directory Matrix with Electric-Blue ■ Studio Marker */}
          <div className="v-footer__matrix-wrap">
            <p className="v-footer__group-label">
              <span className="v-sq" aria-hidden="true" /> Studio
            </p>

            <div className="v-footer__matrix">
              <div className="v-footer__col">
                <h3>Zenith</h3>
                <ul>
                  {FOOTER_MATRIX.studio.map((item) => (
                    <li key={item.href}>
                      <Link to={item.href}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="v-footer__col v-footer__col--wide">
                <h3>Capabilities &amp; Work</h3>
                <div className="v-footer__subcols">
                  <ul>
                    {FOOTER_MATRIX.capabilitiesLeft.map((item) => (
                      <li key={item.href}>
                        <Link to={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                  <ul>
                    {FOOTER_MATRIX.capabilitiesRight.map((item) => (
                      <li key={item.href}>
                        <Link to={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="v-footer__col">
                <h3>Academic Track</h3>
                <ul>
                  {FOOTER_MATRIX.academic.map((item) => (
                    <li key={item.href}>
                      <Link to={item.href}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="v-footer__col">
                <h3>Legal</h3>
                <ul>
                  {FOOTER_MATRIX.legal.map((item) => (
                    <li key={item.href}>
                      <Link to={item.href}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Lower Utility Row: Channels, Direct Contact & Quick-Brief Input */}
          <div className="v-footer__utility">
            <div className="v-footer__util-col">
              <p className="v-footer__group-label">
                <span className="v-sq" aria-hidden="true" /> Channels
              </p>
              <ul className="v-footer__util-links">
                <li>
                  <a
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/musammilvilayil"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <Link to="/projects/">Live Portfolio</Link>
                </li>
                <li>
                  <Link to="/resources/">Technical Guides</Link>
                </li>
              </ul>
            </div>

            <div className="v-footer__util-col">
              <p className="v-footer__group-label">
                <span className="v-sq" aria-hidden="true" /> Contact Us
              </p>
              <ul className="v-footer__util-links">
                <li>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
                <li>
                  <a href={`tel:+${SITE.whatsappNumber}`}>
                    {SITE.whatsappDisplay}
                  </a>
                </li>
              </ul>
            </div>

            <div className="v-footer__util-col v-footer__util-col--brief">
              <p className="v-footer__group-label">
                <span className="v-sq" aria-hidden="true" /> Start a project scope
              </p>
              <p className="v-footer__util-note">
                Drop your email to jump straight into a written scope request —
                no spam, direct engineer reply.
              </p>
              <form className="v-footer__form" onSubmit={handleQuickStart}>
                <label className="sr-only" htmlFor="footer-brief-email">
                  Your email address
                </label>
                <input
                  id="footer-brief-email"
                  type="email"
                  placeholder="Your email"
                  value={briefEmail}
                  onChange={(e) => setBriefEmail(e.target.value)}
                />
                <button type="submit">
                  Continue <ArrowRight size={14} aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          {/* Oversized Architectural Z + ZENITH. Signature Monogram Band */}
          <div className="v-footer__monogram" aria-hidden="true">
            <div className="v-footer__mono-lockup" translate="no">
              <img
                src={zMark}
                alt=""
                width="92"
                height="92"
                loading="lazy"
                decoding="async"
                className="v-footer__mono-logo"
              />
              <span className="v-footer__mono-word">
                ZENITH<em>.</em>
              </span>
            </div>
            <div className="v-footer__mono-meta">
              <span className="v-footer__mono-pill">
                <i /> ACCEPTING NEW BUILDS
              </span>
              <span className="v-footer__mono-sub">
                WEBSITES · E-COMMERCE · CUSTOM SOFTWARE · ACADEMIC LAB
              </span>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="v-footer__bottom">
            <span>© {year} Zenith Softworks. All Rights Reserved.</span>
            <nav aria-label="Footer quick links">
              <Link to="/projects/">Shipped Portfolio</Link>
              <Link to="/privacy/">Privacy Policy</Link>
              <Link to="/terms/">Terms of Use</Link>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}

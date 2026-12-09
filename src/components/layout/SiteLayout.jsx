import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { ArrowRight, Github, Globe, Mail, Menu, Phone, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import FooterBreakoutArt from "@/components/ui/FooterBreakoutArt";
import ScrollStory from "@/components/layout/ScrollStory";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { NAV_LINKS, SITE } from "@/data/site";

const HEADER_LINKS = NAV_LINKS.filter((link) => link.href !== "/contact/");
const FOOTER_NAV_LINKS = [
  { href: "/projects/", label: "Work" },
  { href: "/business/", label: "Services" },
  { href: "/student-projects/", label: "Students" },
  { href: "/resources/", label: "Insights" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

function primaryAction(pathname) {
  if (pathname.startsWith("/student-project")) {
    return { href: "/contact/?type=student", label: "Student Enquiry" };
  }
  return { href: "/contact/?type=business", label: "Start a Project" };
}

export default function SiteLayout({ children }) {
  const [open, setOpen] = useState(false);
  const [barHeld, setBarHeld] = useState(false);
  const { pathname } = useLocation();
  const action = primaryAction(pathname);
  const year = new Date().getFullYear();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const target = document.querySelector(
      "main .num-hero .btn--blue, main .page-hero .btn--blue, main .page-hero .btn--accent"
    );
    if (!target || typeof IntersectionObserver === "undefined") {
      setBarHeld(false);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setBarHeld(entry.isIntersecting),
      { threshold: 0.45 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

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

  return (
    <>
      <a className="skip" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="wrap">
          <div className="site-header__bar">
            <Link to="/" className="brand" aria-label="Zenith Softworks home">
              <Logo size={36} />
            </Link>

            <nav className="nav" aria-label="Main navigation">
              {HEADER_LINKS.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className={({ isActive }) => (isActive ? "active" : undefined)}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="header-actions">
              <a
                className="header-whatsapp"
                href={activeWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} /> <span>WhatsApp</span>
              </a>
              <Link
                to={action.href}
                className="btn btn--blue btn--sm header-cta"
              >
                {action.label} <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="menu-button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  className="mobile-nav__link"
                  to={link.href}
                  aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                >
                  {link.label}
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-nav__foot">
            <Link to={action.href} className="btn btn--blue">
              {action.label} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              className="btn btn--outline"
              href={activeWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={18} /> Chat on WhatsApp
            </a>
          </div>
        </nav>
      )}

      <main id="main-content" tabIndex="-1">
        {children}
      </main>
      <ScrollStory />

      <div className="site-footer-shell">
        <footer className="site-footer">
          <div className="wrap site-footer__inner">
            <div className="site-footer__stage">
              {/* Left Column: Overlapping Electric-Blue CTA Card + Minimal Footer Identity */}
              <div className="site-footer__left">
                <div className="footer-cta">
                  <h2>
                    {pathname.startsWith("/student-project")
                      ? "Let\u2019s build your project."
                      : pathname.startsWith("/contact")
                        ? "Prefer a quick chat?"
                        : "Let\u2019s get started."}
                  </h2>
                  <p>
                    {pathname.startsWith("/student-project")
                      ? "Share your course, topic idea and submission deadline — we\u2019ll reply with a clear written scope."
                      : pathname.startsWith("/contact")
                        ? "Reach our engineers directly on WhatsApp or drop us an email anytime."
                        : "We want to hear from you to get an awesome website or software project started!"}
                  </p>
                  <div className="footer-cta__actions">
                    {pathname.startsWith("/contact") ? (
                      <a
                        href={activeWhatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-cta__btn"
                      >
                        <WhatsAppIcon size={17} /> Let&apos;s Chat
                      </a>
                    ) : (
                      <Link to={action.href} className="footer-cta__btn">
                        Let&apos;s Chat
                      </Link>
                    )}
                  </div>
                </div>

                <div className="footer-meta">
                  <Link
                    to="/"
                    className="brand footer-meta__brand"
                    aria-label="Zenith Softworks home"
                  >
                    <Logo size={34} inverted />
                  </Link>

                  <nav className="footer-meta__nav" aria-label="Footer navigation">
                    {FOOTER_NAV_LINKS.map((link) => (
                      <Link key={link.href} to={link.href}>
                        {link.label}
                      </Link>
                    ))}
                  </nav>

                  <div className="footer-meta__icons" aria-label="Direct contact channels">
                    <a
                      href={activeWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat on WhatsApp"
                      title="WhatsApp"
                    >
                      <WhatsAppIcon size={17} />
                    </a>
                    <a
                      href={`mailto:${SITE.email}`}
                      aria-label={`Email ${SITE.email}`}
                      title={SITE.email}
                    >
                      <Mail size={16} aria-hidden="true" />
                    </a>
                    <a
                      href="https://github.com/musammilvilayil"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub repositories"
                      title="GitHub"
                    >
                      <Github size={16} aria-hidden="true" />
                    </a>
                    <Link
                      to="/projects/"
                      aria-label="Explore portfolio"
                      title="Portfolio"
                    >
                      <Globe size={16} aria-hidden="true" />
                    </Link>
                    <a
                      href={`tel:+${SITE.whatsappNumber}`}
                      aria-label={`Call ${SITE.whatsappDisplay}`}
                      title={SITE.whatsappDisplay}
                    >
                      <Phone size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="footer-breakout">
                <FooterBreakoutArt />
              </div>
            </div>

            <div className="legal">
              <span>© Copyright {year} Zenith Softworks</span>
              <nav aria-label="Legal">
                <Link to="/privacy/">Privacy Policy</Link>
                <Link to="/terms/">Terms of Use</Link>
              </nav>
            </div>
          </div>
        </footer>
      </div>

      <nav
        className="actionbar"
        aria-label="Quick contact"
        data-held={barHeld || undefined}
        inert={barHeld || undefined}
      >
        <a href={activeWhatsapp} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={19} /> WhatsApp
        </a>
        <Link to={action.href}>
          {action.label} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </nav>
    </>
  );
}

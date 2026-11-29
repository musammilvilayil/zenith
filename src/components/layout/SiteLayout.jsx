import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo, { LogoLockup } from "@/components/ui/Logo";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { FOOTER_COLUMNS, NAV_LINKS, SITE } from "@/data/site";
import { sheetFor } from "@/lib/sheet";

const HEADER_LINKS = NAV_LINKS.filter((link) => link.href !== "/contact/");

function primaryAction(pathname) {
  if (pathname.startsWith("/student-project")) {
    return { href: "/contact/?type=student", label: "Discuss your project" };
  }
  return { href: "/contact/?type=business", label: "Get a free estimate" };
}

export default function SiteLayout({ children }) {
  const [open, setOpen] = useState(false);
  const [barHeld, setBarHeld] = useState(false);
  const { pathname } = useLocation();
  const action = primaryAction(pathname);
  const sheet = sheetFor(pathname);
  const year = new Date().getFullYear();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  // On phones, hold the quick-contact bar back while the page's own primary button is on screen.
  useEffect(() => {
    const target = document.querySelector("main .hero .btn--red, main .page-hero .btn--red");
    if (!target || typeof IntersectionObserver === "undefined") { setBarHeld(false); return undefined; }
    const observer = new IntersectionObserver(([entry]) => setBarHeld(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="wrap site-header__inner">
          <Link to="/" className="brand" aria-label="Zenith Softworks home">
            <Logo size={44} />
          </Link>
          <nav className="nav" aria-label="Main navigation">
            {HEADER_LINKS.map((link) => (
              <NavLink key={link.href} to={link.href} className={({ isActive }) => (isActive ? "active" : undefined)}>{link.label}</NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <a className="btn btn--sm header-wa" href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" style={{ border: 0 }}>
              <WhatsAppIcon size={18} /> WhatsApp
            </a>
            <Link to={action.href} className="btn btn--red btn--sm header-cta">{action.label}</Link>
            <button
              type="button"
              className="menu-button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav id="mobile-nav" className="mobile-nav grid-paper" aria-label="Mobile navigation">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link className="mobile-nav__link" to={link.href} aria-current={pathname.startsWith(link.href) ? "page" : undefined}>
                  {link.label}
                  <ArrowRight size={22} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-nav__foot">
            <Link to={action.href} className="btn btn--red">{action.label}</Link>
            <a className="btn btn--line" href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> Chat on WhatsApp</a>
          </div>
        </nav>
      )}

      <main id="main-content" tabIndex="-1">{children}</main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="tblock">
            <div className="tblock__id">
              <Link to="/" className="brand" aria-label="Zenith Softworks home">
                <LogoLockup size={132} />
              </Link>
              <p>A digital development studio in Kollam, Kerala. Business websites, online stores, custom software and student projects, scoped in writing before work begins.</p>
              <p className="label">{SITE.locality} · Remote across India</p>
            </div>
            <div className="tblock__cells">
              {FOOTER_COLUMNS.map((column) => (
                <div className="tblock__cell" key={column.title}>
                  <h2>{column.title}</h2>
                  <ul>
                    {column.links.map((link) => (
                      <li key={link.href}><Link to={link.href}>{link.label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <dl className="tblock__meta">
              <div><dt>Drawing</dt><dd>{sheet.title}</dd></div>
              <div><dt>Drawing no.</dt><dd>{sheet.number}{sheet.sheet ? ` · Sheet ${sheet.sheet} of ${sheet.total}` : ""}</dd></div>
              <div><dt>Revision</dt><dd>A · November 2026</dd></div>
              <div><dt>Email</dt><dd><a className="inline-link" href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
              <div><dt>WhatsApp</dt><dd><a className="inline-link" href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">{SITE.whatsappDisplay}</a></dd></div>
            </dl>
          </div>
          <div className="legal">
            <span>© {year} Zenith Softworks. All rights reserved.</span>
            <nav aria-label="Legal">
              <Link to="/privacy/">Privacy Policy</Link>
              <Link to="/terms/">Terms of Use</Link>
            </nav>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Quick contact" data-held={barHeld || undefined} inert={barHeld || undefined}>
        <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /> WhatsApp</a>
        <Link to={action.href}>{action.label}</Link>
      </nav>
    </>
  );
}

import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import zMark from "@/assets/brand/zenith-z.webp";
import heroArchImg from "@/assets/images/hero-architecture.webp";

/**
 * React Bits–inspired SpotlightCard: tracks pointer coordinates into CSS variables
 * (--mx, --my) for a smooth electric-blue spotlight sheen without React re-renders.
 */
export function SpotlightCard({
  as: Tag = "div",
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      className={`spotlight-card ${className}`.trim()}
      onPointerMove={handleMove}
      {...props}
    >
      {children}
    </Tag>
  );
}

const MARQUEE_ITEMS = [
  "Website Development",
  "E-commerce Platforms",
  "Custom Web Software",
  "UI/UX & Redesign",
  "Product Architecture",
  "Technical SEO",
  "Full-Stack Engineering",
  "Academic Project Track",
];

/**
 * Awwwards / Godly / Siteinspire–grade Monumental Editorial Hero.
 * - Full-width 3-line Clash Display + Bricolage Grotesque italic headline with
 *   the transparent electric-blue Z mark woven directly into the typography
 * - Cursor-reactive soft blue studio aura + 4 subtle architectural grid lines
 * - Asymmetric lower editorial split: concise studio statement & shimmer CTA on
 *   left, unobstructed widescreen cobalt-glass architectural artwork on right
 * - Anime.js subtle kinetic floating motion on the inline blue Z mark
 * - Full-width Magic UI infinite capability marquee anchored at bottom
 */
export function EditorialHero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let cancelled = false;
    let anim;

    import("animejs").then(({ animate }) => {
      if (cancelled || !heroRef.current) return;
      const mark = heroRef.current.querySelector(".hero-ed__inline-mark img");
      if (mark) {
        anim = animate(mark, {
          translateY: [-3, 3],
          rotate: [-2, 2],
          duration: 3200,
          alternate: true,
          loop: true,
          ease: "inOutSine",
        });
      }
    });

    return () => {
      cancelled = true;
      anim?.pause?.();
    };
  }, []);

  const handleMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--hx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--hy", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={heroRef}
      className="num-hero hero-ed"
      aria-labelledby="home-hero-title"
      onPointerMove={handleMove}
    >
      {/* Subtle 4-column architectural guidelines + cursor-reactive studio glow */}
      <div className="hero-ed__lines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="hero-ed__aura" aria-hidden="true" />

      <div className="wrap hero-ed__container">
        {/* Swiss Editorial Top Architectural Index Bar */}
        <div className="hero-ed__topbar">
          <span className="hero-ed__topbar-id">ZENITH SOFTWORKS</span>
          <span className="hero-ed__topbar-line" aria-hidden="true" />
          <span className="hero-ed__topbar-caps">
            WEBSITES &nbsp;·&nbsp; E-COMMERCE &nbsp;·&nbsp; CUSTOM SOFTWARE
          </span>
        </div>

        {/* Top Monumental Full-Width Display Statement */}
        <h1 id="home-hero-title" className="hero-ed__display">
          <span className="hero-ed__line hero-ed__line--1">
            We engineer
          </span>
          <span className="hero-ed__line hero-ed__line--2">
            <span className="hero-ed__inline-mark" aria-hidden="true">
              <img src={zMark} alt="" width="88" height="88" decoding="async" />
            </span>
            <em>digital products</em> that
          </span>
          <span className="hero-ed__line hero-ed__line--3">
            move business <em>forward.</em>
          </span>
        </h1>

        {/* Lower Asymmetric Editorial Split (5 / 7) */}
        <div className="hero-ed__lower">
          <div className="hero-ed__copy">
            <p className="hero-ed__lede">
              Zenith Softworks is an independent technology studio designing and
              developing websites, e-commerce systems and custom software —
              scoped in writing before engineering begins.
            </p>
            <div className="actions hero-ed__actions">
              <Link
                className="btn btn--blue btn--shimmer"
                to="/contact/?type=business"
              >
                Start a Project <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="btn btn--ghost-dark" to="/projects/">
                Explore Portfolio <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="hero-ed__meta" aria-label="Studio tracks">
              <Link to="/business/website-development/">Websites</Link>
              <Link to="/business/ecommerce-development/">E-commerce</Link>
              <Link to="/business/custom-software-development/">
                Custom Software
              </Link>
              <Link to="/student-projects/">Student Track</Link>
            </div>
          </div>

          {/* Unobstructed Widescreen Architectural Cobalt-Glass Sculpture */}
          <div className="hero-ed__visual">
            <div className="hero-ed__beam">
              <div className="hero-ed__frame">
                <img
                  src={heroArchImg}
                  alt="Minimalist obsidian black and electric cobalt blue glass architectural sculpture representing Zenith Softworks digital craft"
                  width="1200"
                  height="900"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sleek Bottom Infinite Discipline Marquee */}
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee__track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span className="hero-marquee__item" key={`${item}-${i}`}>
              <i>✦</i> {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

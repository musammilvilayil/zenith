import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import studioWebsitesImg from "@/assets/images/studio-websites.webp";
import studioEcommerceImg from "@/assets/images/studio-ecommerce.webp";
import studioSoftwareImg from "@/assets/images/studio-software.webp";
import { SITE } from "@/data/site";
import { LIVE_WEBSITE_WORK } from "@/data/liveWebsiteWork";
import { CASE_STUDIES } from "@/data/work";

/**
 * Zenith Pixel-Cluster signature mark echoing the user's pixelated blue Z logo.
 */
export function ZenithPixelCluster({ className = "" }) {
  return (
    <span className={`z-pixels ${className}`.trim()} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

/**
 * React Bits–inspired SpotlightCard with optional tactile 3D pointer tilt:
 * tracks pointer coordinates into CSS variables (--mx, --my, --rx, --ry) for a
 * luminous electric-blue surface + border sheen and smooth 3D micro-tilt with
 * zero React re-renders.
 */
export function SpotlightCard({
  as: Tag = "div",
  className = "",
  tilt = false,
  children,
  ...props
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x.toFixed(1)}px`);
    el.style.setProperty("--my", `${y.toFixed(1)}px`);
    if (
      tilt &&
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const rx = ((y / rect.height) - 0.5) * -5;
      const ry = ((x / rect.width) - 0.5) * 5;
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    }
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el || !tilt) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <Tag
      ref={ref}
      className={`spotlight-card${tilt ? " spotlight-card--tilt" : ""} ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * Hyperiux Vault signature sharp-corner square-indicator CTA button with
 * magnetic subtle pointer pull + vertical dual-layer kinetic text roll on hover.
 */
export function VaultButton({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const btnRef = useRef(null);
  const cls = `vbtn vbtn--${variant} ${className}`.trim();

  const onMove = (e) => {
    const el = btnRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 5;
    el.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
    el.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
  };

  const onLeave = () => {
    const el = btnRef.current;
    if (!el) return;
    el.style.setProperty("--mag-x", "0px");
    el.style.setProperty("--mag-y", "0px");
  };

  const content = (
    <>
      <span className="vbtn__sq" aria-hidden="true" />
      <span className="vbtn__roll">
        <span className="vbtn__text">{children}</span>
        <span className="vbtn__text vbtn__text--clone" aria-hidden="true">
          {children}
        </span>
      </span>
    </>
  );

  const shared = {
    ref: btnRef,
    className: cls,
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    ...props,
  };

  if (to) {
    return (
      <Link to={to} {...shared}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} {...shared}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" {...shared}>
      {content}
    </button>
  );
}

/**
 * Sweeping luminous 3D concentric metallic-cobalt architectural arcs with
 * Zenith pixel constellation nodes & subtle pointer-driven CSS parallax.
 */
export function ConcentricArcs({ variant = "hero" }) {
  const idPrefix = variant === "footer" ? "arc-ft" : "arc-hr";
  return (
    <svg
      className={`vault-arcs vault-arcs--${variant}`}
      viewBox="0 0 1100 900"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-g1`} x1="18%" y1="92%" x2="88%" y2="8%">
          <stop offset="0%" stopColor="#0a162d" stopOpacity="0.1" />
          <stop offset="36%" stopColor="#0e2c66" stopOpacity="0.58" />
          <stop offset="68%" stopColor="#cfe3ff" stopOpacity="0.95" />
          <stop offset="86%" stopColor="#0066ff" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#0044cc" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-g2`} x1="12%" y1="88%" x2="92%" y2="18%">
          <stop offset="0%" stopColor="#0a1222" stopOpacity="0.06" />
          <stop offset="44%" stopColor="#1b3a73" stopOpacity="0.48" />
          <stop offset="72%" stopColor="#e2eeff" stopOpacity="0.9" />
          <stop offset="92%" stopColor="#1a75ff" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#003ea8" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-g3`} x1="20%" y1="95%" x2="86%" y2="25%">
          <stop offset="0%" stopColor="#09101c" stopOpacity="0.05" />
          <stop offset="50%" stopColor="#0f2854" stopOpacity="0.44" />
          <stop offset="76%" stopColor="#8cbcff" stopOpacity="0.8" />
          <stop offset="95%" stopColor="#0066ff" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#002b80" stopOpacity="0.18" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-glow`} cx="74%" cy="32%" r="48%">
          <stop offset="0%" stopColor="#0066ff" stopOpacity="0.25" />
          <stop offset="55%" stopColor="#0066ff" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#111111" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1100" height="900" fill={`url(#${idPrefix}-glow)`} />

      <g className="vault-arcs__rings">
        <circle
          cx="860"
          cy="680"
          r="660"
          stroke={`url(#${idPrefix}-g1)`}
          strokeWidth="18"
        />
        <circle
          cx="860"
          cy="680"
          r="560"
          stroke={`url(#${idPrefix}-g2)`}
          strokeWidth="15"
        />
        <circle
          cx="860"
          cy="680"
          r="465"
          stroke={`url(#${idPrefix}-g3)`}
          strokeWidth="13"
        />
        <circle
          cx="860"
          cy="680"
          r="375"
          stroke={`url(#${idPrefix}-g2)`}
          strokeWidth="10"
          opacity="0.72"
        />
        <circle
          cx="860"
          cy="680"
          r="292"
          stroke={`url(#${idPrefix}-g1)`}
          strokeWidth="6"
          opacity="0.45"
        />
      </g>

      {/* Zenith signature electric-blue pixel constellation along outer arc */}
      {variant === "hero" && (
        <g className="vault-arcs__pixels" fill="#3b8eff">
          <rect x="676" y="54" width="12" height="12" opacity="0.9" />
          <rect x="702" y="40" width="7" height="7" opacity="0.55" />
          <rect x="692" y="72" width="8" height="8" opacity="0.72" />
          <rect x="944" y="218" width="10" height="10" opacity="0.85" />
          <rect x="964" y="204" width="6" height="6" opacity="0.5" />
          <rect x="448" y="216" width="8" height="8" opacity="0.45" />
        </g>
      )}
    </svg>
  );
}

/**
 * Right-edge Electric-Blue vertical scroll progress rail + Context-aware
 * smart desktop cursor (expands into crisp label pill over [data-cursor] targets).
 */
export function VaultScrollChrome() {
  const barRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const updateBar = () => {
      const bar = barRef.current;
      if (!bar) return;
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      const pct = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `translateY(${pct * (window.innerHeight - 68)}px)`;
    };

    updateBar();
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar, { passive: true });

    const finePointer =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const ring = ringRef.current;
      const label = labelRef.current;
      if (!ring) return;
      ring.style.opacity = "1";

      const target = e.target?.closest?.("[data-cursor]");
      const cursorText = target?.getAttribute("data-cursor") || "";
      if (cursorText) {
        ring.classList.add("has-label");
        if (label && label.textContent !== cursorText) {
          label.textContent = cursorText;
        }
      } else {
        ring.classList.remove("has-label");
        if (label && label.textContent) label.textContent = "";
      }
    };

    const onLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.opacity = "0";
        ringRef.current.classList.remove("has-label");
      }
    };

    const tick = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    if (finePointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("scroll", updateBar);
      window.removeEventListener("resize", updateBar);
      if (finePointer) {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      <div className="vault-scroll-rail" aria-hidden="true">
        <span ref={barRef} className="vault-scroll-thumb" />
      </div>
      <div ref={ringRef} className="vault-cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="vault-cursor-label" />
      </div>
    </>
  );
}

/**
 * Global ⌘K / Ctrl+K Zenith Studio Quick-Jump Command Palette.
 * Lets visitors instantly jump to any service, shipped live site, case study,
 * student track, or WhatsApp directly from the keyboard or header trigger.
 */
const COMMAND_ITEMS = [
  { group: "Studio", title: "Home", meta: "Overview & capabilities", to: "/" },
  { group: "Studio", title: "Interactive Portfolio", meta: "3D Corridor & All Works", to: "/projects/" },
  { group: "Studio", title: "Start a Project", meta: "Written scope request", to: "/contact/?type=business" },
  { group: "Studio", title: "About Zenith Softworks", meta: "Engineering principles", to: "/about/" },
  { group: "Studio", title: "Insights & Guides", meta: "Technical planning articles", to: "/resources/" },
  { group: "Services", title: "Website Development", meta: "Business sites & landing pages", to: "/business/website-development/" },
  { group: "Services", title: "E-commerce Development", meta: "Catalogues, checkout & orders", to: "/business/ecommerce-development/" },
  { group: "Services", title: "Custom Software", meta: "Dashboards, portals & APIs", to: "/business/custom-software-development/" },
  { group: "Services", title: "Website Redesign", meta: "UX, speed & technical SEO", to: "/business/website-redesign/" },
  ...LIVE_WEBSITE_WORK.map((w) => ({
    group: "Live Websites",
    title: w.name,
    meta: `${w.category} · Opens live site`,
    href: w.liveUrl,
  })),
  ...CASE_STUDIES.map((cs) => ({
    group: "Product Systems",
    title: cs.title,
    meta: cs.category,
    to: `/projects/${cs.slug}/`,
  })),
  { group: "Academic Track", title: "Student Projects Overview", meta: "BCA · BTech · MCA", to: "/student-projects/" },
  { group: "Academic Track", title: "500 Project Ideas Library", meta: "Searchable topic directory", to: "/student-project-ideas/" },
  { group: "Direct", title: "Chat on WhatsApp", meta: SITE.whatsappDisplay, href: SITE.whatsappHref },
];

export function ZenithCommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMAND_ITEMS.slice(0, 10);
    return COMMAND_ITEMS.filter((item) =>
      `${item.group} ${item.title} ${item.meta}`.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setActiveIdx(0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const execute = (item) => {
    if (!item) return;
    onClose();
    if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else if (item.to) {
      navigate(item.to);
    }
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => (matches.length ? (i + 1) % matches.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) =>
          matches.length ? (i - 1 + matches.length) % matches.length : 0
        );
      } else if (e.key === "Enter" && matches[activeIdx]) {
        e.preventDefault();
        execute(matches[activeIdx]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, matches, activeIdx]);

  if (!open) return null;

  return (
    <div
      className="v-cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Zenith quick jump command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="v-cmd">
        <div className="v-cmd__head">
          <Search size={16} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to services, live websites, case studies, student tracks..."
            aria-label="Search Zenith Studio"
          />
          <button
            type="button"
            className="v-cmd__esc"
            onClick={onClose}
            aria-label="Close command palette"
          >
            ESC
          </button>
        </div>

        <div className="v-cmd__list" role="listbox">
          {matches.length === 0 ? (
            <div className="v-cmd__empty">
              No matching pages or projects for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            matches.map((item, idx) => (
              <button
                key={`${item.group}-${item.title}`}
                type="button"
                role="option"
                aria-selected={idx === activeIdx}
                className={`v-cmd__item${idx === activeIdx ? " is-active" : ""}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => execute(item)}
              >
                <span className="v-cmd__group">{item.group}</span>
                <span className="v-cmd__title">{item.title}</span>
                <span className="v-cmd__meta">{item.meta}</span>
                {item.href ? (
                  <ExternalLink size={13} aria-hidden="true" />
                ) : (
                  <ArrowUpRight size={14} aria-hidden="true" />
                )}
              </button>
            ))
          )}
        </div>

        <div className="v-cmd__foot">
          <span>↑↓ Navigate</span>
          <span>↵ Open</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Centered Scroll-Illuminated Manifesto (#manifesto) with subtle drifting
 * ZENITH brand watermark & word-by-word scroll illumination.
 */
export function ScrollManifesto({ text }) {
  const sectionRef = useRef(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return undefined;

    const wordNodes = [...el.querySelectorAll(".v-manifesto__word")];
    if (!wordNodes.length) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wordNodes.forEach((n) => (n.style.opacity = "1"));
      return undefined;
    }

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.88;
      const end = vh * 0.16;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const litCount = Math.floor(progress * (wordNodes.length + 4));

      wordNodes.forEach((node, idx) => {
        node.style.opacity = idx < litCount ? "1" : "0.22";
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [text]);

  return (
    <section
      ref={sectionRef}
      className="v-section v-section--dark v-manifesto"
      id="manifesto"
      aria-labelledby="manifesto-heading"
    >
      <span className="v-manifesto__watermark" aria-hidden="true">
        ZENITH
      </span>
      <div className="v-container">
        <p id="manifesto-heading" className="v-manifesto__text">
          {words.map((word, idx) => (
            <span className="v-manifesto__word" key={`${word}-${idx}`}>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

const SHOWCASE_MEDIA_TABS = [
  {
    id: "websites",
    label: "Websites",
    caption: "Business Websites & Landing Systems",
    href: "/business/website-development/",
    image: studioWebsitesImg,
    alt: "Minimalist studio workstation displaying responsive frontend architecture",
    meta: "Static prerendering · Core Web Vitals · Semantic SEO",
  },
  {
    id: "commerce",
    label: "E-commerce",
    caption: "Storefronts, Catalogues & Checkout Flows",
    href: "/business/ecommerce-development/",
    image: studioEcommerceImg,
    alt: "Minimal monochrome product presentation for modern online retail",
    meta: "Product catalogues · Payment gateways · Order workflows",
  },
  {
    id: "software",
    label: "Software",
    caption: "Custom Dashboards, Portals & APIs",
    href: "/business/custom-software-development/",
    image: studioSoftwareImg,
    alt: "Dark geometric 3D network cubes representing custom software architecture",
    meta: "Role-based access · REST APIs · Maintainable repos",
  },
];

const IDE_FILES = {
  "router.tsx": {
    cmd: "zenith scope --written && npm run build",
    code: [
      ["export const ", "kw", "ZenithArchitecture", "fn", " = {"],
      ["  scope: ", "dim", '"written-before-code"', "str", ","],
      ["  ownership: ", "dim", '"100%-client-repo"', "str", ","],
      ["  rendering: ", "dim", '"static-prerendered-seo"', "str", ","],
      ["  templateBloat: ", "dim", "0", "blue", ","],
      ["  handover: ", "dim", '"documented-walkthrough"', "str", ","],
      ["};"],
    ],
  },
  "enquiry.js": {
    cmd: "node scripts/verify-api.mjs --strict",
    code: [
      ["export default async function ", "kw", "handler", "fn", "(req, res) {"],
      ["  const ", "kw", "payload", "fn", " = validateScope(req.body);"],
      ["  if (!payload.ok) return ", "kw", "res.status(400)", "blue", ";"],
      ["  await ", "kw", "dispatchDirectToEngineers", "fn", "(payload);"],
      ["  return ", "kw", 'res.json({ status: "scoped" })', "str", ";"],
      ["}"],
    ],
  },
  "prerender.mjs": {
    cmd: "npm run test:routes && npm run build",
    code: [
      ["for (const ", "kw", "route", "fn", " of ALL_ROUTES) {"],
      ["  injectCanonical(", "dim", "route.url", "str", ");"],
      ["  injectJsonLd(", "dim", "route.schema", "str", ");"],
      ["  writeStaticHtml(", "dim", "route.distPath", "blue", ");"],
      ["}"],
    ],
  },
};

const EASING_PRESETS = [
  { id: "expo", label: "Expo", css: "cubic-bezier(0.16, 1, 0.3, 1)" },
  { id: "smooth", label: "Smooth", css: "cubic-bezier(0.25, 0.8, 0.25, 1)" },
  { id: "crisp", label: "Crisp", css: "cubic-bezier(0.2, 0, 0, 1)" },
  { id: "spring", label: "Spring", css: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
];

/**
 * Exact vault.hyperiux.com #why sticky split showcase with upgraded interactivity:
 * - Interactive media switcher with smooth cross-fade
 * - Interactive 3-pane Studio IDE (click files in Explorer to switch live code + Copy button!)
 * - Interactive Motion & Timing Playground with Duration/Stagger sliders & Easing curves
 */
export function WhyVaultShowcase() {
  const [activeRail, setActiveRail] = useState(0);
  const [mediaTab, setMediaTab] = useState("websites");
  const [activeFile, setActiveFile] = useState("router.tsx");
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [duration, setDuration] = useState(0.9);
  const [stagger, setStagger] = useState(55);
  const [easingId, setEasingId] = useState("expo");
  const [playNonce, setPlayNonce] = useState(0);

  const cardRefs = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-rail-idx"));
            if (!Number.isNaN(idx)) setActiveRail(idx);
          }
        });
      },
      { rootMargin: "-32% 0px -42% 0px", threshold: 0.1 }
    );

    cardRefs.forEach((r) => {
      if (r.current) obs.observe(r.current);
    });

    return () => obs.disconnect();
  }, []);

  const currentMedia =
    SHOWCASE_MEDIA_TABS.find((t) => t.id === mediaTab) || SHOWCASE_MEDIA_TABS[0];
  const currentFile = IDE_FILES[activeFile] || IDE_FILES["router.tsx"];
  const currentEasing =
    EASING_PRESETS.find((e) => e.id === easingId) || EASING_PRESETS[0];

  const scrollToArticle = (idx) => {
    setActiveRail(idx);
    cardRefs[idx]?.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const handleCopyCmd = () => {
    navigator.clipboard?.writeText(currentFile.cmd).catch(() => {});
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1600);
  };

  const replayWords = "Engineered until every interaction feels right.".split(
    " "
  );

  return (
    <section
      className="v-section v-section--light v-why"
      id="why"
      aria-labelledby="why-title"
    >
      <div className="v-container">
        <div className="v-why__head">
          <p className="v-why__lead">
            <ZenithPixelCluster className="z-pixels--inline" />
            <span>
              Studio-grade engineering, without agency bloat or opaque timelines.
            </span>
          </p>
          <h2 id="why-title" className="v-h1" data-reveal="heading">
            Built for Teams Where the Product{" "}
            <span className="v-accent-text">is the Brand.</span>
          </h2>
        </div>

        <div className="v-why__grid">
          <aside className="v-why__rail" aria-label="Studio principles">
            {[
              "01 · Craft in motion",
              "02 · Code you own",
              "03 · Tuned to fit",
            ].map((label, idx) => (
              <button
                key={label}
                type="button"
                className={`v-why__rail-item${activeRail === idx ? " is-active" : ""}`}
                onClick={() => scrollToArticle(idx)}
              >
                <span className="v-why__rail-sq" aria-hidden="true" />
                {label}
              </button>
            ))}
          </aside>

          <div className="v-why__cards">
            {/* SHOWCASE 01: Interactive Dark Media Stage */}
            <article
              ref={cardRefs[0]}
              data-rail-idx="0"
              className="v-why__article"
            >
              <div
                className="v-stage v-stage--media"
                data-cursor="EXPLORE"
                data-reveal="curtain"
              >
                <div
                  className="v-glass-tabs"
                  role="tablist"
                  aria-label="Preview studio discipline"
                >
                  {SHOWCASE_MEDIA_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={mediaTab === tab.id}
                      className={`v-glass-tab${mediaTab === tab.id ? " is-active" : ""}`}
                      onClick={() => setMediaTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <img
                  key={currentMedia.id}
                  className="v-stage__img v-stage__img--fade"
                  src={currentMedia.image}
                  alt={currentMedia.alt}
                  width="1200"
                  height="800"
                  loading="lazy"
                  decoding="async"
                />

                <div className="v-stage__scrim" aria-hidden="true" />

                <div className="v-stage__caption">
                  <Link to={currentMedia.href} className="v-stage__link">
                    {currentMedia.caption}{" "}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                  <span className="v-stage__meta">{currentMedia.meta}</span>
                </div>
              </div>

              <div className="v-why__copy">
                <h3 className="v-h3">Every touchpoint, engineered cleanly.</h3>
                <p className="v-body-lg">
                  From high-converting brand websites to custom business portals,
                  every layout is built mobile-first, statically prerendered for
                  search engines, and tuned for real-world load speed.
                </p>
              </div>
            </article>

            {/* SHOWCASE 02: Interactive 3-Pane Studio IDE (Click files to switch!) */}
            <article
              ref={cardRefs[1]}
              data-rail-idx="1"
              className="v-why__article"
            >
              <div
                className="v-stage v-stage--ide"
                aria-label="Interactive clean code ownership preview"
                data-reveal="curtain"
              >
                <div className="v-ide__bar">
                  <span className="v-ide__dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="v-ide__title">
                    zenith-workspace / {activeFile}
                  </span>
                  <button
                    type="button"
                    className="v-ide__copy"
                    onClick={handleCopyCmd}
                    aria-label="Copy build command"
                  >
                    {copiedCmd ? (
                      <>
                        <Check size={12} aria-hidden="true" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" /> Copy CLI
                      </>
                    )}
                  </button>
                </div>

                <div className="v-ide__panes">
                  <div className="v-ide__pane v-ide__pane--term">
                    <div className="v-ide__pane-head">PIPELINE</div>
                    <pre className="v-ide__code">
                      <code>
                        <span className="tok-dim">$</span> {currentFile.cmd}
                        {"\n"}
                        <span className="tok-ok">✓</span> written scope locked
                        {"\n"}
                        <span className="tok-blue">▸</span> compiling React + Vite
                        {"\n"}
                        <span className="tok-blue">▸</span> optimizing WebP media
                        {"\n"}
                        <span className="tok-ok">✓</span> 56 routes verified
                        {"\n"}
                        <span className="tok-ok">✓</span> clean handover ready
                      </code>
                    </pre>
                  </div>

                  <div className="v-ide__pane v-ide__pane--editor">
                    <div className="v-ide__pane-head">src/{activeFile}</div>
                    <pre className="v-ide__code">
                      <code>
                        {currentFile.code.map((line, li) => (
                          <span key={li} className="v-ide__line">
                            {line.length === 1 ? (
                              line[0]
                            ) : (
                              <>
                                <span className={`tok-${line[1]}`}>{line[0]}</span>
                                <span className={`tok-${line[3]}`}>{line[2]}</span>
                                {line[4]}
                              </>
                            )}
                            {"\n"}
                          </span>
                        ))}
                      </code>
                    </pre>
                  </div>

                  <div className="v-ide__pane v-ide__pane--tree">
                    <div className="v-ide__pane-head">EXPLORER · CLICK FILE</div>
                    <div className="v-ide__tree-btns">
                      {Object.keys(IDE_FILES).map((file) => (
                        <button
                          key={file}
                          type="button"
                          className={`v-ide__file-btn${activeFile === file ? " is-active" : ""}`}
                          onClick={() => setActiveFile(file)}
                        >
                          <span>{file}</span>
                          <em className="v-ide__added">+ Owned</em>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="v-why__copy">
                <h3 className="v-h3">Written scope. Real source code.</h3>
                <p className="v-body-lg">
                  No locked-down page builders or mysterious subscriptions. Click
                  through the files above — every project lands as clean,
                  modular, inspectable source code in your repository.
                </p>
              </div>
            </article>

            {/* SHOWCASE 03: Interactive Timing & Feel Playground */}
            <article
              ref={cardRefs[2]}
              data-rail-idx="2"
              className="v-why__article"
            >
              <div className="v-stage v-stage--lab" data-reveal="curtain">
                <div className="v-lab__preview">
                  <div
                    key={`${playNonce}-${easingId}-${duration}-${stagger}`}
                    className="v-lab__stage-text"
                  >
                    {replayWords.map((word, idx) => (
                      <span
                        key={`${word}-${idx}`}
                        className="v-lab__word"
                        style={{
                          animationDuration: `${duration}s`,
                          animationDelay: `${idx * stagger}ms`,
                          animationTimingFunction: currentEasing.css,
                        }}
                      >
                        {word === "interaction" ? (
                          <em className="v-accent-text">{word}</em>
                        ) : (
                          word
                        )}{" "}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="v-lab__replay"
                    onClick={() => setPlayNonce((n) => n + 1)}
                  >
                    <RotateCcw size={13} aria-hidden="true" /> Replay reveal
                  </button>
                </div>

                <div className="v-lab__controls">
                  <div className="v-lab__control">
                    <div className="v-lab__label">
                      <span>Duration</span>
                      <code>{duration.toFixed(1)}s</code>
                    </div>
                    <input
                      type="range"
                      min="0.4"
                      max="1.8"
                      step="0.1"
                      value={duration}
                      aria-label="Animation duration in seconds"
                      onChange={(e) => {
                        setDuration(parseFloat(e.target.value));
                        setPlayNonce((n) => n + 1);
                      }}
                    />
                  </div>

                  <div className="v-lab__control">
                    <div className="v-lab__label">
                      <span>Word Stagger</span>
                      <code>{stagger}ms</code>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="120"
                      step="5"
                      value={stagger}
                      aria-label="Word stagger delay in milliseconds"
                      onChange={(e) => {
                        setStagger(parseInt(e.target.value, 10));
                        setPlayNonce((n) => n + 1);
                      }}
                    />
                  </div>

                  <div className="v-lab__control">
                    <div className="v-lab__label">
                      <span>Easing Curve</span>
                      <code>{currentEasing.label}</code>
                    </div>
                    <div
                      className="v-lab__easings"
                      role="group"
                      aria-label="Select animation easing"
                    >
                      {EASING_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          className={easingId === preset.id ? "is-active" : ""}
                          aria-pressed={easingId === preset.id}
                          onClick={() => {
                            setEasingId(preset.id);
                            setPlayNonce((n) => n + 1);
                          }}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="v-why__copy">
                <h3 className="v-h3">Your brand, your pace.</h3>
                <p className="v-body-lg">
                  Motion is calibrated to reinforce clarity — never distract from
                  your message. Tune the live timing sliders above to feel the
                  restraint we engineer into every production interface.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

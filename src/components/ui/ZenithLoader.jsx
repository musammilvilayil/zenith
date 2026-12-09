import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import zMark from "@/assets/brand/zenith-z.webp";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Full-screen Zenith Softworks brand preloader + subtle top route-change bar.
 * - SSR & hydration-safe: initial render is null so static HTML matches client
 *   hydration 1:1 (zero hydration warnings, unobstructed SEO crawlers), then
 *   mounts synchronously in useLayoutEffect before browser paint.
 * - Displays the transparent electric-blue Zenith Z logo inside a precision
 *   architectural corner reticle with orbital cobalt ring & pixel sparks.
 * - Smoothly counts 000 -> 100 in IBM Plex Mono, dispatches "zenith:loader-exit"
 *   to synchronize the hero reveal, unveils via upward curtain sweep, and unmounts.
 */
export default function ZenithLoader() {
  const { pathname } = useLocation();
  const [phase, setPhase] = useState("idle");
  const [progress, setProgress] = useState(0);
  const [routeLoading, setRouteLoading] = useState(false);
  const firstRouteRef = useRef(true);
  const logoWrapRef = useRef(null);

  // Arm loader synchronously before first browser paint (client-only, hydration-safe)
  useIsomorphicLayoutEffect(() => {
    window.__zenithLoaderActive = true;
    setPhase((prev) => (prev === "idle" ? "loading" : prev));
  }, []);

  // Subtle top electric-blue beam on SPA route switches
  useEffect(() => {
    if (firstRouteRef.current) {
      firstRouteRef.current = false;
      return undefined;
    }
    setRouteLoading(true);
    const t = window.setTimeout(() => setRouteLoading(false), 420);
    return () => window.clearTimeout(t);
  }, [pathname]);

  const isActive = phase === "loading" || phase === "exiting";

  // Initial brand preloader lifecycle
  useEffect(() => {
    if (typeof window === "undefined" || !isActive) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const signalExit = () => {
      window.__zenithLoaderActive = false;
      window.dispatchEvent(new CustomEvent("zenith:loader-exit"));
      setPhase("exiting");
    };

    if (reduced) {
      setProgress(100);
      const t1 = window.setTimeout(signalExit, 180);
      const t2 = window.setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        setPhase("done");
      }, 420);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.__zenithLoaderActive = false;
        document.body.style.overflow = prevOverflow;
      };
    }

    // Subtle Anime.js kinetic pulse on the Zenith Z mark
    let animCancelled = false;
    let logoAnim;
    import("animejs").then(({ animate }) => {
      if (animCancelled || !logoWrapRef.current) return;
      const img = logoWrapRef.current.querySelector(".z-loader__logo");
      if (img) {
        logoAnim = animate(img, {
          scale: [0.86, 1.04, 1],
          opacity: [0, 1],
          duration: 620,
          ease: "outExpo",
        });
      }
    });

    // Smooth ease-out 0 -> 100 progress synchronized with document readiness
    let startTime = null;
    const minDuration = 1050;
    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;
    let loadFallbackTimer = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      exitTimer = window.setTimeout(() => {
        signalExit();
        doneTimer = window.setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          setPhase("done");
        }, 680);
      }, 150);
    };

    const tick = (now) => {
      if (startTime === null) startTime = now;
      const elapsed = Math.max(0, now - startTime);
      const t = Math.max(0, Math.min(1, elapsed / minDuration));
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.max(0, Math.min(99, Math.round(eased * 100)));
      setProgress(pct);

      if (t >= 1) {
        if (document.readyState === "complete") {
          finish();
        } else {
          window.addEventListener("load", finish, { once: true });
          loadFallbackTimer = window.setTimeout(finish, 450);
        }
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const onKey = (e) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      animCancelled = true;
      logoAnim?.pause?.();
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.clearTimeout(loadFallbackTimer);
      window.removeEventListener("load", finish);
      window.removeEventListener("keydown", onKey);
      window.__zenithLoaderActive = false;
      document.body.style.overflow = prevOverflow;
    };
  }, [isActive]);

  const padded = String(progress).padStart(3, "0");

  return (
    <>
      {/* Subtle 2px Electric-Blue route transition indicator */}
      {routeLoading && <div className="z-route-bar" aria-hidden="true" />}

      {isActive && (
        <div
          className={`z-loader${phase === "exiting" ? " is-exiting" : ""}`}
          role="status"
          aria-live="polite"
          aria-label={`Loading Zenith Softworks ${progress}%`}
        >
          {/* Ambient sweeping concentric arcs */}
          <svg
            className="z-loader__arcs"
            viewBox="0 0 800 800"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="z-ld-arc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0066ff" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#cfe3ff" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#0066ff" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <circle cx="400" cy="400" r="240" stroke="url(#z-ld-arc)" strokeWidth="1.5" strokeDasharray="160 40 260 60" />
            <circle cx="400" cy="400" r="320" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <circle cx="400" cy="400" r="165" stroke="rgba(0,102,255,0.22)" strokeWidth="1" />
          </svg>

          {/* Center Architectural Reticle + Zenith Transparent Blue Z Logo */}
          <div ref={logoWrapRef} className="z-loader__center">
            <div className="z-loader__frame">
              <span className="z-loader__corner z-loader__corner--tl" aria-hidden="true" />
              <span className="z-loader__corner z-loader__corner--tr" aria-hidden="true" />
              <span className="z-loader__corner z-loader__corner--bl" aria-hidden="true" />
              <span className="z-loader__corner z-loader__corner--br" aria-hidden="true" />

              <span className="z-loader__orbit" aria-hidden="true" />

              <img
                src={zMark}
                alt="Zenith Softworks"
                width="92"
                height="92"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="z-loader__logo"
              />

              {/* Floating Zenith electric-blue pixel sparks */}
              <span className="z-loader__sparks" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>

            <div className="z-loader__brand" translate="no">
              <strong>
                ZENITH<span>.</span>
              </strong>
              <small>INDEPENDENT TECHNOLOGY STUDIO</small>
            </div>
          </div>

          {/* Bottom Swiss Monospace Progress Bar & 000 -> 100 Counter */}
          <div className="z-loader__foot">
            <div className="z-loader__foot-row">
              <span className="z-loader__status">
                <i aria-hidden="true" /> LOADING EXPERIENCE
              </span>
              <span className="z-loader__counter">
                {padded}
                <small>%</small>
              </span>
            </div>
            <div className="z-loader__track" aria-hidden="true">
              <span
                className="z-loader__fill"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

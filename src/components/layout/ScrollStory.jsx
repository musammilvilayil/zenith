import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Multi-layer GSAP ScrollTrigger reveal choreographer:
 * - Masked display/heading rises ([data-reveal="heading"])
 * - Curtain clip-path + zoom-settle media unveils ([data-reveal="curtain"])
 * - Staggered row/card cascades ([data-reveal="stagger"])
 * - Safe instant-visibility fallback for hash jumps, above-fold elements,
 *   and prefers-reduced-motion.
 */
export default function ScrollStory() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (hash || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const main = document.querySelector("main#main-content");
    if (!main) return undefined;

    let cancelled = false;
    let ctx;
    let cleanupLoaderHook;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const vh = window.innerHeight || 900;

          // 1. Masked Hero entrance (synced with ZenithLoader curtain lift on first load)
          const heroLines = main.querySelectorAll("[data-hero-line]");
          const heroFade = main.querySelectorAll("[data-hero-fade]");

          if (heroLines.length || heroFade.length) {
            if (window.__zenithLoaderActive) {
              if (heroLines.length) gsap.set(heroLines, { yPercent: 112, opacity: 0 });
              if (heroFade.length) gsap.set(heroFade, { y: 22, opacity: 0 });

              let played = false;
              const playHero = () => {
                if (played || cancelled) return;
                played = true;
                if (heroLines.length) {
                  gsap.to(heroLines, {
                    yPercent: 0,
                    opacity: 1,
                    duration: 1.02,
                    delay: 0.14,
                    stagger: 0.1,
                    ease: "expo.out",
                    clearProps: "transform,opacity",
                  });
                }
                if (heroFade.length) {
                  gsap.to(heroFade, {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    delay: 0.34,
                    stagger: 0.09,
                    ease: "expo.out",
                    clearProps: "transform,opacity",
                  });
                }
              };

              window.addEventListener("zenith:loader-exit", playHero, { once: true });
              const fallbackId = window.setTimeout(playHero, 2200);
              cleanupLoaderHook = () => {
                window.removeEventListener("zenith:loader-exit", playHero);
                window.clearTimeout(fallbackId);
              };
            } else {
              if (heroLines.length) {
                gsap.from(heroLines, {
                  yPercent: 112,
                  opacity: 0,
                  duration: 1.02,
                  stagger: 0.1,
                  ease: "expo.out",
                  clearProps: "transform,opacity",
                });
              }
              if (heroFade.length) {
                gsap.from(heroFade, {
                  y: 22,
                  opacity: 0,
                  duration: 0.9,
                  delay: 0.24,
                  stagger: 0.09,
                  ease: "expo.out",
                  clearProps: "transform,opacity",
                });
              }
            }
          }

          // 2. Hero concentric arcs gentle scroll parallax
          const heroArcs = main.querySelector(".v-hero__bg");
          const heroSec = main.querySelector(".v-hero");
          if (heroArcs && heroSec) {
            gsap.to(heroArcs, {
              y: 96,
              ease: "none",
              scrollTrigger: {
                trigger: heroSec,
                start: "top top",
                end: "bottom top",
                scrub: 0.8,
              },
            });
          }

          // 3. Section headings smooth upward reveal
          const headings = [...main.querySelectorAll("[data-reveal='heading']")].filter(
            (el) => el.getBoundingClientRect().top > vh * 0.9
          );
          headings.forEach((heading) => {
            gsap.from(heading, {
              y: 34,
              opacity: 0,
              duration: 0.88,
              ease: "expo.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: heading,
                start: "top 88%",
                once: true,
              },
            });
          });

          // 4. Curtain clip-path + soft scale settle for visual media frames
          const curtains = [...main.querySelectorAll("[data-reveal='curtain']")].filter(
            (el) => el.getBoundingClientRect().top > vh * 0.9
          );
          curtains.forEach((frame) => {
            gsap.from(frame, {
              clipPath: "inset(10% 0% 0% 0%)",
              y: 26,
              opacity: 0.15,
              duration: 0.95,
              ease: "expo.out",
              clearProps: "clipPath,transform,opacity",
              scrollTrigger: {
                trigger: frame,
                start: "top 88%",
                once: true,
              },
            });
          });

          // 5. Staggered child cascades for rows, cards, and feature lists
          // Skip .tpl-grid on mobile (< 820px) so GSAP transforms never conflict with sticky card-stacking
          const staggerGroups = [
            ...main.querySelectorAll("[data-reveal='stagger']"),
          ].filter(
            (el) =>
              el.getBoundingClientRect().top > vh * 0.9 &&
              !(window.innerWidth < 820 && el.classList.contains("tpl-grid"))
          );

          staggerGroups.forEach((group) => {
            const kids = group.querySelectorAll(":scope > *");
            if (!kids.length) return;
            gsap.from(kids, {
              y: 24,
              opacity: 0,
              duration: 0.72,
              stagger: 0.065,
              ease: "expo.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: group,
                start: "top 86%",
                once: true,
              },
            });
          });

          // 6. Clean fallback for inner-page sections without custom reveal attributes
          const plainSections = [
            ...main.querySelectorAll(":scope > section"),
          ].filter(
            (sec) =>
              !sec.classList.contains("v-hero") &&
              !sec.classList.contains("page-hero") &&
              !sec.classList.contains("tpl-hero") &&
              !sec.classList.contains("tpl-corridor") &&
              !sec.classList.contains("v-manifesto") &&
              !sec.classList.contains("v-pillars") &&
              !sec.querySelector("[data-reveal]") &&
              sec.getBoundingClientRect().top > vh * 0.92
          );

          plainSections.forEach((sec) => {
            gsap.from(sec, {
              y: 24,
              opacity: 0,
              duration: 0.78,
              ease: "expo.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sec,
                start: "top 88%",
                once: true,
              },
            });
          });
        }, main);
      }
    );

    return () => {
      cancelled = true;
      cleanupLoaderHook?.();
      ctx?.revert();
    };
  }, [pathname, hash]);

  return null;
}

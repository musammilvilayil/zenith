import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Restrained GSAP scroll entrance system aligned with Taste Skill & Hyperiux Vault:
 * deliberate GPU-composited reveals (opacity + translateY) with clean unmount cleanup.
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

    const sections = [...main.querySelectorAll(":scope > section")].filter(
      (section) =>
        !section.classList.contains("v-hero") &&
        !section.classList.contains("page-hero") &&
        !section.classList.contains("v-manifesto") &&
        !section.classList.contains("v-pillars") &&
        section.getBoundingClientRect().top > window.innerHeight * 0.92
    );

    if (!sections.length || !("IntersectionObserver" in window)) {
      return undefined;
    }

    let cancelled = false;
    let observer;
    let ctx;

    import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        sections.forEach((sec) => gsap.set(sec, { autoAlpha: 0, y: 22 }));
      }, main);

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            observer.unobserve(entry.target);
            const target = entry.target;
            gsap.to(target, {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              ease: "expo.out",
              clearProps: "transform,opacity,visibility",
            });
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
      );

      sections.forEach((sec) => observer.observe(sec));
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      ctx?.revert();
    };
  }, [pathname, hash]);

  return null;
}

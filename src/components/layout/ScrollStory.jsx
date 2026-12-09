import { useEffect } from "react";
import { useLocation } from "react-router";

/** Subtle GSAP scroll reveals matching Numera's smooth card/step entrance timing. */
export default function ScrollStory() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const main = document.querySelector("main#main-content");
    if (!main) return undefined;

    const sections = [...main.querySelectorAll(":scope > section")];
    if (!sections.length) return undefined;

    let cancelled = false;
    let observer;
    let ctx;

    const belowFold = sections.filter(
      (section) =>
        !section.classList.contains("num-hero") &&
        !section.classList.contains("page-hero") &&
        section.getBoundingClientRect().top > window.innerHeight * 0.92
    );

    if (belowFold.length && "IntersectionObserver" in window) {
      import("gsap").then(({ gsap }) => {
        if (cancelled) return;
        ctx = gsap.context(() => {
          belowFold.forEach((section) => {
            gsap.set(section, { autoAlpha: 0, y: 24 });
          });
        }, main);

        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              observer.unobserve(entry.target);
              const target = entry.target;
              const items = target.querySelectorAll(
                ".svc-card, .bento__card, .num-step, .track-card, .work-card, .plate, .schedule__row"
              );
              gsap.to(target, {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                ease: "expo.out",
                clearProps: "transform,opacity,visibility",
              });
              if (items.length > 0 && items.length <= 8) {
                gsap.fromTo(
                  items,
                  { y: 18, opacity: 0.25 },
                  {
                    y: 0,
                    opacity: 1,
                    duration: 0.62,
                    stagger: 0.08,
                    ease: "expo.out",
                    clearProps: "transform,opacity",
                  }
                );
              }
            });
          },
          { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
        );

        belowFold.forEach((section) => observer.observe(section));
      });
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}

import { useEffect, useRef } from "react";

/**
 * Four stations on one dimension chain. The written-scope station is the one
 * marked threshold: nothing is built until it carries the approval stamp.
 * When the chain first scrolls into view, GSAP (loaded on demand) plots the
 * line, then the stations, then the stamp. Without JS, or with reduced motion,
 * everything is simply drawn.
 */
export default function ProcessChain({ steps, gate = 1, stamp = "Approved in writing" }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    // The plotted chain only exists on wide screens; stacked steps stay drawn.
    if (!window.matchMedia("(min-width: 1024px)").matches) return undefined;
    // Already on screen at load: leave it drawn rather than flash it away.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return undefined;

    let ctx;
    let observer;
    let cancelled = false;

    import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const line = el.querySelector(".chain__line path");
        gsap.set(line, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(".chain__step", { autoAlpha: 0, y: 16 });
        gsap.set(".stamp", { autoAlpha: 0, scale: 1.25 });
      }, el);

      observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        ctx.add(() => {
          gsap.timeline({ defaults: { ease: "expo.out" } })
            .to(".chain__line path", { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" })
            .to(".chain__step", { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.18 }, 0.15)
            .to(".stamp", { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, ">-0.2");
        });
      }, { threshold: 0.2 });
      observer.observe(el);
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <div className="chain" ref={root}>
      <div className="chain__line" aria-hidden="true">
        <svg viewBox="0 0 1000 30" preserveAspectRatio="none">
          <path d="M0 15H1000" pathLength="1" fill="none" stroke="var(--red)" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
          {[0, 250, 500, 750, 1000].map((x) => (
            <path key={x} d={`M${x} 4V26`} fill="none" stroke="var(--red)" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
      </div>
      {steps.map(([title, text], i) => (
        <div className={"chain__step" + (i === gate ? " chain__step--gate" : "")} key={title}>
          <span className="balloon" aria-hidden="true">{i + 1}</span>
          <h3>{title}</h3>
          <p>{text}</p>
          {i === gate && <span className="stamp">{stamp}</span>}
        </div>
      ))}
    </div>
  );
}

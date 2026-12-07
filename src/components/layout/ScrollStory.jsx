import { useEffect, useState } from "react";
import { useLocation } from "react-router";

/** Adds viewport reveals to page sections without changing their content or order. */
export default function ScrollStory() {
  const { pathname } = useLocation();
  const [chapters, setChapters] = useState([]);
  const [activeChapter, setActiveChapter] = useState(0);
  useEffect(() => {
    const main = document.querySelector("main#main-content");
    if (!main) return undefined;

    const sections = [...main.children].filter((element) => element.tagName === "SECTION");
    if (!sections.length) { setChapters([]); return undefined; }
    const originalIds = new Map();
    const items = sections.map((section, index) => {
      const headingId = section.getAttribute("aria-labelledby");
      const heading = headingId ? document.getElementById(headingId) : null;
      const label = heading?.textContent?.trim() || section.getAttribute("aria-label");
      if (!label) return null;
      if (!section.id) {
        const id = `story-chapter-${index + 1}`;
        originalIds.set(section, section.hasAttribute("id") ? section.id : null);
        section.id = id;
      }
      return { id: section.id, label, section };
    }).filter(Boolean);
    setChapters(items);
    setActiveChapter(0);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      sections.forEach((section) => {
        if (!section.classList.contains("hero") && !section.classList.contains("live-carousel")) section.classList.add("story-reveal");
      });
      main.dataset.storyReady = "true";
    }

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return () => {
        sections.forEach((section) => section.classList.remove("story-reveal", "is-visible"));
        originalIds.forEach((id, section) => { if (id === null) section.removeAttribute("id"); else section.id = id; });
        delete main.dataset.storyReady;
      };
    }

    const revealObserver = !reducedMotion ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;
    sections.filter((section) => section.classList.contains("story-reveal")).forEach((section) => revealObserver?.observe(section));

    const chapterObserver = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).at(-1);
      if (!current) return;
      const index = items.findIndex((item) => item.section === current.target);
      if (index >= 0) setActiveChapter(index);
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    items.forEach(({ section }) => chapterObserver.observe(section));

    return () => {
      revealObserver?.disconnect();
      chapterObserver.disconnect();
      sections.forEach((section) => section.classList.remove("story-reveal", "is-visible"));
      originalIds.forEach((id, section) => { if (id === null) section.removeAttribute("id"); else section.id = id; });
      delete main.dataset.storyReady;
    };
  }, [pathname]);

  if (chapters.length < 4) return null;
  return (
    <nav className="story-rail" aria-label="Page sections">
      <ol>{chapters.map((chapter, index) => (
        <li key={chapter.id}>
          <a href={`#${chapter.id}`} aria-label={chapter.label} aria-current={index === activeChapter ? "step" : undefined} title={chapter.label}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          </a>
        </li>
      ))}</ol>
    </nav>
  );
}

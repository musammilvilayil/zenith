import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import { CASE_STUDIES, CASE_STUDY_PILLARS } from "@/data/work";
import NotFoundPage from "./NotFoundPage";

export default function WorkDetailPage() {
  const { slug } = useParams();
  const index = CASE_STUDIES.findIndex((item) => item.slug === slug);
  const project = CASE_STUDIES[index];
  if (!project) return <NotFoundPage />;

  const prev = CASE_STUDIES[(index - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <main className="vault-case">
      <PageHead />
      <header className="vault-case__hero">
        <div className="wrap">
          <div className="vault-case__eyebrow">
            <Link to="/projects/">Selected work</Link><span aria-hidden="true">/</span>
            <span>{project.index} — {project.category}</span>
          </div>
          <div className="vault-case__hero-grid">
            <div>
              <p className="kicker">Zenith Softworks · Case study</p>
              <h1 className="vault-case__title">{project.title}<span>.</span></h1>
              <p className="vault-case__intro">{project.summary}</p>
              <div className="vault-case__hero-actions">
                <Link className="btn btn--accent" to="/contact/?type=business">Build something similar <ArrowUpRight size={17} /></Link>
                <span className="vault-case__scope">{project.scope}</span>
              </div>
            </div>
            <div className="vault-case__hero-aside">
              <span className="vault-case__aside-label">Project focus</span>
              <p>{project.focus}</p>
              <span className="vault-case__aside-index">{project.index}</span>
            </div>
          </div>
        </div>
      </header>

      <section className="vault-case__visual" aria-label={project.title + " project visual"}>
        <div className="wrap">
          <div className="vault-case__image-frame">
            <img src={project.image} alt={project.imageAlt} width="1376" height="768" fetchPriority="high" />
            <div className="vault-case__image-caption"><span>Product / interface direction</span><span>{project.title} · {project.index}</span></div>
          </div>
        </div>
      </section>

      <section className="vault-case__overview section" aria-labelledby="case-overview">
        <div className="wrap vault-case__overview-grid">
          <div className="vault-case__section-label"><span>01</span><span>Overview</span></div>
          <div className="vault-case__overview-copy">
            <h2 id="case-overview">A clearer system.<br />A more useful experience.</h2>
            <p>{project.homeSummary || project.summary}</p>
            <div className="vault-case__facts">
              <div><span>Discipline</span><strong>{project.category}</strong></div>
              <div><span>Scope</span><strong>{project.scope}</strong></div>
              <div><span>Core focus</span><strong>{project.focus}</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="vault-case__story section section--deep" aria-labelledby="case-story">
        <div className="wrap">
          <div className="vault-case__story-head">
            <div className="vault-case__section-label"><span>02</span><span>From challenge to solution</span></div>
            <h2 id="case-story">Good software starts<br />with the right question.</h2>
          </div>
          <div className="vault-case__story-grid">
            <article><span className="vault-case__micro">The challenge</span><h3>What needed to change</h3><p>{project.problem}</p></article>
            <article><span className="vault-case__micro">The response</span><h3>How we approached it</h3><p>{project.solution}</p></article>
          </div>
        </div>
      </section>

      <section className="vault-case__process section" aria-labelledby="case-process">
        <div className="wrap">
          <div className="vault-case__process-head">
            <div className="vault-case__section-label"><span>03</span><span>Execution</span></div>
            <h2 id="case-process">A thoughtful process.<br />A maintainable result.</h2>
          </div>
          <div className="vault-case__process-list">
            {CASE_STUDY_PILLARS.map((pillar, i) => (
              <article className="vault-case__process-item" key={pillar.num}>
                <span className="vault-case__process-number">{String(i + 1).padStart(2, "0")}</span>
                <h3>{pillar.title}</h3><p>{pillar.description}</p>
                <span className="vault-case__process-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="vault-case__stack section section--deep" aria-labelledby="case-stack">
        <div className="wrap vault-case__stack-grid">
          <div><div className="vault-case__section-label"><span>04</span><span>Technology</span></div><h2 id="case-stack">The tools behind<br />the experience.</h2></div>
          <div className="vault-case__stack-tags">{project.stack.map((tech) => <span key={tech}>{tech}<ArrowUpRight size={14} /></span>)}</div>
        </div>
      </section>

      <nav className="vault-case__project-nav wrap" aria-label="Browse case studies">
        <Link to={`/projects/${prev.slug}/`}><span><ArrowLeft size={15} /> Previous project</span><strong>{prev.title}</strong></Link>
        <Link to={`/projects/${next.slug}/`} className="vault-case__next"><span>Next project <ArrowRight size={15} /></span><strong>{next.title}</strong></Link>
      </nav>
      <div className="wrap vault-case__cta"><CtaBanner /></div>
    </main>
  );
}

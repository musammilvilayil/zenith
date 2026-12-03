import { Link } from "react-router";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import PageHero from "@/components/ui/PageHero";
import { CASE_STUDIES } from "@/data/work";
import { LIVE_WEBSITE_WORK } from "@/data/liveWebsiteWork";
import { sheetFor } from "@/lib/sheet";

export default function WorkPage() {
  return (
    <>
      <PageHead />
      <PageHero
        title="Client projects built around real constraints"
        description="Each project starts with a specific operational problem and becomes a product that people can understand, use and maintain."
        meta={`${CASE_STUDIES.length} product case studies · Cloud, healthcare, safety and collaboration`}
      />

      <section className="section section--deep section--rule" aria-labelledby="live-work-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <p className="label">Selected websites</p>
              <h2 id="live-work-title" className="h2">Homepage previews</h2>
            </div>
            <p className="lede">Explore the actual homepage of each website. Select a preview to open the live project.</p>
          </div>
          <div className="plates">
            {LIVE_WEBSITE_WORK.map((project, i) => (
              <article className="plate" key={project.name}>
                <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} homepage`} style={{ display: "block", overflow: "hidden", border: "1px solid var(--line, #333)", borderRadius: 8, background: "#111" }}>
                  <div style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden" }}>
                    <iframe
                      src={project.liveUrl}
                      title={`${project.name} homepage preview`}
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin"
                      tabIndex={-1}
                      style={{ width: "1280px", height: "800px", border: 0, transform: "scale(0.32)", transformOrigin: "top left", pointerEvents: "none" }}
                    />
                    <span className="label" style={{ position: "absolute", left: 12, bottom: 12, padding: "6px 9px", background: "rgba(0,0,0,.8)", borderRadius: 4 }}>Homepage · {String(i + 1).padStart(2, "0")}</span>
                  </div>
                </a>
                <div style={{ paddingTop: 16 }}>
                  <h3 className="h3">{project.name}</h3>
                  <p className="label" style={{ marginTop: 6 }}>{project.category} · {project.credit}</p>
                  <p style={{ marginTop: 8 }}>{project.description}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 14 }}>
                    <a className="tlink" href={project.liveUrl} target="_blank" rel="noreferrer">Open live website <ExternalLink size={15} aria-hidden="true" /></a>
                    {project.repositoryUrl && <a className="tlink" href={project.repositoryUrl} target="_blank" rel="noreferrer">GitHub repository <ArrowUpRight size={15} aria-hidden="true" /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-print" aria-label="Product case studies">
        <div className="wrap">
          <div className="plates">
            {CASE_STUDIES.map((project, i) => (
              <article className="plate" key={project.slug}>
                <div className="cyan-link">
                  <Link to={`/projects/${project.slug}/`} tabIndex={-1} aria-hidden="true">
                    <div className="cyan">
                      <img src={project.image} alt="" width="1376" height="768" loading={i === 0 ? "eager" : "lazy"} decoding="async" />
                    </div>
                  </Link>
                  <div className="detail__bar" style={{ marginTop: 14, borderBottom: 0, paddingBottom: 0 }}>
                    <span className="balloon" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                    <span className="label">Detail {String.fromCharCode(65 + i)} · Illustrative render, not to scale</span>
                    <span className="detail__ref">{sheetFor(`/projects/${project.slug}/`).number}</span>
                  </div>
                </div>
                <div>
                  <h2><Link to={`/projects/${project.slug}/`}>{project.title}</Link></h2>
                  <p className="lede" style={{ marginTop: 14 }}>{project.summary}</p>
                  <dl className="spec">
                    <div><dt>Type</dt><dd>{project.category}</dd></div>
                    <div><dt>Scope</dt><dd>{project.scope}</dd></div>
                    <div><dt>Focus</dt><dd>{project.focus}</dd></div>
                  </dl>
                  <Link to={`/projects/${project.slug}/`} className="tlink" style={{ marginTop: 18 }}>See the {project.title} project <ArrowUpRight size={17} aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Have a similar challenge?" />
    </>
  );
}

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

      <section className="section section--deep section--rule" aria-labelledby="live-work-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <p className="label">Selected websites</p>
              <h2 id="live-work-title" className="h2">Live work, made for real brands</h2>
            </div>
            <p className="lede">A selection of websites I have worked on across freelance, personal and company projects. Open each live site to explore the finished experience.</p>
          </div>
          <div>
            {LIVE_WEBSITE_WORK.map((project, i) => (
              <article className="register__row" key={project.name} style={{ gridTemplateColumns: "64px minmax(0, 1fr) auto", gap: 20, alignItems: "center" }}>
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="h3">{project.name}</h3>
                  <p className="label" style={{ marginTop: 6 }}>{project.category} · {project.credit}</p>
                  <p style={{ marginTop: 8, maxWidth: 640 }}>{project.description}</p>
                  {project.repositoryUrl && (
                    <a className="tlink" href={project.repositoryUrl} target="_blank" rel="noreferrer" style={{ marginTop: 10 }}>Repository <ArrowUpRight size={15} aria-hidden="true" /></a>
                  )}
                </div>
                <a className="tlink" href={project.liveUrl} target="_blank" rel="noreferrer">Visit live site <ExternalLink size={16} aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Have a similar challenge?" />
    </>
  );
}

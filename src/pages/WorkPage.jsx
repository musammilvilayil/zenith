import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import PageHero from "@/components/ui/PageHero";
import { CASE_STUDIES } from "@/data/work";

export default function WorkPage() {
  return (
    <>
      <PageHead />
      <PageHero
        title="Client projects built around real constraints"
        description="Each project starts with a specific operational problem and becomes a product that people can understand, use and maintain."
        meta={`${CASE_STUDIES.length} client projects · Cloud, healthcare, safety and collaboration`}
      />

      <section className="section on-print" aria-label="Projects">
        <div className="wrap">
          <div className="plates">
            {CASE_STUDIES.map((project, i) => (
              <article className="plate" key={project.slug}>
                <Link to={`/projects/${project.slug}/`} className="cyan-link" tabIndex={-1} aria-hidden="true">
                  <div className="cyan">
                    <img src={project.image} alt="" width="1376" height="768" loading={i === 0 ? "eager" : "lazy"} decoding="async" />
                  </div>
                </Link>
                <div>
                  <span className="label">{project.category}</span>
                  <h2 style={{ marginTop: 8 }}><Link to={`/projects/${project.slug}/`}>{project.title}</Link></h2>
                  <p className="lede" style={{ marginTop: 14 }}>{project.summary}</p>
                  <dl className="spec">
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

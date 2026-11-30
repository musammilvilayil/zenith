import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import PageHero from "@/components/ui/PageHero";
import { CASE_STUDIES } from "@/data/work";
import { sheetFor } from "@/lib/sheet";

export default function WorkPage() {
  return (
    <>
      <PageHead />
      <PageHero
        title="BCA and BTech final-year projects we built"
        description="Final-year software projects we developed for BCA and BTech students, each built around a real-world problem and a working system the student can explain."
        meta={`${CASE_STUDIES.length} student projects · Cloud, healthcare, safety and collaboration`}
      />

      <section className="section on-print" aria-label="Projects">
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

      <CtaBanner title="Planning a final-year project like these?" description="Send your course, topic and deadline. We check feasibility and reply with a scope you can take to your guide." primaryLabel="Discuss your project" primaryHref="/contact/?type=student" />
    </>
  );
}

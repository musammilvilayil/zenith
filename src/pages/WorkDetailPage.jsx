import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import PageHero from "@/components/ui/PageHero";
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
    <>
      <PageHead />
      <PageHero
        crumb={project.title}
        title={project.title}
        description={project.summary}
        actions={<><Link to="/contact/?type=student" className="btn btn--red">Discuss a similar project <ArrowRight size={18} aria-hidden="true" /></Link><Link to="/projects/" className="tlink">All projects</Link></>}
        meta={`Student project ${project.index} of ${String(CASE_STUDIES.length).padStart(2, "0")} · ${project.category}`}
      />

      <section className="section on-print" aria-labelledby="overview-title">
        <div className="wrap cols cols--7-5">
          <div>
            <div className="cyan" style={{ aspectRatio: "16 / 10" }}>
              <img src={project.image} alt={project.imageAlt} width="1376" height="768" fetchPriority="high" />
            </div>
            <div className="detail__bar" style={{ marginTop: 14, borderBottom: 0, paddingBottom: 0 }}>
              <span className="balloon" aria-hidden="true">A</span>
              <span className="label">Detail A · Illustrative render, not to scale</span>
              <span className="detail__ref">{project.title}</span>
            </div>
          </div>
          <div>
            <h2 id="overview-title" className="h2">{project.title} at a glance</h2>
            <dl className="spec" style={{ marginTop: 24 }}>
              <div><dt>Industry</dt><dd>{project.category}</dd></div>
              <div><dt>Scope</dt><dd>{project.scope}</dd></div>
              <div><dt>Focus</dt><dd>{project.focus}</dd></div>
            </dl>
            <p className="lede" style={{ marginTop: 24 }}>{project.homeSummary}</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="narrative-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="narrative-title" className="h2">From problem to product foundation</h2>
            <p className="lede">How the project moved from a problem statement to a working system the student could demonstrate and explain.</p>
          </div>
          <ol className="notes notes--2">
            {CASE_STUDY_PILLARS.map((pillar, i) => (
              <li key={pillar.num}>
                <span className="balloon" aria-hidden="true">{i + 1}</span>
                <div><h3>{pillar.title}</h3><p>{pillar.description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <nav aria-label="More projects" className="section section--deep section--rule" style={{ paddingBlock: 0 }}>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          <Link to={`/projects/${prev.slug}/`} className="register__row" style={{ gridTemplateColumns: "none", padding: "36px 0" }}>
            <span className="label"><ArrowLeft size={14} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} /> Previous project</span>
            <span className="h3">{prev.title}</span>
          </Link>
          <Link to={`/projects/${next.slug}/`} className="register__row" style={{ gridTemplateColumns: "none", padding: "36px 0", textAlign: "right" }}>
            <span className="label">Next project <ArrowRight size={14} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} /></span>
            <span className="h3">{next.title}</span>
          </Link>
        </div>
      </nav>

      <CtaBanner title="Planning a final-year project like this?" description="Send your course, topic and deadline. We check feasibility and reply with a scope you can take to your guide." primaryLabel="Discuss your project" primaryHref="/contact/?type=student" />
    </>
  );
}

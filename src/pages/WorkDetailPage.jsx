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

  const prev =
    CASE_STUDIES[(index - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <>
      <PageHead />
      <PageHero
        kicker={`Case Study ${project.index} · ${project.category}`}
        crumb={project.title}
        title={project.title}
        description={project.summary}
        actions={
          <>
            <Link to="/contact/?type=business" className="btn btn--accent">
              Discuss a Similar Project{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/projects/" className="tlink">
              All portfolio projects
            </Link>
          </>
        }
        meta={`Case study ${project.index} of ${String(CASE_STUDIES.length).padStart(2, "0")} · ${project.scope}`}
      />

      <section
        className="section section--deep"
        aria-labelledby="overview-title"
      >
        <div className="wrap cols cols--7-5">
          <div>
            <div className="cyan">
              <img
                src={project.image}
                alt={project.imageAlt}
                width="1376"
                height="768"
                fetchPriority="high"
              />
            </div>
            <div className="detail__bar">
              <span className="balloon" aria-hidden="true">
                {project.index}
              </span>
              <span className="label">
                Product visual overview · {project.category}
              </span>
              <span className="detail__ref">{project.title}</span>
            </div>
          </div>

          <div>
            <h2 id="overview-title" className="h2">
              {project.title} at a glance
            </h2>
            <dl className="spec" style={{ marginTop: 24 }}>
              <div>
                <dt>Category</dt>
                <dd>{project.category}</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>{project.scope}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>{project.focus}</dd>
              </div>
              <div>
                <dt>Problem</dt>
                <dd>{project.problem}</dd>
              </div>
              <div>
                <dt>Solution</dt>
                <dd>{project.solution}</dd>
              </div>
            </dl>
            <div
              className="stack-pills"
              style={{ marginTop: 22 }}
              aria-label="Technology and architecture stack"
            >
              {project.stack.map((tech) => (
                <span className="stack-pill" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section--rule"
        aria-labelledby="narrative-title"
      >
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <p className="kicker">Architecture &amp; execution</p>
              <h2 id="narrative-title" className="h2" style={{ marginTop: 14 }}>
                From operational friction to structured product.
              </h2>
            </div>
            <p className="lede">
              How the engagement moved from defining core user requirements to a
              maintainable digital system. Specific client details are kept
              confidential.
            </p>
          </div>
          <ol className="notes notes--2">
            {CASE_STUDY_PILLARS.map((pillar, i) => (
              <li key={pillar.num}>
                <span className="balloon" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <nav
        aria-label="More projects"
        className="section section--deep section--rule"
        style={{ paddingBlock: 0 }}
      >
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}
        >
          <Link
            to={`/projects/${prev.slug}/`}
            className="register__row"
            style={{ gridTemplateColumns: "none", padding: "32px 0", borderBottom: 0 }}
          >
            <span className="label">
              <ArrowLeft
                size={14}
                aria-hidden="true"
                style={{ display: "inline", verticalAlign: "-2px" }}
              />{" "}
              Previous project
            </span>
            <span className="h3">{prev.title}</span>
          </Link>
          <Link
            to={`/projects/${next.slug}/`}
            className="register__row"
            style={{
              gridTemplateColumns: "none",
              padding: "32px 0",
              textAlign: "right",
              borderBottom: 0,
            }}
          >
            <span className="label">
              Next project{" "}
              <ArrowRight
                size={14}
                aria-hidden="true"
                style={{ display: "inline", verticalAlign: "-2px" }}
              />
            </span>
            <span className="h3">{next.title}</span>
          </Link>
        </div>
      </nav>

      <CtaBanner
        kicker="Similar build in mind?"
        title="Let's plan a solution shaped around your workflow."
        primaryLabel="Start a Project"
        primaryHref="/contact/?type=business"
      />
    </>
  );
}

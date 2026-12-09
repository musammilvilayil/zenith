import { Link, useParams } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import Faq from "@/components/ui/Faq";
import ProcessChain from "@/components/ui/ProcessChain";
import { SITE } from "@/data/site";
import {
  STUDENT_AREAS,
  STUDENT_DELIVERABLES,
  STUDENT_FAQS,
  STUDENT_PROCESS,
  STUDENT_TRACKS,
} from "@/data/students";
import NotFoundPage from "./NotFoundPage";

const PROGRAMMES = [
  [
    "BCA",
    "bca-project-development",
    "Python, web and database applications built for BCA final-year project requirements.",
  ],
  [
    "BTech",
    "btech-project-development",
    "Full-stack, AI/ML, IoT and database-driven software for computer science and IT streams.",
  ],
  [
    "MCA",
    "mca-project-development",
    "Advanced web applications, APIs, databases and system integration for MCA final projects.",
  ],
];

const STEPS = [
  [
    STUDENT_PROCESS[0],
    "Course, topic, college guidelines and your submission date.",
  ],
  [
    STUDENT_PROCESS[2],
    "Features, pricing and milestones agreed in writing after a feasibility check.",
  ],
  [STUDENT_PROCESS[3], "Built and tested with you, module by module."],
  [
    STUDENT_PROCESS[4],
    "A clear code walkthrough so you can explain and defend it at viva.",
  ],
];

function StudentAside({ deliverables }) {
  return (
    <div className="sheet">
      <div className="sheet-bar">
        <span className="label">Included in student support</span>
        <span className="tag">BCA · BTech · MCA</span>
      </div>
      <ul
        className="list-grid"
        style={{ borderTop: 0, padding: "6px clamp(18px, 2.4vw, 28px) 10px" }}
      >
        {deliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function StudentProjectLandingPage() {
  const { slug } = useParams();
  const detail = slug ? STUDENT_TRACKS[slug] : null;
  if (slug && !detail) return <NotFoundPage />;

  const enquire = `/contact/?type=student${
    detail && slug !== "kerala"
      ? `&course=${encodeURIComponent(detail.label)}`
      : ""
  }`;

  return (
    <>
      <PageHead />
      <PageHero
        kicker="Dedicated Academic Track · Student Projects"
        crumb={detail ? `${detail.label} projects` : undefined}
        title={
          detail?.title || "BCA, BTech and MCA Project Development"
        }
        description={
          detail?.intro ||
          "Have a final-year project idea and need practical help turning it into a working application? Zenith Softworks supports BCA, BTech and MCA students with scoped implementation, agreed documentation and technical walkthroughs you can present at viva."
        }
        actions={
          <>
            <Link to={enquire} className="btn btn--accent">
              Discuss Your Project <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/student-project-ideas/" className="tlink">
              Browse 500 project ideas{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </>
        }
        aside={<StudentAside deliverables={STUDENT_DELIVERABLES} />}
        meta="Software & Hardware/IoT tracks · Guided code walkthroughs · Remote delivery"
      />

      {detail ? (
        <>
          <section
            className="section section--rule"
            aria-labelledby="areas-title"
          >
            <div className="wrap cols cols--5-7">
              <div>
                <p className="kicker">{detail.label} scope</p>
                <h2 id="areas-title" className="h2" style={{ marginTop: 14 }}>
                  Possible project directions
                </h2>
                <p className="lede" style={{ marginTop: 18 }}>
                  The final scope depends on your course requirements, topic,
                  timeline and technical feasibility.
                </p>
              </div>
              <ul className="list-grid list-grid--2">
                {detail.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </section>

          <section
            className="section section--deep section--rule"
            aria-labelledby="tech-title"
          >
            <div className="wrap cols cols--5-7">
              <h2 id="tech-title" className="h2">
                Technologies and implementation
              </h2>
              <div className="prose-measure">
                <p className="lede" style={{ color: "var(--dark-ink)" }}>
                  {detail.tech}
                </p>
                <p className="muted" style={{ marginTop: 18 }}>
                  We walk you through the architecture, modules, database schema
                  and core logic as part of handover so you can answer viva
                  questions confidently.
                </p>
                <dl className="spec" style={{ marginTop: 28 }}>
                  <div>
                    <dt>How we scope</dt>
                    <dd>{detail.faq}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <section
            className="section section--rule"
            aria-labelledby="who-title"
          >
            <div className="wrap">
              <div className="section-head section-head--split">
                <div>
                  <p className="kicker">Courses supported</p>
                  <h2 id="who-title" className="h2" style={{ marginTop: 14 }}>
                    Project development for computing students
                  </h2>
                </div>
                <p className="lede">
                  We work with BCA, BTech, MCA and computing students across
                  software and hardware streams. Every topic is checked for
                  feasibility before we confirm a scope.
                </p>
              </div>
              <div className="schedule">
                {PROGRAMMES.map(([name, path, text], idx) => (
                  <article className="schedule__row schedule__row--3" key={path}>
                    <div className="schedule__mark">
                      <span className="service-index" aria-hidden="true">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="schedule__title">
                      <h3>
                        <Link to={`/student-projects/${path}/`}>
                          {name} projects
                        </Link>
                      </h3>
                      <p>{text}</p>
                    </div>
                    <Link
                      className="tlink schedule__link"
                      to={`/student-projects/${path}/`}
                    >
                      See {name} project support{" "}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="section section--deep section--rule"
            aria-labelledby="areas-title"
          >
            <div className="wrap">
              <div className="section-head section-head--split">
                <div>
                  <p className="kicker">Domains &amp; technologies</p>
                  <h2 id="areas-title" className="h2" style={{ marginTop: 14 }}>
                    Project development areas
                  </h2>
                </div>
                <div className="chips">
                  {[
                    "python-project-development",
                    "ai-ml-project-development",
                    "web-development-projects",
                  ].map((key) => (
                    <Link
                      key={key}
                      className="chip"
                      to={`/student-projects/${key}/`}
                    >
                      {`${STUDENT_TRACKS[key].label} projects`}
                    </Link>
                  ))}
                </div>
              </div>
              <ul className="notes notes--2 notes--plain">
                {STUDENT_AREAS.map(([title, text]) => (
                  <li key={title}>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      <section
        className="section section--rule"
        aria-labelledby="process-title"
      >
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <p className="kicker">Step-by-step workflow</p>
              <h2 id="process-title" className="h2" style={{ marginTop: 14 }}>
                How student project support works
              </h2>
            </div>
            <p className="lede">
              Deliverables follow your agreed scope and college guidelines.
              Students are expected to participate actively and follow their
              institution&apos;s academic integrity rules.
            </p>
          </div>
          <ProcessChain steps={STEPS} gate={1} stamp="Scope agreed" />
        </div>
      </section>

      <section
        className="section section--deep section--rule"
        aria-labelledby="faq-title"
      >
        <div className="wrap cols cols--5-7">
          <div>
            <p className="kicker">Student FAQ</p>
            <h2 id="faq-title" className="h2" style={{ marginTop: 14 }}>
              Questions students ask
            </h2>
            <p className="lede" style={{ marginTop: 18 }}>
              Send your course, topic idea and submission deadline on WhatsApp
              or through the dedicated student enquiry form.
            </p>
          </div>
          <Faq
            items={
              detail
                ? [
                    [`How do you scope a ${detail.label} project?`, detail.faq],
                    ...STUDENT_FAQS,
                  ]
                : STUDENT_FAQS
            }
          />
        </div>
      </section>

      <CtaBanner
        kicker="Student project enquiry"
        title="Have a final-year project requirement?"
        description="Send your course, project topic, college guidelines and submission deadline. We check feasibility and reply with the next step."
        primaryLabel="Discuss Your Project"
        primaryHref={enquire}
        whatsappHref={SITE.whatsappStudentHref}
      />
    </>
  );
}

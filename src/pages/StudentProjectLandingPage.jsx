import { Link, useParams } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import Faq from "@/components/ui/Faq";
import RelatedGuides, { GUIDES_FOR } from "@/components/ui/RelatedGuides";
import ProcessChain from "@/components/ui/ProcessChain";
import ServiceGlyph from "@/components/ui/ServiceGlyph";
import { STUDENT_AREAS, STUDENT_DELIVERABLES, STUDENT_FAQS, STUDENT_PROCESS, STUDENT_TRACKS } from "@/data/students";
import { sheetFor } from "@/lib/sheet";
import NotFoundPage from "./NotFoundPage";

const PROGRAMMES = [
  ["BCA", "bca-project-development", "Python, web and database applications for BCA final-year projects."],
  ["BTech", "btech-project-development", "Full-stack, AI and database-driven software for computer science and IT."],
  ["MCA", "mca-project-development", "Advanced web applications, APIs and system integration for MCA."],
];

const STEPS = [
  [STUDENT_PROCESS[0], "Course, topic, college guidelines and your submission date."],
  [STUDENT_PROCESS[2], "Features and milestones agreed in writing, after a feasibility check."],
  [STUDENT_PROCESS[3], "Built and tested with you, module by module."],
  [STUDENT_PROCESS[4], "A walkthrough of the code, so you can explain it at your viva."],
];

function StudentAside({ deliverables }) {
  return (
    <div className="sheet" style={{ background: "var(--paper)" }}>
      <div className="sheet-bar"><span className="label">What you receive</span><ServiceGlyph name="student" /></div>
      <ul className="list-grid" style={{ borderTop: 0, padding: "4px clamp(18px, 2.4vw, 28px) 8px" }}>
        {deliverables.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export default function StudentProjectLandingPage() {
  const { slug } = useParams();
  const detail = slug ? STUDENT_TRACKS[slug] : null;
  if (slug && !detail) return <NotFoundPage />;
  const enquire = `/contact/?type=student${detail && slug !== "kerala" ? `&course=${encodeURIComponent(detail.label)}` : ""}`;

  return (
    <>
      <PageHead />
      <PageHero
        crumb={detail ? `${detail.label} projects` : undefined}
        title={detail?.title || "BCA, BTech and MCA Project Development in Kerala"}
        description={detail?.intro || "Have a project idea but need help turning it into a working application? Zenith Softworks provides academic software project development for students who need practical implementation support, agreed documentation and technical walkthroughs. Students should participate in understanding and presenting their project."}
        actions={<>
          <Link to={enquire} className="btn btn--red">Discuss your project <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link to="/student-project-ideas/" className="tlink">Browse 500 project ideas <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </>}
        aside={<StudentAside deliverables={STUDENT_DELIVERABLES} />}
        meta="Based in Kerala · Remote project delivery across India"
      />

      {detail ? (
        <>
          <section className="section" aria-labelledby="areas-title">
            <div className="wrap cols cols--5-7">
              <div>
                <h2 id="areas-title" className="h2">Possible project directions</h2>
                <p className="lede" style={{ marginTop: 18 }}>The final scope depends on your course requirements, topic, timeline and technical feasibility.</p>
              </div>
              <ul className="list-grid list-grid--2">
                {detail.areas.map((area) => <li key={area}>{area}</li>)}
              </ul>
            </div>
          </section>
          <section className="section section--deep" aria-labelledby="tech-title">
            <div className="wrap cols cols--5-7">
              <h2 id="tech-title" className="h2">Technologies and implementation</h2>
              <div className="prose-measure">
                <p className="lede" style={{ color: "var(--ink)" }}>{detail.tech}</p>
                <p className="muted" style={{ marginTop: 18 }}>We discuss the architecture, modules, database and implementation choices as part of the project walkthrough.</p>
                <dl className="spec" style={{ marginTop: 28 }}>
                  <div><dt>How we scope it</dt><dd style={{ fontWeight: 500 }}>{detail.faq}</dd></div>
                </dl>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="section" aria-labelledby="who-title">
            <div className="wrap">
              <div className="section-head section-head--split">
                <h2 id="who-title" className="h2">Project development for computing students</h2>
                <p className="lede">We discuss requirements from BCA, BTech, MCA and other computing programmes. Each project is evaluated individually before we confirm feasibility and scope.</p>
              </div>
              <div className="schedule">
                {PROGRAMMES.map(([name, path, text]) => (
                  <article className="schedule__row schedule__row--3" key={path} style={{ gridTemplateColumns: undefined }}>
                    <div className="schedule__mark"><span className="tag">{sheetFor(`/student-projects/${path}/`).number}</span></div>
                    <div className="schedule__title">
                      <h3><Link to={`/student-projects/${path}/`}>{name} projects</Link></h3>
                      <p>{text}</p>
                    </div>
                    <Link className="tlink schedule__link" to={`/student-projects/${path}/`}>See {name} project support <ArrowUpRight size={17} aria-hidden="true" /></Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <section className="section section--deep" aria-labelledby="areas-title">
            <div className="wrap">
              <div className="section-head section-head--split">
                <h2 id="areas-title" className="h2">Project development areas</h2>
                <div className="chips">
                  {["python-project-development", "ai-ml-project-development", "web-development-projects", "kerala"].map((key) => (
                    <Link key={key} className="chip" to={`/student-projects/${key}/`}>{key === "kerala" ? "Projects in Kerala" : `${STUDENT_TRACKS[key].label} projects`}</Link>
                  ))}
                </div>
              </div>
              <ul className="notes notes--2 notes--plain">
                {STUDENT_AREAS.map(([title, text]) => (
                  <li key={title}><div><h3>{title}</h3><p>{text}</p></div></li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      <section className="section" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="process-title" className="h2">How project development works</h2>
            <p className="lede">The exact deliverables depend on the agreed scope and college requirements. Students should follow their institution's academic integrity and authorship rules. We do not guarantee grades or academic outcomes.</p>
          </div>
          <ProcessChain steps={STEPS} gate={1} stamp="Scope agreed" />
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="faq-title">
        <div className="wrap cols cols--5-7">
          <div>
            <h2 id="faq-title" className="h2">Questions students ask</h2>
            <p className="lede" style={{ marginTop: 18 }}>Share your course, topic and deadline on WhatsApp or through the enquiry form.</p>
          </div>
          <Faq items={detail ? [[`How do you scope a ${detail.label} project?`, detail.faq], ...STUDENT_FAQS] : STUDENT_FAQS} />
        </div>
      </section>

      <RelatedGuides slugs={detail ? GUIDES_FOR[slug] : GUIDES_FOR.students} title="Guides for your project" />

      <CtaBanner
        title="Have a final-year project requirement?"
        description="Send your course, project topic, college guidelines and submission deadline. We review the scope and reply with the next step."
        primaryLabel="Discuss your project"
        primaryHref={enquire}
      />
    </>
  );
}

import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import PageHero from "@/components/ui/PageHero";

const PRINCIPLES = [
  [
    "Understand the requirement first",
    "We begin with the audience, operational problem, constraints and expected outcome before picking tools or layouts.",
  ],
  [
    "Choose suitable technology",
    "The stack should fit the project scope, users, integrations and long-term maintainability — never unnecessary hype.",
  ],
  [
    "Build with clarity and restraint",
    "We prioritise fast load times, clear typography, mobile usability, maintainable code and direct communication.",
  ],
  [
    "Deliver responsibly",
    "Testing, technical SEO checks, agreed documentation and practical handover are part of how we finish work.",
  ],
];

export default function AboutPage() {
  return (
    <>
      <PageHead />
      <PageHero
        kicker="About Zenith Softworks"
        title="An independent technology studio built around practical engineering."
        description="Zenith Softworks is an independent technology studio designing and developing business websites, e-commerce platforms, custom software and guided academic projects."
        actions={
          <>
            <Link to="/contact/?type=business" className="btn btn--accent">
              Start a Project <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/projects/" className="tlink">
              Explore our portfolio <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </>
        }
        meta="Independent technology studio · Remote-first delivery"
      />

      <section className="section section--deep" aria-labelledby="planned-title">
        <div className="wrap cols cols--7-5">
          <div>
            <p className="kicker">Studio story</p>
            <h2
              id="planned-title"
              className="h2"
              style={{ marginTop: 14, maxWidth: "20ch" }}
            >
              Ideas become useful when they are carefully planned and properly built.
            </h2>
          </div>
          <div style={{ display: "grid", gap: 18 }}>
            <p className="lede" style={{ color: "var(--dark-ink)" }}>
              Zenith Softworks operates across two clearly structured tracks:
              helping businesses establish or elevate their digital products,
              and helping computing students build academic software and
              hardware projects they genuinely understand.
            </p>
            <p className="muted">
              Rather than relying on sales scripts or generic packages, every
              enquiry begins with a practical conversation about requirements,
              technical feasibility, timeline and deliverables — documented in
              writing before engineering starts.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="how-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <p className="kicker">How we think</p>
              <h2 id="how-title" className="h2" style={{ marginTop: 14 }}>
                A clear approach from first discussion to handover.
              </h2>
            </div>
            <p className="lede">
              The same four engineering standards run through every website,
              online store, custom software system and student project we take
              on.
            </p>
          </div>
          <ol className="notes notes--2">
            {PRINCIPLES.map(([title, text], i) => (
              <li key={title}>
                <span className="balloon" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section section--deep section--rule"
        aria-labelledby="paths-title"
      >
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <p className="kicker">Two clear doors</p>
              <h2 id="paths-title" className="h2" style={{ marginTop: 14 }}>
                Who we work with.
              </h2>
            </div>
            <p className="lede">
              Separate paths ensure business buyers and academic students each
              receive focused scope and communication.
            </p>
          </div>
          <div className="schedule">
            <article className="schedule__row schedule__row--3">
              <div className="schedule__mark">
                <span className="service-index" aria-hidden="true">
                  01
                </span>
              </div>
              <div className="schedule__title">
                <h3>
                  <Link to="/business/">
                    Build your business&apos;s digital presence
                  </Link>
                </h3>
                <p>
                  Websites, e-commerce platforms, custom software and website
                  redesigns scoped with written proposals for growing businesses
                  and founders.
                </p>
              </div>
              <Link to="/business/" className="tlink schedule__link">
                Explore business services{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </article>
            <article className="schedule__row schedule__row--3">
              <div className="schedule__mark">
                <span className="service-index" aria-hidden="true">
                  02
                </span>
              </div>
              <div className="schedule__title">
                <h3>
                  <Link to="/student-projects/">
                    Develop a final-year project you understand
                  </Link>
                </h3>
                <p>
                  Guided BCA, BTech and MCA project development, documentation
                  and viva walkthroughs tailored to syllabus requirements and
                  timelines.
                </p>
              </div>
              <Link to="/student-projects/" className="tlink schedule__link">
                Explore student projects{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <CtaBanner
        kicker="Work with Zenith"
        title="Have a project in mind? Let's discuss the scope."
        primaryLabel="Start a Project"
        primaryHref="/contact/?type=business"
        showStudentLink
      />
    </>
  );
}

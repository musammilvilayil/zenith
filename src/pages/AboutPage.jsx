import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import PageHero from "@/components/ui/PageHero";
import ScopeDrawing from "@/components/ui/ScopeDrawing";
import ServiceGlyph from "@/components/ui/ServiceGlyph";
import { SITE } from "@/data/site";

const PRINCIPLES = [
  ["Understand the requirement", "We begin with the audience, problem, expected outcome and constraints before choosing a technical approach."],
  ["Choose suitable technology", "The stack should fit the project scope, users, integrations and long-term needs, not a passing trend."],
  ["Build with clarity", "We prioritise usable interfaces, working features, maintainable code and clear communication."],
  ["Deliver responsibly", "Testing, agreed documentation, handover and support expectations are discussed as part of the project."],
];

export default function AboutPage() {
  return (
    <>
      <PageHead />
      <PageHero
        title="A digital development studio built around practical solutions"
        description="Zenith Softworks is based in Kerala and works with businesses and students across India. We develop business websites, e-commerce platforms, custom software and academic software projects."
        actions={<Link to="/contact/" className="btn btn--red">Get a free estimate <ArrowRight size={18} aria-hidden="true" /></Link>}
        aside={<ScopeDrawing modules={["website", "software"]} label="Studio work" />}
        meta={`${SITE.locality} · Remote delivery across India`}
      />

      <section className="section" aria-labelledby="planned-title">
        <div className="wrap cols cols--7-5">
          <h2 id="planned-title" className="h2" style={{ maxWidth: "20ch" }}>Ideas become useful when they are carefully planned and properly built</h2>
          <p className="lede" style={{ color: "var(--ink)" }}>We work across two areas: helping businesses establish or improve their digital presence, and helping computing students develop practical academic software projects. Each enquiry begins with a discussion of requirements, feasibility and expected deliverables.</p>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="how-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="how-title" className="h2">A clear approach from first discussion to handover</h2>
            <p className="lede">The same four principles run through every website, store, software system and student project we take on.</p>
          </div>
          <ol className="notes notes--2">
            {PRINCIPLES.map(([title, text], i) => (
              <li key={title}>
                <span className="balloon" aria-hidden="true">{i + 1}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="paths-title">
        <div className="wrap">
          <h2 id="paths-title" className="sr-only">Who we work with</h2>
          <div className="schedule">
            <article className="schedule__row schedule__row--3">
              <div className="schedule__mark"><ServiceGlyph name="website-development" /></div>
              <div className="schedule__title">
                <h3><Link to="/business/">Build your business's digital presence</Link></h3>
                <p>Websites, e-commerce platforms, custom software and website redesign for businesses across India.</p>
              </div>
              <Link to="/business/" className="tlink schedule__link">See business services <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </article>
            <article className="schedule__row schedule__row--3">
              <div className="schedule__mark"><ServiceGlyph name="student" /></div>
              <div className="schedule__title">
                <h3><Link to="/student-projects/">Develop a student project you understand</Link></h3>
                <p>Academic software project development, implementation scope and technical walkthroughs for BCA, BTech and MCA.</p>
              </div>
              <Link to="/student-projects/" className="tlink schedule__link">See student project development <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </article>
          </div>
        </div>
      </section>

      <CtaBanner title="Have a project in mind?" />
    </>
  );
}

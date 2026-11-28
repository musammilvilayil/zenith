import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import ScopeDrawing, { SCOPE_MODULES } from "@/components/ui/ScopeDrawing";
import ServiceGlyph from "@/components/ui/ServiceGlyph";
import ProcessChain from "@/components/ui/ProcessChain";
import Faq from "@/components/ui/Faq";
import CtaBanner from "@/components/ui/CtaBanner";
import { CASE_STUDIES } from "@/data/work";
import { HOME_FAQ } from "@/data/homeFaq";
import { BUSINESS_SERVICES } from "@/data/business";
import { STUDENT_DELIVERABLES } from "@/data/students";
import { sheetFor } from "@/lib/sheet";

const ZONES = ["A", "B", "C", "D", "E", "F"];

const SERVICE_ROWS = [
  { slug: "website-development", name: "Website development", text: "Fast, responsive business websites with clear navigation, search-friendly structure and an easy way for customers to enquire.", link: "See website development" },
  { slug: "ecommerce-development", name: "E-commerce development", text: "Product catalogues, checkout, payments and order management shaped to your products, pricing and delivery.", link: "See e-commerce development" },
  { slug: "custom-software-development", name: "Custom software", text: "Web applications, dashboards and internal tools that replace spreadsheets and manual follow-ups with one reliable system.", link: "See custom software" },
  { slug: "website-redesign", name: "Website redesign", text: "Better structure, mobile layouts and speed for a website that no longer explains your business well.", link: "See website redesign" },
];

const STEPS = [
  ["Understand your business", "Goals, customers and constraints first, not a ready-made template."],
  ["Define a written scope", "Features, timeline and estimate agreed in writing before work begins."],
  ["Design and build", "Visible milestones, so you can review progress and give early feedback."],
  ["Launch and hand over", "Testing, launch support and documentation you can understand."],
];

const NOTES = [
  ["Purpose first", "We understand the problem before choosing the solution."],
  ["Built with care", "Accessible, responsive and maintainable by design."],
  ["Practical technology", "The right tools for the job, never complexity for its own sake."],
  ["Clear handover", "Useful documentation and a product you can run yourself."],
];

const COURSES = [
  ["BCA", "/student-projects/bca-project-development/"],
  ["BTech", "/student-projects/btech-project-development/"],
  ["MCA", "/student-projects/mca-project-development/"],
  ["Python", "/student-projects/python-project-development/"],
  ["AI and ML", "/student-projects/ai-ml-project-development/"],
];

const CITIES = [
  ["Kollam", "/website-development-company-kollam/"],
  ["Kochi", "/software-development-company-kochi/"],
  ["Trivandrum", "/software-development-company-trivandrum/"],
  ["Calicut", "/website-development-company-calicut/"],
];

function HomeHero() {
  const [picked, setPicked] = useState(["website"]);
  const [focus, setFocus] = useState(null);
  const order = SCOPE_MODULES.map((m) => m.id);
  const toggle = (id) => setPicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : order.filter((x) => x === id || prev.includes(x))));
  const chosen = SCOPE_MODULES.filter((m) => picked.includes(m.id));
  const href = chosen.length
    ? `/contact/?type=business&service=${encodeURIComponent(chosen[0].service)}&scope=${chosen.map((m) => m.id).join(",")}`
    : "/contact/?type=business";

  return (
    <section className="hero" aria-labelledby="home-title">
      <div className="wrap">
        <div className="sheet grid-paper">
          <div className="zones" aria-hidden="true">{ZONES.map((z) => <span key={z}>{z}</span>)}</div>
          <div className="sheet-bar">
            <span className="label">Studio in Kollam, Kerala · Remote delivery across India</span>
            <span className="sheet-no">{sheetFor("/").number}</span>
          </div>
          <div className="hero__body">
            <div className="hero__copy">
              <h1 id="home-title" className="display">Software &amp; Website Development Company in Kerala</h1>
              <p className="lede">We turn clear requirements into responsive websites, online stores and custom software for businesses across India, with a written scope from day one.</p>

              <fieldset className="scope" style={{ border: 0, borderTop: "2px solid var(--ink)", padding: 0, marginInline: 0, minWidth: 0 }}>
                <legend className="sr-only">Tick what your business needs</legend>
                <div className="scope__legend" aria-hidden="true">
                  <span className="label">Tick what your business needs</span>
                  <span className="label fig">{chosen.length} of {SCOPE_MODULES.length} ticked</span>
                </div>
                <div className="scope__grid">
                {SCOPE_MODULES.map((m) => (
                  <label
                    key={m.id}
                    className="scope__row"
                    onMouseEnter={() => setFocus(m.id)}
                    onMouseLeave={() => setFocus(null)}
                  >
                    <input
                      type="checkbox"
                      name="scope"
                      value={m.id}
                      checked={picked.includes(m.id)}
                      onChange={() => toggle(m.id)}
                      onFocus={() => setFocus(m.id)}
                      onBlur={() => setFocus(null)}
                    />
                    <span className="scope__box" aria-hidden="true"><Check size={15} strokeWidth={3} /></span>
                    <span className="balloon" aria-hidden="true">{m.n}</span>
                    <span className="scope__text">
                      <span className="scope__name">{m.name}</span>
                      <span className="scope__desc">{m.desc}</span>
                    </span>
                  </label>
                ))}
                </div>
              </fieldset>

              <div className="actions hero__actions">
                <Link to={href} className="btn btn--red">Get a free estimate <ArrowRight size={18} aria-hidden="true" /></Link>
                <Link to="/projects/" className="tlink">See our client work <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
            <ScopeDrawing modules={picked} focus={picked.includes(focus) ? focus : null} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <PageHead />
      <HomeHero />

      <section className="section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="services-title" className="h2">Websites, online stores and custom software</h2>
            <p className="lede">Four services, each planned around how your business works. Every one starts with a written scope you can check before any work begins.</p>
          </div>
          <div className="schedule">
            {SERVICE_ROWS.map((row) => (
              <article className="schedule__row" key={row.slug}>
                <div className="schedule__mark">
                  <ServiceGlyph name={row.slug} />
                  <span className="tag">{sheetFor(`/business/${row.slug}/`).number}</span>
                </div>
                <div className="schedule__title">
                  <h3><Link to={`/business/${row.slug}/`}>{row.name}</Link></h3>
                  <p>{row.text}</p>
                </div>
                <ul className="ticks">
                  {BUSINESS_SERVICES[row.slug].items.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link to={`/business/${row.slug}/`} className="tlink schedule__link" aria-label={row.link}>{row.link} <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="process-title" className="h2">How a project runs, from first call to handover</h2>
            <p className="lede">Zenith Softworks is a software and website development company in Kollam, Kerala. Every project starts with your requirement: who the users are, what they need to do and how success will be measured. Only then do we choose the technology.</p>
          </div>
          <ProcessChain steps={STEPS} gate={1} />
        </div>
      </section>

      <section className="section on-print" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="work-title" className="h2">Selected client projects</h2>
            <div>
              <p className="lede">Systems built for real clients: cloud file management, hospital operations, personal safety and project delivery.</p>
              <Link to="/projects/" className="tlink" style={{ marginTop: 16 }}>See all projects <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="work-rows">
            {CASE_STUDIES.map((project) => (
              <article className="work-row" key={project.slug}>
                <div className="cyan">
                  <img src={project.image} alt={project.imageAlt} width="1376" height="768" loading="lazy" decoding="async" />
                </div>
                <div>
                  <span className="label">{project.category}</span>
                  <h3 style={{ marginTop: 6 }}><Link to={`/projects/${project.slug}/`}>{project.title}</Link></h3>
                </div>
                <p>{project.homeSummary}</p>
                <ArrowUpRight className="work-row__arrow" size={26} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="notes-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="notes-title" className="h2">Four commitments on every project</h2>
            <p className="lede">If you are planning a new website, an online store or an internal tool, tell us what you need and we will suggest a sensible next step.</p>
          </div>
          <ol className="notes notes--2">
            {NOTES.map(([title, text], i) => (
              <li key={title}>
                <span className="balloon" aria-hidden="true">{i + 1}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--deep section--rule" aria-labelledby="students-title">
        <div className="wrap cols cols--7-5">
          <div>
            <h2 id="students-title" className="h2">BCA, BTech and MCA projects you can explain</h2>
            <p className="lede" style={{ marginTop: 18 }}>We also help computing students across Kerala and India build academic software projects they understand, with documentation and code walkthroughs for the viva.</p>
            <ul className="chips" style={{ marginTop: 28 }}>
              {COURSES.map(([name, href]) => <li key={href}><Link className="chip" to={href}>{name}</Link></li>)}
            </ul>
            <div className="actions" style={{ marginTop: 32 }}>
              <Link to="/student-projects/" className="btn btn--line">See student project development <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="sheet" style={{ alignSelf: "start" }}>
            <div className="sheet-bar">
              <span className="label">What students receive</span>
              <ServiceGlyph name="student" />
            </div>
            <ul className="list-grid" style={{ borderTop: 0, padding: "4px clamp(18px, 2.4vw, 28px) 8px" }}>
              {STUDENT_DELIVERABLES.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap cols cols--5-7">
          <div>
            <h2 id="faq-title" className="h2">Questions businesses ask first</h2>
            <p className="lede" style={{ marginTop: 18 }}>Working from Kollam and serving Kochi, Trivandrum, Calicut and the rest of India.</p>
            <nav aria-label="Cities we serve" style={{ marginTop: 28 }}>
              <ul className="chips">
                {CITIES.map(([name, href]) => <li key={href}><Link className="chip" to={href}>{name}</Link></li>)}
              </ul>
            </nav>
            <Link to="/contact/" className="tlink" style={{ marginTop: 20 }}>Talk to our team <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <Faq items={HOME_FAQ} />
        </div>
      </section>

      <CtaBanner title="Ready to plan your next website or software?" />
    </>
  );
}

import "@/styles/zenith-home-v3.css";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import PageHead from "@/components/layout/PageHead";
import { CASE_STUDIES } from "@/data/work";

const SERVICES = [
  { n: "01", title: "Websites that earn trust", desc: "Fast, responsive business websites with clear messaging, search-ready structure and a conversion path.", slug: "website-development" },
  { n: "02", title: "E-commerce built to sell", desc: "Product catalogues, secure checkout, payments and order workflows shaped around your business.", slug: "ecommerce-development" },
  { n: "03", title: "Software made for your workflow", desc: "Web applications, dashboards and internal tools that reduce repetitive work and connect your process.", slug: "custom-software-development" },
  { n: "04", title: "A redesign with a reason", desc: "A considered visual and technical reset for websites that feel outdated, slow or hard to use.", slug: "website-redesign" },
];
const STEPS = [
  ["Listen & map", "We understand the people, problem and outcome before choosing a solution."],
  ["Scope & plan", "You receive a clear scope, deliverables and estimate before development."],
  ["Build & review", "Work moves through visible milestones with feedback at the right moments."],
  ["Launch & hand over", "We test, launch and hand over the code and practical documentation."],
];

export default function HomePage() {
  return (
    <main className="zen3">
      <PageHead />
      <section className="z3-hero">
        <div className="z3-wrap">
          <div className="z3-hero-grid">
            <div>
              <p className="z3-kicker">Independent digital studio · Kollam, Kerala</p>
              <h1>We build digital things that <em>move business forward.</em></h1>
              <p className="z3-lede">Zenith Softworks partners with businesses to create thoughtful websites, online stores and custom software — designed around real goals, not off-the-shelf templates.</p>
              <div className="z3-actions">
                <Link className="z3-btn z3-btn--bright" to="/contact/?type=business">Start a project <ArrowRight size={17}/></Link>
                <Link className="z3-btn z3-btn--outline" to="/projects/">Explore our work <ArrowUpRight size={17}/></Link>
              </div>
            </div>
            <div className="z3-hero-art" aria-hidden="true">
              <div className="z3-orb"><span className="z3-orb-mark">Z</span></div>
              <span className="z3-orb-label">Strategy / Design / Engineering</span>
            </div>
          </div>
          <div className="z3-proof">
            <span><strong>Kerala based</strong> · Remote across India</span>
            <span><strong>Business-first</strong> · Scope before code</span>
            <span><strong>Built to last</strong> · Clear handover</span>
          </div>
        </div>
      </section>

      <section className="z3-section" id="services">
        <div className="z3-wrap">
          <div className="z3-section-head">
            <div><p className="z3-kicker">What we do</p><h2>Digital foundations for your next stage.</h2></div>
            <p>From a first business website to a connected software platform, we combine design and engineering to make the next step clear.</p>
          </div>
          <div className="z3-service-list">
            {SERVICES.map((service) => <Link className="z3-service" key={service.n} to={`/business/${service.slug}/`}>
              <span className="z3-num">{service.n}</span><h3>{service.title}</h3><p>{service.desc}</p><span className="z3-arrow" aria-hidden="true">↗</span>
            </Link>)}
          </div>
        </div>
      </section>

      <section className="z3-section" id="work">
        <div className="z3-wrap">
          <div className="z3-section-head">
            <div><p className="z3-kicker">Selected work</p><h2>Useful products. Real problems.</h2></div>
            <p>A selection of digital products and client collaborations across different industries and needs.</p>
          </div>
          <div className="z3-work">
            {CASE_STUDIES.slice(0, 4).map((project, i) => <Link className="z3-work-card" key={project.slug} to={`/projects/${project.slug}/`}>
              <div className="z3-work-meta"><span>0{i + 1} / Case study</span><span>{project.category}</span></div>
              <div><h3>{project.title}</h3><p>{project.homeSummary}</p></div>
              <span className="z3-work-link">View project <ArrowUpRight size={15}/></span>
            </Link>)}
          </div>
          <div className="z3-actions"><Link className="z3-btn z3-btn--outline" to="/projects/">View all projects <ArrowRight size={16}/></Link></div>
        </div>
      </section>

      <section className="z3-section">
        <div className="z3-wrap">
          <div className="z3-section-head">
            <div><p className="z3-kicker">A clear process</p><h2>Good work starts with good questions.</h2></div>
            <p>No vague promises or mystery handovers. You know what is being built, why it matters and what happens next.</p>
          </div>
          <div className="z3-process">
            {STEPS.map(([title, desc], i) => <article className="z3-step" key={title}><span>STEP 0{i + 1}</span><h3>{title}</h3><p>{desc}</p></article>)}
          </div>
        </div>
      </section>

      <section className="z3-section">
        <div className="z3-wrap">
          <div className="z3-cta">
            <div><p className="z3-kicker">Have a project in mind?</p><h2>Let’s make your next move count.</h2><p>Tell us what you’re working on. We’ll help define the right scope and a practical way forward.</p></div>
            <Link className="z3-btn" to="/contact/?type=business">Discuss your project <ArrowUpRight size={18}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

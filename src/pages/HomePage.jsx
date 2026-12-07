import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import { SCOPE_MODULES } from "@/components/ui/ScopeDrawing";
import ProcessChain from "@/components/ui/ProcessChain";
import Faq from "@/components/ui/Faq";
import CtaBanner from "@/components/ui/CtaBanner";
import { CASE_STUDIES } from "@/data/work";
import { HOME_FAQ } from "@/data/homeFaq";
import { BUSINESS_SERVICES } from "@/data/business";
import { STUDENT_DELIVERABLES } from "@/data/students";
import { LIVE_WEBSITE_WORK } from "@/data/liveWebsiteWork";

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
  ["Karunagappally", "/web-design-company-karunagappally/"],
  ["Kochi", "/software-development-company-kochi/"],
  ["Trivandrum", "/software-development-company-trivandrum/"],
  ["Calicut", "/website-development-company-calicut/"],
];

function HomeHero() {
  return (
    <section className="hero" aria-labelledby="home-title">
      <div className="wrap">
        <div className="hero__layout">
          <div className="hero__copy">
            <p className="hero__eyebrow"><span /> Studio in Kollam, Kerala · Remote delivery across India</p>
            <h1 id="home-title" className="display">Software &amp; Website Development Company in Kerala</h1>
            <p className="lede">We turn clear requirements into responsive websites, online stores and custom software for businesses across India, with a written scope from day one.</p>
            <div className="actions hero__actions">
              <Link to="/contact/?type=business" className="btn btn--red">Get a free estimate <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link to="/projects/" className="tlink">See our client work <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="hero__visual hero__sculpture" aria-label="Sculpted Zenith Z mark">
            <div className="sculpture__stage" aria-hidden="true">
              <div className="sculpture__glow" />
              <svg className="sculpture__mark" viewBox="0 0 560 560" role="presentation">
                <defs>
                  <linearGradient id="zFace" x1=".12" y1=".08" x2=".86" y2=".92"><stop stopColor="#cbd8ff" /><stop offset=".33" stopColor="#7896ff" /><stop offset=".66" stopColor="#4c62f5" /><stop offset="1" stopColor="#1b286f" /></linearGradient>
                  <linearGradient id="zEdge" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#344ac8" /><stop offset="1" stopColor="#101849" /></linearGradient>
                </defs>
                <path className="sculpture__extrusion" d="M174 93h287l-42 78-133 197h150l-45 83H90l45-82 132-198H130z" />
                <path className="sculpture__face" d="M174 54h287l-42 78-133 197h150l-45 83H90l45-82 132-198H130z" />
                <path className="sculpture__draw" d="M174 54h287l-42 78-133 197h150l-45 83H90l45-82 132-198H130z" pathLength="1" />
                <path className="sculpture__shine" d="M174 54h287l-42 78H130z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeLiveCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const project = LIVE_WEBSITE_WORK[activeIndex];
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % LIVE_WEBSITE_WORK.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);
  return (
    <section className="live-carousel" aria-label="Live website work" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
      <div className="live-carousel__screen"><iframe key={project.liveUrl} src={project.liveUrl} title={`${project.name} live website preview`} loading="lazy" sandbox="allow-scripts allow-same-origin" /></div>
      <div className="live-carousel__shade" aria-hidden="true" />
      <div className="live-carousel__content">
        <div className="live-carousel__top"><span>Homepage previews <i>·</i> {project.category}</span><span>0{activeIndex + 1} <b>/</b> 0{LIVE_WEBSITE_WORK.length}</span></div>
        <div className="live-carousel__bottom"><div><h2>{project.name}</h2><p>{project.description}</p><a className="btn btn--lime" href={project.liveUrl} target="_blank" rel="noreferrer">Open live website <ExternalLink size={17} /></a></div>
          <div className="live-carousel__controls" role="group" aria-label="Choose a live website">{LIVE_WEBSITE_WORK.map((item, index) => <button key={item.name} type="button" aria-pressed={activeIndex === index} onClick={() => setActiveIndex(index)}><span>0{index + 1}</span>{item.name}</button>)}</div>
        </div>
        <p className="live-carousel__credit">{project.credit}</p>
      </div>
    </section>
  );
}

function ScopePicker() {
  const [picked, setPicked] = useState(["website"]);
  const order = SCOPE_MODULES.map((m) => m.id);
  const toggle = (id) => setPicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : order.filter((x) => x === id || prev.includes(x))));
  const chosen = SCOPE_MODULES.filter((m) => picked.includes(m.id));
  const href = chosen.length
    ? `/contact/?type=business&service=${encodeURIComponent(chosen[0].service)}&scope=${chosen.map((m) => m.id).join(",")}`
    : "/contact/";

  return (
    <section className="brief-select section section--deep" aria-labelledby="brief-title">
      <div className="wrap">
        <div className="brief-select__layout">
          <div className="brief-select__intro">
            <p className="label"><span className="brief-dot" /> Tick what your business needs</p>
            <h2 id="brief-title" className="h2">Get a free estimate</h2>
          </div>
          <fieldset className="scope-picker">
            <legend className="sr-only">Choose the work you want to discuss</legend>
            {SCOPE_MODULES.map((m) => (
              <label key={m.id} className="scope-picker__item">
                <input type="checkbox" name="scope" value={m.id} checked={picked.includes(m.id)} onChange={() => toggle(m.id)} />
                <span className="scope-picker__check" aria-hidden="true"><Check size={16} strokeWidth={2.5} /></span>
                <span className="scope-picker__text"><b>{m.name}</b><small>{m.desc}</small></span>
                <span className="scope-picker__number">0{m.n}</span>
              </label>
            ))}
            <div className="scope-picker__summary">
              <span className="label">Tick what your business needs</span>
              <p>{chosen.length ? chosen.map((m) => m.name).join(" + ") : "Tick what your business needs"}</p>
              <Link to={href} className="btn btn--red">Get a free estimate <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </fieldset>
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
      <HomeLiveCarousel />
      <ScopePicker />

      <section className="section services-story" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="services-title" className="h2">Websites, online stores and custom software</h2>
            <p className="lede">Four services, each planned around how your business works. Every one starts with a written scope you can check before any work begins.</p>
          </div>
          <div className="services-orbit" aria-hidden="true">
            <svg viewBox="0 0 500 500" focusable="false">
              <defs><radialGradient id="orbit-blue"><stop stopColor="#8293ff" stopOpacity=".58"/><stop offset=".58" stopColor="#4c62f5" stopOpacity=".12"/><stop offset="1" stopColor="#4c62f5" stopOpacity="0"/></radialGradient></defs>
              <circle cx="250" cy="250" r="235" fill="url(#orbit-blue)"/>
              <g fill="none" stroke="currentColor" strokeOpacity=".23">
                <ellipse cx="250" cy="250" rx="186" ry="68" transform="rotate(-36 250 250)"/>
                <ellipse cx="250" cy="250" rx="186" ry="68" transform="rotate(36 250 250)"/>
                <ellipse cx="250" cy="250" rx="186" ry="68" transform="rotate(90 250 250)"/>
                <circle cx="250" cy="250" r="118"/><circle cx="250" cy="250" r="65"/>
              </g>
              <circle className="services-orbit__node" cx="392" cy="141" r="7" fill="#4c62f5"/>
            </svg>
          </div>
          <div className="schedule">
            {SERVICE_ROWS.map((row, i) => (
              <article className="schedule__row" key={row.slug}>
                <div className="schedule__mark">
                  <span className="service-index">0{i + 1}</span>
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
          <dl className="commit" aria-label="Included in every project">
            {NOTES.map(([title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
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
          <div className="details">
            {CASE_STUDIES.map((project, i) => {
              const letter = String.fromCharCode(65 + i);
              return (
                <article className="detail" key={project.slug}>
                  <div className="cyan">
                    <img src={project.image} alt={project.imageAlt} width="1376" height="768" loading="lazy" decoding="async" />
                  </div>
                  <div className="detail__bar">
                    <span className="balloon" aria-hidden="true">{letter}</span>
                    <h3><Link to={`/projects/${project.slug}/`}>{project.title}</Link></h3>
                    <span className="detail__ref">{project.category}</span>
                  </div>
                  <p className="label">Student collaboration · {project.category}</p>
                  <p>{project.homeSummary}</p>
                </article>
              );
            })}
          </div>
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
              <span className="tag">Student-led build</span>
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
            <p className="lede" style={{ marginTop: 18 }}>Working from Karunagappally in Kollam district, and serving Kochi, Trivandrum, Calicut and the rest of India.</p>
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

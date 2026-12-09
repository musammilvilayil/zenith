import { Link } from "react-router";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Code2, Globe2, Layers3, ShoppingBag, Sparkles, Workflow } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import Faq from "@/components/ui/Faq";
import { HOME_FAQ } from "@/data/homeFaq";
import { LIVE_WEBSITE_WORK } from "@/data/liveWebsiteWork";
import { PROCESS_STAGES } from "@/data/site";
import { CASE_STUDIES } from "@/data/work";

const SERVICES = [
  { n: "01", title: "Websites & digital experiences", desc: "Brand-led websites that communicate clearly, load quickly and turn visits into conversations.", icon: Globe2, href: "/business/website-development/" },
  { n: "02", title: "E-commerce", desc: "Product-led stores, checkout journeys and order workflows designed around how you sell.", icon: ShoppingBag, href: "/business/ecommerce-development/" },
  { n: "03", title: "Custom software", desc: "Purpose-built dashboards, portals and internal tools that remove friction from daily work.", icon: Code2, href: "/business/custom-software-development/" },
  { n: "04", title: "Redesign & engineering", desc: "A thoughtful reset for outdated interfaces, technical performance and search foundations.", icon: Sparkles, href: "/business/website-redesign/" },
];

export default function HomePage() {
  const featured = [...LIVE_WEBSITE_WORK.slice(0, 3), ...CASE_STUDIES.slice(0, 1)];
  return (
    <>
      <PageHead />
      <main className="vault-home">
        <section className="vh-hero">
          <div className="wrap vh-hero__inner">
            <div className="vh-eyebrow"><span className="vh-live-dot" /> INDEPENDENT DIGITAL STUDIO <span>· KERALA, INDIA</span></div>
            <h1>Build a digital<br /><em>presence that</em><br />moves business.</h1>
            <div className="vh-hero__bottom">
              <p>We design and engineer websites, online stores and custom software around real goals — not just another pretty interface.</p>
              <div className="vh-hero__actions">
                <Link to="/contact/?type=business" className="vh-button vh-button--bright">Start a project <ArrowUpRight size={17}/></Link>
                <Link to="/projects/" className="vh-text-link">Explore selected work <ArrowDownRight size={16}/></Link>
              </div>
            </div>
            <div className="vh-hero__stage" aria-label="Digital studio visual">
              <div className="vh-stage-grid" />
              <div className="vh-stage-orbit vh-stage-orbit--one" />
              <div className="vh-stage-orbit vh-stage-orbit--two" />
              <div className="vh-stage-core"><span>ZENITH</span><strong>Make<br/>it matter.</strong><small>DESIGN × ENGINEERING</small></div>
              <span className="vh-stage-note vh-stage-note--a">STRATEGY / 01</span>
              <span className="vh-stage-note vh-stage-note--b">BUILT TO MOVE</span>
              <span className="vh-stage-index">Z / 26</span>
            </div>
            <div className="vh-scroll-cue"><span>Scroll to explore</span><span className="vh-scroll-line"/></div>
          </div>
        </section>

        <section className="vh-intro section">
          <div className="wrap vh-intro__grid">
            <p className="vh-label">01 / THE STUDIO</p>
            <h2>Good digital work is not decoration.<br/><span>It is a business tool.</span></h2>
            <p className="vh-intro__copy">Zenith Softworks brings strategy, design and practical engineering together to help businesses show up with clarity, serve customers better and build systems ready for what comes next.</p>
          </div>
          <div className="wrap vh-statline"><span>Independent & hands-on</span><span>Web · Commerce · Software</span><span>Built around your brief <ArrowUpRight size={14}/></span></div>
        </section>

        <section className="vh-services section" id="services">
          <div className="wrap">
            <div className="vh-section-head"><p className="vh-label">02 / WHAT WE DO</p><h2>From first impression<br/>to <span>everyday operation.</span></h2><p>One studio for the digital touchpoints and tools your business depends on.</p></div>
            <div className="vh-service-list">
              {SERVICES.map((service) => { const Icon = service.icon; return <Link to={service.href} className="vh-service" key={service.n}><span className="vh-service__num">{service.n}</span><span className="vh-service__icon"><Icon size={22}/></span><span className="vh-service__content"><h3>{service.title}</h3><p>{service.desc}</p></span><span className="vh-service__arrow"><ArrowUpRight size={22}/></span></Link>; })}
            </div>
          </div>
        </section>

        <section className="vh-outcomes section">
          <div className="wrap">
            <div className="vh-section-head vh-section-head--light"><p className="vh-label">03 / THE OUTCOME</p><h2>What we help<br/><span>you achieve.</span></h2><p>Technology should create momentum beyond launch day.</p></div>
            <div className="vh-outcome-grid">
              {[
                ["01","Be easier to find","A clearer, more discoverable digital presence."],
                ["02","Earn customer trust","A consistent experience that feels credible."],
                ["03","Create better enquiries","Useful journeys that help visitors take action."],
                ["04","Work smarter","Connected tools that reduce repetitive effort."],
                ["05","Grow with confidence","Systems that adapt as your business evolves."],
              ].map(([n,t,d])=><article className="vh-outcome" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}
            </div>
          </div>
        </section>

        <section className="vh-work section" id="work">
          <div className="wrap">
            <div className="vh-section-head"><p className="vh-label">04 / SELECTED WORK</p><h2>Made for real briefs.<br/><span>Built to be used.</span></h2><p>Websites and software work across brands, services and product systems.</p></div>
            <div className="vh-work-grid">
              {featured.map((project,i)=>{const website=!!project.liveUrl;return <article className={`vh-project vh-project--${i+1}`} key={project.slug}><Link to={website?"/projects/":`/projects/`} className="vh-project__visual"><img src={project.image} alt={project.imageAlt||project.name||project.title} loading="lazy"/><span className="vh-project__open"><ArrowUpRight size={20}/></span><span className="vh-project__index">0{i+1}</span></Link><div className="vh-project__meta"><span>{project.category}</span><span>{website?"LIVE WEBSITE":"PRODUCT SYSTEM"}</span></div><h3>{project.name||project.title}</h3><p>{project.description||project.homeSummary||project.summary}</p></article>;})}
            </div>
            <div className="vh-inline-cta"><span>See the work, context and engineering details.</span><Link to="/projects/">Open the portfolio <ArrowUpRight size={17}/></Link></div>
          </div>
        </section>

        <section className="vh-process section">
          <div className="wrap vh-process__layout"><div className="vh-section-head"><p className="vh-label">05 / HOW WE WORK</p><h2>Clear steps.<br/><span>Thoughtful delivery.</span></h2><p>Every project starts with understanding the need and agreeing what success looks like.</p></div><div className="vh-process-list">{PROCESS_STAGES.map((stage,i)=><article key={stage.num}><span>{stage.num||String(i+1).padStart(2,"0")}</span><div><h3>{stage.title}</h3><p>{stage.desc}</p></div><Workflow size={17}/></article>)}</div></div>
        </section>

        <section className="vh-faq section"><div className="wrap vh-faq__layout"><div className="vh-section-head"><p className="vh-label">06 / BEFORE WE BEGIN</p><h2>Questions, answered<br/><span>without the jargon.</span></h2><Link to="/contact/" className="vh-text-link">Talk through your brief <ArrowUpRight size={16}/></Link></div><Faq items={HOME_FAQ}/></div></section>
        <CtaBanner kicker="A good next step" title={<>Have a brief? <em>Let's make it real.</em></>} description="Tell us what you are building, what is not working and where you want to go. We will help shape a practical scope." primaryLabel="Start a Project" primaryHref="/contact/?type=business" showStudentLink/>
      </main>
    </>
  );
}

import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  MessageSquare,
  Rocket,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import Faq from "@/components/ui/Faq";
import {
  EditorialHero,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";
import { HOME_FAQ } from "@/data/homeFaq";
import { LIVE_WEBSITE_WORK } from "@/data/liveWebsiteWork";
import { PROCESS_STAGES } from "@/data/site";
import { CASE_STUDIES } from "@/data/work";

const SERVICE_CARDS = [
  {
    idx: "01",
    title: "Website Development",
    desc: "Fast, search-ready business sites & landing pages",
    href: "/business/website-development/",
    Icon: Globe,
    vibrant: false,
    art: (
      <svg viewBox="0 0 240 68" fill="none" aria-hidden="true">
        <rect x="2" y="6" width="150" height="56" rx="8" stroke="currentColor" strokeWidth="1.5" />
        <line x1="2" y1="20" x2="152" y2="20" stroke="currentColor" strokeWidth="1.2" />
        <rect x="16" y="30" width="64" height="6" rx="3" fill="currentColor" />
        <rect x="16" y="42" width="96" height="4" rx="2" fill="currentColor" opacity="0.55" />
        <rect x="164" y="14" width="70" height="48" rx="8" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="199" cy="38" r="12" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    idx: "02",
    title: "E-commerce Stores",
    desc: "Product catalogues, checkout & order workflows",
    href: "/business/ecommerce-development/",
    Icon: ShoppingBag,
    vibrant: true,
    art: (
      <svg viewBox="0 0 240 68" fill="none" aria-hidden="true">
        <rect x="4" y="10" width="66" height="48" rx="8" stroke="currentColor" strokeWidth="1.5" />
        <rect x="86" y="10" width="66" height="48" rx="8" stroke="currentColor" strokeWidth="1.5" />
        <rect x="168" y="10" width="66" height="48" rx="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 44h36M98 44h36M180 44h36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    idx: "03",
    title: "Custom Software",
    desc: "Dashboards, portals & tailored workflow apps",
    href: "/business/custom-software-development/",
    Icon: Cpu,
    vibrant: false,
    art: (
      <svg viewBox="0 0 240 68" fill="none" aria-hidden="true">
        <path d="M10 56V32M36 56V20M62 56V38M88 56V14M114 56V26" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <rect x="142" y="12" width="90" height="44" rx="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M156 26h58M156 36h44M156 46h62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    idx: "04",
    title: "Website Redesign",
    desc: "Modern UX, speed & technical SEO reset",
    href: "/business/website-redesign/",
    Icon: Sparkles,
    vibrant: false,
    art: (
      <svg viewBox="0 0 240 68" fill="none" aria-hidden="true">
        <circle cx="48" cy="34" r="24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M88 34h64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M144 26l10 8-10 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="168" y="12" width="64" height="44" rx="10" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
];

const STEP_COLORS = ["black", "blue", "ice", "black", "blue"];

export default function HomePage() {
  return (
    <>
      <PageHead />

      {/* 01 — MONUMENTAL AWWWARDS / GODLY EDITORIAL HERO */}
      <EditorialHero />

      {/* NEW — BUSINESS OUTCOMES: GROWXPACE-INSPIRED, ZENITH-NATIVE */}
      <section className="section zenith-outcomes" id="outcomes" aria-labelledby="outcomes-title">
        <div className="wrap">
          <div className="zenith-outcomes__intro">
            <p className="kicker">What we help you achieve</p>
            <h2 id="outcomes-title" className="h2">
              Technology built around <em className="em-blue">your next move.</em>
            </h2>
            <p className="lede">
              The right digital tools do more than look good. They help your business
              reach people, work smarter and grow with confidence.
            </p>
          </div>
          <div className="zenith-outcomes__list">
            <article className="zenith-outcomes__item">
              <span className="zenith-outcomes__number">01</span>
              <div><h3>Build a stronger digital presence</h3><p>Make your business easier to discover, understand and trust online.</p></div>
              <span className="zenith-outcomes__mark" aria-hidden="true">↗</span>
            </article>
            <article className="zenith-outcomes__item">
              <span className="zenith-outcomes__number">02</span>
              <div><h3>Turn attention into enquiries</h3><p>Create clear, useful experiences that guide visitors towards taking action.</p></div>
              <span className="zenith-outcomes__mark" aria-hidden="true">↗</span>
            </article>
            <article className="zenith-outcomes__item">
              <span className="zenith-outcomes__number">03</span>
              <div><h3>Make everyday work simpler</h3><p>Reduce repetitive tasks with connected workflows and custom business tools.</p></div>
              <span className="zenith-outcomes__mark" aria-hidden="true">↗</span>
            </article>
            <article className="zenith-outcomes__item">
              <span className="zenith-outcomes__number">04</span>
              <div><h3>Grow without outgrowing your systems</h3><p>Build flexible foundations that can adapt as your team and operations expand.</p></div>
              <span className="zenith-outcomes__mark" aria-hidden="true">↗</span>
            </article>
            <article className="zenith-outcomes__item">
              <span className="zenith-outcomes__number">05</span>
              <div><h3>Move forward with clarity</h3><p>Bring your ideas, information and customer journey into one purposeful digital experience.</p></div>
              <span className="zenith-outcomes__mark" aria-hidden="true">↗</span>
            </article>
          </div>
        </div>
      </section>

      {/* 02 — SERVICES: 4 VIBRANT BLACK & #0066FF SPOTLIGHT CARDS */}
      <section className="section" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head section-head--center">
            <h2 id="services-title" className="h2">
              We handle the <em className="em-blue">engineering,</em> you focus
              on <em className="em-blue">growth.</em>
            </h2>
            <p className="lede">
              Every engagement starts with your workflow and customers — never
              off-the-shelf generic templates.
            </p>
          </div>

          <div className="svc-grid">
            {SERVICE_CARDS.map((card) => {
              const Icon = card.Icon;
              return (
                <SpotlightCard
                  as={Link}
                  to={card.href}
                  key={card.href}
                  className={
                    "svc-card" + (card.vibrant ? " svc-card--vibrant" : "")
                  }
                >
                  <div className="svc-card__top">
                    <span className="svc-card__icon" aria-hidden="true">
                      <Icon size={21} strokeWidth={2.2} />
                    </span>
                    <span className="svc-card__idx">{card.idx}</span>
                  </div>

                  <div className="svc-card__art">{card.art}</div>

                  <div className="svc-card__footer">
                    <div>
                      <h3>{card.title}</h3>
                      <p>{card.desc}</p>
                    </div>
                    <span className="svc-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          <p className="svc-footnote">
            Computing student looking for BCA, BTech or MCA final-year project
            support?{" "}
            <Link to="/student-projects/">
              Explore the separate Student Projects track →
            </Link>
          </p>
        </div>
      </section>

      {/* 03 — FULL-WIDTH OBSIDIAN CONTRAST SECTION: TWO-TONE MANIFESTO + BENTO */}
      <section
        className="section--obsidian"
        id="why-zenith"
        aria-labelledby="manifesto-title"
      >
        <div className="wrap">
          <div className="manifesto">
            <p className="manifesto__brand" translate="no">
              zenith<span>.</span>
            </p>
            <h2 id="manifesto-title" className="manifesto__text">
              <strong>Zenith Softworks is an independent technology studio</strong>{" "}
              <span className="manifesto__chip" aria-hidden="true">
                <Code2 size={18} />
              </span>{" "}
              engineering{" "}
              <strong>websites, online stores and custom software</strong>{" "}
              with{" "}
              <span
                className="manifesto__chip manifesto__chip--white"
                aria-hidden="true"
              >
                <Layers size={18} />
              </span>{" "}
              <strong>written scope, direct engineer access</strong> and clean
              handover — built around real business goals.
            </h2>
          </div>

          <div className="bento">
            <article className="bento__card bento__card--ice bento__card--tall-left">
              <div className="bento__stat">
                5<small>+</small>
              </div>
              <div>
                <h3>Live shipped websites &amp; 4 software systems</h3>
                <p>
                  Real projects across retail, healthcare, safety technology,
                  cloud workspaces and brand websites — zero invented client
                  logos or fabricated numbers.
                </p>
              </div>
            </article>

            <article className="bento__card bento__card--white bento__card--mid-top">
              <div>
                <h3>Direct access to the engineers</h3>
                <p>
                  Collaborate directly with the team designing and coding your
                  product via WhatsApp, email or milestone demos.
                </p>
              </div>
              <div className="bento__tiles" aria-hidden="true">
                <span className="bento__tile">
                  <Code2 size={20} />
                </span>
                <span className="bento__tile">
                  <Layers size={20} />
                </span>
                <span className="bento__tile">
                  <MessageSquare size={20} />
                </span>
                <span className="bento__tile">
                  <Rocket size={20} />
                </span>
              </div>
            </article>

            <article className="bento__card bento__card--blue bento__card--mid-bottom">
              <div className="bento__stat">
                100<small>%</small>
              </div>
              <div>
                <h3>Written scope before code</h3>
                <p>
                  Deliverables, architecture and timeline agreed clearly in
                  writing before development starts.
                </p>
              </div>
            </article>

            <article className="bento__card bento__card--silver bento__card--tall-right">
              <div className="bento__stat">
                BCA<small> · BTech</small>
              </div>
              <div>
                <h3>Dedicated academic project track</h3>
                <p>
                  Structured software and hardware/IoT project development for
                  BCA, BTech and MCA students with agreed documentation and viva
                  code walkthroughs.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 04 — SELECTED WORK DIRECTORY (CLEAN EDITORIAL INDEX — NO SCREENSHOTS ON HOME) */}
      <section className="section" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <h2 id="work-title" className="h2">
                Selected work you can <em className="em-blue">verify.</em>
              </h2>
            </div>
            <p className="lede">
              Explore live client websites and product engineering case studies.
              Open the interactive portfolio page to inspect homepage visuals
              and project architecture.
            </p>
          </div>

          <div
            className="work-index"
            aria-label="Selected live websites and case studies"
          >
            {LIVE_WEBSITE_WORK.map((site) => (
              <article className="work-index__row" key={site.slug}>
                <span className="work-index__num">{site.index}</span>
                <div className="work-index__name">
                  <h3>{site.name}</h3>
                  <span>
                    {site.category} · {site.credit}
                  </span>
                </div>
                <p className="work-index__desc">{site.description}</p>
                <div className="work-index__actions">
                  <a
                    className="tlink"
                    href={site.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit live <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  {site.repositoryUrl && (
                    <a
                      className="tlink"
                      href={site.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}

            {CASE_STUDIES.map((project, idx) => (
              <article className="work-index__row" key={project.slug}>
                <span className="work-index__num">
                  {String(LIVE_WEBSITE_WORK.length + idx + 1).padStart(2, "0")}
                </span>
                <div className="work-index__name">
                  <h3>{project.title}</h3>
                  <span>{project.category} · Product case study</span>
                </div>
                <p className="work-index__desc">{project.homeSummary}</p>
                <div className="work-index__actions">
                  <Link className="tlink" to={`/projects/${project.slug}/`}>
                    Read case study <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="actions" style={{ marginTop: 34 }}>
            <Link className="btn btn--blue" to="/projects/">
              Open Interactive Portfolio{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 04B — STUDIO INTERACTION STRIP: motion-led editorial transition */}
      <section className="vault-studio-strip" aria-label="Zenith studio capabilities">
        <div className="vault-studio-strip__top wrap">
          <span className="vault-studio-strip__eyebrow">A digital studio for ideas with ambition</span>
          <span className="vault-studio-strip__index">ZENITH / 2026</span>
        </div>
        <div className="vault-studio-strip__track" aria-hidden="true">
          <div className="vault-studio-strip__marquee">
            <span>Design with intent</span><i>✳</i><span>Build with precision</span><i>✳</i><span>Move businesses forward</span><i>✳</i>
            <span>Design with intent</span><i>✳</i><span>Build with precision</span><i>✳</i><span>Move businesses forward</span><i>✳</i>
          </div>
        </div>
        <div className="vault-studio-strip__bottom wrap">
          <p>From first sketch to the deployed product, we connect thoughtful design with dependable engineering.</p>
          <Link to="/about/" className="vault-studio-strip__link">Meet the studio <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      {/* 05 — FULL-WIDTH 5-STEP PROCESS SECTION */}
      <section
        className="section--soft"
        id="process"
        aria-labelledby="process-title"
      >
        <div className="wrap">
          <div className="section-head section-head--center">
            <h2 id="process-title" className="h2">
              Five clear steps from idea to{" "}
              <em className="em-blue">launch.</em>
            </h2>
            <p className="lede">
              Every stage produces a clear deliverable so you always know what
              is being built, why it matters and what happens next.
            </p>
          </div>

          <div className="num-process">
            <svg
              className="num-process__line"
              viewBox="0 0 1000 4"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="0" y1="2" x2="1000" y2="2" />
            </svg>

            {PROCESS_STAGES.map((stage, idx) => (
              <article className="num-step" key={stage.num}>
                <div className="num-step__head">
                  <span
                    className={`num-step__circle num-step__circle--${STEP_COLORS[idx]}`}
                  >
                    {stage.num}
                  </span>
                  {stage.badge && (
                    <span className="num-step__pill">{stage.badge}</span>
                  )}
                </div>
                <h3>{stage.title}</h3>
                <p>{stage.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — FULL-WIDTH WHO WE WORK WITH SECTION */}
      <section className="section" id="clients" aria-labelledby="clients-title">
        <div className="wrap">
          <div className="section-head section-head--center">
            <h2 id="clients-title" className="h2">
              Clear paths for <em className="em-blue">businesses</em> and{" "}
              <em className="em-blue">students.</em>
            </h2>
            <p className="lede">
              Every engagement is scoped individually based on your
              requirements, timeline and technical complexity.
            </p>
          </div>

          <div className="tracks-grid">
            <article className="track-card">
              <span className="track-card__pill">Business Websites</span>
              <h3>Websites &amp; Redesign</h3>
              <p className="track-card__focus">Tailored Scope</p>
              <p className="track-card__sub">
                For companies, brands, clinics and service teams building
                credibility and qualified enquiries online.
              </p>
              <div className="track-card__divider" />
              <ul className="track-card__list">
                <li>
                  <Check size={16} aria-hidden="true" /> Responsive company
                  sites &amp; landing pages
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Modern visual, mobile
                  &amp; speed redesigns
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Technical SEO, metadata
                  &amp; sitemap setup
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Direct enquiry forms
                  &amp; WhatsApp links
                </li>
              </ul>
              <div className="track-card__cta">
                <Link
                  to="/contact/?type=business&service=Business%20website"
                  className="btn btn--soft-blue btn--block"
                >
                  Discuss a Website <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <SpotlightCard
              as="article"
              className="track-card track-card--featured"
            >
              <span className="track-card__pill">★ Commercial Engineering</span>
              <h3>E-commerce &amp; Custom Software</h3>
              <p className="track-card__focus">Built To Fit</p>
              <p className="track-card__sub">
                For startups, retailers and growing teams launching online
                commerce or custom operational software.
              </p>
              <div className="track-card__divider" />
              <ul className="track-card__list">
                <li>
                  <Check size={16} aria-hidden="true" /> Online stores with
                  catalogues &amp; checkout
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Payment gateway &amp;
                  order workflows
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Dashboards, portals
                  &amp; internal tools
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Written scope,
                  milestones &amp; clean handover
                </li>
              </ul>
              <div className="track-card__cta">
                <Link
                  to="/contact/?type=business&service=Custom%20software%20development"
                  className="btn btn--blue btn--block"
                >
                  Start a Project <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>

            <article className="track-card">
              <span className="track-card__pill">Separate Academic Path</span>
              <h3>Student Projects (BCA / BTech / MCA)</h3>
              <p className="track-card__focus">Guided Support</p>
              <p className="track-card__sub">
                Dedicated academic track for computing students needing
                practical software or hardware/IoT project implementation.
              </p>
              <div className="track-card__divider" />
              <ul className="track-card__list">
                <li>
                  <Check size={16} aria-hidden="true" /> Syllabus-matched
                  Python, Web, AI/ML &amp; IoT
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Feasibility review
                  before scope sign-off
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Agreed report &amp;
                  documentation support
                </li>
                <li>
                  <Check size={16} aria-hidden="true" /> Full code walkthrough
                  for viva defence
                </li>
              </ul>
              <div className="track-card__cta">
                <Link
                  to="/contact/?type=student"
                  className="btn btn--soft-blue btn--block"
                >
                  Student Project Enquiry{" "}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 07 — FULL-WIDTH FAQ + FINAL CTA */}
      <section className="section--soft" id="faq" aria-labelledby="faq-title">
        <div className="wrap cols cols--5-7">
          <div>
            <h2 id="faq-title" className="h2">
              Plain answers before you <em className="em-blue">enquire.</em>
            </h2>
            <p className="lede" style={{ marginTop: 16 }}>
              Have a specific technical question or timeline in mind? Read our
              guides or reach out directly to the studio.
            </p>
            <div className="actions" style={{ marginTop: 24 }}>
              <Link className="tlink" to="/resources/">
                Browse planning guides{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="tlink" to="/about/">
                About Zenith <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <Faq items={HOME_FAQ} />
        </div>
      </section>

      <CtaBanner
        kicker="Start a project"
        title={
          <>
            Let&apos;s build something that moves your business{" "}
            <em>forward.</em>
          </>
        }
        description="Share your goals, required features and timeline. We reply directly with clear questions and a written project scope."
        primaryLabel="Start a Project"
        primaryHref="/contact/?type=business"
        showStudentLink
      />
    </>
  );
}

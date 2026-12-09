import { Link, useParams } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import Faq from "@/components/ui/Faq";
import ScopeDrawing from "@/components/ui/ScopeDrawing";
import ServiceGlyph from "@/components/ui/ServiceGlyph";
import { BUSINESS_OVERVIEW, BUSINESS_SERVICES } from "@/data/business";
import { PROCESS_STAGES } from "@/data/site";
import { sheetFor } from "@/lib/sheet";
import NotFoundPage from "./NotFoundPage";

const DRAWING_MODULES = {
  "website-development": ["website"],
  "ecommerce-development": ["website", "store"],
  "custom-software-development": ["software"],
  "website-redesign": ["website", "redesign"],
};

const SERVICE_GUIDE_LINKS = {
  "website-development": [
    ["Website Development Cost in Kerala (2026)", "/resources/website-development-cost-kerala-2026/"],
    ["How to Choose a Website Development Company in Kerala", "/resources/how-to-choose-website-development-company-kerala/"],
    ["Custom Website vs WordPress", "/resources/custom-website-vs-wordpress/"],
  ],
  "ecommerce-development": [
    ["E-commerce Website Cost in India", "/resources/ecommerce-website-cost-india/"],
    ["How Long Does Website Development Take?", "/resources/how-long-does-website-development-take/"],
  ],
  "custom-software-development": [
    ["How to Scope a Custom Software Project", "/resources/scope-custom-software-project/"],
    ["Custom Software vs Ready-Made Software", "/resources/custom-software-vs-ready-made-software/"],
    ["Custom Software Development Cost in India", "/resources/custom-software-development-cost-india/"],
  ],
  "website-redesign": [
    ["Essential Features Every Business Website Needs", "/resources/essential-features-business-website/"],
    ["How Long Does Website Development Take?", "/resources/how-long-does-website-development-take/"],
  ],
};

function ServiceDetail({ slug, detail }) {
  const enquire = `/contact/?type=business&service=${encodeURIComponent(
    {
      "website-development": "Business website",
      "ecommerce-development": "E-commerce website",
      "custom-software-development": "Custom software development",
      "website-redesign": "Website redesign",
    }[slug]
  )}`;

  const guides = SERVICE_GUIDE_LINKS[slug] || [];
  const otherServices = BUSINESS_OVERVIEW.filter((item) => item.slug !== slug);

  return (
    <>
      <PageHero
        kicker={`Business Service · ${detail.label}`}
        crumb={detail.label}
        title={detail.title}
        description={detail.intro}
        actions={
          <>
            <Link className="btn btn--accent" to={enquire}>
              Request a Custom Quote{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="tlink" to="/projects/">
              Explore our portfolio{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </>
        }
        aside={
          <ScopeDrawing modules={DRAWING_MODULES[slug]} label={detail.label} />
        }
        meta="Written scope · Custom quotation · Remote-first delivery"
      />

      <section className="section section--deep" aria-labelledby="build-title">
        <div className="wrap cols cols--5-7">
          <div>
            <p className="kicker">Deliverables</p>
            <h2 id="build-title" className="h2" style={{ marginTop: 14 }}>
              What we build for you
            </h2>
            <p className="lede" style={{ marginTop: 18 }}>
              {detail.description} Every deliverable is documented in a written
              scope before development starts.
            </p>
          </div>
          <ul className="list-grid list-grid--2">
            {detail.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section section--rule"
        aria-labelledby="features-title"
      >
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <p className="kicker">Technical foundations</p>
              <h2 id="features-title" className="h2" style={{ marginTop: 14 }}>
                Features and delivery considerations
              </h2>
            </div>
            <p className="lede">
              Each capability is scoped around your actual business requirements
              rather than bundled into bloated generic packages.
            </p>
          </div>
          <ul className="notes notes--2 notes--plain">
            {detail.features.map((feature) => (
              <li key={feature}>
                <h3>{feature}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section section--deep"
        aria-labelledby="service-process-title"
      >
        <div className="wrap">
          <div className="section-head section-head--center">
            <p className="eyebrow-dash">How we deliver</p>
            <h2 id="service-process-title" className="h2">
              Discover. Plan. Design. Develop.{" "}
              <em className="em-blue">Launch.</em>
            </h2>
            <p className="lede">
              Every engagement is scoped individually: we agree on written
              deliverables and timeline before writing code.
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
                    className={`num-step__circle num-step__circle--${
                      ["black", "blue", "ice", "black", "blue"][idx]
                    }`}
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

      <section className="section section--rule" aria-labelledby="faq-title">
        <div className="wrap cols cols--5-7">
          <div>
            <p className="kicker">Common questions</p>
            <h2 id="faq-title" className="h2" style={{ marginTop: 14 }}>
              Questions about {detail.label.toLowerCase().replace("-", "‑")}
            </h2>
            <p className="lede" style={{ marginTop: 18 }}>
              Business engagements use custom quotations prepared after a clear
              requirement discussion.
            </p>
            {guides.length > 0 && (
              <div style={{ marginTop: 28 }}>
                <p className="label" style={{ marginBottom: 10 }}>
                  Related planning guides
                </p>
                <div style={{ display: "grid", gap: 8 }}>
                  {guides.map(([label, href]) => (
                    <Link key={href} className="tlink" to={href}>
                      {label} <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Faq items={detail.faqs} />
        </div>
      </section>

      <section
        className="section section--deep section--rule section--tight"
        aria-label="Other business services"
      >
        <div className="wrap">
          <p className="label" style={{ marginBottom: 16 }}>
            Explore other services
          </p>
          <div className="chips">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                className="chip"
                to={`/business/${item.slug}/`}
              >
                {item.title}
              </Link>
            ))}
            <Link className="chip" to="/projects/">
              View portfolio
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        kicker="Ready to scope?"
        title="Let's discuss your requirements."
        primaryLabel="Request a Custom Quote"
        primaryHref={enquire}
      />
    </>
  );
}

export default function BusinessPage() {
  const { slug } = useParams();
  const detail = slug ? BUSINESS_SERVICES[slug] : null;
  if (slug && !detail) return <NotFoundPage />;

  return (
    <>
      <PageHead />
      {detail ? (
        <ServiceDetail slug={slug} detail={detail} />
      ) : (
        <>
          <PageHero
            kicker="Business Software Services"
            title="Digital Development Solutions for Growing Businesses"
            description="Your website or software should actively move the business forward. Zenith Softworks builds responsive websites, e-commerce platforms and custom applications tailored to your workflow — engineered for clarity, speed and long-term maintainability."
            actions={
              <>
                <Link className="btn btn--accent" to="/contact/?type=business">
                  Start a Project <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link className="tlink" to="/projects/">
                  Explore our portfolio{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </>
            }
            aside={
              <ScopeDrawing
                modules={["website", "store", "software"]}
                label="Business services"
              />
            }
            meta="Written scope · Custom quotation · Remote-first delivery"
          />

          <section
            className="section section--deep"
            aria-labelledby="services-title"
          >
            <div className="wrap">
              <div className="section-head section-head--split">
                <div>
                  <p className="kicker">Core capabilities</p>
                  <h2
                    id="services-title"
                    className="h2"
                    style={{ marginTop: 14 }}
                  >
                    Four focused services for commercial teams.
                  </h2>
                </div>
                <p className="lede">
                  We begin with the requirement, define a practical written
                  scope and pick technologies suited to the actual problem.
                </p>
              </div>
              <div className="schedule">
                {BUSINESS_OVERVIEW.map((item) => (
                  <article className="schedule__row" key={item.slug}>
                    <div className="schedule__mark">
                      <ServiceGlyph name={item.slug} />
                      <span className="tag">
                        {sheetFor(`/business/${item.slug}/`).number}
                      </span>
                    </div>
                    <div className="schedule__title">
                      <h3>
                        <Link to={`/business/${item.slug}/`}>{item.title}</Link>
                      </h3>
                      <p>{item.desc}</p>
                    </div>
                    <ul className="ticks">
                      {BUSINESS_SERVICES[item.slug].items
                        .slice(0, 4)
                        .map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                    </ul>
                    <Link
                      to={`/business/${item.slug}/`}
                      className="tlink schedule__link"
                    >
                      Explore {item.short}{" "}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="section section--deep"
            aria-labelledby="process-title"
          >
            <div className="wrap">
              <div className="section-head section-head--center">
                <p className="eyebrow-dash">How we work</p>
                <h2 id="process-title" className="h2">
                  From discovery to <em className="em-blue">launch</em>{" "}
                  without guesswork.
                </h2>
                <p className="lede">
                  Every milestone produces something you can inspect and review
                  before moving to the next stage.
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
                        className={`num-step__circle num-step__circle--${
                          ["black", "blue", "ice", "black", "blue"][idx]
                        }`}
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

          <section
            className="section"
            aria-labelledby="quote-title"
          >
            <div className="wrap cols cols--7-5">
              <div>
                <p className="kicker">Commercial pricing model</p>
                <h2 id="quote-title" className="h2" style={{ marginTop: 14 }}>
                  Custom quotations — never generic packages.
                </h2>
                <p className="lede" style={{ marginTop: 18 }}>
                  Business websites, e-commerce systems and custom software vary
                  significantly in scope, integrations, content and workflows.
                  Share your requirements and we will prepare a clear, written
                  quotation tailored to your project before development starts.
                </p>
              </div>
              <div className="sheet">
                <div className="sheet-bar">
                  <span className="label">Remote-first studio delivery</span>
                </div>
                <div style={{ padding: "22px clamp(18px, 2.4vw, 28px) 28px" }}>
                  <p className="muted">
                    Commercial projects are scoped in writing and delivered
                    remotely with structured milestone reviews, live staging
                    links and direct communication with the engineers building
                    your product.
                  </p>
                  <div className="actions" style={{ marginTop: 22 }}>
                    <Link
                      to="/contact/?type=business"
                      className="btn btn--accent btn--sm"
                    >
                      Request a Custom Quote{" "}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <CtaBanner
            kicker="Have a business project in mind?"
            title="Let's define a clear scope and move forward."
            primaryLabel="Start a Project"
            primaryHref="/contact/?type=business"
            showStudentLink
          />
        </>
      )}
    </>
  );
}

import { Link, useParams } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import Faq from "@/components/ui/Faq";
import RelatedGuides, { GUIDES_FOR } from "@/components/ui/RelatedGuides";
import ScopeDrawing from "@/components/ui/ScopeDrawing";
import ServiceGlyph from "@/components/ui/ServiceGlyph";
import ProcessChain from "@/components/ui/ProcessChain";
import { BUSINESS_OVERVIEW, BUSINESS_PROCESS, BUSINESS_SERVICES } from "@/data/business";
import { sheetFor } from "@/lib/sheet";
import NotFoundPage from "./NotFoundPage";

const DRAWING_MODULES = {
  "website-development": ["website"],
  "ecommerce-development": ["website", "store"],
  "custom-software-development": ["software"],
  "website-redesign": ["website", "redesign"],
};

const OVERVIEW_STEPS = [
  [BUSINESS_PROCESS[0], "Who uses it, what they need to do and what success looks like."],
  [BUSINESS_PROCESS[1], "A written list of features, deliverables, timeline and price."],
  [BUSINESS_PROCESS[3], "Working features reviewed at each milestone, not only at the end."],
  [BUSINESS_PROCESS[4], "Testing, deployment and a handover you can follow."],
];

function ServiceDetail({ slug, detail }) {
  const enquire = `/contact/?type=business&service=${encodeURIComponent({ "website-development": "Business website", "ecommerce-development": "E-commerce website", "custom-software-development": "Custom software development", "website-redesign": "Website redesign" }[slug])}`;
  return (
    <>
      <PageHero
        crumb={detail.label}
        title={detail.title}
        description={detail.intro}
        actions={<><Link className="btn btn--red" to={enquire}>Get a free estimate <ArrowRight size={18} aria-hidden="true" /></Link><Link className="tlink" to="/projects/">See projects we built <ArrowUpRight size={17} aria-hidden="true" /></Link></>}
        aside={<ScopeDrawing modules={DRAWING_MODULES[slug]} label={detail.label} />}
        meta="Remote delivery across India · Based in Kollam, Kerala"
      />

      <section className="section" aria-labelledby="build-title">
        <div className="wrap cols cols--5-7">
          <div>
            <h2 id="build-title" className="h2">What we can build for you</h2>
            <p className="lede" style={{ marginTop: 18 }}>{detail.description} The final scope depends on your requirements and is agreed in writing before work starts.</p>
          </div>
          <ul className="list-grid list-grid--2">
            {detail.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="features-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="features-title" className="h2">Features and delivery considerations</h2>
            <p className="lede">Each item is listed in the written scope, so you know what is included before development begins.</p>
          </div>
          <ul className="notes notes--2 notes--plain">
            {detail.features.map((feature) => (
              <li key={feature}><h3>{feature}</h3></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap cols cols--5-7">
          <div>
            <h2 id="faq-title" className="h2">Questions about {detail.label.toLowerCase().replace("-", "‑")}</h2>
            <p className="lede" style={{ marginTop: 18 }}>Pricing is custom: we send a quotation after we understand the scope.</p>
          </div>
          <Faq items={detail.faqs} />
        </div>
      </section>

      <RelatedGuides slugs={GUIDES_FOR[slug]} />

      <CtaBanner title="Let's discuss your requirements." primaryHref={enquire} />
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
      {detail ? <ServiceDetail slug={slug} detail={detail} /> : (
        <>
          <PageHero
            title="Digital Development Solutions for Growing Businesses"
            description="Your digital presence should do more than look good. Zenith Softworks develops business websites, e-commerce platforms and custom software based on your goals, requirements and workflow. Based in Kerala, we work remotely with businesses across India."
            actions={<><Link className="btn btn--red" to="/contact/">Get a free estimate <ArrowRight size={18} aria-hidden="true" /></Link><Link className="tlink" to="/projects/">See projects we built <ArrowUpRight size={17} aria-hidden="true" /></Link></>}
            aside={<ScopeDrawing modules={["website", "store", "software"]} label="Business services" />}
            meta="Remote delivery across India · Based in Kollam, Kerala"
          />

          <section className="section" aria-labelledby="services-title">
            <div className="wrap">
              <div className="section-head section-head--split">
                <h2 id="services-title" className="h2">Four services for different business needs</h2>
                <p className="lede">We start with the requirement, define a practical scope and select technologies that fit the problem.</p>
              </div>
              <div className="schedule">
                {BUSINESS_OVERVIEW.map((item) => (
                  <article className="schedule__row" key={item.slug}>
                    <div className="schedule__mark">
                      <ServiceGlyph name={item.slug} />
                      <span className="tag">{sheetFor(`/business/${item.slug}/`).number}</span>
                    </div>
                    <div className="schedule__title">
                      <h3><Link to={`/business/${item.slug}/`}>{item.title}</Link></h3>
                      <p>{item.desc}</p>
                    </div>
                    <ul className="ticks">
                      {BUSINESS_SERVICES[item.slug].items.slice(0, 4).map((x) => <li key={x}>{x}</li>)}
                    </ul>
                    <Link to={`/business/${item.slug}/`} className="tlink schedule__link">See {item.short} <ArrowUpRight size={17} aria-hidden="true" /></Link>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section section--deep" aria-labelledby="process-title">
            <div className="wrap">
              <div className="section-head section-head--split">
                <h2 id="process-title" className="h2">From requirement to launch</h2>
                <p className="lede">We also plan the experience and technical approach before development, so every milestone has something you can review.</p>
              </div>
              <ProcessChain steps={OVERVIEW_STEPS} gate={1} />
            </div>
          </section>

          <section className="section" aria-labelledby="quote-title">
            <div className="wrap cols cols--7-5">
              <div>
                <h2 id="quote-title" className="h2">Custom quotations and a clear scope</h2>
                <p className="lede" style={{ marginTop: 18 }}>Every project has different requirements. Pricing depends on functionality, design, integrations, content, complexity and delivery scope. Share your requirements and we will discuss a project-specific quotation before development begins.</p>
              </div>
              <div className="sheet">
                <div className="sheet-bar"><span className="label">Working across India</span></div>
                <div style={{ padding: "20px clamp(18px, 2.4vw, 28px) 28px" }}>
                  <p className="muted">Zenith Softworks is based in Kerala. Projects can be delivered remotely across India, with in-person discussions within Kerala where feasible.</p>
                  <Link to="/contact/" className="btn btn--line" style={{ marginTop: 22 }}>Request a custom quote <ArrowRight size={18} aria-hidden="true" /></Link>
                </div>
              </div>
            </div>
          </section>

          <RelatedGuides slugs={GUIDES_FOR.business} />

          <CtaBanner title="Have a business project in mind?" />
        </>
      )}
    </>
  );
}

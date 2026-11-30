import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import Faq from "@/components/ui/Faq";
import RelatedGuides, { GUIDES_FOR } from "@/components/ui/RelatedGuides";
import ServiceGlyph from "@/components/ui/ServiceGlyph";
import LOCATIONS from "@/data/locations";
import { BUSINESS_OVERVIEW } from "@/data/business";

const CITY = { kollam: "Kollam", karunagappally: "Karunagappally", kochi: "Kochi", trivandrum: "Trivandrum", calicut: "Calicut" };

export default function LocationPage({ location }) {
  const page = LOCATIONS[location];
  if (!page) return null;
  return (
    <>
      <PageHead />
      <PageHero
        crumb={CITY[location]}
        title={page.title}
        description={page.intro}
        actions={<><Link to="/contact/" className="btn btn--red">Get a free estimate <ArrowRight size={18} aria-hidden="true" /></Link><Link to="/projects/" className="tlink">See projects we built <ArrowUpRight size={17} aria-hidden="true" /></Link></>}
        meta="Based in Kollam, Kerala · Remote delivery across India"
      />

      <section className="section" aria-labelledby="local-title">
        <div className="wrap cols cols--5-7">
          <div>
            <h2 id="local-title" className="h2">{page.heading}</h2>
            <p className="lede" style={{ marginTop: 18 }}>{page.body}</p>
            <p className="muted" style={{ marginTop: 14 }}>{page.note}</p>
          </div>
          <ul className="list-grid list-grid--2">
            {page.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="projects-title">
        <div className="wrap">
          <div className="section-head"><h2 id="projects-title" className="h2">{page.projectsHeading}</h2></div>
          <ul className="notes notes--2 notes--plain">
            {page.projects.map(([title, text]) => (
              <li key={title}><div><h3>{title}</h3><p>{text}</p></div></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="wrap cols cols--2">
          <div>
            <h2 id="process-title" className="h2">{page.processHeading}</h2>
            <ol className="notes" style={{ marginTop: 28 }}>
              {page.process.map((step, i) => (
                <li key={step}>
                  <span className="balloon" aria-hidden="true">{i + 1}</span>
                  <p style={{ marginTop: 3, color: "var(--ink)" }}>{step}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="h2">Questions we hear in {CITY[location]}</h2>
            <div style={{ marginTop: 28 }}><Faq items={page.faqs} /></div>
          </div>
        </div>
      </section>

      <section className="section section--deep section--rule" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head"><h2 id="services-title" className="h2">Development services</h2></div>
          <div className="schedule">
            {BUSINESS_OVERVIEW.map((item) => (
              <article className="schedule__row schedule__row--3" key={item.slug}>
                <div className="schedule__mark"><ServiceGlyph name={item.slug} /></div>
                <div className="schedule__title">
                  <h3><Link to={`/business/${item.slug}/`}>{item.title}</Link></h3>
                  <p>{item.desc}</p>
                </div>
                <Link to={`/business/${item.slug}/`} className="tlink schedule__link">See {item.short} <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides slugs={GUIDES_FOR.location} title="Guides before you start" />

      <CtaBanner title="Planning a website or software project?" />
    </>
  );
}

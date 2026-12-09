import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import EnquiryForm from "@/components/ui/EnquiryForm";
import PageHero from "@/components/ui/PageHero";
import { SITE } from "@/data/site";

const ROLES = [
  {
    area: "Development",
    title: "Frontend & full stack",
    desc: "Responsive interfaces, APIs, databases, integrations and production fixes.",
  },
  {
    area: "Design",
    title: "UI/UX & visual systems",
    desc: "Research, wireframes, page composition, brand systems and responsive detail.",
  },
  {
    area: "Mobile",
    title: "App development",
    desc: "Flutter, React Native, mobile workflows, notifications and device features.",
  },
  {
    area: "Quality",
    title: "QA & documentation",
    desc: "Test cases, device checks, issue reporting, user guides and delivery evidence.",
  },
  {
    area: "Growth",
    title: "Content & marketing",
    desc: "Case studies, launch posts, reels, business outreach and content operations.",
  },
  {
    area: "Technology",
    title: "AI, cloud & IoT",
    desc: "Automation, deployment, monitoring, devices, data flows and technical prototypes.",
  },
];

const PROCESS_STEPS = [
  { num: "01", title: "Apply", desc: "Share your role, current ability, portfolio and learning goals." },
  { num: "02", title: "Review", desc: "We assess fit honestly and may request a small practical task." },
  { num: "03", title: "Onboard", desc: "Understand workflow, communication, Git and quality expectations." },
  { num: "04", title: "Contribute", desc: "Start with defined work that matches your current capability." },
  { num: "05", title: "Improve", desc: "Use review feedback to strengthen the work and your process." },
  { num: "06", title: "Grow", desc: "Earn larger responsibilities and paid opportunities through consistency." },
];

const GAINS = [
  {
    title: "Real context",
    desc: "Understand why a client needs the work and what success means.",
  },
  {
    title: "Professional review",
    desc: "Receive actionable feedback on design, code and delivery habits.",
  },
  {
    title: "Team experience",
    desc: "Work with handoffs, ownership, deadlines and version control.",
  },
  {
    title: "Portfolio evidence",
    desc: "Build approved case-study material from work you genuinely understand.",
  },
];

export default function TalentPage() {
  return (
    <>
      <PageHead />
      <PageHero
        kicker="Zenith Talent Network"
        title="Learn by building. Earn by delivering. Grow with Zenith."
        description="A supervised talent network for emerging developers, designers, creators and technology specialists who want real responsibilities, honest feedback and demonstrable project experience."
        actions={<><a href="#apply" className="btn btn--accent">Apply to join <ArrowRight size={18} aria-hidden="true" /></a><Link to="/projects/" className="tlink">See the standard of work <ArrowUpRight size={17} aria-hidden="true" /></Link></>}
        meta="Zenith Talent Network · Remote across India"
      />

      <section className="section" aria-labelledby="who-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="who-title" className="h2">Roles for people who want responsibility, not only a certificate</h2>
            <p className="lede">Experience level matters less than consistency, learning speed, communication and the willingness to improve work after review.</p>
          </div>
          <div className="schedule">
            {ROLES.map((role) => (
              <article className="schedule__row schedule__row--3" key={role.title}>
                <div className="schedule__mark"><span className="tag">{role.area}</span></div>
                <div className="schedule__title"><h3>{role.title}</h3></div>
                <p className="muted">{role.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="how-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="how-title" className="h2">Contribution grows with demonstrated reliability</h2>
            <p className="lede">Applying does not guarantee immediate paid work. Opportunities depend on project needs, skill fit, availability and the quality of completed review tasks.</p>
          </div>
          <ol className="notes notes--2">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.num}>
                <span className="balloon" aria-hidden="true">{i + 1}</span>
                <div><h3>{step.title}</h3><p>{step.desc}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="gain-title">
        <div className="wrap cols cols--5-7">
          <h2 id="gain-title" className="h2">Evidence of capability, stronger than a generic internship line</h2>
          <dl className="spec" style={{ marginTop: 0 }}>
            {GAINS.map((gain) => (
              <div key={gain.title}><dt>{gain.title}</dt><dd style={{ fontWeight: 500 }}>{gain.desc}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="apply" className="section section--deep section--rule" aria-labelledby="apply-title">
        <div className="wrap cols cols--4-8" style={{ alignItems: "start" }}>
          <aside>
            <h2 id="apply-title" className="h2">Show what you can do today, and what you are ready to learn next</h2>
            <p className="lede" style={{ marginTop: 18 }}>Be honest. A small project you understand is more valuable than a long list of tools you cannot explain.</p>
            <p className="muted" style={{ marginTop: 18 }}><strong style={{ color: "var(--dark-ink)" }}>Before applying:</strong> prepare one portfolio, GitHub, design, writing or project link when available, and explain your actual contribution clearly.</p>
            <p className="muted" style={{ marginTop: 18 }}>Questions about the network can be sent on WhatsApp: <a className="inline-link" href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">{SITE.whatsappDisplay}</a>.</p>
          </aside>
          <EnquiryForm mode="talent" />
        </div>
      </section>
    </>
  );
}

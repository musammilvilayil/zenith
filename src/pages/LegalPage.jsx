import PageHead from "@/components/layout/PageHead";
import PageHero from "@/components/ui/PageHero";
import { SITE } from "@/data/site";

const LEGAL_COPY = {
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: 26 November 2026",
    body: "When you contact Zenith Softworks through a website form or WhatsApp, you may provide information such as your name, email address, phone number, business or college details, course, project requirements, preferred technology and expected timeline. We use the information you choose to provide to review and respond to your enquiry, discuss project scope and coordinate the next steps. Form submissions may be delivered to Zenith Softworks by email through our configured service. We do not sell personal information. Please do not submit passwords, payment card details, government identity numbers or other sensitive records through the enquiry form. You may contact us to ask about information you have submitted.",
  },
  terms: {
    title: "Terms of Use",
    updated: "Last updated: 26 November 2026",
    body: "Website information is provided for general guidance. Project scope, price, timeline, ownership, support, confidentiality and payment terms are governed by a separate written agreement. Quotations are prepared after reviewing requirements and are not implied by general website descriptions. Academic project services are intended to support practical development and technical understanding; students remain responsible for following their institution's academic integrity and authorship rules. Portfolio descriptions may be simplified and do not disclose confidential information.",
  },
};

export default function LegalPage({ type = "privacy" }) {
  const doc = LEGAL_COPY[type] || LEGAL_COPY.privacy;
  return (
    <>
      <PageHead />
      <PageHero kicker="Legal" title={doc.title} description={doc.updated} />
      <section className="section section--deep" style={{ paddingTop: "clamp(32px, 4vw, 52px)" }}>
        <div className="wrap wrap--read">
          <div className="article__body">
            <p>{doc.body}</p>
            <h2>Contact</h2>
            <p>Questions may be sent to <a className="inline-link" href={`mailto:${SITE.helloEmail}`}>{SITE.helloEmail}</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}

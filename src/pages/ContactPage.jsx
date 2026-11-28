import { useSearchParams } from "react-router";
import PageHead from "@/components/layout/PageHead";
import EnquiryForm from "@/components/ui/EnquiryForm";
import PageHero from "@/components/ui/PageHero";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { SITE } from "@/data/site";

const NEXT_STEPS = [
  ["Review", "We review your goals, requirements and likely scope."],
  ["Clarify", "We follow up through WhatsApp, email or a short call."],
  ["Propose", "We send deliverables, timeline and a custom quotation in writing."],
];

export default function ContactPage() {
  const [params] = useSearchParams();
  const isStudent = params.get("type") === "student";
  const mode = isStudent ? "student" : "business";
  const whatsappText = isStudent
    ? "Hello Zenith Softworks, I would like to discuss an academic software project. Course: __. Project topic: __. Submission deadline: __."
    : "Hello Zenith Softworks, I would like to discuss a business development project. Service required: __. Project details: __.";

  return (
    <>
      <PageHead />
      <PageHero
        title={isStudent ? "Tell us about your academic project" : "Tell us what your business needs to achieve"}
        description={isStudent
          ? "Share your course, project topic, college requirements and submission deadline. We will review the scope and discuss the next step."
          : "Share your business goals, required functionality and timeline. We will review the requirements before preparing a project-specific quotation."}
        meta="Based in Kerala · Remote delivery across India"
      >
        <nav className="segmented" aria-label="Enquiry type" style={{ marginTop: 28 }}>
          <a href="/contact/?type=business" aria-current={!isStudent ? "true" : undefined}>Business project</a>
          <a href="/contact/?type=student" aria-current={isStudent ? "true" : undefined}>Student project</a>
        </nav>
      </PageHero>

      <section className="section" style={{ paddingTop: "clamp(16px, 2vw, 24px)" }} aria-label="Enquiry form">
        <div className="wrap cols cols--4-8" style={{ alignItems: "start" }}>
          <aside style={{ display: "grid", gap: 32 }}>
            <div>
              <h2 className="h3">What happens next</h2>
              <ol className="notes" style={{ marginTop: 16 }}>
                {NEXT_STEPS.map(([title, text], i) => (
                  <li key={title} style={{ padding: "18px 0" }}>
                    <span className="balloon" aria-hidden="true">{i + 1}</span>
                    <div><h3 style={{ fontSize: "1.0625rem" }}>{title}</h3><p>{text}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="sheet">
              <div className="sheet-bar"><h2 className="label" style={{ margin: 0 }}>Direct contact</h2></div>
              <dl className="spec" style={{ margin: 0, padding: "0 clamp(16px, 2vw, 24px)", borderTop: 0 }}>
                <div><dt>WhatsApp</dt><dd><a className="inline-link" href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={15} /> {SITE.whatsappDisplay}</a></dd></div>
                <div><dt>Email</dt><dd><a className="inline-link" href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
                <div style={{ borderBottom: 0 }}><dt>Studio</dt><dd style={{ fontWeight: 500 }}>{SITE.locality}</dd></div>
              </dl>
            </div>
          </aside>
          <EnquiryForm mode={mode} />
        </div>
      </section>
    </>
  );
}

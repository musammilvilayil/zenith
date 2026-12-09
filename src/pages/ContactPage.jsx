import { Link, useSearchParams } from "react-router";
import PageHead from "@/components/layout/PageHead";
import EnquiryForm from "@/components/ui/EnquiryForm";
import PageHero from "@/components/ui/PageHero";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { SITE } from "@/data/site";

const NEXT_STEPS = [
  ["Review", "We review your goals, requirements and technical scope."],
  ["Clarify", "We follow up directly via WhatsApp, email or a brief call."],
  ["Propose", "We send deliverables, timeline and a clear written quotation."],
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
        kicker={
          isStudent ? "Student Project Enquiry" : "Business Project Enquiry"
        }
        title={
          isStudent
            ? "Tell us about your final-year project."
            : "Tell us what your business needs to build."
        }
        description={
          isStudent
            ? "Share your course, project topic, college guidelines and submission deadline. We review feasibility and share a clear written scope."
            : "Share your business goals, required functionality and timeline. We review every requirement carefully before preparing a tailored written scope."
        }
        meta="Written scope before build · Direct WhatsApp & email"
      >
        <nav
          className="segmented"
          aria-label="Enquiry type"
          style={{ marginTop: 28 }}
        >
          <Link
            to="/contact/?type=business"
            aria-current={!isStudent ? "true" : undefined}
          >
            Business Project
          </Link>
          <Link
            to="/contact/?type=student"
            aria-current={isStudent ? "true" : undefined}
          >
            Student Project
          </Link>
        </nav>
      </PageHero>

      <section
        className="section section--deep"
        style={{ paddingTop: "clamp(40px, 5vw, 64px)" }}
        aria-label="Enquiry form"
      >
        <div className="wrap cols cols--4-8" style={{ alignItems: "start" }}>
          <aside style={{ display: "grid", gap: 32 }}>
            <div>
              <p className="label">Process</p>
              <h2 className="h3" style={{ marginTop: 8 }}>
                What happens next
              </h2>
              <ol className="notes" style={{ marginTop: 16 }}>
                {NEXT_STEPS.map(([title, text], i) => (
                  <li key={title} style={{ padding: "18px 0" }}>
                    <span className="balloon" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 style={{ fontSize: "1.08rem" }}>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="sheet">
              <div className="sheet-bar">
                <h2 className="label" style={{ margin: 0 }}>
                  Direct contact
                </h2>
              </div>
              <dl
                className="spec"
                style={{
                  margin: 0,
                  padding: "0 clamp(16px, 2vw, 24px)",
                  borderTop: 0,
                }}
              >
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a
                      className="inline-link"
                      href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: "inline-flex", alignItems: "center", gap: 7 }}
                    >
                      <WhatsAppIcon size={15} /> {SITE.whatsappDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a className="inline-link" href={`mailto:${SITE.email}`}>
                      {SITE.email}
                    </a>
                  </dd>
                </div>
                <div style={{ borderBottom: 0 }}>
                  <dt>Delivery</dt>
                  <dd>Remote-first · Direct engineer communication</dd>
                </div>
              </dl>
            </div>

            {isStudent ? (
              <div className="pricing-note" style={{ marginTop: 0 }}>
                <strong>Student scope review:</strong> Every academic software or
                hardware/IoT project is checked for feasibility, documentation
                needs and deadline before agreeing on a written scope.
              </div>
            ) : (
              <div className="pricing-note" style={{ marginTop: 0 }}>
                <strong>Tailored scope:</strong> Every business website,
                e-commerce store and custom software project receives a clear
                written scope shaped around your actual requirements.
              </div>
            )}
          </aside>

          <EnquiryForm mode={mode} />
        </div>
      </section>
    </>
  );
}

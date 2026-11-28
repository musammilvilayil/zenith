import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { SITE } from "@/data/site";

const BUSINESS_SERVICES = ["Business website", "E-commerce website", "Custom software development", "Website redesign", "Other"];
const STUDENT_CATEGORIES = ["Python project", "AI / Machine Learning", "Web development", "Database application", "Management system", "Other"];
const TALENT_ROLES = ["Frontend development", "Full stack development", "Mobile app development", "UI/UX design", "QA and documentation", "Content and social media", "AI and automation", "Cloud and DevOps"];
const SCOPE_LABELS = { website: "Business website", store: "Online store", software: "Custom software", redesign: "Redesign of a current site" };

const EMPTY = {
  name: "", email: "", phone: "", company: "", course: "",
  service: "", budget: "", timeline: "", source: "Google / search",
  role: "", portfolio: "", technology: "", deadline: "", college: "", message: "",
};

function Field({ label, optional, className = "", children }) {
  return (
    <label className={`field ${className}`}>
      <span>{label}{optional && <i> (optional)</i>}</span>
      {children}
    </label>
  );
}

export default function EnquiryForm({ mode = "business" }) {
  const [searchParams] = useSearchParams();
  const isTalent = mode === "talent";
  const isStudent = mode === "student";
  const [startedAt] = useState(() => String(Date.now()));
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ kind: "idle", text: "Your enquiry goes to Zenith Softworks by email. If email delivery is unavailable, we will give you a WhatsApp link with your details filled in." });
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [consent, setConsent] = useState(false);
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    const service = searchParams.get("service");
    const course = searchParams.get("course");
    const project = searchParams.get("project");
    const scope = (searchParams.get("scope") || "").split(",").map((id) => SCOPE_LABELS[id]).filter(Boolean);
    setForm((prev) => ({
      ...prev,
      ...(service ? { service: isStudent && service.toLowerCase() === "academic project" ? "Other" : service } : {}),
      ...(course ? { course } : {}),
      ...(project && !prev.message ? { message: `Project idea: ${project}. Please review the requirements and discuss development scope.` } : {}),
      ...(scope.length && !prev.message ? { message: `Scope ticked on your website: ${scope.join("; ")}.\n\nAbout my business: ` } : {}),
    }));
  }, [searchParams, isStudent]);

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!consent) return;
    setSubmitting(true);
    setWhatsappFallbackUrl("");
    setStatus({ kind: "idle", text: "Sending your details…" });

    const payload = {
      ...form,
      company: isStudent ? form.college : form.company,
      service: isStudent ? "Academic project development" : isTalent ? "Join Zenith Talent" : form.service,
      project_category: isStudent ? form.service : "",
      course: isStudent ? form.course : "",
      technology: isStudent ? form.technology : "",
      deadline: isStudent ? form.deadline : "",
      college: isStudent ? form.college : "",
      timeline: isStudent ? form.deadline : form.timeline,
      message: isStudent
        ? `Course: ${form.course}\nProject category: ${form.service}\nPreferred technology: ${form.technology || "Not specified"}\nCollege: ${form.college || "Not specified"}\nSubmission deadline: ${form.deadline}\nProject requirements: ${form.message}`
        : form.message,
      enquiry_type: isStudent ? "student-project" : isTalent ? "talent" : "business",
      consent,
      website: honeypot,
      form_started_at: startedAt,
      page: window.location.href,
    };

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!(response.ok && (result.delivered || result.ok))) {
        throw new Error(result.error || "We could not confirm that your email was delivered.");
      }
      setStatus({ kind: "ok", text: "Thank you. Your enquiry has been sent to Zenith Softworks. We will review the details and reply by email or WhatsApp." });
      setForm(EMPTY);
      setConsent(false);
    } catch (error) {
      const lines = [
        "Hello Zenith Softworks",
        `Enquiry type: ${payload.enquiry_type}`,
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone}`,
        `Service / category: ${payload.service}`,
        `Course: ${payload.course || "Not applicable"}`,
        `Technology: ${payload.technology || "Not specified"}`,
        `Deadline: ${payload.timeline || "Not specified"}`,
        `Details: ${payload.message}`,
      ];
      setStatus({ kind: "err", text: `${error.message || "We could not confirm that your email was delivered."} Your details are kept below: send them on WhatsApp instead.` });
      setWhatsappFallbackUrl(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`);
    } finally {
      setSubmitting(false);
    }
  };

  const formTitle = isStudent ? "Student project enquiry" : isTalent ? "Talent application" : "Request for quotation";

  return (
    <form onSubmit={handleSubmit} className="rfq" noValidate={false}>
      <div className="rfq__head">
        <span className="label">{formTitle}</span>
        <span className="label">Replies by email or WhatsApp</span>
      </div>
      <div className="rfq__body">
        <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
        <Field label="Your name"><input className="input" name="name" autoComplete="name" required value={form.name} onChange={update("name")} /></Field>
        <Field label="Email address"><input className="input" name="email" type="email" autoComplete="email" spellCheck={false} required value={form.email} onChange={update("email")} /></Field>
        <Field label="WhatsApp number"><input className="input" name="phone" type="tel" autoComplete="tel" inputMode="tel" required value={form.phone} onChange={update("phone")} /></Field>

        {isTalent ? (
          <>
            <Field label="Primary role"><select className="input" name="role" required value={form.role} onChange={update("role")}><option value="">Choose your area</option>{TALENT_ROLES.map((x) => <option key={x}>{x}</option>)}</select></Field>
            <Field label="Portfolio or GitHub" optional><input className="input" name="portfolio" type="url" placeholder="https://…" value={form.portfolio} onChange={update("portfolio")} /></Field>
            <Field label="Current course or experience" optional><input className="input" name="company" value={form.company} onChange={update("company")} /></Field>
          </>
        ) : isStudent ? (
          <>
            <Field label="Course"><select className="input" name="course" required value={form.course} onChange={update("course")}><option value="">Select your course</option>{["BCA", "BTech", "MCA", "Other"].map((x) => <option key={x}>{x}</option>)}</select></Field>
            <Field label="Project category"><select className="input" name="service" required value={form.service} onChange={update("service")}><option value="">Select category</option>{STUDENT_CATEGORIES.map((x) => <option key={x}>{x}</option>)}</select></Field>
            <Field label="College or institution" optional><input className="input" name="college" value={form.college} onChange={update("college")} /></Field>
            <Field label="Preferred technology" optional><input className="input" name="technology" placeholder="Python, React, MySQL…" value={form.technology} onChange={update("technology")} /></Field>
            <Field label="Submission deadline"><input className="input" name="deadline" type="date" required value={form.deadline} onChange={update("deadline")} /></Field>
          </>
        ) : (
          <>
            <Field label="Business or organisation" optional><input className="input" name="company" autoComplete="organization" value={form.company} onChange={update("company")} /></Field>
            <Field label="Service required"><select className="input" name="service" required value={form.service} onChange={update("service")}><option value="">Choose a service</option>{BUSINESS_SERVICES.map((x) => <option key={x}>{x}</option>)}</select></Field>
            <Field label="Existing website" optional><input className="input" name="portfolio" type="url" placeholder="https://…" value={form.portfolio} onChange={update("portfolio")} /></Field>
            <Field label="Expected timeline" optional><select className="input" name="timeline" value={form.timeline} onChange={update("timeline")}><option value="">Choose if known</option><option>As soon as practical</option><option>Within 1 month</option><option>1–3 months</option><option>3–6 months</option><option>Flexible</option></select></Field>
            <Field label="Estimated budget" optional><select className="input" name="budget" value={form.budget} onChange={update("budget")}><option value="">Prefer to discuss</option><option>Under ₹10,000</option><option>₹10,000–₹25,000</option><option>₹25,000–₹50,000</option><option>₹50,000–₹1,00,000</option><option>Above ₹1,00,000</option></select></Field>
          </>
        )}

        <Field className="span-2" label={isStudent ? "Project topic and requirements" : isTalent ? "Skills and strongest project" : "Project goals and requirements"}>
          <textarea className="input" name="message" rows={6} required placeholder={isStudent ? "Your project topic, required modules, college guidelines and what you need developed…" : isTalent ? "Your skills and experience…" : "What your business needs: the audience, required features and the current problem…"} value={form.message} onChange={update("message")} />
        </Field>

        <div className="span-2" style={{ display: "grid", gap: 18 }}>
          {!isStudent && !isTalent && <p className="small muted">Pricing is custom. We review the requirements and send a project-specific quotation before development begins.</p>}
          {isStudent && <p className="small muted">Students should take part in understanding and presenting their work and follow their institution's academic integrity rules.</p>}
          <label className="consent">
            <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>I agree that Zenith Softworks may use these details to respond to my enquiry. See the <a className="inline-link" href="/privacy/">Privacy Policy</a>.</span>
          </label>
          <div className="actions">
            <button type="submit" disabled={submitting} aria-disabled={submitting} className="btn btn--red">
              {submitting ? "Sending…" : isStudent ? "Send student project enquiry" : isTalent ? "Send application" : "Send business enquiry"}
              {!submitting && <ArrowRight size={18} aria-hidden="true" />}
            </button>
          </div>
          <div role="status" aria-live="polite" className={`status${status.kind === "ok" ? " status--ok" : status.kind === "err" ? " status--err" : ""}`}>
            {status.text}{" "}
            {whatsappFallbackUrl && <a href={whatsappFallbackUrl} target="_blank" rel="noopener noreferrer" className="inline-link"><WhatsAppIcon size={15} /> Continue on WhatsApp</a>}
          </div>
        </div>
      </div>
    </form>
  );
}

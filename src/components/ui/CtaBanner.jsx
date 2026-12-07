import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { SITE } from "@/data/site";

/** The closing print before the title block: one heading, one action, WhatsApp beside it. */
export default function CtaBanner({
  title,
  description = "Share the goal, the people who will use it and any deadline. We reply with questions and a written scope, then a quotation.",
  primaryLabel = "Get a free estimate",
  primaryHref = "/contact/",
}) {
  return (
    <section className="close on-print" aria-labelledby="close-title">
      <div className="wrap close__inner">
        <div>
          <h2 id="close-title">{title}</h2>
          {description && <p className="lede">{description}</p>}
        </div>
        <div className="actions">
          <Link to={primaryHref} className="btn btn--red">{primaryLabel} <ArrowRight size={18} aria-hidden="true" /></Link>
          <a className="btn btn--ghost-light" href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

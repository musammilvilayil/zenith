import { useLocation } from "react-router";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { sheetFor } from "@/lib/sheet";

const ZONES = ["A", "B", "C", "D", "E", "F"];

/**
 * Inner-page hero: one drawing sheet with a zone ruler, the breadcrumb trail
 * and drawing number on its top bar, the heading block, and an optional aside.
 */
export default function PageHero({ title, description, actions, aside, crumb, meta, children }) {
  const { pathname } = useLocation();
  const sheet = sheetFor(pathname);
  return (
    <section className="page-hero">
      <div className="wrap">
        <div className="sheet grid-paper">
          <div className="zones" aria-hidden="true">{ZONES.map((z) => <span key={z}>{z}</span>)}</div>
          <div className="sheet-bar">
            <Breadcrumbs current={crumb} />
            <span className="sheet-no">{sheet.number}</span>
          </div>
          <div className={"page-hero__body" + (aside ? " page-hero__body--aside" : "")}>
            <div>
              <h1 className="h1">{title}</h1>
              {description && <p className="lede">{description}</p>}
              {actions && <div className="actions">{actions}</div>}
              {children}
            </div>
            {aside && <div>{aside}</div>}
          </div>
          {meta && <div className="sheet-foot"><span className="label">{meta}</span></div>}
        </div>
      </div>
    </section>
  );
}

import Breadcrumbs from "@/components/ui/Breadcrumbs";

/** Shared full-width edge-to-edge Electric-Sky page hero band. */
export default function PageHero({
  kicker,
  title,
  description,
  actions,
  aside,
  crumb,
  meta,
  children,
}) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="wrap page-hero__inner">
        <Breadcrumbs current={crumb} />
        <div
          className={
            "page-hero__body" + (aside ? " page-hero__body--aside" : "")
          }
        >
          <div>
            {kicker && (
              <p className="eyebrow-dash" style={{ marginBottom: 14 }}>
                {kicker}
              </p>
            )}
            <h1 id="page-title" className="h1">
              {title}
            </h1>
            {description && <p className="lede">{description}</p>}
            {actions && <div className="actions">{actions}</div>}
            {children}
          </div>
          {aside && <div>{aside}</div>}
        </div>
        {meta && <p className="page-hero__meta">{meta}</p>}
      </div>
    </section>
  );
}

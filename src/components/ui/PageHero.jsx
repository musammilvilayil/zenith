import Breadcrumbs from "@/components/ui/Breadcrumbs";

/** Shared Hyperiux Vault dark architectural dot-matrix page hero for all inner routes. */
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
      <div className="v-container page-hero__inner">
        <Breadcrumbs current={crumb} />
        <div
          className={
            "page-hero__body" + (aside ? " page-hero__body--aside" : "")
          }
        >
          <div>
            {kicker && (
              <p className="v-eyebrow" style={{ marginBottom: 16 }}>
                <i aria-hidden="true" /> {kicker}
              </p>
            )}
            <h1 id="page-title" className="v-h1">
              {title}
            </h1>
            {description && <p className="v-body-lg page-hero__lede">{description}</p>}
            {actions && <div className="actions page-hero__actions">{actions}</div>}
            {children}
          </div>
          {aside && <div className="page-hero__aside">{aside}</div>}
        </div>
        {meta && <p className="page-hero__meta">{meta}</p>}
      </div>
    </section>
  );
}

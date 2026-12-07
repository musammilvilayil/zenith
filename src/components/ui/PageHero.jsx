import Breadcrumbs from "@/components/ui/Breadcrumbs";

/**
 * Shared high-contrast page intro with optional supporting content.
 */
export default function PageHero({ title, description, actions, aside, crumb, meta, children }) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="wrap">
        <div className="page-hero__inner">
          <Breadcrumbs current={crumb} />
          <div className={"page-hero__body" + (aside ? " page-hero__body--aside" : "")}>
            <div>
              <h1 id="page-title" className="h1">{title}</h1>
              {description && <p className="lede">{description}</p>}
              {actions && <div className="actions">{actions}</div>}
              {children}
            </div>
            {aside && <div>{aside}</div>}
          </div>
          {meta && <p className="page-hero__meta">{meta}</p>}
        </div>
      </div>
    </section>
  );
}

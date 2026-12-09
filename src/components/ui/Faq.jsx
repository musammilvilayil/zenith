/**
 * Hyperiux Vault–style borderless hairline accordion with rotating crosshair
 * (+ turns electric-blue and flattens to — when open). First item open by default.
 */
export default function Faq({ items, headingLevel = 3, defaultOpenFirst = true }) {
  const H = `h${headingLevel}`;
  return (
    <div className="v-faq">
      {items.map(([question, answer], idx) => (
        <details
          className="v-faq__item"
          key={question}
          open={defaultOpenFirst && idx === 0}
        >
          <summary className="v-faq__summary">
            <H className="v-faq__q">{question}</H>
            <span className="v-faq__cross" aria-hidden="true">
              <i />
              <i />
            </span>
          </summary>
          <div className="v-faq__body">
            <p>{answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

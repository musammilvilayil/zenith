import { useState } from "react";

/**
 * Smooth grid-row interpolated Hyperiux Vault hairline accordion:
 * Zero abrupt jump — glides smoothly open/closed with animated electric-blue
 * hairline sweep and rotating + / — crosshair. First item open by default.
 */
export default function Faq({
  items,
  headingLevel = 3,
  defaultOpenFirst = true,
}) {
  const [openIndex, setOpenIndex] = useState(defaultOpenFirst ? 0 : -1);
  const H = `h${headingLevel}`;

  return (
    <div className="v-faq" data-reveal="stagger">
      {items.map(([question, answer], idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        return (
          <div
            className={`v-faq__item${isOpen ? " is-open" : ""}`}
            key={question}
          >
            <button
              type="button"
              className="v-faq__summary"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <H className="v-faq__q">{question}</H>
              <span className="v-faq__cross" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
            <div
              id={panelId}
              className="v-faq__collapse"
              aria-hidden={!isOpen}
            >
              <div className="v-faq__body">
                <p>{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

import { Plus } from "lucide-react";

/** Question list as native disclosure rows. `items` is an array of [question, answer]. */
export default function Faq({ items, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <div className="faq">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>
            <H style={{ font: "inherit", letterSpacing: "inherit" }}>{question}</H>
            <Plus size={22} aria-hidden="true" />
          </summary>
          <div><p>{answer}</p></div>
        </details>
      ))}
    </div>
  );
}

import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/insights";
import { sheetFor } from "@/lib/sheet";

// Which guides each page should point to, so every article is linked from the
// pages that share its search intent, not only from the resources index.
export const GUIDES_FOR = {
  "website-development": ["website-development-cost-kerala-2026", "how-to-choose-website-development-company-kerala", "essential-features-business-website", "how-long-does-website-development-take"],
  "ecommerce-development": ["ecommerce-website-cost-india", "essential-features-business-website", "how-long-does-website-development-take"],
  "custom-software-development": ["scope-custom-software-project", "custom-software-development-cost-india", "custom-software-vs-ready-made-software", "when-ai-automation-is-useful", "mvp-does-not-mean-disposable"],
  "website-redesign": ["custom-website-vs-wordpress", "essential-features-business-website", "how-long-does-website-development-take"],
  business: ["website-development-cost-kerala-2026", "custom-software-development-cost-india", "how-to-choose-website-development-company-kerala"],
  students: ["bca-final-year-project-ideas", "full-stack-project-ideas-bca-btech", "python-final-year-project-ideas", "how-to-choose-final-year-project-topic"],
  "bca-project-development": ["bca-final-year-project-ideas", "how-to-choose-final-year-project-topic", "full-stack-project-ideas-bca-btech"],
  "btech-project-development": ["full-stack-project-ideas-bca-btech", "how-to-choose-final-year-project-topic", "python-final-year-project-ideas"],
  "mca-project-development": ["full-stack-project-ideas-bca-btech", "how-to-choose-final-year-project-topic", "python-final-year-project-ideas"],
  "python-project-development": ["python-final-year-project-ideas", "how-to-choose-final-year-project-topic"],
  "ai-ml-project-development": ["python-final-year-project-ideas", "how-to-choose-final-year-project-topic"],
  "web-development-projects": ["full-stack-project-ideas-bca-btech", "bca-final-year-project-ideas"],
  kerala: ["bca-final-year-project-ideas", "how-to-choose-final-year-project-topic", "full-stack-project-ideas-bca-btech"],
  location: ["website-development-cost-kerala-2026", "how-to-choose-website-development-company-kerala", "essential-features-business-website"],
};

const STUDENT_SLUGS = GUIDES_FOR.students;

/** Guides on the same topic as an article, excluding the article itself. */
export function guidesLike(slug, count = 3) {
  const pool = STUDENT_SLUGS.includes(slug)
    ? STUDENT_SLUGS
    : INSIGHTS.map((a) => a.slug).filter((s) => !STUDENT_SLUGS.includes(s));
  return pool.filter((s) => s !== slug).slice(0, count);
}

export default function RelatedGuides({ slugs, title = "Guides on this topic", deep = false }) {
  const items = slugs.map((slug) => INSIGHTS.find((a) => a.slug === slug)).filter(Boolean);
  if (!items.length) return null;
  return (
    <section className={"section" + (deep ? " section--deep" : "")} aria-labelledby="guides-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <h2 id="guides-title" className="h2">{title}</h2>
          <Link to="/resources/" className="tlink">See all guides <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="register">
          {items.map((article) => (
            <Link key={article.slug} to={`/resources/${article.slug}/`} className="register__row">
              <span className="tag">{sheetFor(`/resources/${article.slug}/`).number}</span>
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

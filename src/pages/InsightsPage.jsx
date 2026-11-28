import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import { INSIGHTS } from "@/data/insights";
import { sheetFor } from "@/lib/sheet";

const STUDENT_IDS = ["8", "9", "10", "11"];

const GROUPS = [
  { id: "business", title: "Guides for business owners", items: INSIGHTS.filter((a) => !STUDENT_IDS.includes(a.id)) },
  { id: "students", title: "Guides for students", items: INSIGHTS.filter((a) => STUDENT_IDS.includes(a.id)) },
];

export default function InsightsPage() {
  return (
    <>
      <PageHead />
      <PageHero
        title="Guides for planning websites, software and student projects"
        description="Practical writing on costs, timelines, scope, technology choices and final-year projects, from the team that builds them."
        meta={`${INSIGHTS.length} guides · Written by Zenith Softworks, Kollam`}
      />

      {GROUPS.map((group, gi) => (
        <section className={"section" + (gi ? " section--deep" : "")} key={group.id} aria-labelledby={`${group.id}-title`}>
          <div className="wrap">
            <div className="section-head">
              <h2 id={`${group.id}-title`} className="h2">{group.title}</h2>
            </div>
            <div className="register">
              {group.items.map((article) => (
                <Link key={article.id} to={`/resources/${article.slug}/`} className="register__row">
                  <span className="tag">{sheetFor(`/resources/${article.slug}/`).number}</span>
                  <h3>{article.title}</h3>
                  <p>{article.summary}</p>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CtaBanner title="Have a question these guides do not answer?" description="Tell us about your website, software or project. We reply with plain answers and, when you are ready, a written scope." primaryLabel="Get a free estimate" />
    </>
  );
}

import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import { INSIGHTS } from "@/data/insights";

const STUDENT_IDS = ["8", "9", "10", "11"];

const GROUPS = [
  {
    id: "business",
    kicker: "Commercial & technical guides",
    title: "Guides for business owners",
    items: INSIGHTS.filter((a) => !STUDENT_IDS.includes(a.id)),
  },
  {
    id: "students",
    kicker: "Academic project guides",
    title: "Guides for computing students",
    items: INSIGHTS.filter((a) => STUDENT_IDS.includes(a.id)),
  },
];

export default function InsightsPage() {
  return (
    <>
      <PageHead />
      <PageHero
        kicker="Insights & Technical Resources"
        title="Practical guides on websites, software and project planning."
        description="Honest writing on development costs, timelines, technical architecture and final-year project execution — directly from the engineers who build them."
        meta={`${INSIGHTS.length} guides · Written by Zenith Softworks engineers`}
      />

      {GROUPS.map((group, gi) => (
        <section
          className={
            "section" + (gi ? " section--rule" : " section--deep")
          }
          key={group.id}
          aria-labelledby={`${group.id}-title`}
        >
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">{group.kicker}</p>
              <h2
                id={`${group.id}-title`}
                className="h2"
                style={{ marginTop: 12 }}
              >
                {group.title}
              </h2>
            </div>
            <div className="register">
              {group.items.map((article) => (
                <Link
                  key={article.id}
                  to={`/resources/${article.slug}/`}
                  className="register__row"
                >
                  <span className="tag">
                    {group.id === "students" ? "Student guide" : "Business guide"}
                  </span>
                  <h3>{article.title}</h3>
                  <p>{article.summary}</p>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CtaBanner
        kicker="Need project-specific advice?"
        title="Have a question these guides do not answer?"
        description="Tell us about your website, software or academic project. We reply with plain answers and, when you are ready, a written scope."
        primaryLabel="Start a Project"
        primaryHref="/contact/?type=business"
        showStudentLink
      />
    </>
  );
}

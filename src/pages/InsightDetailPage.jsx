import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import ClientRedirect from "@/components/layout/ClientRedirect";
import CtaBanner from "@/components/ui/CtaBanner";
import Faq from "@/components/ui/Faq";
import PageHero from "@/components/ui/PageHero";
import { INSIGHTS } from "@/data/insights";
import NotFoundPage from "./NotFoundPage";

const RELATED_LINKS = {
  "1": [["Custom software development", "/business/custom-software-development/"], ["Discuss a software project", "/contact/"]],
  "2": [["Custom software development", "/business/custom-software-development/"], ["Discuss an automation requirement", "/contact/"]],
  "3": [["Custom software development", "/business/custom-software-development/"], ["Explore selected projects", "/projects/"]],
  "4": [["Website development in Kerala", "/business/website-development/"], ["E-commerce development", "/business/ecommerce-development/"]],
  "5": [["Website development services", "/business/website-development/"], ["Contact Zenith Softworks", "/contact/"]],
  "6": [["Website development", "/business/website-development/"], ["Website redesign", "/business/website-redesign/"]],
  "7": [["E-commerce development", "/business/ecommerce-development/"], ["Discuss an online store", "/contact/"]],
  "8": [["BCA and student project support", "/student-projects/"], ["Browse project ideas", "/student-project-ideas/"]],
  "9": [["Student project development", "/student-projects/"], ["Explore software projects", "/projects/"]],
  "10": [["Python project development", "/student-projects/python-project-development/"], ["Student project support", "/student-projects/"]],
  "11": [["BCA, BTech and MCA project support", "/student-projects/"], ["Discuss a project topic", "/contact/?type=student"]],
  "12": [["Custom software development", "/business/custom-software-development/"], ["Discuss business requirements", "/contact/"]],
  "13": [["Custom software development", "/business/custom-software-development/"], ["Contact Zenith Softworks", "/contact/"]],
  "14": [["Website development", "/business/website-development/"], ["Website redesign", "/business/website-redesign/"]],
  "15": [["Website development services", "/business/website-development/"], ["Website redesign services", "/business/website-redesign/"]],
};

const STUDENT_IDS = ["8", "9", "10", "11"];

function anchor(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function InsightDetailPage() {
  const { id: param } = useParams();
  const article = INSIGHTS.find((item) => item.slug === param);
  const legacy = !article && INSIGHTS.find((item) => item.id === param);
  if (legacy) return <ClientRedirect to={`/resources/${legacy.slug}/`} />;
  if (!article) return <NotFoundPage />;

  const isStudent = STUDENT_IDS.includes(article.id);
  const related = RELATED_LINKS[article.id] || [["Explore all services", "/business/"], ["Contact Zenith Softworks", "/contact/"]];

  return (
    <>
      <PageHead />
      <PageHero
        kicker={isStudent ? "Student Guide" : "Business Guide"}
        crumb="Guide"
        title={article.title}
        description={article.summary}
        actions={<Link to="/resources/" className="tlink"><ArrowLeft size={17} aria-hidden="true" /> All insights &amp; guides</Link>}
        meta={`${isStudent ? "Guide for students" : "Guide for business owners"} · ${article.sections.length} sections${article.faq ? " · Questions answered" : ""}`}
      />

      <section className="section section--deep" style={{ paddingTop: "clamp(36px, 4vw, 56px)" }}>
        <div className="wrap wrap--read article">
          <article className="article__body">
            {article.sections.map((section) => (
              <section key={section.heading} aria-labelledby={anchor(section.heading)}>
                <h2 id={anchor(section.heading)}>{section.heading}</h2>
                <p>{section.body}</p>
                {section.items && (
                  <ul>
                    {section.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </section>
            ))}
            {article.faq && (
              <section aria-labelledby="questions" style={{ marginTop: 56 }}>
                <h2 id="questions">Frequently asked questions</h2>
                <Faq items={article.faq} />
              </section>
            )}
          </article>
          <aside className="article__aside" aria-label="On this page">
            <nav className="toc" aria-label="Contents">
              <p className="label" style={{ padding: "12px 0 6px" }}>Contents</p>
              {article.sections.map((section, i) => (
                <a key={section.heading} href={`#${anchor(section.heading)}`}><span className="fig">{i + 1}</span><span>{section.heading}</span></a>
              ))}
              {article.faq && <a href="#questions"><span className="fig">{article.sections.length + 1}</span><span>Frequently asked questions</span></a>}
            </nav>
            <div className="toc">
              <p className="label" style={{ padding: "12px 0 6px" }}>Related services</p>
              {related.map(([label, href]) => (
                <Link key={href + label} to={href}><ArrowUpRight size={16} aria-hidden="true" /><span>{label}</span></Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner
        kicker={isStudent ? "Academic support" : "Next step"}
        title={isStudent ? "Planning a final-year project?" : "Applying this to your own project?"}
        primaryLabel={isStudent ? "Discuss Your Project" : "Start a Project"}
        primaryHref={isStudent ? "/contact/?type=student" : "/contact/?type=business"}
      />
    </>
  );
}

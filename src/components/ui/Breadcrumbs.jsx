import { Link, useLocation } from "react-router";

const SEGMENT_LABELS = {
  about: "About",
  business: "Business",
  contact: "Contact",
  privacy: "Privacy",
  terms: "Terms",
  projects: "Projects",
  work: "Projects",
  resources: "Resources",
  insights: "Resources",
  "student-projects": "Student projects",
  "student-project-ideas": "Project ideas",
  sustainability: "Sustainability",
  talent: "Talent",
};

function titleCase(segment) {
  return segment.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}

/** Route-derived trail. Structured data for it is written by the prerender script. */
export default function Breadcrumbs({ current }) {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  const crumbs = [{ label: "Home", href: "/" }];
  segments.forEach((segment, idx) => {
    const href = `/${segments.slice(0, idx + 1).join("/")}/`;
    const isLast = idx === segments.length - 1;
    crumbs.push({ label: isLast && current ? current : SEGMENT_LABELS[segment] || titleCase(segment), href });
  });

  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {crumbs.map((crumb, idx) => (
          <li key={crumb.href}>
            {idx === crumbs.length - 1 ? <span aria-current="page">{crumb.label}</span> : <Link to={crumb.href}>{crumb.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

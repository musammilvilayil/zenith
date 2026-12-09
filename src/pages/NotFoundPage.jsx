import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import PageHero from "@/components/ui/PageHero";
import { NAV_LINKS } from "@/data/site";

export default function NotFoundPage() {
  return (
    <>
      <PageHead
        title="Page not found | Zenith Softworks"
        description="The requested page could not be found."
        robots="noindex,follow"
      />
      <PageHero
        kicker="404 · Not found"
        title="We couldn't find that page."
        description="The link may be outdated or the page may have moved. Choose one of the main sections below to continue."
        actions={
          <Link to="/" className="btn btn--accent">
            Go to Homepage <ArrowRight size={18} aria-hidden="true" />
          </Link>
        }
      >
        <ul className="chips" style={{ marginTop: 28 }}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link className="chip" to={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>
    </>
  );
}

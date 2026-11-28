import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import PageHero from "@/components/ui/PageHero";
import { NAV_LINKS } from "@/data/site";

export default function NotFoundPage() {
  return (
    <>
      <PageHead title="Page not found | Zenith Softworks" description="The requested page could not be found." robots="noindex,follow" />
      <PageHero
        title="This sheet is not in the drawing set"
        description="The link may be outdated or the page may have moved. These pages are a good place to continue."
        actions={<Link to="/" className="btn btn--red">Go to the home page <ArrowRight size={18} aria-hidden="true" /></Link>}
      >
        <ul className="chips" style={{ marginTop: 28 }}>
          {NAV_LINKS.map((link) => <li key={link.href}><Link className="chip" to={link.href}>{link.label}</Link></li>)}
        </ul>
      </PageHero>
    </>
  );
}

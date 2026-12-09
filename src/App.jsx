import { Suspense } from "react";
import { Route, Routes } from "react-router";
import SiteLayout from "@/components/layout/SiteLayout";
import ClientRedirect from "@/components/layout/ClientRedirect";

export default function App({ pages }) {
  const { AboutPage, ContactPage, HomePage, InsightDetailPage, InsightsPage, LegalPage, NotFoundPage, StudentProjectsPage, TalentPage, WorkDetailPage, WorkPage, BusinessPage, StudentProjectLandingPage, LocationPage } = pages;
  return (
    <SiteLayout>
      <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/website-development-company-kollam/" element={<LocationPage location="kollam" />} />
        <Route path="/web-design-company-karunagappally/" element={<LocationPage location="karunagappally" />} />
        <Route path="/software-development-company-kochi/" element={<LocationPage location="kochi" />} />
        <Route path="/software-development-company-trivandrum/" element={<LocationPage location="trivandrum" />} />
        <Route path="/website-development-company-calicut/" element={<LocationPage location="calicut" />} />
        <Route path="/business/" element={<BusinessPage />} />
        <Route path="/business/:slug/" element={<BusinessPage />} />
        <Route path="/student-projects/" element={<StudentProjectLandingPage />} />
        <Route path="/student-projects/sustainability/" element={<ClientRedirect to="/student-project-ideas/sustainability/" />} />
        <Route path="/student-projects/:slug/" element={<StudentProjectLandingPage />} />
        <Route path="/projects/" element={<WorkPage />} />
        <Route path="/projects/:slug/" element={<WorkDetailPage />} />
        <Route path="/resources/" element={<InsightsPage />} />
        <Route path="/resources/:id/" element={<InsightDetailPage />} />
        <Route path="/about/*" element={<AboutPage />} />
        <Route path="/contact/*" element={<ContactPage />} />
        <Route path="/privacy/*" element={<LegalPage type="privacy" />} />
        <Route path="/terms/*" element={<LegalPage type="terms" />} />
        <Route path="/talent/*" element={<TalentPage />} />
        <Route path="/student-project-ideas/" element={<StudentProjectsPage />} />
        <Route path="/student-project-ideas/sustainability/*" element={<StudentProjectsPage sustainabilityMode />} />
        <Route path="/services/*" element={<ClientRedirect to="/business/" />} />
        <Route path="/academic-services/*" element={<ClientRedirect to="/student-projects/" />} />
        <Route path="/solutions/*" element={<ClientRedirect to="/business/" />} />
        <Route path="/work/" element={<WorkPage />} />
        <Route path="/work/:slug/*" element={<WorkDetailPage />} />
        <Route path="/portfolio/*" element={<ClientRedirect to="/projects/" />} />
        <Route path="/blog/*" element={<ClientRedirect to="/resources/" />} />
        <Route path="/insights/" element={<ClientRedirect to="/resources/" />} />
        <Route path="/insights/:id/*" element={<InsightDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </Suspense>
    </SiteLayout>
  );
}

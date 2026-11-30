import heroAbstractImg from "@/assets/images/hero-abstract.webp";
import workMeghamImg from "@/assets/images/work-megham.webp";
import workCarematrixImg from "@/assets/images/work-carematrix.webp";
import workSheShieldImg from "@/assets/images/work-she-shield.webp";
import workProjexifyImg from "@/assets/images/work-projexify.webp";
import studentLabImg from "@/assets/images/student-lab.webp";

export const BRAND_IMAGES = { heroAbstractImg, workMeghamImg, workCarematrixImg, workSheShieldImg, workProjexifyImg, studentLabImg };

export const SITE = {
  name: "Zenith Softworks",
  tagline: "Websites, online stores and custom software, scoped in writing.",
  email: "info@zenithsoftworks.in",
  helloEmail: "hello@zenithsoftworks.in",
  whatsappNumber: "919497665504",
  whatsappDisplay: "+91 94976 65504",
  whatsappHref: "https://wa.me/919497665504?text=Hello%20Zenith%20Softworks%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  siteUrl: "https://zenithsoftworks.in",
  locality: "Kadappa, Mynagappally, Kollam, Kerala",
  serviceArea: "Kerala, India · Remote delivery across India",
};

export const NAV_LINKS = [
  { href: "/business/", label: "Business" },
  { href: "/student-projects/", label: "Student projects" },
  { href: "/projects/", label: "Projects" },
  { href: "/resources/", label: "Resources" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export const FOOTER_COLUMNS = [
  { title: "Business", links: [
    { href: "/business/website-development/", label: "Website development" },
    { href: "/business/ecommerce-development/", label: "E-commerce development" },
    { href: "/business/custom-software-development/", label: "Custom software" },
    { href: "/business/website-redesign/", label: "Website redesign" },
  ]},
  { title: "Students", links: [
    { href: "/student-projects/", label: "Project development" },
    { href: "/student-projects/bca-project-development/", label: "BCA projects" },
    { href: "/student-projects/btech-project-development/", label: "BTech projects" },
    { href: "/student-projects/mca-project-development/", label: "MCA projects" },
  ]},
  { title: "Locations", links: [
    { href: "/website-development-company-kollam/", label: "Kollam" },
    { href: "/web-design-company-karunagappally/", label: "Karunagappally" },
    { href: "/software-development-company-kochi/", label: "Kochi" },
    { href: "/software-development-company-trivandrum/", label: "Trivandrum" },
    { href: "/website-development-company-calicut/", label: "Calicut" },
  ]},
  { title: "Studio", links: [
    { href: "/about/", label: "About Zenith" },
    { href: "/projects/", label: "Projects" },
    { href: "/resources/", label: "Guides and resources" },
    { href: "/contact/", label: "Contact" },
  ]},
];

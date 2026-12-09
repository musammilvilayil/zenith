import heroAbstractImg from "@/assets/images/hero-abstract.webp";
import workMeghamImg from "@/assets/images/work-megham.webp";
import workCarematrixImg from "@/assets/images/work-carematrix.webp";
import workSheShieldImg from "@/assets/images/work-she-shield.webp";
import workProjexifyImg from "@/assets/images/work-projexify.webp";
import studentLabImg from "@/assets/images/student-lab.webp";

export const BRAND_IMAGES = {
  heroAbstractImg,
  workMeghamImg,
  workCarematrixImg,
  workSheShieldImg,
  workProjexifyImg,
  studentLabImg,
};

export const SITE = {
  name: "Zenith Softworks",
  tagline: "Ideas into digital products. Built with purpose.",
  email: "info@zenithsoftworks.in",
  helloEmail: "hello@zenithsoftworks.in",
  whatsappNumber: "919497665504",
  whatsappDisplay: "+91 94976 65504",
  whatsappHref:
    "https://wa.me/919497665504?text=Hello%20Zenith%20Softworks%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  whatsappStudentHref:
    "https://wa.me/919497665504?text=Hello%20Zenith%20Softworks%2C%20I%20would%20like%20to%20discuss%20a%20student%20project.",
  siteUrl: "https://zenithsoftworks.in",
  locality: "Kadappa, Mynagappally, Kollam, Kerala 690519",
  shortLocality: "Kollam, Kerala",
  serviceArea: "Kollam, Kerala · Remote delivery across India",
};

export const NAV_LINKS = [
  { href: "/business/", label: "Services" },
  { href: "/projects/", label: "Portfolio" },
  { href: "/student-projects/", label: "Student Projects" },
  { href: "/resources/", label: "Insights" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export const PROCESS_STAGES = [
  {
    num: "01",
    title: "Discover",
    desc: "We study your business goals, users, constraints and existing workflows before recommending a direction.",
  },
  {
    num: "02",
    title: "Plan",
    desc: "You receive a clear written scope covering features, milestones, timeline and a project-specific quotation.",
    gate: true,
    badge: "Written scope",
  },
  {
    num: "03",
    title: "Design",
    desc: "Clean, responsive interfaces shaped for clarity, brand credibility and effortless mobile navigation.",
  },
  {
    num: "04",
    title: "Develop",
    desc: "Structured frontend and backend engineering reviewed across visible milestones rather than at the last minute.",
  },
  {
    num: "05",
    title: "Launch",
    desc: "Thorough testing, technical SEO checks, live deployment and a practical handover your team can understand.",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Services",
    links: [
      { href: "/business/", label: "All business services" },
      { href: "/business/website-development/", label: "Website development" },
      { href: "/business/ecommerce-development/", label: "E-commerce development" },
      { href: "/business/custom-software-development/", label: "Custom software" },
      { href: "/business/website-redesign/", label: "Website redesign" },
    ],
  },
  {
    title: "Student Projects",
    links: [
      { href: "/student-projects/", label: "Overview & tracks" },
      { href: "/student-projects/bca-project-development/", label: "BCA projects" },
      { href: "/student-projects/btech-project-development/", label: "BTech projects" },
      { href: "/student-projects/mca-project-development/", label: "MCA projects" },
      { href: "/student-project-ideas/", label: "500 Project ideas" },
    ],
  },
  {
    title: "Portfolio",
    links: [
      { href: "/projects/", label: "All projects" },
      { href: "/projects/megham/", label: "MEGHAM Cloud" },
      { href: "/projects/carematrix/", label: "CareMatrix AI" },
      { href: "/projects/she-shield/", label: "She Shield IoT" },
      { href: "/projects/projexify/", label: "Projexify" },
    ],
  },
  {
    title: "Studio",
    links: [
      { href: "/projects/", label: "Portfolio" },
      { href: "/about/", label: "About Zenith" },
      { href: "/resources/", label: "Insights & guides" },
      { href: "/contact/", label: "Contact" },
    ],
  },
];

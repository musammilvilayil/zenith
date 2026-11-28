// Business service content. Shared by the pages and the prerender script (FAQ schema),
// so it must not import images or other browser-only modules.
export const BUSINESS_SERVICES = {
  "website-development": {
    label: "Website development",
    title: "Website Development Company in Kerala",
    intro: "A professional website helps customers understand your business, explore your services and contact you with confidence. We develop responsive business websites with clear navigation, thoughtful layouts and functionality suited to your requirements.",
    description: "Professional, responsive business website development for companies and service providers across India.",
    items: ["Company and corporate websites", "Service business websites", "Landing pages and campaign pages", "Portfolio and professional websites", "Multi-page business websites"],
    features: ["Responsive layouts", "Contact and enquiry forms", "WhatsApp integration", "Content management options where required", "Search-friendly page structure", "Analytics integration and deployment"],
    faqs: [["How much does a business website cost?", "Pricing is custom and depends on the number of pages, design requirements, content, integrations and functionality. We provide a quotation after discussing the scope."], ["Can you redesign an existing website?", "Yes. We can review an existing website and discuss improvements to its structure, design, responsiveness and performance."], ["Do you work outside Kerala?", "Yes. Projects can be delivered remotely across India. In-person discussions can be arranged within Kerala where feasible."], ["Will the website be mobile-friendly?", "Responsive layouts are included so the website can adapt to common mobile, tablet and desktop screen sizes."], ["Will you help with domain and hosting?", "Domain, hosting and deployment requirements can be reviewed and included in the agreed project scope."]],
  },
  "ecommerce-development": {
    label: "E-commerce development",
    title: "E-commerce Website Development in Kerala",
    intro: "Take your products online with an e-commerce website designed to make product discovery, ordering and management easier. We plan the store around your catalogue, customer journey and operational requirements.",
    description: "E-commerce website development with product catalogues, checkout, payment integration and order management.",
    items: ["Product and category management", "Shopping cart and checkout", "Payment gateway integration", "Order and customer management", "Admin dashboard", "Shipping integrations where required"],
    features: ["Mobile-friendly product pages", "Search and product filtering", "Secure checkout integration", "Order status workflows", "Admin-side product updates", "Analytics and launch support"],
    faqs: [["Can you integrate online payments?", "Payment gateway integration can be included after confirming the provider, account requirements and checkout workflow."], ["Can I manage products myself?", "An admin interface for managing products and orders can be included in the agreed scope."], ["How is e-commerce pricing decided?", "Pricing depends on catalogue size, integrations, design, checkout requirements and operational features."], ["Can you add delivery and order tracking?", "Shipping workflows and order status features can be included after confirming the courier or logistics provider and required integrations."], ["Can the store be managed through an admin panel?", "Product, inventory and order management features can be included based on the agreed administrative requirements."]],
  },
  "custom-software-development": {
    label: "Custom software",
    title: "Custom Software Development for Businesses in India",
    intro: "When standard tools do not fit your workflow, custom software can provide a more suitable way to manage operations. We develop web-based systems around specific requirements, users and business processes.",
    description: "Custom web applications, dashboards and business tools designed around your operations.",
    items: ["Booking and appointment systems", "Inventory management applications", "Business management dashboards", "Customer and partner portals", "Internal workflow systems", "Custom web applications"],
    features: ["Requirement and workflow analysis", "Role-based access where required", "Frontend and backend development", "Database design and integration", "Testing and deployment", "Technical handover"],
    faqs: [["Can you build software based on our existing process?", "Yes. We begin by understanding the current workflow, users and business rules before proposing a scope."], ["Can the application be expanded later?", "The architecture and delivery plan can account for expected future requirements, subject to scope and budget."], ["Do you provide maintenance?", "Post-launch support and maintenance can be discussed and included as a separate agreed arrangement."], ["Can you integrate third-party APIs?", "API integrations can be included after reviewing the provider documentation, authentication requirements and intended data flow."], ["Will the software work on mobile devices?", "Web applications can be designed responsively where the user workflows require mobile and tablet access."]],
  },
  "website-redesign": {
    label: "Website redesign",
    title: "Website Redesign Services in Kerala",
    intro: "An outdated website can make it harder for visitors to understand your services or take action. We help improve existing websites through better structure, responsive layouts, usability and technical improvements.",
    description: "Website redesign services focused on usability, responsive layouts, content structure and performance.",
    items: ["Modern interface and visual design", "Mobile responsiveness", "Navigation and content hierarchy", "Performance improvements", "SEO structure and metadata", "Conversion-focused enquiry paths"],
    features: ["Existing-site review", "Content and page structure", "Responsive implementation", "Image and asset optimisation", "Metadata and canonical checks", "Launch and redirect planning"],
    faqs: [["Can you redesign my existing website without losing content?", "We first review the current site and identify content and functionality to preserve, improve or retire."], ["Will redesign improve SEO?", "A redesign can improve technical foundations and usability, but rankings are not guaranteed. Existing URLs, content and redirects must be handled carefully."], ["Can you work with my current platform?", "The available options depend on the current platform, access and technical condition of the website."], ["Will my existing Google rankings be preserved?", "We review existing URLs, metadata and content, and plan redirects where needed. Search rankings cannot be guaranteed, but avoidable migration issues can be reduced."], ["Can you improve website speed during redesign?", "Image optimisation, layout improvements and removal of unnecessary assets can be considered as part of the redesign scope."]],
  },
};

export const BUSINESS_OVERVIEW = [
  { slug: "website-development", short: "website development", title: "Website Development", desc: "Responsive websites that communicate your business clearly and make it easier for customers to enquire." },
  { slug: "ecommerce-development", short: "e-commerce development", title: "E-commerce Development", desc: "Online stores with product, checkout and order-management functionality." },
  { slug: "custom-software-development", short: "custom software", title: "Custom Software Development", desc: "Web applications and business tools designed around your workflows." },
  { slug: "website-redesign", short: "website redesign", title: "Website Redesign", desc: "Improve an existing website's structure, responsiveness and user experience." },
];

export const BUSINESS_PROCESS = [
  "Understand your goals and users",
  "Define scope, deliverables and quotation",
  "Plan the experience and technical approach",
  "Develop and review working features",
  "Test, deploy and hand over the agreed solution",
];

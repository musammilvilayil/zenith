import { BRAND_IMAGES } from "./site";

export const CASE_STUDIES = [
  {
    slug: "megham",
    index: "01",
    category: "Cloud file management",
    heroLabel: "Cloud platform · Product engineering",
    scope: "Cloud platform, product engineering",
    focus: "Secure by design, one cloud workspace",
    title: "MEGHAM",
    summary:
      "A secure cloud workspace for upload, organisation, sharing, access control and operational visibility.",
    homeSummary:
      "A cloud workspace for organising, sharing and managing access to files, with clarity and control.",
    problem:
      "Teams handling documents across scattered drives and chat threads lose track of versions, access permissions and ownership.",
    solution:
      "Designed and engineered a unified cloud workspace centred on structured folders, role-based access control, clear sharing flows and operational visibility.",
    stack: ["Web Application", "Cloud Storage Architecture", "Role-Based Access Control", "REST APIs"],
    image: BRAND_IMAGES.workMeghamImg,
    imageAlt: "MEGHAM cloud workspace visual concept showing structured file vaults and access controls",
    tags: ["Secure by design", "One cloud workspace"],
  },
  {
    slug: "carematrix",
    index: "02",
    category: "Hospital intelligence",
    heroLabel: "Healthcare intelligence",
    scope: "Healthcare intelligence platform",
    focus: "Operations, forecasting and decision support",
    title: "CareMatrix",
    summary:
      "An AI-driven business intelligence platform for hospital operations, forecasting and decision support.",
    homeSummary:
      "Operational intelligence and decision support shaped around hospital teams.",
    problem:
      "Hospital administrators often make staffing, capacity and operational decisions from disconnected spreadsheets and delayed departmental reports.",
    solution:
      "Built a structured decision-support and analytics interface that brings operational metrics, forecasting views and departmental status into one clear dashboard.",
    stack: ["Analytics Dashboard", "AI / Forecasting Integration", "Database Architecture", "Responsive Web UI"],
    image: BRAND_IMAGES.workCarematrixImg,
    imageAlt: "CareMatrix healthcare intelligence interface visual with operational telemetry views",
    tags: ["Care, connected"],
  },
  {
    slug: "she-shield",
    index: "03",
    category: "Safety technology",
    heroLabel: "Mobile and IoT safety",
    scope: "Mobile app with IoT device",
    focus: "Emergency signals, location and trusted contacts",
    title: "She Shield",
    summary:
      "A mobile and IoT safety system connecting emergency signals, location and trusted contacts.",
    homeSummary:
      "Emergency signals, location and trusted-contact coordination in one safety system.",
    problem:
      "In urgent situations, unlocking a phone, opening an app and manually sending location updates takes critical seconds.",
    solution:
      "Combined a wearable IoT trigger with a connected mobile workflow to relay emergency alerts, live location and trusted-contact notifications reliably.",
    stack: ["Mobile Application", "IoT Hardware Integration", "Real-Time Location", "Alert Workflows"],
    image: BRAND_IMAGES.workSheShieldImg,
    imageAlt: "She Shield mobile and IoT safety technology concept visual",
    tags: ["Safety in motion"],
  },
  {
    slug: "projexify",
    index: "04",
    category: "Project collaboration",
    heroLabel: "Collaboration system",
    scope: "Project management platform",
    focus: "Planning, collaboration and delivery tracking",
    title: "Projexify",
    summary:
      "A structured project management platform for planning, collaboration and delivery.",
    homeSummary:
      "Structured planning, collaboration and delivery tracking in one workspace.",
    problem:
      "Small product teams frequently struggle with bloated enterprise trackers or informal message threads where milestones and responsibilities slip.",
    solution:
      "Created a focused project collaboration platform that ties milestones, task ownership and delivery progress together in a clear team workspace.",
    stack: ["Full-Stack Web App", "Role & Workspace Management", "REST APIs", "Relational Database"],
    image: BRAND_IMAGES.workProjexifyImg,
    imageAlt: "Projexify project collaboration platform visual showing structured milestones",
    tags: ["Structured delivery"],
  },
];

export const CASE_STUDY_PILLARS = [
  {
    num: "01",
    title: "The challenge",
    description:
      "Fragmented workflows, limited visibility and a need for a dependable digital system.",
  },
  {
    num: "02",
    title: "The approach",
    description:
      "Clear user roles, purposeful information architecture, secure APIs and responsive interfaces.",
  },
  {
    num: "03",
    title: "The system",
    description:
      "A modular platform designed for real use, future extension and maintainable ownership.",
  },
  {
    num: "04",
    title: "The outcome",
    description:
      "A coherent product foundation that replaces manual friction with structured digital operations.",
  },
];

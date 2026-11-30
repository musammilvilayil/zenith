import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import { ROUTES_META } from "../src/data/routesMeta.js";
import { INSIGHTS } from "../src/data/insights.js";
import LOCATIONS from "../src/data/locations.js";
import { HOME_FAQ } from "../src/data/homeFaq.js";
import { BUSINESS_SERVICES } from "../src/data/business.js";
import { STUDENT_FAQS, STUDENT_TRACKS } from "../src/data/students.js";

const dist = resolve(process.cwd(), "dist");
const baseHtml = await readFile(join(dist, "index.html"), "utf8");
const fontFiles = (await readdir(join(dist, "assets"))).filter((f) => /^(saira-latin|atkinson-hyperlegible-next-latin)-(?!ext-)[^.]+\.woff2$/.test(f));
const fontPreloads = fontFiles.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`).join("");
const manifest = JSON.parse(await readFile(join(dist, ".vite", "manifest.json"), "utf8"));

// The SSR pass (vite dev server) emits source paths such as /src/assets/images/x.webp.
// Map them to the hashed files produced by the production build so no 404s ship in static HTML.
function fixAssetUrls(markup) {
  return markup.replace(/\/src\/assets\/[^"'\s)]+/g, (match) => {
    const entry = manifest[match.slice(1).split("?")[0]];
    return entry ? `/${entry.file}` : match;
  });
}

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function setHeadTag(html, pattern, replacement) {
  const matches = [...html.matchAll(new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g"))];
  if (!matches.length) return html.replace("</head>", `${replacement}</head>`);
  let output = html;
  for (let i = matches.length - 1; i >= 0; i -= 1) {
    const match = matches[i];
    output = output.slice(0, match.index) + (i === 0 ? replacement : "") + output.slice(match.index + match[0].length);
  }
  return output;
}

function setMeta(html, key, attrValue, value) {
  const escaped = escapeAttr(value);
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${key}=["']${attrValue}["'])[^>]*>`, "gi");
  return setHeadTag(html, pattern, `<meta ${key}="${attrValue}" content="${escaped}" />`);
}

function setCanonical(html, href) {
  const pattern = /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi;
  return setHeadTag(html, pattern, `<link rel="canonical" href="${escapeAttr(href)}" />`);
}

let StaticApp;
let vite;
try {
  vite = await createServer({ configFile: "./vite.config.js", server: { middlewareMode: true }, appType: "custom" });
  ({ default: StaticApp } = await vite.ssrLoadModule("/src/ssr.jsx"));
} catch (error) {
  console.warn("React static rendering could not be initialised; metadata-only HTML shells will be generated.", error);
}

for (const [route, meta] of Object.entries(ROUTES_META)) {
  let html = baseHtml.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title>${escapeAttr(meta.title)}</title>`);

  html = setMeta(html, "name", "description", meta.description);
  html = setMeta(html, "name", "robots", meta.robots || "index,follow");
  html = setMeta(html, "property", "og:title", meta.ogTitle || meta.title);
  html = setMeta(html, "property", "og:description", meta.ogDescription || meta.description);
  html = setMeta(html, "property", "og:type", "website");
  html = setMeta(html, "property", "og:site_name", "Zenith Softworks");
  html = setMeta(html, "property", "og:url", meta.canonical);
  html = setMeta(html, "property", "og:image", "https://zenithsoftworks.in/og-zenith.png");
  html = setMeta(html, "name", "twitter:card", "summary_large_image");
  html = setMeta(html, "name", "twitter:image", "https://zenithsoftworks.in/og-zenith.png");
  html = setMeta(html, "name", "twitter:title", meta.ogTitle || meta.title);
  html = setMeta(html, "name", "twitter:description", meta.ogDescription || meta.description);
  html = setCanonical(html, meta.canonical);
  html = html.replace("</head>", `${fontPreloads}</head>`);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${meta.canonical}#webpage`,
    "url": meta.canonical,
    "name": meta.title,
    "description": meta.description,
    "isPartOf": { "@id": "https://zenithsoftworks.in/#website" },
    "about": { "@id": "https://zenithsoftworks.in/#organization" },
    "inLanguage": "en-IN"
  };
  const schemaGraph = [pageSchema];
  if (route !== "/") {
    const segments = route.split("/").filter(Boolean);
    const breadcrumbItems = [{ name: "Home", item: "https://zenithsoftworks.in/" }];
    let currentPath = "";
    for (const segment of segments) {
      currentPath += `/${segment}`;
      const segmentRoute = `${currentPath}/`;
      const segmentMeta = ROUTES_META[segmentRoute];
      breadcrumbItems.push({
        name: segmentMeta?.ogTitle || segmentMeta?.title || segment.replaceAll("-", " "),
        item: `https://zenithsoftworks.in${segmentRoute}`
      });
    }
    schemaGraph.push({
      "@type": "BreadcrumbList",
      "@id": `${meta.canonical}#breadcrumb`,
      "itemListElement": breadcrumbItems.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": item.item
      }))
    });
  }
  if ((route.startsWith("/business/") && route.split("/").filter(Boolean).length > 1) || route.startsWith("/website-development-company-") || route.startsWith("/web-design-company-") || route.startsWith("/software-development-company-")) {
    schemaGraph.push({
      "@type": "Service",
      "@id": `${meta.canonical}#service`,
      "name": meta.ogTitle || meta.title,
      "description": meta.description,
      "url": meta.canonical,
      "provider": { "@id": "https://zenithsoftworks.in/#organization" },
      "areaServed": { "@type": "Country", "name": "India" }
    });
  }

  const faqByRoute = Object.fromEntries(Object.entries(BUSINESS_SERVICES).map(([slug, service]) => [`/business/${slug}/`, service.faqs]));
  if (faqByRoute[route]) {
    schemaGraph.push({
      "@type": "FAQPage",
      "@id": `${meta.canonical}#faq`,
      "mainEntity": faqByRoute[route].map(([question, answer]) => ({
        "@type": "Question",
        "name": question,
        "acceptedAnswer": { "@type": "Answer", "text": answer }
      }))
    });
  }

  // Student course pages: their own FAQ (course question first) and a Service entry.
  const studentSlug = route.startsWith("/student-projects/") ? route.split("/")[2] : null;
  const studentTrack = studentSlug ? STUDENT_TRACKS[studentSlug] : null;
  if (route.startsWith("/student-projects/")) {
    schemaGraph.push({
      "@type": "Service",
      "@id": `${meta.canonical}#service`,
      "name": meta.ogTitle || meta.title,
      "description": meta.description,
      "url": meta.canonical,
      "serviceType": "Academic software project development",
      "provider": { "@id": "https://zenithsoftworks.in/#organization" },
      "areaServed": { "@type": "Country", "name": "India" }
    });
  }
  if (studentTrack) {
    schemaGraph.push({
      "@type": "FAQPage",
      "@id": `${meta.canonical}#faq`,
      "mainEntity": [[`How do you scope a ${studentTrack.label} project?`, studentTrack.faq], ...STUDENT_FAQS].map(([question, answer]) => ({ "@type": "Question", "name": question, "acceptedAnswer": { "@type": "Answer", "text": answer } }))
    });
  }
  if (route === "/student-projects/") {
    schemaGraph.push({
      "@type": "FAQPage",
      "@id": `${meta.canonical}#faq`,
      "mainEntity": STUDENT_FAQS.map(([question, answer]) => ({
        "@type": "Question",
        "name": question,
        "acceptedAnswer": { "@type": "Answer", "text": answer }
      }))
    });
  }
  const locationKey = { "/website-development-company-kollam/": "kollam", "/web-design-company-karunagappally/": "karunagappally", "/software-development-company-kochi/": "kochi", "/software-development-company-trivandrum/": "trivandrum", "/website-development-company-calicut/": "calicut" }[route];
  const pageFaqs = route === "/" ? HOME_FAQ : locationKey ? LOCATIONS[locationKey].faqs : null;
  if (pageFaqs) {
    schemaGraph.push({
      "@type": "FAQPage",
      "@id": `${meta.canonical}#faq`,
      "mainEntity": pageFaqs.map(([question, answer]) => ({ "@type": "Question", "name": question, "acceptedAnswer": { "@type": "Answer", "text": answer } }))
    });
  }
  const article = route.startsWith("/resources/") ? INSIGHTS.find((item) => `/resources/${item.slug}/` === route) : null;
  if (article) {
    schemaGraph.push({
      "@type": "BlogPosting",
      "@id": `${meta.canonical}#article`,
      "headline": article.title,
      "description": article.summary,
      "mainEntityOfPage": { "@id": `${meta.canonical}#webpage` },
      "image": "https://zenithsoftworks.in/og-zenith.png",
      "dateModified": "2026-11-27",
      "inLanguage": "en-IN",
      "author": { "@id": "https://zenithsoftworks.in/#organization" },
      "publisher": { "@id": "https://zenithsoftworks.in/#organization" }
    });
    if (article.faq) {
      schemaGraph.push({
        "@type": "FAQPage",
        "@id": `${meta.canonical}#faq`,
        "mainEntity": article.faq.map(([question, answer]) => ({ "@type": "Question", "name": question, "acceptedAnswer": { "@type": "Answer", "text": answer } }))
      });
    }
  }
  const schemaTag = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": schemaGraph
  }).replaceAll("<", "\\u003c")}</script>`;
  html = html.replace("</head>", `${schemaTag}</head>`);

  if (StaticApp && !["/insights/", "/services/"].includes(route)) {
    try {
      const markup = renderToString(React.createElement(StaticApp, { location: route }));
      // React inlines hoisted <link rel="preload"> tags in the markup; move them into <head> so the preload scanner finds them first.
      const preloadTags = [];
      const cleaned = fixAssetUrls(markup).replace(/<link rel="preload"[^>]*\/?>/g, (tag) => { preloadTags.push(tag); return ""; });
      html = html.replace("</head>", `${preloadTags.join("")}</head>`);
      html = html.replace('<div id="root"></div>', `<div id="root">${cleaned}</div>`);
    } catch (error) {
      console.warn(`Static content rendering skipped for ${route}; metadata shell retained.`, error.message);
    }
  }

  const relative = route === "/" ? "index.html" : `${route.replace(/^\/+|\/+$/g, "")}/index.html`;
  const target = join(dist, relative);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html, "utf8");
}

if (vite) await vite.close();
console.log(`Generated unique route metadata, canonical tags and WebPage structured data for ${Object.keys(ROUTES_META).length} routes.`);

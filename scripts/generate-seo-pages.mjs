import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const SITE_URL = "https://www.avonangelshomecare.com";
const SITE_NAME = "Avon Angels Home Care";
const SITE_PHONE = "+447500111987";
const SITE_PHONE_DISPLAY = "+44 7500 111987";
const SITE_EMAIL = "info@avonangelshomecare.com";
const SITE_ADDRESS = "Arden Court, Arden Street, Stratford-Upon-Avon, England, CV37 6NT";
const LOGO_URL = `${SITE_URL}/favicon.png`;
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const CORE_DESCRIPTION =
  "Avon Angels Home Care provides compassionate, person-centred home support services for adults aged 18–65 and 65+ in their own homes, specialising in dementia companionship, mental health wellbeing support, companionship support and daily living assistance across Stratford-upon-Avon and Warwickshire.";

const ORG_SCHEMA = {
  "@type": ["LocalBusiness", "Organization"],
  "@id": ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: LOGO_URL,
    width: 726,
    height: 761,
  },
  image: LOGO_URL,
  description: CORE_DESCRIPTION,
  telephone: SITE_PHONE,
  email: SITE_EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Arden Court, Arden Street",
    addressLocality: "Stratford-Upon-Avon",
    addressRegion: "England",
    postalCode: "CV37 6NT",
    addressCountry: "GB",
  },
  areaServed: [
    "Stratford-upon-Avon",
    "Warwick",
    "Royal Leamington Spa",
    "Kenilworth",
    "Alcester",
    "Shipston-on-Stour",
    "Wellesbourne",
    "Henley-in-Arden",
    "Southam",
    "Warwickshire",
  ].map((name) => ({ "@type": "AdministrativeArea", name })),
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    contactType: "customer service",
    areaServed: "GB",
    availableLanguage: ["English"],
  },
};

const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  description: CORE_DESCRIPTION,
  inLanguage: "en-GB",
  publisher: { "@id": ORG_ID },
};

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function extractExportedArray(tsFilePath, exportName) {
  const src = fs.readFileSync(tsFilePath, "utf8");
  const startMarker = `export const ${exportName}`;
  const startIdx = src.indexOf(startMarker);
  if (startIdx === -1) return [];
  const eqIdx = src.indexOf("=", startIdx);
  const bracketStart = src.indexOf("[", eqIdx);
  let depth = 0;
  let inString = false;
  let stringChar = "";
  let escaped = false;
  for (let i = bracketStart; i < src.length; i++) {
    const ch = src[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (inString) {
      if (ch === "\\") {
        escaped = true;
      } else if (ch === stringChar) {
        inString = false;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inString = true;
      stringChar = ch;
    } else if (ch === "[") {
      depth++;
    } else if (ch === "]") {
      depth--;
      if (depth === 0) {
        const arrayCode = src.slice(bracketStart, i + 1);
        return new Function(`return ${arrayCode}`)();
      }
    }
  }
  return [];
}

const areas = extractExportedArray(path.join(rootDir, "src/data/areas.ts"), "areaLocations");
const blogPosts = extractExportedArray(path.join(rootDir, "src/data/blogPosts.ts"), "blogPosts");
const faqItems = extractExportedArray(path.join(rootDir, "src/components/FAQSection.tsx"), "faqItems");

const supportServices = [
  {
    id: "dementia-care",
    name: "Dementia Support",
    summary:
      "Compassionate and individualised companionship support for adults living with dementia, maintaining familiar routines and reassurance at home.",
  },
  {
    id: "mental-health-support",
    name: "Mental Health Support",
    summary:
      "Supporting emotional wellbeing, positive daily routines, confidence and independence through respectful listening and encouragement.",
  },
  {
    id: "companionship-support",
    name: "Companionship Support",
    summary:
      "Friendly conversation, hobbies, social interaction and reducing loneliness and isolation at home and in the community.",
  },
  {
    id: "daily-living-support",
    name: "Daily Living Support",
    summary:
      "Assistance with meal preparation, everyday household routines, shopping arrangements and maintaining a comfortable home.",
  },
];

const routes = [
  {
    path: "/",
    title: "Avon Angels Home Care | Compassionate Home Care Services",
    description:
      "Discover Avon Angels Home Care, providing compassionate and personalised home care services for adults living with dementia and mental health needs. Explore our support services and contact our team.",
    type: "website",
    breadcrumbs: [{ name: "Home", path: "/" }],
    bodyHtml: `
      <main>
        <h1>Compassionate Care. Supporting Independent Living.</h1>
        <p>Providing compassionate, personalised home support for adults living with dementia and mental health needs. Our non-medical home support services help adults aged 18–65 and 65+ thrive in the comfort and familiarity of their own homes across Stratford-upon-Avon and Warwickshire.</p>
        <h2>How We Can Support You</h2>
        <ul>
          ${supportServices.map((s) => `<li><strong>${escapeHtml(s.name)}</strong>: ${escapeHtml(s.summary)}</li>`).join("")}
        </ul>
        <nav aria-label="Primary navigation">
          <a href="/about">About Us</a> |
          <a href="/services">Our Services</a> |
          <a href="/who-we-support">Who We Support</a> |
          <a href="/our-approach">Our Approach</a> |
          <a href="/team">Our Team</a> |
          <a href="/areas">Areas We Cover</a> |
          <a href="/blog">Care Advice</a> |
          <a href="/faq">FAQs</a> |
          <a href="/contact">Contact Us</a> |
          <a href="/privacy-policy">Privacy Policy</a> |
          <a href="/complaints-policy">Complaints Procedure</a>
        </nav>
      </main>
    `,
  },
  {
    path: "/about",
    title: "About Us | Mission, Vision & Values | Avon Angels Home Care",
    description:
      "Learn about Avon Angels Home Care, our mission, vision, person-centred philosophy of care, and commitment to supporting dignity and independence for adults.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
    ],
    bodyHtml: `
      <main>
        <h1>About Avon Angels Home Care</h1>
        <p>Avon Angels Home Care is dedicated to providing compassionate, person-centred home support services to adults in their own homes, supporting adults living with dementia and mental health challenges.</p>
        <h2>Our Mission & Vision</h2>
        <p>Our mission is to provide compassionate, personalised and respectful support that promotes independence, dignity and quality of life.</p>
      </main>
    `,
  },
  {
    path: "/services",
    title: "Our Home Support Services | Avon Angels Home Care",
    description:
      "Explore Avon Angels Home Care's non-medical support services for adults aged 18+: Dementia Support, Mental Health Support, Companionship Support and Daily Living Support.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Services", path: "/services" },
    ],
    extraSchema: supportServices.map((s) => ({
      "@type": "Service",
      "@id": `${SITE_URL}/services#${s.id}`,
      name: s.name,
      serviceType: s.name,
      description: s.summary,
      provider: { "@id": ORG_ID },
      url: `${SITE_URL}/services#${s.id}`,
    })),
    bodyHtml: `
      <main>
        <h1>Our Home Support Services</h1>
        <p>Our non-medical home support services focus on providing personalised companionship, wellbeing and everyday living support to adults aged 18 and above.</p>
        ${supportServices.map((s) => `<section id="${s.id}"><h2>${escapeHtml(s.name)}</h2><p>${escapeHtml(s.summary)}</p></section>`).join("")}
      </main>
    `,
  },
  {
    path: "/who-we-support",
    title: "Who We Support: Adults Aged 18–65 & 65+ | Avon Angels Home Care",
    description:
      "Avon Angels Home Care supports adults aged 18–65 and adults aged 65+ experiencing dementia, mental health challenges or difficulties managing daily independence.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Who We Support", path: "/who-we-support" },
    ],
    bodyHtml: `
      <main>
        <h1>Supporting Adults of Different Ages and Needs</h1>
        <h2>Supporting Adults Aged 18–65</h2>
        <p>We support younger and working-age adults experiencing mental health challenges, dementia or other needs affecting everyday independence.</p>
        <h2>Supporting Adults Aged 65 and Above</h2>
        <p>We support older adults, including those living with dementia or age-related difficulties, helping maintain dignity, comfort and independence.</p>
      </main>
    `,
  },
  {
    path: "/our-approach",
    title: "Our Person-Centred Approach & Safeguarding | Avon Angels Home Care",
    description:
      "Discover how Avon Angels Home Care places adults at the centre of support through promoting independence, dignity, safeguarding, equality and collaboration with families.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Approach", path: "/our-approach" },
    ],
    bodyHtml: `
      <main>
        <h1>Putting People at the Centre of Everything We Do</h1>
        <p>Our approach focuses on person-centred support, promoting independence, dignity and respect, safeguarding and safety, equality and inclusion, and working alongside families and relevant professionals.</p>
      </main>
    `,
  },
  {
    path: "/team",
    title: "Our Team & Training Priorities | Avon Angels Home Care",
    description:
      "Learn about Avon Angels Home Care's commitment to compassionate staff, training priorities in safeguarding, dementia and mental health awareness, and ongoing staff support.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Team", path: "/team" },
    ],
    bodyHtml: `
      <main>
        <h1>Compassionate People, Meaningful Support</h1>
        <p>We develop a team of compassionate, respectful and suitably trained staff, with training priorities including safeguarding adults, dementia awareness, mental health awareness, equality and diversity, health and safety, food hygiene and safe meal preparation, person-centred support, and communication skills.</p>
      </main>
    `,
  },
  {
    path: "/areas",
    title: "Areas We Cover in Warwickshire | Avon Angels Home Care",
    description:
      "Explore Avon Angels Home Care's home support service coverage across Stratford-upon-Avon, Warwick, Royal Leamington Spa, Kenilworth, Alcester and Warwickshire villages.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Areas We Cover", path: "/areas" },
    ],
    extraSchema: [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/areas#collection`,
        name: "Areas Covered by Avon Angels Home Care",
        url: `${SITE_URL}/areas`,
        about: { "@id": ORG_ID },
      },
    ],
    bodyHtml: `
      <main>
        <h1>Areas We Cover Across Stratford-upon-Avon & Warwickshire</h1>
        <ul>
          ${areas.map((a) => `<li><a href="/areas/${a.slug}">${escapeHtml(a.name)} (${escapeHtml(a.postcodePrefix)})</a>: ${escapeHtml(a.summary)}</li>`).join("")}
        </ul>
      </main>
    `,
  },
  ...areas.map((area) => ({
    path: `/areas/${area.slug}`,
    title: area.metaTitle,
    description: area.metaDescription,
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Areas We Cover", path: "/areas" },
      { name: area.name, path: `/areas/${area.slug}` },
    ],
    extraSchema: [
      {
        "@type": "Service",
        "@id": `${SITE_URL}/areas/${area.slug}#service`,
        name: `Home Support Services in ${area.name}`,
        serviceType: "Non-Medical Home Support & Companionship",
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "AdministrativeArea", name: `${area.name}, ${area.county}, UK` },
        description: area.metaDescription,
      },
    ],
    bodyHtml: `
      <main>
        <h1>${escapeHtml(area.heroTitle)}</h1>
        <p>${escapeHtml(area.summary)}</p>
        <p>${escapeHtml(area.localContext)}</p>
        <ul>${area.howWeSupportLocally.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
      </main>
    `,
  })),
  {
    path: "/blog",
    title: "Home Care Advice & Guides | Avon Angels Home Care",
    description:
      "Read practical, factual articles from Avon Angels Home Care covering dementia companionship, elderly wellbeing, mental health routines, meal preparation and independent living.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Care Advice & Guides", path: "/blog" },
    ],
    extraSchema: [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: "Avon Angels Home Care Advice & Guidance",
        url: `${SITE_URL}/blog`,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-GB",
      },
    ],
    bodyHtml: `
      <main>
        <h1>Home Care Advice & Informational Guides</h1>
        <ul>
          ${blogPosts.map((p) => `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.excerpt)}</li>`).join("")}
        </ul>
      </main>
    `,
  },
  ...blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    title: post.metaTitle,
    description: post.metaDescription,
    type: "article",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Care Advice", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ],
    extraSchema: [
      {
        "@type": "Article",
        "@id": `${SITE_URL}/blog/${post.slug}#article`,
        headline: post.title,
        description: post.metaDescription,
        datePublished: post.publishedDate,
        dateModified: post.publishedDate,
        inLanguage: "en-GB",
        mainEntityOfPage: { "@id": `${SITE_URL}/blog/${post.slug}#webpage` },
        author: { "@type": "Organization", "@id": ORG_ID, name: `${SITE_NAME} Editorial Team` },
        publisher: { "@id": ORG_ID },
        image: LOGO_URL,
        articleSection: post.category,
      },
    ],
    bodyHtml: `
      <main>
        <article>
          <h1>${escapeHtml(post.title)}</h1>
          <p><strong>Summary:</strong> ${escapeHtml(post.quickAnswer)}</p>
          ${post.sections.map((s) => `<section><h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map((pr) => `<p>${escapeHtml(pr)}</p>`).join("")}</section>`).join("")}
        </article>
      </main>
    `,
  })),
  {
    path: "/faq",
    title: "Frequently Asked Questions (FAQs) | Avon Angels Home Care",
    description:
      "Read clear answers to common questions about Avon Angels Home Care, our dementia companionship and mental health support, service areas and enquiry process.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "FAQs", path: "/faq" },
    ],
    extraSchema: [
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/faq#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
    bodyHtml: `
      <main>
        <h1>Frequently Asked Questions</h1>
        ${faqItems.map((item) => `<section><h2>${escapeHtml(item.q)}</h2><p>${escapeHtml(item.a)}</p></section>`).join("")}
      </main>
    `,
  },
  {
    path: "/contact",
    title: "Contact Us & Make an Enquiry | Avon Angels Home Care",
    description:
      "Get in touch with Avon Angels Home Care by telephone (+44 7500 111987), WhatsApp, email (info@avonangelshomecare.com) or visit Arden Court, Arden Street, Stratford-Upon-Avon, CV37 6NT.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/contact" },
    ],
    extraSchema: [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#contactpage`,
        url: `${SITE_URL}/contact`,
        name: "Contact Avon Angels Home Care",
        mainEntity: { "@id": ORG_ID },
      },
    ],
    bodyHtml: `
      <main>
        <h1>We Are Here to Hear From You</h1>
        <p>Telephone: ${SITE_PHONE_DISPLAY} | Email: ${SITE_EMAIL} | Address: ${SITE_ADDRESS}</p>
      </main>
    `,
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | Avon Angels Home Care",
    description:
      "Read how Avon Angels Home Care handles personal enquiry information, website storage preferences and your UK GDPR data protection rights.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ],
    bodyHtml: `
      <main>
        <h1>Privacy Policy</h1>
        <p>Avon Angels Home Care handles enquiry details responsibly in accordance with UK GDPR and the Data Protection Act 2018.</p>
      </main>
    `,
  },
  {
    path: "/complaints-policy",
    title: "Complaints & Feedback Procedure | Avon Angels Home Care",
    description:
      "Read Avon Angels Home Care's commitment to effective communication, safeguarding, continuous improvement and how to raise feedback or complaints.",
    type: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Complaints Procedure", path: "/complaints-policy" },
    ],
    bodyHtml: `
      <main>
        <h1>Complaints & Feedback Procedure</h1>
        <p>We welcome feedback and treat safeguarding and effective communication as central priorities.</p>
      </main>
    `,
  },
  {
    path: "/admin",
    title: "Admin Login | Avon Angels Home Care",
    description: "Restricted administrative area.",
    type: "website",
    robots: "noindex, nofollow",
    bodyHtml: "<main><h1>Admin Portal</h1></main>",
  },
];

const templateHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

for (const route of routes) {
  const canonicalUrl = `${SITE_URL}${route.path === "/" ? "" : route.path}`;
  const robotsValue =
    route.robots || "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"[^>]*>/i,
    `<meta name="robots" content="${escapeHtml(robotsValue)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[^>]*>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[^>]*>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[^>]*>/i,
    `<meta property="og:type" content="${route.type}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );

  if (robotsValue.startsWith("noindex")) {
    html = html.replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/i, "");
  } else {
    const graph = [
      ORG_SCHEMA,
      WEBSITE_SCHEMA,
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: route.title,
        description: route.description,
        inLanguage: "en-GB",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
      },
    ];

    if (route.breadcrumbs && route.breadcrumbs.length > 0) {
      graph.push({
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: route.breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: `${SITE_URL}${crumb.path === "/" ? "" : crumb.path}`,
        })),
      });
    }

    if (route.extraSchema && route.extraSchema.length > 0) {
      graph.push(...route.extraSchema);
    }

    const jsonLdBlock = `<script type="application/ld+json" data-seo-ld="true">${JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    })}</script>`;

    html = html.replace(
      /<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/i,
      jsonLdBlock
    );
  }

  if (route.bodyHtml) {
    html = html.replace(
      /<div id="root"><\/div>/i,
      `<div id="root">${route.bodyHtml.trim()}</div>`
    );
  }

  const outFile =
    route.path === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.path.replace(/^\//, ""), "index.html");

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, "utf8");
}

console.log(`Generated SEO static HTML shells for ${routes.length} routes.`);

export const SITE_URL = "https://www.avonangelshomecare.com";
export const SITE_NAME = "Avon Angels Home Care";
export const SITE_PHONE = "+44 7500 111987";
export const SITE_PHONE_SCHEMA = "+447500111987";
export const SITE_EMAIL = "info@avonangelshomecare.com";
export const SITE_ADDRESS = "Arden Court, Arden Street, Stratford-Upon-Avon, England, CV37 6NT";
export const SITE_LOGO_URL = `${SITE_URL}/favicon.png`;
export const WHATSAPP_NUMBER = "447500111987";

export const SERVICE_AREAS = [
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
];

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const CORE_ENTITY_DESCRIPTION =
  "Avon Angels Home Care provides compassionate, person-centred non-medical home support services for adults aged 18–65 and 65+ in their own homes, specialising in dementia companionship, mental health wellbeing support, companionship and daily living assistance across Stratford-upon-Avon and Warwickshire.";

export function buildOrganizationSchema() {
  return {
    "@type": ["LocalBusiness", "Organization"],
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: SITE_LOGO_URL,
      width: 726,
      height: 761,
    },
    image: SITE_LOGO_URL,
    description: CORE_ENTITY_DESCRIPTION,
    telephone: SITE_PHONE_SCHEMA,
    email: SITE_EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Arden Court, Arden Street",
      addressLocality: "Stratford-Upon-Avon",
      addressRegion: "England",
      postalCode: "CV37 6NT",
      addressCountry: "GB",
    },
    areaServed: SERVICE_AREAS.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    knowsAbout: [
      "Dementia Support",
      "Mental Health Support",
      "Companionship Support",
      "Daily Living Support",
      "Person-Centred Home Support",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_PHONE_SCHEMA,
      email: SITE_EMAIL,
      contactType: "customer service",
      areaServed: "GB",
      availableLanguage: ["English"],
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: CORE_ENTITY_DESCRIPTION,
    inLanguage: "en-GB",
    publisher: {
      "@id": ORG_ID,
    },
  };
}

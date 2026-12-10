export interface AreaInfo {
  slug: string;
  name: string;
  county: string;
  postcodePrefix: string;
  heroTitle: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  localContext: string;
  howWeSupportLocally: string[];
  nearbyVillages: string[];
}

export const areaLocations: AreaInfo[] = [
  {
    slug: "stratford-upon-avon",
    name: "Stratford-upon-Avon",
    county: "Warwickshire",
    postcodePrefix: "CV37",
    heroTitle: "Home Support Services in Stratford-upon-Avon",
    metaTitle: "Home Support in Stratford-upon-Avon | Avon Angels Home Care",
    metaDescription:
      "Learn about Avon Angels Home Care's home support services in Stratford-upon-Avon (CV37), including dementia companionship, mental health support and daily living assistance.",
    summary:
      "Avon Angels Home Care aims to support adults aged 18–65 and 65+ living across Stratford-upon-Avon and surrounding riverside neighbourhoods to remain independent, safe and valued in their own homes.",
    localContext:
      "As a historic market town with both quiet residential streets and outlying hamlets, maintaining daily independence in Stratford-upon-Avon relies on familiar routines, reliable household help and staying connected to local community spaces.",
    howWeSupportLocally: [
      "Dementia companionship tailored around familiar town and home routines.",
      "Mental health wellbeing support focused on building everyday confidence and independence.",
      "Companionship support encouraging gentle local walks, social clubs and conversation.",
      "Daily living support including meal preparation, shopping errands and light housekeeping.",
    ],
    nearbyVillages: ["Shottery", "Tiddington", "Snitterfield", "Clifford Chambers", "Bishopton"],
  },
  {
    slug: "warwick",
    name: "Warwick",
    county: "Warwickshire",
    postcodePrefix: "CV34",
    heroTitle: "Home Support Services in Warwick",
    metaTitle: "Home Support in Warwick | Avon Angels Home Care",
    metaDescription:
      "Explore Avon Angels Home Care's home support in Warwick (CV34) for adults aged 18+ living with dementia, mental health challenges or daily living needs.",
    summary:
      "In Warwick, Avon Angels Home Care offers person-centred home support designed around individual routines, helping adults live comfortably without unnecessary disruption to their daily lives.",
    localContext:
      "Adults in Warwick—from town-centre terraces near St Nicholas Park to Woodloes Park and Myton—often benefit from consistent, respectful support that adapts to changing emotional and practical requirements.",
    howWeSupportLocally: [
      "Individualised support plans shaped around each adult's preferences in Warwick.",
      "Respectful support for adults aged 18–65 managing mental health challenges or daily routines.",
      "Patient, reassuring dementia companionship for older adults aged 65 and above.",
      "Assistance with meal preparation, shopping routines and keeping the home comfortable.",
    ],
    nearbyVillages: ["Hatton", "Barford", "Budbrooke", "Hampton Magna", "Sherbourne"],
  },
  {
    slug: "royal-leamington-spa",
    name: "Royal Leamington Spa",
    county: "Warwickshire",
    postcodePrefix: "CV31 / CV32",
    heroTitle: "Home Support Services in Royal Leamington Spa",
    metaTitle: "Home Support in Royal Leamington Spa | Avon Angels Home Care",
    metaDescription:
      "Discover person-centred home support in Royal Leamington Spa from Avon Angels Home Care, supporting dementia companionship, daily living and mental health wellbeing.",
    summary:
      "Across Royal Leamington Spa, Avon Angels Home Care delivers compassionate non-medical home support tailored to adults who value staying in the familiarity of their own neighbourhood.",
    localContext:
      "Leamington Spa has a diverse adult population across Lillington, Milverton, Whitnash and Sydenham. Whether supporting younger adults building independent living skills or older residents living with dementia, a calm, relationship-focused approach makes everyday life smoother.",
    howWeSupportLocally: [
      "Reducing loneliness and isolation through meaningful companionship support.",
      "Supporting working-age adults (18–65) with structured daily routines and emotional encouragement.",
      "Daily living assistance including home-cooked meals and light household upkeep.",
      "Working collaboratively alongside families and representatives with appropriate consent.",
    ],
    nearbyVillages: ["Whitnash", "Radford Semele", "Cubbington", "Lillington", "Bishops Tachbrook"],
  },
  {
    slug: "kenilworth",
    name: "Kenilworth",
    county: "Warwickshire",
    postcodePrefix: "CV8",
    heroTitle: "Home Support Services in Kenilworth",
    metaTitle: "Home Support in Kenilworth | Avon Angels Home Care",
    metaDescription:
      "Avon Angels Home Care supports adults aged 18+ in Kenilworth (CV8) with dementia companionship, mental health support, companionship and daily living assistance.",
    summary:
      "Our support in Kenilworth focuses on encouraging independence rather than creating unnecessary dependence—enabling adults to stay active participants in their own daily decisions.",
    localContext:
      "Many families in Kenilworth look for calm, unhurried companionship that helps an older parent stay settled at home near Abbey Fields or enables an adult family member to maintain confidence in managing household routines.",
    howWeSupportLocally: [
      "Gentle, familiar-routine companionship for adults living with memory changes or dementia.",
      "Meal preparation, healthy routine encouragement and comfortable home upkeep.",
      "Compassionate listening and non-judgmental mental health wellbeing support.",
      "Equal, inclusive support respecting each resident's identity and beliefs.",
    ],
    nearbyVillages: ["Leek Wootton", "Burton Green", "Stoneleigh", "Ashow", "Honiley"],
  },
  {
    slug: "alcester",
    name: "Alcester & South Warwickshire Villages",
    county: "Warwickshire",
    postcodePrefix: "B49 / CV36",
    heroTitle: "Home Support Services in Alcester & South Warwickshire",
    metaTitle: "Home Support in Alcester & South Warwickshire | Avon Angels Home Care",
    metaDescription:
      "Home support services in Alcester, Shipston-on-Stour, Wellesbourne and South Warwickshire villages from Avon Angels Home Care for adults 18+.",
    summary:
      "Rural towns and villages such as Alcester, Henley-in-Arden, Wellesbourne and Shipston-on-Stour present distinct challenges around social isolation and travel. Avon Angels Home Care brings dependable, friendly support straight to the doorstep.",
    localContext:
      "Living in rural South Warwickshire offers peace and familiarity, yet accessing everyday amenities or social activities can become harder when mobility, memory or mental health fluctuates.",
    howWeSupportLocally: [
      "Dedicated companionship support helping reduce rural isolation and maintain community ties.",
      "Assistance with local shopping arrangements, meal preparation and light domestic routines.",
      "Patient, reassuring dementia companionship tailored to calm village home environments.",
      "Encouraging confidence and independence at home through respectful daily support.",
    ],
    nearbyVillages: ["Bidford-on-Avon", "Studley", "Henley-in-Arden", "Wellesbourne", "Shipston-on-Stour", "Kineton"],
  },
];

export function getAreaBySlug(slug: string): AreaInfo | undefined {
  return areaLocations.find((a) => a.slug === slug);
}

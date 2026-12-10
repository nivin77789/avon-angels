export type BlogCategory =
  | "Elderly Care"
  | "Dementia Support"
  | "Home Care Advice"
  | "Family Caregiver Guidance"
  | "Independent Living"
  | "Choosing a Home Care Provider";

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  publishedDate: string;
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  quickAnswer: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedServicePath: string;
  relatedServiceLabel: string;
}

export const blogCategories: BlogCategory[] = [
  "Elderly Care",
  "Dementia Support",
  "Home Care Advice",
  "Family Caregiver Guidance",
  "Independent Living",
  "Choosing a Home Care Provider",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-person-centred-domiciliary-care",
    title: "What Is Person-Centred Home Support and Why Does It Matter?",
    category: "Home Care Advice",
    publishedDate: "2026-12-01",
    readTime: "4 min read",
    metaTitle: "What Is Person-Centred Home Support? | Avon Angels Home Care",
    metaDescription:
      "Understand how person-centred home support puts dignity, personal preferences and independence first for adults living at home.",
    excerpt:
      "Learn how person-centred home support goes beyond practical household tasks to protect dignity, encourage independence and honour personal choice.",
    quickAnswer:
      "Person-centred home support means designing companionship and daily living help around the individual adult—their routines, cultural background, preferences, abilities and emotional wellbeing—rather than applying a rigid checklist.",
    sections: [
      {
        heading: "Understanding Person-Centred Support",
        paragraphs: [
          "Home support allows adults to remain in the comfort and familiarity of their own homes. Good support is not simply about completing everyday household chores.",
          "A person-centred approach begins with listening. Every adult has a unique history, preferred daily rhythm, favourite meals and personal boundaries that shape how they wish to live.",
        ],
      },
      {
        heading: "Key Principles Families Should Expect",
        paragraphs: [
          "When evaluating how a home support service intends to support you or your relative, look for these foundational principles:",
        ],
        bullets: [
          "Respect for personal choices, privacy and daily routines.",
          "Encouraging existing abilities rather than taking over tasks unnecessarily.",
          "Active involvement of the individual in decisions about their own support.",
          "Fair, inclusive support free from discrimination.",
        ],
      },
    ],
    relatedServicePath: "/our-approach",
    relatedServiceLabel: "Read About Our Approach",
  },
  {
    slug: "supporting-loved-ones-living-with-dementia-at-home",
    title: "Supporting a Loved One Living with Dementia in Their Own Home",
    category: "Dementia Support",
    publishedDate: "2026-12-02",
    readTime: "5 min read",
    metaTitle: "Dementia Companionship at Home | Avon Angels Home Care",
    metaDescription:
      "Practical, compassionate guidance on maintaining familiar routines, communication and reassurance for adults living with dementia at home.",
    excerpt:
      "Why familiar surroundings, calm routines and patient reassurance play a vital role when supporting an adult living with dementia.",
    quickAnswer:
      "Supporting an adult with dementia at home centres on preserving familiar surroundings, keeping consistent daily routines, communicating calmly, and encouraging meaningful activities that build confidence and reduce anxiety.",
    sections: [
      {
        heading: "Why Familiarity Matters in Dementia Support",
        paragraphs: [
          "Changes to memory, perception and communication can make unfamiliar places feel disorienting. Remaining at home among treasured belongings, photographs and familiar rooms provides grounding reassurance.",
          "Maintaining predictable daily mealtimes and gentle morning or evening routines can significantly lower distress and confusion.",
        ],
      },
      {
        heading: "Compassionate Ways to Support Daily Independence",
        paragraphs: [
          "Support works best when paced gently alongside the individual rather than rushing tasks:",
        ],
        bullets: [
          "Encourage participation in familiar hobbies, music, conversation and light daily tasks.",
          "Communicate clearly with patience, warmth and reassuring body language.",
          "Provide steady assistance with everyday routines while protecting privacy and dignity.",
          "Offer emotional reassurance for both the adult and family members.",
        ],
      },
    ],
    relatedServicePath: "/services#dementia-care",
    relatedServiceLabel: "Explore Dementia Support",
  },
  {
    slug: "meal-preparation-and-nutrition-wellbeing-at-home",
    title: "How Nutritious Meal Preparation Supports Health and Independence at Home",
    category: "Home Care Advice",
    publishedDate: "2026-12-03",
    readTime: "4 min read",
    metaTitle: "Meal Preparation & Nutrition at Home | Avon Angels Home Care",
    metaDescription:
      "Learn how tailored meal preparation, hydration reminders and kitchen support help older adults and working-age adults stay nourished at home.",
    excerpt:
      "Why fresh, favourite home-cooked meals and shared dining companionship play a vital role in everyday energy, mood and independence.",
    quickAnswer:
      "Supporting meal preparation at home helps adults enjoy nutritious, balanced dishes tailored to personal tastes and dietary requirements while encouraging regular hydration and making mealtimes a pleasant social routine.",
    sections: [
      {
        heading: "Overcoming Everyday Barriers to Good Nutrition",
        paragraphs: [
          "Cooking for one can lose its appeal over time, especially when tiredness, memory changes or fluctuating mental wellbeing make planning ingredients and standing at the cooker feel daunting.",
          "Skipped meals or relying solely on snacks can gradually sap strength, focus and mood.",
        ],
      },
      {
        heading: "Keeping Meals Personal and Enjoyable",
        paragraphs: [
          "Respectful daily living support keeps food personal rather than institutional:",
        ],
        bullets: [
          "Planning weekly shopping lists around familiar favourite dishes.",
          "Preparing fresh home-cooked meals suited to personal tastes and dietary needs.",
          "Sharing calm conversation over tea or lunch so eating feels enjoyable rather than solitary.",
          "Keeping kitchen surfaces tidy, organised and safe.",
        ],
      },
    ],
    relatedServicePath: "/services#daily-living-support",
    relatedServiceLabel: "Explore Daily Living Support",
  },
  {
    slug: "mental-health-support-daily-routines-adults",
    title: "How Gentle Daily Support Helps Adults Experiencing Mental Health Challenges",
    category: "Independent Living",
    publishedDate: "2026-12-04",
    readTime: "5 min read",
    metaTitle: "Mental Health Support & Daily Routines | Avon Angels Home Care",
    metaDescription:
      "How compassionate home support helps adults aged 18–65 and 65+ build positive routines, confidence and emotional wellbeing.",
    excerpt:
      "Exploring how respectful listening, structured daily routines and gentle encouragement help adults regain confidence at home.",
    quickAnswer:
      "Compassionate home support helps adults experiencing mental health challenges by offering respectful emotional encouragement, supporting steady daily living routines, reducing social isolation, and working alongside families with consent.",
    sections: [
      {
        heading: "Why Everyday Routines Affect Emotional Wellbeing",
        paragraphs: [
          "Mental health challenges can influence energy levels, motivation, sleep and confidence in handling routine tasks such as shopping, meal preparation or keeping a comfortable home.",
          "Feeling overwhelmed by everyday chores can in turn increase stress. Supportive, unhurried encouragement helps break tasks into manageable steps without taking control away from the individual.",
        ],
      },
      {
        heading: "Supporting Working-Age and Older Adults",
        paragraphs: [
          "Both younger working-age adults (18–65) and older adults (65+) benefit from support that respects their personal goals and avoids stigma:",
        ],
        bullets: [
          "Active, non-judgmental listening that values the individual's voice.",
          "Encouraging participation in hobbies, local community life and social contact.",
          "Maintaining practical daily living skills at a comfortable pace.",
        ],
      },
    ],
    relatedServicePath: "/services#mental-health-support",
    relatedServiceLabel: "Explore Mental Health Support",
  },
  {
    slug: "signs-older-parent-may-benefit-from-home-support",
    title: "Recognising When an Older Parent May Benefit from Support at Home",
    category: "Elderly Care",
    publishedDate: "2026-12-05",
    readTime: "5 min read",
    metaTitle: "When an Older Parent Needs Home Support | Avon Angels Home Care",
    metaDescription:
      "Gentle signs that an older parent might benefit from companionship, meal preparation or daily living assistance in their own home.",
    excerpt:
      "Subtle everyday clues that extra companionship or household help at home could protect an older parent's comfort, nutrition and independence.",
    quickAnswer:
      "Common signs that an older parent may benefit from home support include untouched groceries or missed meals, mounting household chores, increased social withdrawal, and noticeable forgetfulness around daily routines.",
    sections: [
      {
        heading: "Looking Beyond Emergencies",
        paragraphs: [
          "Introducing gentle daily living or companionship support early often helps older adults stay independent and comfortable in their own homes for much longer.",
        ],
        bullets: [
          "Changes in eating habits, expired food in the fridge or skipped meals.",
          "Laundry, dishes or general household tidying falling behind normal standards.",
          "Increased loneliness, anxiety or stepping back from lifelong hobbies.",
          "Difficulty keeping up with regular grocery shopping or local errands.",
        ],
      },
      {
        heading: "Starting a Respectful Conversation",
        paragraphs: [
          "Age should never take away a person's right to choice and dignity. Frame conversations around how practical help can protect their independence and make everyday home life more enjoyable rather than focusing on limitations.",
        ],
      },
    ],
    relatedServicePath: "/who-we-support",
    relatedServiceLabel: "See Who We Support",
  },
  {
    slug: "reducing-loneliness-through-companionship-support",
    title: "The Power of Meaningful Companionship in Reducing Loneliness at Home",
    category: "Elderly Care",
    publishedDate: "2026-12-06",
    readTime: "4 min read",
    metaTitle: "Companionship Support & Reducing Loneliness | Avon Angels Home Care",
    metaDescription:
      "Discover how friendly conversation, shared hobbies and regular social interaction improve emotional wellbeing for adults living alone.",
    excerpt:
      "Social isolation affects health as deeply as physical challenges. See how regular companionship support brings connection back into daily life.",
    quickAnswer:
      "Companionship support counters loneliness through unhurried conversation, shared hobbies, community engagement and consistent friendly contact—helping adults feel valued, connected and confident.",
    sections: [
      {
        heading: "Why Social Connection Is Vital for Wellbeing",
        paragraphs: [
          "Living alone—or losing touch with friends after retirement, bereavement or illness—can leave adults spending days without meaningful conversation. Over time, isolation affects mood, memory and physical motivation.",
          "Having someone genuinely interested in your stories, hobbies and daily thoughts creates warmth and something positive to look forward to.",
        ],
      },
      {
        heading: "What Companionship Looks Like",
        paragraphs: [
          "Effective companionship is tailored to personal interests, whether reading together, gardening, playing games, discussing local events or accompanying someone to community groups.",
        ],
      },
    ],
    relatedServicePath: "/services#companionship-support",
    relatedServiceLabel: "Explore Companionship Support",
  },
  {
    slug: "supporting-adults-aged-18-to-65-independent-living",
    title: "Home Support for Working-Age Adults (18–65): Focusing on Goals and Autonomy",
    category: "Independent Living",
    publishedDate: "2026-12-07",
    readTime: "4 min read",
    metaTitle: "Home Support for Adults Aged 18–65 | Avon Angels Home Care",
    metaDescription:
      "How home support for working-age adults (18–65) prioritises personal aspirations, confidence, daily living skills and independent choices.",
    excerpt:
      "Younger and working-age adults have distinct social, emotional and life aspirations that demand flexible, empowering support.",
    quickAnswer:
      "Home support for adults aged 18–65 focuses on personal aspirations, building confidence and self-esteem, maintaining daily living skills, supporting emotional wellbeing, and encouraging active participation in community and relationships.",
    sections: [
      {
        heading: "Recognising Distinct Needs Between 18 and 65",
        paragraphs: [
          "Home support is often associated exclusively with older age, yet many adults aged 18–65 face mental health challenges, early-onset dementia or other needs affecting their everyday independence.",
          "Support for working-age adults should never feel patronising or restrictive. Instead, it should align with personal goals, hobbies, community involvement and personal freedom.",
        ],
      },
      {
        heading: "Encouraging Self-Esteem and Choice",
        paragraphs: [
          "Our approach for adults aged 18–65 prioritises shared decision-making—working alongside the individual so they stay in control of their everyday life.",
        ],
      },
    ],
    relatedServicePath: "/who-we-support#adults-18-65",
    relatedServiceLabel: "Support for Adults Aged 18–65",
  },
  {
    slug: "planning-routine-companionship-and-domestic-support-at-home",
    title: "Balancing Practical Domestic Support with Personal Autonomy at Home",
    category: "Home Care Advice",
    publishedDate: "2026-12-08",
    readTime: "4 min read",
    metaTitle: "Domestic Support & Personal Autonomy | Avon Angels Home Care",
    metaDescription:
      "How light housekeeping, shopping support and household routines keep a home welcoming while respecting the adult's personal space and preferences.",
    excerpt:
      "A clean, comfortable home makes everyday living safer and calmer—especially when household support respects personal habits and independence.",
    quickAnswer:
      "Effective domestic and daily living support keeps a home comfortable, organised and safe through light housekeeping, laundry and shopping help while ensuring the resident remains in charge of how their home is arranged.",
    sections: [
      {
        heading: "Why a Comfortable Environment Boosts Confidence",
        paragraphs: [
          "Keeping on top of dusting, laundry, tidying and groceries takes energy. When household chores pile up, adults may feel reluctant to invite friends or relatives over, worsening isolation.",
        ],
      },
      {
        heading: "Doing Things With You, Not Over You",
        paragraphs: [
          "Person-centred daily living support honours how each person likes their home kept:",
        ],
        bullets: [
          "Respecting where personal belongings and household items belong.",
          "Encouraging shared tasks wherever the adult wishes to stay involved.",
          "Supporting reliable shopping arrangements and tidy kitchen spaces.",
        ],
      },
    ],
    relatedServicePath: "/services#daily-living-support",
    relatedServiceLabel: "View Daily Living Support",
  },
  {
    slug: "checklist-choosing-home-care-provider-warwickshire",
    title: "What Should Families Check When Choosing a Home Support Provider?",
    category: "Choosing a Home Care Provider",
    publishedDate: "2026-12-09",
    readTime: "5 min read",
    metaTitle: "Choosing a Home Support Provider Checklist | Avon Angels Home Care",
    metaDescription:
      "Essential questions to ask about person-centred planning, staff training, safeguarding and values before arranging home support.",
    excerpt:
      "A straightforward checklist covering person-centred values, safeguarding, staff training and communication to help families make informed decisions.",
    quickAnswer:
      "When choosing a home support provider, check that the service matches the exact type of help needed, ask how plans reflect personal choices, review safeguarding and staff training arrangements, and clarify how communication with families works.",
    sections: [
      {
        heading: "Five Essential Questions to Ask",
        paragraphs: [
          "Before committing to any home support arrangement, families should feel confident asking transparent questions:",
        ],
        bullets: [
          "Which specific support services—such as companionship, dementia support or daily living assistance—are included?",
          "How will support reflect my relative's preferences, habits and choices?",
          "What safeguarding procedures and staff training priorities are in place?",
          "How does the service protect adults' independence rather than taking over?",
          "How does the provider communicate with family members and representatives?",
        ],
      },
      {
        heading: "Openness and Informed Choice",
        paragraphs: [
          "At Avon Angels Home Care, we encourage open conversations from your very first enquiry so families always understand exactly how our support works.",
        ],
      },
    ],
    relatedServicePath: "/contact",
    relatedServiceLabel: "Speak With Our Team",
  },
  {
    slug: "how-families-and-carers-can-work-together-safely",
    title: "Working Together: How Families, Support Staff and Professionals Support Wellbeing",
    category: "Family Caregiver Guidance",
    publishedDate: "2026-12-10",
    readTime: "4 min read",
    metaTitle: "Working With Families & Professionals | Avon Angels Home Care",
    metaDescription:
      "Why respectful communication and consented collaboration between families, support staff and community professionals create better outcomes at home.",
    excerpt:
      "How transparent communication and proper consent align everyone supporting an adult's safety and wellbeing at home.",
    quickAnswer:
      "Effective home support balances the adult's right to privacy and choice with consented collaboration among family representatives and community or health professionals, ensuring consistent safeguarding and continuity.",
    sections: [
      {
        heading: "Respecting Voice and Consent",
        paragraphs: [
          "Good support keeps the adult at the centre of every conversation. Information sharing with relatives or relevant professionals must always follow appropriate consent and safeguarding rules.",
        ],
      },
      {
        heading: "Peace of Mind for Families",
        paragraphs: [
          "When relatives know that safeguarding, equality, training and open communication underpin daily visits, they can step back from constant worry and focus on enjoying meaningful family time together.",
        ],
      },
    ],
    relatedServicePath: "/our-approach",
    relatedServiceLabel: "Learn About Our Approach",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

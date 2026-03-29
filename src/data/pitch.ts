/** Central pitch copy for the one-page narrative. */

export const hero = {
  eyebrow: "Web design & development",
  headline: "Custom wesites for brands that want clear results and fast growth.",
  sub: "Conversion-focused builds for teams that care how things feel—and how they perform.",
  ctaPrimary: "View Work",
  ctaPrimaryHref: "#work",
  ctaSecondary: "Start a Project",
  ctaSecondaryHref: "#contact",
} as const;

export const provenAtScale = {
  title: "Proven at scale",
  stats: [
    {
      label: "Autogive",
      value: "$1 Million",
      detail: "Raised in the first month with product narrative and automation.",
    },
    {
      label: "Penny Appeal Canada",
      value: "$15 Million / Year",
      detail: "Multi-page web design and campaigns for nonprofit fundraising."}
  ],
  closing:
    "From charity platforms to clinics and home services—work that ships and holds up.",
} as const;

export const coreValue = {
  title: "Core value",
  headline: "Focus beats noise.",
  bullets: [
    {
      title: "Psychology over decoration",
      body: "Design choices tied to how people decide—not trends for their own sake.",
    },
    {
      title: "Journey, not just pages",
      body: "Flows that respect attention and reduce friction from first glance to action.",
    },
    {
      title: "Friction as the enemy",
      body: "Copy, layout, and tech aligned so nothing fights the conversion you need.",
    },
  ],
} as const;

export const whatWeHelp = {
  title: "What we help you achieve",
  headline: "Outcomes you can point to.",
  items: [
    "Sites and landing pages that clarify your offer and build trust fast.",
    "Campaign and seasonal experiences that feel premium without slowing delivery.",
    "Front ends that load quickly, scale cleanly, and stay maintainable.",
    "Messaging and structure that support fundraising, leads, and sign-ups.",
  ],
} as const;

export const ourApproach = {
  title: "Our approach",
  headline: "Four steps, no theater.",
  id: "process",
  steps: [
    {
      n: "01",
      title: "Align on the win",
      body: "Define the audience, the action, and what success looks like in numbers.",
    },
    {
      n: "02",
      title: "Shape the story",
      body: "Narrative, hierarchy, and visuals that match how you sound and sell.",
    },
    {
      n: "03",
      title: "Build with intent",
      body: "Performance-minded implementation—semantic structure, fast assets, solid patterns.",
    },
    {
      n: "04",
      title: "Launch and refine",
      body: "Measure, adjust, and leave you with something your team can evolve.",
    },
  ],
} as const;

export const outcomes = {
  title: "What to expect",
  headline: "Signals of a build done right.",
  items: [
    "Clear primary actions on every key screen—no guesswork for visitors.",
    "Consistent brand voice across layout, type, and motion.",
    "Technical choices that favor speed, accessibility, and future edits.",
    "A partnership posture: direct communication, realistic timelines.",
  ],
} as const;

export const closingCta = {
  headline: "Ready when you are.",
  sub: "Tell us what you’re launching—we’ll help you make it land.",
  ctaPrimary: "Start a Project",
  ctaPrimaryHref: "#contact",
  ctaSecondary: "View Work",
  ctaSecondaryHref: "#work",
} as const;

export const caseStudiesMeta = {
  title: "Case studies",
  headline: "Depth on work that moved the needle.",
  id: "case-studies",
} as const;

export const whatThisMeans = {
  title: "What this means for you",
  body: "Whether you’re raising funds, booking calls, or launching a product, the same principles apply: a clear story, respectful UX, and code that doesn’t get in the way. We bring that stack to every engagement.",
} as const;

export const caseStudyAutogive = {
  headline: "Autogive — automation that scaled giving",
  intro:
    "A charity-focused platform that needed trust, speed, and a narrative that could carry a high-stakes launch.",
  challenge: [
    "Explain a new model of giving without overwhelming first-time visitors.",
    "Balance emotional appeal with operational credibility.",
    "Support a sharp growth window without brittle marketing pages.",
  ],
  approach: [
    {
      title: "Positioning",
      body: "Clarified the core promise—simple automation, serious impact—and surfaced proof early.",
    },
    {
      title: "Experience",
      body: "Structured journeys for discovery, trust-building, and conversion with minimal friction.",
    },
    {
      title: "Execution",
      body: "Front-end patterns that stayed fast under traffic and easy to extend as the product grew.",
    },
  ],
  result: {
    label: "Launch impact",
    metrics: "$1M+ raised in the first month; platform and narrative aligned for scale.",
  },
  insight:
    "When the story and the product move together, metrics follow—especially in compressed launch windows.",
  closing: "Autogive is proof that clarity plus execution beats volume alone.",
} as const;

export const caseStudyPennyAppeal = {
  headline: "Penny Appeal — national presence, local relevance",
  intro:
    "Long-form and campaign work for a nonprofit brand operating across regions and seasonal fundraising moments.",
  challenge: [
    "Unify brand presence while leaving room for regional and campaign-specific messaging.",
    "Ship seasonal and Ramadan experiences on schedule without sacrificing polish.",
    "Keep donation and content paths obvious on content-heavy pages.",
  ],
  approach: [
    {
      title: "Architecture",
      body: "Flexible page systems so teams could launch campaigns without rebuilding from zero.",
    },
    {
      title: "Design language",
      body: "Warm, trustworthy visuals and typography tuned for readability and repeat visits.",
    },
    {
      title: "Performance",
      body: "Image and layout choices that stayed fast on mobile-first audiences.",
    },
  ],
  result: {
    label: "Reach & repeat",
    metrics:
      "Multi-site footprint across North America with campaigns tuned for urgency and clarity.",
  },
  insight:
    "Nonprofit audiences reward clarity and speed as much as any e-commerce shopper—especially on mobile.",
  closing: "Penny Appeal shows how consistent craft compounds across regions and seasons.",
} as const;

export const caseStudiesFooterCta = {
  line: "Let’s build something that performs.",
  href: "#contact",
} as const;

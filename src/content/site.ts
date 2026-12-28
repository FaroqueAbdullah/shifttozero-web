/**
 * Facts about Shift to Zero Carbon that appear on several pages.
 *
 * This copy lives in code, not in Sanity, so every change to a public claim goes through
 * review before it ships. Keep it modest and factual: no numbers, partners, names or
 * results that the team has not confirmed.
 */

/** One-line description, used in metadata, Open Graph, JSON-LD and the footer. */
export const ORG_SUMMARY =
  "A Bangladeshi climate movement working on industrial greenhouse-gas emissions in Bangladesh.";

/**
 * Legal status, stated wherever the site asks for money or handles personal data (Home funding
 * section, /contact, /about, /privacy, /terms). Confirmed by Faroque on 2026-12-29: not registered.
 * When STZ registers (or works through a fiscal sponsor), replace this with the registered name,
 * type and number, and update the places above.
 */
export const LEGAL_STATUS =
  "Shift to Zero Carbon is not yet a registered organization. It is run by a volunteer team.";

/**
 * Industries in scope, in display order: the industries STZ works on, not a ranking by emissions.
 * TODO(Faroque): confirm this list. Power, garments, cement and leather came from the original
 * design's unsourced emissions chart, which Home no longer shows. The blog post
 * "top-carbon-emitting-industries-in-bangladesh" ranks a different five by emissions (power, gas
 * leaks, brick kilns, textiles/garments, fertiliser) and says cement plants here mostly grind
 * imported clinker. Ship-breaking appears only on /tools/app as an STZ Collect target.
 */
export const INDUSTRIES = ["brick kilns", "garments", "cement", "leather", "power"] as const;

/** "brick kilns, garments, cement, leather and power" */
export const industriesSentence = `${INDUSTRIES.slice(0, -1).join(", ")} and ${INDUSTRIES.at(-1)}`;

/** Research → Share → Act. Shown on Home and About. */
export const pillars = [
  {
    _key: "research",
    icon: "science",
    title: "Research",
    text: "Measure where industrial emissions really come from.",
  },
  {
    _key: "share",
    icon: "campaign",
    title: "Share",
    text: "Publish open, plain-language findings anyone can use.",
  },
  {
    _key: "act",
    icon: "eco",
    title: "Act",
    text: "Work with factories on reductions that pay for themselves.",
  },
];

/** Home, section 1. The founding line matches `about.who` below. */
export const whatWeDo = {
  eyebrow: "Climate movement · Bangladesh · pilot phase",
  title: "Cutting industrial carbon in Bangladesh, one factory at a time.",
  text: `Shift to Zero Carbon is a Bangladeshi climate movement, started in mid-2025 by software and electrical engineers together with industrialists from the garments sector. We study how Bangladesh's factories (${industriesSentence}) produce emissions, and turn that research into practical, affordable ways to reduce them.`,
  pillars,
};

/**
 * Bangladesh industrial emissions chart on Home. Same data as the chart in the blog post
 * "top-carbon-emitting-industries-in-bangladesh": NDC 3.0 Tables 1 and 2, 2022, in Mt CO₂e:
 * power 42.5, fuel burned in manufacturing 23.8, gas leaks and venting 10.0, brick kilns 7.5,
 * industrial processes 6.7 (total 90.5). Shares are of that total, rounded, so they sum to 99.
 * Garments have no national figure; they are inside "fuel burned in factories". Keep this in line
 * with the post if either changes.
 */
export const emissions = {
  title: "Bangladesh industrial emissions, 2022",
  breakdown: [
    { _key: "power", label: "Power generation", percent: 47 },
    { _key: "manufacturing", label: "Fuel burned in factories (incl. garments)", percent: 26 },
    { _key: "gas", label: "Gas leaks and venting", percent: 11 },
    { _key: "kilns", label: "Brick kilns", percent: 8 },
    { _key: "process", label: "Industrial processes (e.g. fertiliser)", percent: 7 },
  ],
  footnote: "Share of industrial emissions (CO₂e) in Bangladesh, rounded.",
  /** Shown under the chart. */
  source: "Source: Government of Bangladesh, NDC 3.0 (2025), Tables 1 and 2.",
};

/** Home: replaces the old impact numbers with what has actually happened so far. */
export const whereWeAre = {
  eyebrow: "Where we are",
  title: "What we have done so far.",
  text: "We have implemented emissions tracking at two garment factories and are working with five more factories in other industries for research.",
  items: [
    {
      icon: "apparel",
      title: "2 garment factories implemented",
      text: "We implemented emissions tracking at two garment factories, using existing third-party emissions software.",
      href: "/tools#integration",
      cta: "Integration support",
    },
    {
      icon: "factory",
      title: "5 more factories in research",
      text: "We are working with five factories in other industries to research how their emissions can be measured.",
      href: "/about",
      cta: "About us",
    },
    {
      icon: "travel_explore",
      title: "Field research at a brick kiln",
      text: "We looked for the kiln's most carbon-intensive step, and learned why simple forms fail there.",
      href: "/field-notes/why-a-spreadsheet-failed-at-a-brick-kiln",
      cta: "Read the field note",
    },
    {
      icon: "construction",
      title: "STZ Collect in development",
      text: "A voice-first data-collection app for workers who cannot read. Design and early prototype, v0.1.",
      href: "/tools/app",
      cta: "See the design",
    },
  ],
};

/** STZ Collect status, used wherever the app is named. */
export const APP_NAME = "STZ Collect";
export const APP_STATUS = "in development · v0.1";

/**
 * /tools, section 1 (was Sanity `appIntro`; the wording now names STZ Collect and its status).
 * Target industries match /tools/app (appDocs.ts): brick kilns and ship-breaking first, garments later.
 */
export const appIntro = {
  eyebrow: `${APP_NAME} · ${APP_STATUS}`,
  title: "Most carbon tools are built for analysts. Most emissions happen on the factory floor.",
  text: `Today's carbon calculators assume a sustainability team: spreadsheets, English, emission factors and scopes. But in Bangladesh's brick kilns and ship-breaking yards, the people who know how much coal was burned are workers and supervisors, often with limited reading, shared phones and weak networks. We are designing ${APP_NAME}, an app that lets them record what they already know (sacks of coal, gas cylinders, meter readings) by tapping, speaking in Bangla or taking a photo, and turns it into a standards-based GHG inventory.`,
  comparison: [
    { _key: "who", typical: "A trained sustainability analyst", ours: "A kiln worker or yard supervisor" },
    {
      _key: "how",
      typical: "Typing into forms and spreadsheets",
      ours: "Tap, speak in Bangla, or take a photo",
    },
    {
      _key: "units",
      typical: "English and technical units",
      ours: "Bangla and local units: sacks, maunds, cylinders",
    },
    { _key: "net", typical: "A reliable internet connection", ours: "Works offline and syncs later" },
    {
      _key: "when",
      typical: "Data gathered months later for a report",
      ours: "Recorded daily, on site, with evidence",
    },
  ],
};

/** The two tracks of work. Shown on About; Track 1 is expanded on /tools#integration. */
export const tracks = [
  {
    id: "integration",
    label: "Track 1",
    icon: "integration_instructions",
    title: "Integration support",
    text: "Some factories have staff who can manage complex data. We help them adopt existing third-party emissions software. We did not build that software; we help a factory start using it. So far we have supported 2 garment factories this way.",
    href: "/tools#integration",
    cta: "How integration support works",
  },
  {
    id: "collect",
    label: "Track 2",
    icon: "record_voice_over",
    title: APP_NAME,
    text: `Many workers who hold the data cannot read, so forms fail them. ${APP_NAME} is a voice-first data-collection app, designed first for brick kilns and ship-breaking yards, with garment units to follow. It is in development: design and early prototype, v0.1.`,
    href: "/tools/app",
    cta: `Read the ${APP_NAME} design`,
  },
];

/**
 * Team shown on /about, in display order. Only confirmed people are listed (names and roles
 * confirmed by Faroque: the first four on 2026-11-29, the rest from 2026-12-27 on). Do not add
 * placeholder people. Blog posts reference `teamMember` documents in Sanity as authors; Faroque
 * Abdullah, Tariqul Islam Tonmoy, Bidhan Roy and Tariqul Islam exist there, and anyone else who
 * writes a post needs one too. Keep the two in line (names, roles and departments).
 * Grouped into sections on /about, in display order.
 */
export const teamGroups = [
  {
    id: "leadership",
    title: "Director and Advisor",
    members: [
      { name: "Rashid Ahamed Hossaini", role: "Director" },
      { name: "Tariqul Islam Tonmoy", role: "Advisor, Data Collection" },
    ],
  },
  {
    id: "engineering",
    title: "Engineering",
    members: [
      { name: "Faroque Abdullah", role: "Co-founder & Research Lead" },
      { name: "Bidhan Roy", role: "Application Development Lead" },
      { name: "Tariqul Islam", role: "Integration Lead" },
    ],
  },
  {
    id: "coordinators",
    title: "Coordinators",
    members: [
      { name: "Rakib Hosain", role: "Field Data Officer" },
      { name: "Arafat Islam", role: "Human Resources Coordinator" },
      { name: "Homayra Khanom Nouren", role: "Marketing Coordinator" },
      { name: "Sheikh Tayef Al Hasan", role: "Event Coordinator, Khulna" },
      { name: "Sagor Hasan", role: "Event Coordinator, Chattogram" },
    ],
  },
];

/** /about */
export const about = {
  title: "About Shift to Zero Carbon",
  lede: `${ORG_SUMMARY} We are in our pilot phase.`,
  who: [
    "Shift to Zero Carbon (STZ) is a Bangladeshi climate movement. We work on one problem: greenhouse-gas emissions from industry in Bangladesh.",
    "STZ was started in mid-2025 by a few Bangladeshi software and electrical engineers, together with industrialists, most of them from the garments sector. We are in our pilot phase, which means we are testing our approach with a small number of factories before we grow.",
    "Our long-term goal is low-cost, low-effort carbon measurement and reduction for industries across South Asia.",
    LEGAL_STATUS,
  ],
};

/** Home: the scroll-through STZ Collect demo (was Sanity `app`). The screens are design mock-ups. */
export const appDemo = {
  title: "Data collection anyone can use.",
  text: `Good climate decisions need good data, and much of it lives with factory workers who may not read or write easily. ${APP_NAME} is designed to collect it with pictures, icons and voice instead of long forms.`,
};

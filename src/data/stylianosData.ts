import type {
  AboutTimelineEntry,
  CaseStudyContent,
  ExperienceHighlight,
  HeroSlide,
  PortfolioProject,
} from '../types/portfolio';

export const CONTACT_EMAIL = 'stylianos.savvides@gmail.com';
export const CONTACT_PHONE = '07704911831';
export const CONTACT_PHONE_HREF = 'tel:+447704911831';
export const CONTACT_LINKEDIN = 'https://www.linkedin.com/in/stylianos-savvides';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-craft',
    eyebrow: 'PRODUCT DESIGNER · LONDON, UK',
    headline: 'Making complex products feel simple.',
    subcopy:
      '15+ years designing digital products across fintech, e-commerce, telecom and AI.',
    ctaLabel: 'Explore work',
    targetRoute: 'home',
  },
  {
    id: 'slide-systems',
    eyebrow: 'DESIGN SYSTEMS · 15+ SQUADS',
    headline: 'One shared language from Figma to code.',
    subcopy:
      'Building token-driven component libraries that unify teams and cut delivery time by 40%.',
    ctaLabel: 'Read Suricata case study',
    targetRoute: 'case-study',
    targetCaseStudyId: 'suricata',
  },
  {
    id: 'slide-growth',
    eyebrow: 'CRO & AI · MEASURED IMPACT',
    headline: 'Turning funnel friction into real lift.',
    subcopy:
      'Pairing experimentation, ML personalisation, and accessibility across high-volume journeys.',
    ctaLabel: 'View experience & about',
    targetRoute: 'about',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'cro-ab',
    eyebrow: '68% ENGAGEMENT LIFT',
    title: 'CRO Strategy & A/B Test Design',
    summary:
      'Turning funnel leaks into measurable revenue at Compare the Market.',
    category: 'CRO & E-com',
    artwork: 'cro-ab',
    client: 'Compare the Market',
    year: '2022–2023',
    impactLabel: '+68% cover engagement',
    caseStudyId: 'cro-ab',
    quickLook: {
      headline: 'Drive conversion with progressive disclosure',
      roleLine: 'Senior Product Designer (Growth & CRO) · 2022 – 2023',
      kpis: [
        { value: '+68%', label: 'Cover Engagement' },
        { value: '-25%', label: 'Checkout Drop-off' },
        { value: '$2M+', label: 'Annualised Lift' },
      ],
      businessProblem:
        'Customers abandoned high-intent motor and home insurance quotes when confronted with a 45-field wall of underwriting jargon and static regulatory disclosures.',
      keyTradeOff:
        'Cut 11 low-signal optional add-on prompts from the primary flow and moved FCA policy summaries into contextual inline drawers rather than blocking modals.',
      shippedDelivery:
        'Shipped a 3-stage progressive flow with sticky real-time quote deltas, validated via multi-week A/B testing across 250K+ live UK sessions.',
    },
  },
  {
    id: 'suricata',
    eyebrow: '15+ ENTERPRISE TEAMS',
    title: 'Enterprise Design Systems',
    summary:
      'Scaling UI consistency and cutting design-to-dev turnaround by 40%.',
    category: 'Design Systems',
    artwork: 'suricata-import',
    client: 'Compare the Market',
    year: '2022–2023',
    impactLabel: '40% faster delivery',
    caseStudyId: 'suricata',
    quickLook: {
      headline: 'One design system across 15+ squads',
      roleLine: 'Senior Product Designer (Design Systems) · 2022 – 2023',
      kpis: [
        { value: '40%', label: 'Faster Turnaround' },
        { value: '15+', label: 'Product Teams' },
        { value: '2.5wk', label: 'Down from 4 Weeks' },
      ],
      businessProblem:
        'Fifteen product teams built UI in isolation across insurance, energy, and finance journeys, stretching manual design-to-dev handoff to four weeks per feature.',
      keyTradeOff:
        'Launched with a lean core of the 20 most-used components and made adoption voluntary instead of mandating a big-bang rewrite across legacy codebases.',
      shippedDelivery:
        'Shipped a token-driven component library with automated Figma-to-code handoff, cutting average feature cycle time from 4 weeks to 2.5 weeks.',
    },
  },
  {
    id: 'ai-personalisation',
    eyebrow: '3X ENGAGEMENT LIFT',
    title: 'AI-Driven Personalisation',
    summary:
      'Driving add-to-basket conversion through smart ML feature design.',
    category: 'AI & AR',
    artwork: 'ai-personalisation',
    client: 'Currys / Carphone Warehouse',
    year: '2016–2021',
    impactLabel: '8% → 24% add-to-basket',
    caseStudyId: 'ai-personalisation',
    quickLook: {
      headline: 'Make ML recommendations trustworthy at checkout',
      roleLine: 'UI/UX Designer (AI & Retail) · 2019 – 2021',
      kpis: [
        { value: '3×', label: 'Add-to-Basket Lift' },
        { value: '24%', label: 'Up from 8% Baseline' },
        { value: '7k+', label: 'Active SKUs Covered' },
      ],
      businessProblem:
        'Generic cross-sell carousels felt irrelevant to shoppers buying high-consideration electronics, causing low basket attachment across 7,000+ SKUs.',
      keyTradeOff:
        'Capped each rail at three high-confidence matches and hid modules below confidence thresholds rather than filling space with weaker long-tail items.',
      shippedDelivery:
        'Shipped explainable compatibility cards across PDP and basket flows, lifting add-to-basket conversion from 8% to 24% and trimming drop-off from 68% to 61%.',
    },
  },
  {
    id: 'currys-ar',
    eyebrow: '+30% ADD-TO-CART',
    title: 'Currys AR Point & Place',
    summary:
      'Bringing retail products to life with calm mobile AR product visualisation.',
    category: 'AI & AR',
    artwork: 'currys-ar',
    client: 'Currys / Carphone Warehouse',
    year: '2019–2021',
    impactLabel: '+30% add-to-cart',
    caseStudyId: 'currys-ar',
    quickLook: {
      headline: 'Preview big-ticket appliances in real rooms',
      roleLine: 'UX Designer · Currys, Carphone Warehouse & Group',
      kpis: [
        { value: '+30%', label: 'Add-to-Cart Rate' },
        { value: 'Lower', label: 'Dimension Returns' },
        { value: 'Higher', label: 'AR User AOV' },
      ],
      businessProblem:
        'Shoppers hesitated to buy large TVs, fridges, and sofas online because spec-sheet dimensions could not answer “Will this actually fit in my space?” — driving cart abandonment and expensive returns.',
      keyTradeOff:
        'Deferred camera permission requests until users saw AR preview value, and deliberately kept checkout out of the AR app with a single tap back to web purchase.',
      shippedDelivery:
        'Designed end-to-end iOS and Android Point & Place onboarding, gesture controls, shadow/surface grounding, and non-AR device fallbacks validated via in-store usability testing.',
    },
  },
  {
    id: 'id-mobile',
    eyebrow: 'BRAND UNIFICATION',
    title: 'iD Mobile Brand Evolution',
    summary:
      'Unifying web, app, retail, and social behind one digital-first design language.',
    category: 'Design Systems',
    artwork: 'id-mobile',
    client: 'iD Mobile',
    year: '2021–2022',
    impactLabel: 'Brand unification',
    caseStudyId: 'id-mobile',
    quickLook: {
      headline: 'Unify a challenger telco across every touchpoint',
      roleLine: 'Design Manager · iD Mobile',
      kpis: [
        { value: 'Unified', label: 'Web, App & Retail' },
        { value: '78+', label: 'Custom System Icons' },
        { value: 'AA', label: 'Digital-First Contrast' },
      ],
      businessProblem:
        'After launching quickly in 2015, iD Mobile drifted across web, app, marketing, and in-store displays — undermining trust as a challenger competing against EE, O2, and Three.',
      keyTradeOff:
        'Worked within fixed core brand assets rather than pursuing a full rebrand, restructuring print-era guidelines around accessible digital hierarchy and modular templates.',
      shippedDelivery:
        'Delivered the evolved wordmark grid, custom iconography, digital brand guidelines, and unified web, app, and social templates across every customer touchpoint.',
    },
  },
  {
    id: 'app-redesign',
    eyebrow: '5+ → 2 TAPS',
    title: 'Less Taps, More Wow',
    summary:
      'Streamlining the Compare the Market mobile app through data-backed redesign.',
    category: 'CRO & E-com',
    artwork: 'app-redesign',
    client: 'Compare the Market',
    year: '2021–2023',
    impactLabel: '5+ taps → 2 taps',
    caseStudyId: 'app-redesign',
    quickLook: {
      headline: 'Turn hidden rewards into a 2-tap mobile habit',
      roleLine: 'Lead Product Designer · Compare the Market',
      kpis: [
        { value: '5+→2', label: 'Taps to Get Code' },
        { value: '3 rds', label: 'UserZoom Testing' },
        { value: '15', label: 'Workshop Leads' },
      ],
      businessProblem:
        'App store reviews flagged one dominant frustration: customers could not find their discount codes behind a tiny corner icon, hurting ratings, support volume, and mobile revenue.',
      keyTradeOff:
        'Tested quick-action shortcut grids on the homepage and cut them when users suffered decision paralysis — committing to one clear CTA per reward instead.',
      shippedDelivery:
        'Redesigned the navigation around dedicated Compare and Rewards tabs with a sticky contextual CTA, validated across three rounds of UserZoom testing on iOS and Android.',
    },
  },
  {
    id: 'beyond-checkout',
    eyebrow: 'RETENTION & LTV',
    title: 'Beyond Checkout',
    summary:
      'Transforming Currys post-purchase account and loyalty UX into a retention engine.',
    category: 'CRO & E-com',
    artwork: 'beyond-checkout',
    client: 'Currys',
    year: '2019–2021',
    impactLabel: 'Retention & LTV',
    caseStudyId: 'beyond-checkout',
    quickLook: {
      headline: 'Turn “My Account” into a retention engine',
      roleLine: 'Product Designer · Currys',
      kpis: [
        { value: 'Higher', label: 'Repeat Purchases' },
        { value: 'Lower', label: 'Status Support Calls' },
        { value: 'Active', label: 'Loyalty Engagement' },
      ],
      businessProblem:
        'The My Account section felt like a static graveyard — order history nobody revisited and a loyalty programme buried three clicks deep, leaving post-purchase retention weak.',
      keyTradeOff:
        'Replaced passive archive links with a dynamic dashboard surfacing perks, tracking, warranties, and returns — shifting focus away from purely acquisition-heavy templates.',
      shippedDelivery:
        'Redesigned the responsive account hub, guided returns & exchanges, Currys Perks visibility, and proactive order/care prompts backed by usability testing and wireframes.',
    },
  },
];

export const EXPERIENCE_HIGHLIGHTS: ExperienceHighlight[] = [
  {
    period: '2022–2023',
    role: 'Senior Product Designer',
    company: 'Compare the Market',
    description:
      'Built the Suricata design system for 15+ teams and simplified insurance comparison & checkout flows.',
    badge: '68% engagement lift',
    artwork: 'cro-ab',
    caseStudyId: 'suricata',
  },
  {
    period: '2021–2022',
    role: 'UI/UX Design Manager',
    company: 'iD Mobile',
    description:
      'Led 3 designers across 4 product teams serving 500K+ B2C users and embedded WCAG 2.1 AA accessibility.',
    badge: 'NPS 62 → 84',
    artwork: 'nucleus-system',
    caseStudyId: 'id-mobile',
  },
  {
    period: '2016–2021',
    role: 'UI/UX Designer',
    company: 'Currys / Carphone',
    description:
      'Designed the ML personalisation engine, AR Point & Place camera UX, and checkout across 7,000+ products.',
    badge: '3× ML conversion lift',
    artwork: 'currys-ar',
    caseStudyId: 'ai-personalisation',
  },
];

export const TRUSTED_BRANDS = [
  'Vodafone',
  'Samsung',
  'Compare the Market',
  'iD Mobile',
  'Currys',
];

export const ABOUT_KPIS = [
  {
    eyebrow: 'TENURE',
    dotColor: '#48f08b',
    value: '15+ Years',
    description:
      'Designing e-commerce, fintech, telecom, and enterprise design systems from discovery to launch.',
  },
  {
    eyebrow: 'COMMERCIAL IMPACT',
    dotColor: '#fcc934',
    value: '3× Lift',
    description:
      'Proven add-to-basket and checkout conversion uplift across high-traffic digital retail journeys.',
  },
  {
    eyebrow: 'SCALE',
    dotColor: '#ffbdf9',
    value: '20+ Teams',
    description:
      'Design systems, token governance, and unified UX strategy adopted across multi-squad organisations.',
  },
];

export const ABOUT_PRINCIPLES = [
  {
    label: '01 · SYSTEMS',
    icon: 'layers' as const,
    title: 'Design Systems That Scale',
    description:
      'Tokenised, versioned component libraries adopted across 15+ teams for UI consistency and engineering velocity.',
  },
  {
    label: '02 · EVIDENCE',
    icon: 'chart' as const,
    title: 'Outcomes Over Outputs',
    description:
      'Combining quantitative signals (A/B tests, funnel analytics) with qualitative research — driving a 68% engagement uplift at Compare the Market.',
  },
  {
    label: '03 · CLARITY',
    icon: 'grid' as const,
    title: 'Simplification In Complex Domains',
    description:
      'Turning financial comparison, mobile billing, and ML recommendations into calm journeys that reduce cognitive load.',
  },
  {
    label: '04 · COLLABORATION',
    icon: 'users' as const,
    title: 'Cross-functional From Day One',
    description:
      'Partnering with product, engineering, and data teams before mockups — including AI and ML personalisation initiatives.',
  },
];

export const ABOUT_TIMELINE: AboutTimelineEntry[] = [
  {
    period: '2024 – PRESENT',
    role: 'Product Designer',
    organization: 'Independent · London, UK',
    description:
      'Partnering with fintech, AI, and e-commerce product teams on end-to-end UX strategy, design system architecture, and conversion optimisation from discovery through shipped code.',
    links: [],
  },
  {
    period: 'MAR 2022 – NOV 2023',
    role: 'Senior Product Designer',
    organization: 'Compare the Market',
    description:
      'Led the Suricata Design System across 15+ product squads, cutting design-to-dev turnaround by 40%. Redesigned high-intent comparison flows (+68% cover engagement) and streamlined checkout to cut drop-off from 48% to 36%.',
    links: [
      { label: 'Suricata Design System', caseStudyId: 'suricata' },
      { label: 'CRO & A/B Test Case Study', caseStudyId: 'cro-ab' },
    ],
  },
  {
    period: 'MAY 2021 – FEB 2022',
    role: 'UI/UX Design Manager',
    organization: 'iD Mobile',
    description:
      'Managed 3 designers across 4 agile teams serving 500K+ mobile customers. Elevated product NPS from 62 to 84 and embedded WCAG 2.1 AA accessibility standards across 40+ web and app screens.',
    links: [{ label: 'iD Mobile Case Study', caseStudyId: 'id-mobile' }],
  },
  {
    period: 'DEC 2016 – APR 2021',
    role: 'UI/UX Designer',
    organization: 'Currys / Carphone Warehouse',
    description:
      'Designed ML-driven personalisation (3× add-to-basket lift from 8% to 24%), launched AR Point & Place product previews (12% to 16% conversion), and simplified checkout across 7,000+ products (reducing drop-off from 68% to 61%).',
    links: [
      { label: 'ML Personalisation', caseStudyId: 'ai-personalisation' },
      { label: 'AR Point & Place', caseStudyId: 'currys-ar' },
    ],
  },
  {
    period: 'EARLIER CAREER',
    role: 'Digital & Product Design',
    organization: 'Agency & Brand Work',
    description:
      'Crafted clean, intuitive digital experiences balancing visual creativity, usability, and commercial functionality across consumer and enterprise brands.',
    links: [],
  },
];

export const TIME_SLOTS_24H = [
  '09:30',
  '10:30',
  '11:30',
  '14:00',
  '15:30',
  '16:30',
];

export const CASE_STUDIES: Record<string, CaseStudyContent> = {
  suricata: {
    id: 'suricata',
    pillLabel: 'Design systems · Compare the Market',
    title: 'Suricata: one design system that cut design-to-dev time by 40%',
    lead: 'Fifteen product teams, fifteen ways of building the same button. I built the system that unified them and sped delivery from 4 weeks to 2.5.',
    role: 'Senior Product Designer',
    timeline: 'Mar 2022 – Nov 2023',
    team: 'Designers, engineers and 15+ product teams',
    tools: 'Figma, Storybook, design tokens',
    coverCaption: 'Suricata documentation portal — Button: Primary spec & states',
    coverImage: '/assets/aistudio/suricata-docs-overview_5db3bae0.png',
    overviewText:
      'Compare the Market serves millions of users, but its teams built UI in isolation. I designed Suricata, a shared system with automated component handoff, and rolled it out to 15+ teams.',
    overviewMetrics: [
      { value: '40%', label: 'Faster design-to-dev turnaround' },
      { value: '15+', label: 'Product teams on one system' },
      { value: '2.5wk', label: 'Down from 4 weeks per feature' },
    ],
    overviewFootnote:
      'Measured as average team cycle time from design handoff to production release.',
    contextParagraphs: [
      'Compare the Market is a leading UK price comparison platform. Many squads worked in parallel across insurance, energy and finance journeys, each maintaining its own components.',
      'Handoff was manual and inconsistent, so a typical feature took four weeks between design sign-off and release.',
    ],
    contextMetrics: [
      { value: '4 wks', label: 'Design-to-dev' },
      { value: '15+', label: 'Divergent teams' },
      { value: 'Many', label: 'Duplicate components' },
    ],
    auditArtwork: 'cro-ab',
    auditImage: '/assets/aistudio/suricata-live-journeys_c6be2026.png',
    auditCaption: 'Shared form and navigation components across pet, home & travel journeys',
    goals: [
      'Ship features faster with less rework',
      'Give designers and developers one source of truth',
      'Keep the experience consistent across journeys',
    ],
    constraints: [
      'Adoption had to be voluntary, with no big-bang rewrite',
      'Legacy front-end code in live products',
      'Accessibility and brand rules to respect',
    ],
    roleParagraph:
      'I owned the design of the system: components, tokens and documentation. I influenced engineering on the handoff pipeline and worked with product leads and front-end developers across every squad.',
    roleQuote: 'Automated component handoff was my proposal and my build.',
    processIntro: 'Start with the pain, prove value on one team, then scale.',
    processSteps: [
      {
        number: 1,
        title: 'Research',
        description:
          'Audited every squad’s UI and interviewed designers and developers about where handoff slowed them down.',
      },
      {
        number: 2,
        title: 'Define',
        description:
          'Framed success as cycle time, adoption and consistency, then agreed design principles with leads.',
      },
      {
        number: 3,
        title: 'Explore',
        description:
          'Compared token structures and component APIs before choosing a lean core set.',
      },
      {
        number: 4,
        title: 'Test & refine',
        description:
          'Piloted with two squads and refined components from their feedback.',
      },
      {
        number: 5,
        title: 'Ship & measure',
        description:
          'Rolled out team by team and tracked cycle time on every release.',
      },
    ],
    processArtwork: 'token-map',
    processImage: '/assets/aistudio/suricata-four-libraries_7784eb30.png',
    processCaption: 'Four-library Figma architecture: Global DNA feeding Web, iOS & Android',
    decisionsIntro: 'Three choices that shaped the outcome.',
    decisions: [
      {
        title: 'Decision 1: Automate handoff',
        decision: 'Generate component specs and tokens straight from Figma.',
        why: 'Manual redlines were the biggest source of delay.',
        tradeOff: 'Upfront tooling time before teams saw benefit.',
      },
      {
        title: 'Decision 2: Lean core, not a giant library',
        decision: 'Launch with the 20 most-used components.',
        why: 'Audit showed a small set covered most screens.',
        tradeOff: 'Edge cases stayed team-owned for a while.',
      },
      {
        title: 'Decision 3: Voluntary adoption',
        decision: 'Let teams opt in instead of mandating it.',
        why: 'Early wins built trust faster than a directive.',
        tradeOff: 'Slower full coverage across the estate.',
      },
    ],
    solutionIntro:
      'Suricata is a token-driven component library with documentation and an automated pipeline from Figma to code, so developers pull what designers ship.',
    solutionVisuals: [
      {
        artwork: 'nucleus-system',
        caption: 'Component library overview',
      },
      {
        artwork: 'suricata-import',
        caption: 'Automated handoff pipeline',
      },
    ],
    solutionGallery: [
      {
        src: '/assets/aistudio/suricata-figma-variants_9589b951.png',
        alt: 'Figma button variants and auto-layout component matrix',
        caption: 'Figma button variants & auto-layout library',
        wide: true,
      },
      {
        src: '/assets/aistudio/suricata-component-variants_df1d0508.png',
        alt: 'Component variant taxonomy across Type, Size, Style and State',
        caption: 'Variant taxonomy (Type, Size, Style & State)',
        fitClass: 'aspect-[4/3] object-contain p-2',
        bgClass: 'bg-white',
      },
      {
        src: '/assets/aistudio/suricata-import-plugin_c476fbc0.png',
        alt: 'Suricata 2.1 Figma import plugin and starter workspace',
        caption: 'Suricata 2.1 starter plugin & workspace',
        fitClass: 'aspect-[4/3] object-cover object-bottom',
        bgClass: 'bg-[#e6e4de]',
      },
    ],
    resultsIntro:
      'Within the first year, delivery was measurably faster across adopting teams.',
    resultsMetrics: [
      { value: '40%', label: 'Faster delivery' },
      { value: '2.5wk', label: 'Average turnaround' },
      { value: '15+', label: 'Teams onboard' },
    ],
    testimonialQuote:
      '"We stopped arguing about buttons and started shipping."',
    testimonialSource: 'Front-end lead, Compare the Market',
    lessonsIntro:
      'Documentation lagged behind components early on, which slowed some teams.',
    doDifferently: [
      'Write usage guidance alongside every component',
      'Appoint champions in each team from day one',
    ],
    whatsNext: ['Extend tokens to native mobile'],
    prevProject: { id: 'beyond-checkout', title: 'Beyond Checkout' },
    nextProject: { id: 'cro-ab', title: 'Checkout & CRO' },
  },
  'cro-ab': {
    id: 'cro-ab',
    pillLabel: 'CRO Strategy · Compare the Market',
    title: 'Checkout & CRO: lifting cover engagement by 68%',
    lead: 'High-intent insurance visitors hesitated at quote comparison cards. Clear hierarchy and disciplined A/B tests unlocked faster decisions.',
    role: 'Senior Product Designer',
    timeline: 'Jun 2022 – Nov 2023',
    team: 'Product managers, CRO analysts, engineers',
    tools: 'Figma, Optimizely, Amplitude, SQL',
    coverCaption: 'Compare the Market mobile car insurance CTA hierarchy test — dual primary buttons vs primary + outlined secondary',
    coverImage: '/assets/aistudio/Compare_the_Market_CTA_Test_ca372958.png',
    coverClassName: 'h-auto max-h-[540px] object-contain mx-auto bg-white',
    overviewText:
      'By auditing funnel drop-off across car and home insurance journeys, I redesigned the quote summary cards and simplified competing calls to action across web and mobile.',
    overviewMetrics: [
      { value: '+68%', label: 'Cover engagement uplift' },
      { value: '36%', label: 'Checkout drop-off (down from 48%)' },
      { value: '18', label: 'Controlled A/B experiments run' },
    ],
    overviewFootnote:
      'Statistically significant uplift measured at 95%+ confidence over multi-week splits.',
    contextParagraphs: [
      'Dual primary CTAs competed for attention at the exact moment customers needed reassurance on policy excess, provider rating, and total annual cost.',
      'Checkout abandonment stood at 48%, concentrated on mobile viewports where form grouping felt overly dense.',
    ],
    contextMetrics: [
      { value: '48%', label: 'Baseline drop-off' },
      { value: '2', label: 'Competing CTAs' },
      { value: '500k+', label: 'Monthly sessions' },
    ],
    auditArtwork: 'cro-ab',
    auditImage: '/assets/aistudio/ctm-funnel-injection-points_9348f8a9.png',
    auditCaption: 'Six P1 experiments mapped across landing, quote form, and results stages',
    goals: [
      'Clarify primary quote-continuation hierarchy',
      'Reduce hesitation and back-button loops on mobile',
      'Validate every layout change through controlled experiments',
    ],
    constraints: [
      'Strict FCA financial promotion clarity standards',
      'Zero regression allowed on ancillary revenue streams',
      'Shared templates spanning desktop and mobile web',
    ],
    roleParagraph:
      'I partnered directly with product analysts to frame testable hypotheses, designed experiment variants using Suricata components, and reviewed live telemetry weekly.',
    roleQuote: 'Small hierarchy corrections outperformed full visual overhauls.',
    processIntro: 'Measure funnel friction first, then ship focused hypotheses.',
    processSteps: [
      { number: 1, title: 'Funnel audit', description: 'Mapped session drop-off and rage-click zones across quote cards.' },
      { number: 2, title: 'Hypothesis', description: 'Prioritised CTA clarity, trust badges, and price framing.' },
      { number: 3, title: 'Variant design', description: 'Built modular Figma variants compliant with FCA rules.' },
      { number: 4, title: 'A/B testing', description: 'Ran multi-week splits across live desktop and mobile traffic.' },
      { number: 5, title: 'Scale wins', description: 'Rolled winning patterns into Suricata core templates.' },
    ],
    processArtwork: 'token-map',
    processImage: '/assets/aistudio/p1-test-hypotheses_776f5e5a.png',
    processCaption: 'Six P1 A/B test hypotheses prioritised by impact and confidence',
    decisionsIntro: 'Key trade-offs during experimentation.',
    decisions: [
      {
        title: 'Decision 1: Single primary CTA',
        decision: 'Demote secondary account sign-in to a clean text link.',
        why: 'Session recordings showed users pausing between equal-weight buttons.',
        tradeOff: 'Slightly lower immediate account registrations.',
      },
      {
        title: 'Decision 2: Trust signals inline',
        decision: 'Anchor Trustpilot ratings directly underneath the headline quote.',
        why: 'Confidence cues mattered most before leaving to provider sites.',
        tradeOff: 'Slightly tighter vertical rhythm on small screens.',
      },
      {
        title: 'Decision 3: Progressive disclosure',
        decision: 'Collapse rare policy add-ons behind expandable rows.',
        why: 'Kept the main decision scannable without hiding optional detail.',
        tradeOff: 'One extra tap for users seeking niche add-ons.',
      },
    ],
    solutionIntro:
      'A calm, high-contrast comparison card system backed by reusable experiment components.',
    solutionVisuals: [
      { artwork: 'cro-ab', caption: 'Winning T01 hierarchy split test' },
      { artwork: 'nucleus-system', caption: 'Updated typographic hierarchy tokens' },
    ],
    solutionGallery: [
      {
        src: '/assets/aistudio/t01-control-vs-variant_5968db8c.png',
        alt: 'T01 — Control (dual equal CTAs) vs Variant (single primary button and text link)',
        caption: 'T01 — Control (dual equal CTAs) vs Variant (single primary + text link)',
        wide: true,
        fitClass: 'h-auto w-full object-contain',
        bgClass: 'bg-[#f4f4f1]',
      },
      {
        src: '/assets/aistudio/t04-app-banner-suppression_a4f3e36f.png',
        alt: 'T04 — App banner suppression control vs variant (+4–10%)',
        caption: 'T04 — App banner suppression (+4–10%)',
      },
      {
        src: '/assets/aistudio/t05-age-pricing-anchor_dbd0d5ff.png',
        alt: 'T05 — Age-specific pricing anchor control vs variant (+6–12%)',
        caption: 'T05 — Age pricing anchor (+6–12% quote starts)',
      },
      {
        src: '/assets/aistudio/t06-meerkat-rewards_0eb73bcf.png',
        alt: 'T06 — Meerkat Rewards quantified annual value control vs variant (+8–15%)',
        caption: 'T06 — Meerkat Rewards £ value (+8–15% cross-sell)',
      },
      {
        src: '/assets/aistudio/t07-post-quote-cross-sell_e97ecebc.png',
        alt: 'T07 — Post-quote home insurance cross-sell intercept (+20–35%)',
        caption: 'T07 — Post-quote cross-sell (+20–35% from results)',
      },
    ],
    resultsIntro: 'Experiment wins compounded across core insurance funnels.',
    resultsMetrics: [
      { value: '+68%', label: 'Engagement lift' },
      { value: '-12pt', label: 'Checkout drop-off' },
      { value: '18', label: 'Shipped tests' },
    ],
    testimonialQuote: '"The clearest measurable lift we saw all year."',
    testimonialSource: 'Product Lead, Insurance Journeys',
    lessonsIntro: 'Documenting inconclusive tests saved just as much time as winners.',
    doDifferently: ['Build an internal test archive searchable by component'],
    whatsNext: ['Extend winning hierarchy across energy and broadband funnels'],
    prevProject: { id: 'suricata', title: 'Suricata Design System' },
    nextProject: { id: 'ai-personalisation', title: 'AI Personalisation' },
  },
  'ai-personalisation': {
    id: 'ai-personalisation',
    pillLabel: 'AI & ML · Currys / Carphone Warehouse',
    title: 'AI Personalisation: 3× add-to-basket conversion lift',
    lead: 'Paired data science ranking models with calm, contextual product recommendations across 7,000+ consumer electronics SKUs.',
    role: 'UI/UX Designer',
    timeline: 'Jan 2019 – Apr 2021',
    team: 'Data scientists, engineers, merchandising leads',
    tools: 'Figma, Python notebooks review, GA360',
    coverCaption: 'Currys PlayStation 5 PDP featuring the ML accessory & game bundle module (light desktop browser)',
    coverImage: '/assets/aistudio/DQAUdgeAPg9oMyQMTsyT34nZLgA_4fc23c15.png',
    coverClassName: 'h-auto object-contain bg-white',
    overviewText:
      'Designed recommendation modules that explained why accessories and upgrades matched each shopper’s basket, lifting add-to-basket conversion from 8% to 24%.',
    overviewMetrics: [
      { value: '3×', label: 'Add-to-basket conversion lift' },
      { value: '24%', label: 'Up from 8% baseline rate' },
      { value: '7k+', label: 'Products covered dynamically' },
    ],
    overviewFootnote:
      'Measured across electronics and computing journeys on desktop and mobile.',
    contextParagraphs: [
      'Generic carousel suggestions felt irrelevant to shoppers buying high-consideration tech products.',
      'Working closely with the ML team, we surfaced compatibility cues and plain-language rationale right beside every recommendation.',
    ],
    contextMetrics: [
      { value: '8%', label: 'Baseline add-rate' },
      { value: '7,000+', label: 'Active SKUs' },
      { value: '2×', label: 'Mobile traffic share' },
    ],
    auditArtwork: 'ai-personalisation',
    auditImage: '/assets/aistudio/0iFtOSKWmQWIRwfFDqgF8MUlLxc_849b5fa9.png',
    auditCaption: 'iOS mobile PDP recommendations — light and dark browser themes',
    goals: [
      'Make ML recommendations feel trustworthy and relevant',
      'Prevent cross-sell clutter from slowing primary checkout',
      'Support cold-start visitors with clear fallback rules',
    ],
    constraints: [
      'Strict page-speed budgets across mobile retail templates',
      'Variable inventory stock across UK stores',
    ],
    roleParagraph:
      'I worked alongside ML engineers before any UI was drawn, shaping ranking triggers, fallback states, and transparent copy.',
    roleQuote: 'Explainable recommendations convert far better than black-box grids.',
    processIntro: 'Align model outputs with shopper intent.',
    processSteps: [
      { number: 1, title: 'Data discovery', description: 'Reviewed bundle affinity and exit patterns with data science.' },
      { number: 2, title: 'Copy & trust', description: 'Replaced vague headings with compatibility reasons.' },
      { number: 3, title: 'Prototype', description: 'Built responsive recommendation rails across PDP and basket.' },
      { number: 4, title: 'Pilot', description: 'Launched across laptops and TVs before wider rollout.' },
      { number: 5, title: 'Iterate', description: 'Tuned frequency caps to protect checkout simplicity.' },
    ],
    processArtwork: 'ai-personalisation',
    processImage: '/assets/aistudio/Ciu1euUFKRT8KbwZ8tzMLcJ8Yk_8ee7bd96.png',
    processCaption: 'Android mobile PDP recommendations — light and dark browser themes',
    decisionsIntro: 'Design choices balancing relevance and speed.',
    decisions: [
      {
        title: 'Decision 1: Limit rail to 3 high-confidence items',
        decision: 'Show fewer, stronger matches instead of endless carousels.',
        why: 'Choice overload suppressed clicks on mobile.',
        tradeOff: 'Long-tail accessories relied more on search.',
      },
      {
        title: 'Decision 2: Surface compatibility explicitly',
        decision: 'Add a quiet 1-line fit explanation under each price.',
        why: 'Shoppers feared buying the wrong cable or adapter.',
        tradeOff: 'Required cleaner product taxonomy metadata.',
      },
      {
        title: 'Decision 3: Graceful fallback rules',
        decision: 'Hide module cleanly when confidence scores fall below threshold.',
        why: 'Bad suggestions erode brand trust faster than empty space.',
        tradeOff: 'Lower total impressions during sparse stock.',
      },
    ],
    solutionIntro: 'Explainable ML modules embedded across PDP and basket flows.',
    solutionVisuals: [
      { artwork: 'ai-personalisation', caption: 'Recommendation rail with compatibility rationale' },
      { artwork: 'token-map', caption: 'Component token states for empty and loading feeds' },
    ],
    solutionGallery: [
      {
        src: '/assets/aistudio/Pn5TgCsxOrnD2SeAcBrI4DkgE6M_ef5c3ba2.png',
        alt: 'Currys PlayStation 5 PDP featuring the ML accessory and game bundle module in a dark desktop browser',
        caption: 'Desktop PDP with ML accessory & game bundle recommendations (dark browser chrome)',
        wide: true,
        fitClass: 'h-auto object-contain',
        bgClass: 'bg-white',
      },
    ],
    resultsIntro: 'Measured across millions of monthly electronics sessions.',
    resultsMetrics: [
      { value: '3×', label: 'Add-to-basket lift' },
      { value: '61%', label: 'Checkout drop-off (down from 68%)' },
      { value: '7k+', label: 'Products supported' },
    ],
    testimonialQuote: '"Pairing UX craft with our ranking model unlocked immediate value."',
    testimonialSource: 'Head of Data Science, Currys',
    lessonsIntro: 'Close pairing with engineers avoided awkward fallback UI later.',
    doDifferently: ['Test explanation copy tone across more price tiers'],
    whatsNext: ['Expand personalisation to post-purchase support'],
    prevProject: { id: 'cro-ab', title: 'Checkout & CRO' },
    nextProject: { id: 'currys-ar', title: 'Currys AR Point & Place' },
  },
  'currys-ar': {
    id: 'currys-ar',
    pillLabel: 'AR Experience · Currys Group',
    title: 'Currys AR Point & Place: bringing retail to life in your room',
    lead: 'Helping shoppers visualise large TVs, appliances, and furniture at true scale — driving a 30%+ add-to-cart increase and reducing dimension-related returns.',
    role: 'UX Designer',
    timeline: 'Jun 2019 – Dec 2020',
    team: 'Currys, Carphone Warehouse, mobiles.co.uk, iD Mobile & partmaster.co.uk',
    tools: 'Figma, ARKit/ARCore prototypes, In-store usability testing',
    coverCaption: 'Point & Place AR — TV placement above a fireplace, catalog, and gesture onboarding',
    coverImage: '/assets/currys-ar/ar-overview-cover.png',
    coverClassName: 'aspect-[4/3] object-cover object-[58%_48%] bg-[#eceae3]',
    overviewText:
      'I designed the complete end-to-end UX for Point & Place — an augmented reality feature letting customers place products in their actual rooms before buying across iOS and Android.',
    overviewMetrics: [
      { value: '30%+', label: 'Add-to-cart increase for AR users' },
      { value: 'Reduced', label: 'Dimension-related return rates' },
      { value: 'Higher', label: 'Average order value (AR users)' },
    ],
    overviewFootnote:
      'Compared Point & Place AR sessions against baseline non-AR online shopping journeys.',
    contextParagraphs: [
      'Customers shopping for large furniture and appliances online faced one core question: “Will this actually fit in my space?” Spec-sheet dimensions alone could not replace showroom confidence.',
      'That uncertainty was costly — warehouse teams handled constant returns of TVs, fridges, and sofas, shoppers abandoned carts, and online conversion lagged behind competitors testing newer retail tech.',
    ],
    contextMetrics: [
      { value: 'High', label: 'Baseline dimension returns' },
      { value: '5 brands', label: 'Currys group reach' },
      { value: 'iOS+AND', label: 'Cross-platform AR' },
    ],
    auditArtwork: 'currys-ar',
    auditImage: '/assets/currys-ar/ar-onboarding-gestures.jpg',
    auditCaption: 'Product page AR trigger leading into simple gesture onboarding before placement',
    goals: [
      'Make AR approachable for non-technical shoppers on first launch',
      'Ground virtual products physically so scale and fit feel trustworthy',
      'Keep the path from room confidence to web purchase short',
    ],
    constraints: [
      'Hardware and 3D asset limits across older iOS and Android devices',
      'Needed fallback experiences for devices without AR capability',
      'Camera permission prompts killed conversion when shown too early',
    ],
    roleParagraph:
      'I led end-to-end UX design across discovery, onboarding flows, gesture controls for placement, rotation and scaling, non-AR fallbacks, and in-store usability testing across iOS and Android.',
    roleQuote:
      '“Nobody cares about ARKit or SLAM algorithms — they care about knowing their new TV will fit above the fireplace.”',
    processIntro: 'Break a complex hardware challenge into a calm, human-first journey.',
    processSteps: [
      {
        number: 1,
        title: 'Journey mapping',
        description:
          'Mapped the full flow from app discovery and PDP entry through to website purchase completion.',
      },
      {
        number: 2,
        title: 'Onboarding design',
        description:
          'Designed progressive disclosure flows that demonstrated AR value before requesting camera access.',
      },
      {
        number: 3,
        title: 'Gesture controls',
        description:
          'Crafted intuitive one- and two-finger controls for placement, rotation, vertical shift, and scaling.',
      },
      {
        number: 4,
        title: 'Fallbacks & realism',
        description:
          'Partnered with engineering on shadows, surface detection cues, and non-AR fallback experiences.',
      },
      {
        number: 5,
        title: 'In-store testing',
        description:
          'Validated permissions, grounding, and checkout handoff with real shoppers before scaling rollout.',
      },
    ],
    processArtwork: 'currys-ar',
    processImage: '/assets/currys-ar/ar-catalog-and-tv-flow.jpg',
    processCaption: 'Browse by room and category into live true-to-scale AR TV placement',
    decisionsIntro: 'Three practical design decisions that made AR feel effortless.',
    decisions: [
      {
        title: 'Decision 1: Minimise friction to first AR experience',
        decision: 'Show the value of AR with preview images first, and ask for camera access only when ready.',
        why: 'In-store usability testing proved upfront camera permission requests killed conversion.',
        tradeOff: 'Added one brief preview step before opening the live camera feed.',
      },
      {
        title: 'Decision 2: Make placement feel physical',
        decision: 'Add subtle shadow effects and clear surface-detection feedback.',
        why: 'Early prototypes felt floaty and artificial, reducing confidence in real-world scale.',
        tradeOff: 'Required tighter collaboration with engineering on 3D rendering budgets.',
      },
      {
        title: 'Decision 3: Keep the purchase path short',
        decision: 'Keep checkout out of the AR app — one tap sends confident shoppers to the website.',
        why: 'Simple beats clever when integrating with an established e-commerce checkout.',
        tradeOff: 'Introduced a brief app-to-web transition at the final buying step.',
      },
    ],
    solutionIntro:
      'One of the UK’s first retail AR experiences rolled out at scale — turning room uncertainty into confident one-tap purchase.',
    solutionVisuals: [
      { artwork: 'currys-ar', caption: 'In-room placement preview' },
      { artwork: 'token-map', caption: 'Overlay contrast and legibility system' },
    ],
    solutionGallery: [
      {
        src: '/assets/currys-ar/ar-speaker-room-preview.jpg',
        alt: 'Currys PC World Point & Place AR preview of a speaker placed on a living room table',
        caption: 'Live in-room AR preview with quiet floating share and basket controls',
        wide: true,
        bgClass: 'bg-[#eceae3]',
      },
    ],
    resultsIntro: 'Established a scalable AR foundation and positioned Currys as a UK retail innovation leader.',
    resultsMetrics: [
      { value: '30%+', label: 'Add-to-cart increase' },
      { value: 'Reduced', label: 'Dimension-related returns' },
      { value: 'Higher', label: 'Average order value' },
    ],
    testimonialQuote: '“The best AR is AR you forget you’re using.”',
    testimonialSource: 'Key takeaway · Currys AR Point & Place',
    lessonsIntro:
      'Emerging technology projects succeed when you focus on the human problem rather than showcasing the underlying tech.',
    doDifferently: [
      'Lead stakeholder demos with in-store shopper clips rather than technical specs',
    ],
    whatsNext: [
      'Extend the Point & Place foundation to additional large-appliance and furniture ranges',
    ],
    prevProject: { id: 'ai-personalisation', title: 'AI Personalisation' },
    nextProject: { id: 'id-mobile', title: 'iD Mobile Accessibility' },
  },
  'id-mobile': {
    id: 'id-mobile',
    pillLabel: 'Brand Evolution & System · iD Mobile',
    title: 'iD Mobile: unifying a challenger brand across web, app & retail',
    lead: 'Bringing discipline to an identity that had drifted across channels — evolving the visual language, digital guidelines, iconography, and templates for every touchpoint.',
    role: 'Design Manager',
    timeline: 'May 2021 – Feb 2022',
    team: 'Design team, marketing, product & engineering squads',
    tools: 'Figma, Digital brand guidelines, Component libraries',
    coverCaption: 'Redesigned iD Mobile app — Bills summary and multi-plan management screens',
    coverImage: '/assets/id-mobile/id-mobile-bills-plans-cover.png',
    coverClassName: 'aspect-[4/3] object-cover object-[50%_46%] bg-[#e6e4de]',
    overviewText:
      'iD Mobile launched rapidly in 2015 as Carphone Warehouse’s challenger network. I led the digital-first evolution of its identity — unifying typography, colour, iconography, and reusable components across app, web, social, and retail.',
    overviewMetrics: [
      { value: 'Unified', label: 'Web, app, retail & social identity' },
      { value: '78+', label: 'Custom green system icons' },
      { value: 'Faster', label: 'Documented design-to-dev handoff' },
    ],
    overviewFootnote:
      'Outcomes were primarily qualitative; standalone conversion lift was not isolated to brand unification.',
    contextParagraphs: [
      'Competing against established networks like EE, O2, and Three, iD Mobile’s rushed initial branding had accumulated inconsistencies over time.',
      'The website looked one way, the app felt different, marketing campaigns drifted off-brand, and in-store displays did not match digital — quietly eroding customer trust.',
    ],
    contextMetrics: [
      { value: '2015', label: 'Rushed initial launch' },
      { value: '4+', label: 'Fragmented channels' },
      { value: 'Print', label: 'Legacy guideline focus' },
    ],
    auditArtwork: 'id-mobile',
    auditImage: '/assets/id-mobile/id-mobile-logo-grid.png',
    auditCaption: 'Wordmark & mark construction grid — comparing legacy geometry (pink) with the refined version (green)',
    goals: [
      'Unify brand expression from social campaigns to checkout and billing',
      'Shift print-era guidelines to accessible, mobile-first digital rules',
      'Build modular templates that adapt across marketing and product',
    ],
    constraints: [
      'Core brand elements — wordmark and value positioning — remained fixed',
      'Needed to align multiple squads and legacy marketing templates',
      'Evolution rather than a disruptive full rebrand',
    ],
    roleParagraph:
      'I audited brand applications across web, app, retail, and marketing, defined the evolved visual identity system (type, colour, imagery, iconography), wrote digital guidelines, and partnered with marketing and engineering on rollout.',
    roleQuote:
      '“Brand evolution is harder than brand creation — you’re negotiating with history across every team.”',
    processIntro: 'Audit where the identity drifted, rebuild around digital needs, then document for scale.',
    processSteps: [
      {
        number: 1,
        title: 'Brand audit',
        description:
          'Catalogued inconsistencies across web journeys, native app screens, social posts, and retail displays.',
      },
      {
        number: 2,
        title: 'Identity refinement',
        description:
          'Tightened the wordmark geometry, signature green palette, imagery style, and mobile-first type scale.',
      },
      {
        number: 3,
        title: 'Iconography & tokens',
        description:
          'Crafted a cohesive library of 78+ line icons and contrast-checked digital colour definitions.',
      },
      {
        number: 4,
        title: 'Templates & components',
        description:
          'Designed reusable templates spanning onboarding, billing, Data Rollover, roaming, and social.',
      },
      {
        number: 5,
        title: 'Cross-team rollout',
        description:
          'Published clear digital brand guidelines and aligned marketing and product teams on adoption.',
      },
    ],
    processArtwork: 'id-mobile',
    processImage: '/assets/id-mobile/id-mobile-iconography.png',
    processCaption: 'Custom 78+ icon library built for telecom plans, 5G, roaming, eSIM & support',
    decisionsIntro: 'Three decisions that turned drift into a scalable digital system.',
    decisions: [
      {
        title: 'Decision 1: Embrace the constraints',
        decision: 'Work within fixed brand equity — wordmark, signature green, and value-led voice.',
        why: 'Refining what customers already recognised built credibility faster than starting over.',
        tradeOff: 'Less creative blank-canvas freedom than a ground-up rebrand.',
      },
      {
        title: 'Decision 2: Digital-first hierarchy',
        decision: 'Restructure print-centric guidelines around accessible contrast, mobile type scales, and components.',
        why: 'Most customer interactions now happened on phones across app and mobile web.',
        tradeOff: 'Required updating legacy desktop and marketing templates in phases.',
      },
      {
        title: 'Decision 3: Scalable flexibility',
        decision: 'Create modular templates so every channel shares one identity without feeling rigid.',
        why: 'A campaign banner and an in-app bill screen should belong to the same brand without looking identical.',
        tradeOff: 'Added clear governance rules so teams knew what to adapt vs lock.',
      },
    ],
    solutionIntro:
      'One cohesive identity spanning app onboarding, billing controls, data dashboards, web landing pages, roaming tools, and social campaigns.',
    solutionVisuals: [
      { artwork: 'id-mobile', caption: 'Logo evolution grid and digital identity rules' },
      { artwork: 'nucleus-system', caption: 'Accessible component library specifications' },
    ],
    solutionGallery: [
      {
        src: '/assets/id-mobile/id-mobile-web-rollover.png',
        alt: 'iD Mobile Data Rollover web landing page with bold green hero and feature cards',
        caption: 'Web hero & Data Rollover template',
        bgClass: 'bg-[#eae8e1]',
      },
      {
        src: '/assets/id-mobile/id-mobile-web-roaming.png',
        alt: 'iD Mobile homepage features and international roaming checker web page',
        caption: 'Homepage features & roaming checker',
        bgClass: 'bg-[#eae8e1]',
      },
      {
        src: '/assets/id-mobile/id-mobile-biometrics-data.png',
        alt: 'iD Mobile app biometric sign-in prompt and Data remaining dashboard',
        caption: 'Biometrics & live data dashboard',
        bgClass: 'bg-[#f4f3ee]',
      },
      {
        src: '/assets/id-mobile/id-mobile-bill-cap-upgrade.png',
        alt: 'iD Mobile app bill capping slider and Pixel 8 Pro upgrade card',
        caption: 'Bill capping & upgrade offers',
        bgClass: 'bg-[#f4f3ee]',
      },
      {
        src: '/assets/id-mobile/id-mobile-onboarding-flow.png',
        alt: 'iD Mobile four-screen onboarding flow from passcode to password, notifications, and success',
        caption: 'Onboarding, security & notifications flow',
        bgClass: 'bg-[#eae8e1]',
      },
      {
        src: '/assets/id-mobile/id-mobile-social-campaigns.png',
        alt: 'Unified iD Mobile Facebook and Instagram social campaign layouts',
        caption: 'Social templates across Facebook & Instagram',
        bgClass: 'bg-[#eae8e1]',
      },
    ],
    resultsIntro: 'Qualitatively unified the brand across teams and reduced ongoing design debt.',
    resultsMetrics: [
      { value: 'Unified', label: 'Web, app & retail expression' },
      { value: 'Lower', label: 'Design debt & inconsistency' },
      { value: 'Documented', label: 'Standards for faster handoff' },
    ],
    testimonialQuote:
      '“Success in brand evolution requires diplomacy as much as design skill.”',
    testimonialSource: 'Key takeaway · iD Mobile Brand Evolution',
    lessonsIntro:
      'Unifying existing touchpoints across multiple teams took steady collaboration and clear documentation.',
    doDifferently: [
      'Run hands-on template workshops with marketing earlier during rollout',
    ],
    whatsNext: [
      'Continue extending digital guidelines to retail displays and campaign tooling',
    ],
    prevProject: { id: 'currys-ar', title: 'Currys AR Point & Place' },
    nextProject: { id: 'app-redesign', title: 'Less Taps, More Wow' },
  },
  'app-redesign': {
    id: 'app-redesign',
    pillLabel: 'Mobile App Redesign · Compare the Market',
    title: 'Less Taps, More Wow: cutting discount code journeys from 5+ taps to 2',
    lead: 'Streamlining the Compare the Market iOS and Android app through review mining, stakeholder alignment, and three rounds of UserZoom testing.',
    role: 'Lead Product Designer',
    timeline: '2021 – 2023',
    team: '15 workshop stakeholders, product, research & mobile engineers',
    tools: 'Figma, Axure, data.ai, UserZoom',
    coverCaption: 'Before vs After — cinema showtimes with a sticky “Get 2 for 1 code” button',
    coverImage: '/assets/app-redesign/cinema-before-after.png',
    overviewText:
      'Lockdowns exposed deep usability flaws in an entertainment and rewards app originally designed around cinema trips and dining out. By turning a year of app store reviews into evidence-backed priorities, I cut code discovery from 5+ taps to 2 max across iOS and Android.',
    overviewMetrics: [
      { value: '5+ → 2', label: 'Taps to generate a discount code' },
      { value: '12 mo', label: 'App & Play Store reviews analysed' },
      { value: '3 rds', label: 'UserZoom validation (8–12 users each)' },
    ],
    overviewFootnote:
      'Measured across core Meerkat Movies and Meerkat Meals redemption journeys on iOS and Android.',
    contextParagraphs: [
      'The #1 complaint across both app stores was simple: “I can’t find my discount codes.” The golden ticket icon tucked into the top-right corner was virtually invisible, pushing up support calls while ratings and mobile revenue slipped.',
      'Beyond hidden rewards, customers were confused by the jarring handoff from app to web during insurance comparisons, and the home screen had accumulated rarely used, look-alike cards.',
    ],
    contextMetrics: [
      { value: '5+ taps', label: 'Baseline code journey' },
      { value: '#1', label: 'Review complaint theme' },
      { value: 'Low', label: 'Feature discovery rate' },
    ],
    auditArtwork: 'app-redesign',
    auditImage: '/assets/app-redesign/app-store-review-analysis.png',
    auditCaption: '12 months of Android & iOS review data analysed via data.ai',
    goals: [
      'Make discount codes effortless to find in 2 taps or fewer',
      'Separate core Compare and Rewards journeys into clear tabs',
      'Align a risk-averse organisation around tested evidence',
    ],
    constraints: [
      'Risk-averse culture resistant to sweeping navigation changes',
      'Existing app-to-web handoff limits for insurance comparison',
      'Had to scale modularly for new partner perks like Caffè Nero',
    ],
    roleParagraph:
      'I led user research analysis using data.ai, facilitated a two-day remote workshop with 15 stakeholders, redesigned the information architecture, built high-fidelity Figma and Axure prototypes, and ran three rounds of UserZoom testing.',
    roleQuote: 'When every button competes for attention, users pick the first one that looks vaguely right.',
    processIntro: 'Ground the debate in real user feedback, then test every assumption before building.',
    processSteps: [
      {
        number: 1,
        title: 'Review mining',
        description:
          'Categorised 12 months of App Store and Play Store reviews using data.ai to quantify the top sources of negativity.',
      },
      {
        number: 2,
        title: 'Stakeholder workshop',
        description:
          'Facilitated a 2-day remote workshop with 15 participants to align on the three highest-impact problems.',
      },
      {
        number: 3,
        title: 'Flow mapping',
        description:
          'Mapped the full end-to-end app navigation to expose dead ends and buried reward code bottlenecks.',
      },
      {
        number: 4,
        title: 'Prototype & test',
        description:
          'Built high-fidelity Axure and Figma prototypes and ran 3 rounds of UserZoom testing with 8–12 users per round.',
      },
      {
        number: 5,
        title: 'Ship modularly',
        description:
          'Delivered light and dark mode component patterns that made launching new rewards like Caffè Nero fast.',
      },
    ],
    processArtwork: 'app-redesign',
    processImage: '/assets/app-redesign/workshop-output.png',
    processCaption: 'Workshop synthesis locking in the three core usability problems',
    decisionsIntro: 'Three design decisions guided by UserZoom evidence.',
    decisions: [
      {
        title: 'Decision 1: One Button Philosophy',
        decision: 'Drop multi-shortcut homepage grids in favour of a single, clear CTA per reward type.',
        why: 'Early testing showed quick-action grids triggered decision paralysis — users clicked whichever label looked closest.',
        tradeOff: 'Fewer direct jumps from the home screen, traded for much higher accuracy and confidence.',
      },
      {
        title: 'Decision 2: Contextual help beats buried icons',
        decision: 'Place a sticky “Get 2 for 1 code” button directly on cinema showtimes pages.',
        why: 'Customers looked for the code where they made the booking decision, not in a tiny corner icon.',
        tradeOff: 'Required a persistent bottom control above the tab bar on scrolling movie lists.',
      },
      {
        title: 'Decision 3: Remove, Reorganise, Refine',
        decision: 'Split Compare and Rewards into dedicated bottom-nav tabs with a decluttered home screen.',
        why: 'Separating frequent perks from comparison products made both journeys easier to scan.',
        tradeOff: 'Required winning buy-in from cautious stakeholders using side-by-side UserZoom recordings.',
      },
    ],
    solutionIntro:
      'A calmer, modular iOS and Android experience in light and dark modes — uniting Compare, Rewards, and Account around clear navigation and instant code access.',
    solutionVisuals: [
      { artwork: 'app-redesign', caption: 'Before & after cinema showtimes flow' },
      { artwork: 'token-map', caption: 'Modular reward cards for new partnerships' },
    ],
    solutionGallery: [
      {
        src: '/assets/app-redesign/ios-redesign-screens.png',
        alt: 'Redesigned iOS screens showing Home with Caffè Nero, Compare, Rewards, and Account tabs',
        caption: 'Final iOS experience — Home, Compare, Rewards & Account',
        wide: true,
      },
      {
        src: '/assets/app-redesign/compare-tab-redesign.png',
        alt: 'New dedicated Compare tab compared against the cluttered old home screen',
        caption: 'Dedicated Compare tab vs old home screen',
        bgClass: 'bg-[#eceae3]',
      },
      {
        src: '/assets/app-redesign/user-flow-mapping.png',
        alt: 'End-to-end app user flow diagram across rewards, dining, cinema, and comparison',
        caption: 'End-to-end user flow & navigation mapping',
        bgClass: 'bg-[#eceae3]',
      },
      {
        src: '/assets/app-redesign/android-light-mode.png',
        alt: 'Android Light Mode redesign across Home, Compare, Rewards, and Account',
        caption: 'Android Light Mode — modular reward cards',
        bgClass: 'bg-[#eceae3]',
      },
      {
        src: '/assets/app-redesign/android-dark-mode.png',
        alt: 'Android Dark Mode redesign matching Light Mode across all core tabs',
        caption: 'Android Dark Mode — unified token parity',
        bgClass: 'bg-[#eceae3]',
      },
    ],
    resultsIntro: 'Measured improvements across redemption speed, discovery, and team agility.',
    resultsMetrics: [
      { value: '2 max', label: 'Taps to code (down from 5+)' },
      { value: 'High', label: 'Feature discovery (up from low)' },
      { value: 'Reduced', label: 'Usability support calls' },
    ],
    testimonialQuote:
      '“Test assumptions early and often — simplicity consistently beats comprehensiveness.”',
    testimonialSource: 'Key takeaway · Compare the Market App Redesign',
    lessonsIntro:
      'Evidence-based persuasion turned sceptical stakeholders into advocates far faster than opinion-led presentations.',
    doDifferently: [
      'Bring UserZoom clips into stakeholder alignment meetings even earlier',
      'Simplify homepage shortcuts on day one rather than testing dense grids',
    ],
    whatsNext: [
      'Reuse the modular Rewards tab architecture for new partners such as Caffè Nero',
    ],
    prevProject: { id: 'id-mobile', title: 'iD Mobile Accessibility' },
    nextProject: { id: 'beyond-checkout', title: 'Beyond Checkout' },
  },
  'beyond-checkout': {
    id: 'beyond-checkout',
    pillLabel: 'Post-Purchase & Retention · Currys',
    title: 'Beyond Checkout: turning “My Account” into a retention engine',
    lead: 'Redesigning the Currys post-purchase account dashboard, loyalty programme visibility, and self-service returns to drive repeat purchases and lifetime value.',
    role: 'Product Designer',
    timeline: '2019 – 2021',
    team: 'Product, engineering, UX research & customer care',
    tools: 'Figma, Wireframing, Usability Testing',
    coverCaption: 'Currys Perks Cinema Pass — surfacing member rewards beyond the checkout',
    coverImage: '/assets/beyond-checkout/perks-laptop-cover.png',
    coverClassName: 'aspect-[4/3] object-cover object-[50%_58%] bg-[#e6e4de]',
    overviewText:
      'Most e-commerce design stops at the Buy Now button. I led the redesign of Currys’ My Account area to turn passive order storage into an active hub for tracking, loyalty perks, care reminders, and effortless returns.',
    overviewMetrics: [
      { value: 'Higher', label: 'Repeat purchase rate & LTV' },
      { value: 'Lifted', label: 'Currys Perks engagement' },
      { value: 'Reduced', label: 'Order-status support contacts' },
    ],
    overviewFootnote:
      'Specific commercial figures remain confidential; directional gains were validated post-launch.',
    contextParagraphs: [
      'The legacy “My Account” experience was a graveyard — static order history nobody revisited, settings nobody touched, and a loyalty programme buried three clicks deep.',
      'Customers completed their purchase and disappeared, leaving repeat purchase rates weak and driving avoidable contact-centre calls for basic order status and returns questions.',
    ],
    contextMetrics: [
      { value: '3 clicks', label: 'Loyalty programme depth' },
      { value: 'Static', label: 'Legacy account dashboard' },
      { value: 'High', label: 'Order status enquiries' },
    ],
    auditArtwork: 'beyond-checkout',
    auditImage: '/assets/beyond-checkout/usability-findings.png',
    auditCaption: 'Usability testing observations covering IA, order tracking, bundles & pricing clarity',
    goals: [
      'Transform static order history into an actionable post-purchase dashboard',
      'Make loyalty benefits and earning opportunities visible throughout the journey',
      'Reduce avoidable support contacts with clear tracking and self-service returns',
    ],
    constraints: [
      'Complex order states spanning home delivery, store collection & bundles',
      'Legacy account architecture requiring careful phased rollout',
      'Had to serve desktop and mobile shoppers consistently',
    ],
    roleParagraph:
      'I owned user research synthesis, lifecycle mapping, information architecture wireframes, the redesigned responsive account dashboard, loyalty programme UX, and proactive post-purchase touchpoints.',
    roleQuote:
      '“Retaining a customer costs far less than acquiring a new one — there is huge opportunity in the ‘boring’ parts of the journey.”',
    processIntro: 'Uncover real post-purchase confusion, map every order state, then simplify.',
    processSteps: [
      {
        number: 1,
        title: 'User research',
        description:
          'Audited post-purchase pain points across live orders, reserve-and-collect tracking, and returns.',
      },
      {
        number: 2,
        title: 'Lifecycle mapping',
        description:
          'Mapped the full journey after checkout to spot loyalty, warranty, and re-engagement opportunities.',
      },
      {
        number: 3,
        title: 'IA & wireframes',
        description:
          'Structured clear menus, order summaries, search states, and account management flows across viewports.',
      },
      {
        number: 4,
        title: 'Visual & UI states',
        description:
          'Designed modular cards covering deliveries, collections, bundles, refunds, and Currys Perks.',
      },
      {
        number: 5,
        title: 'Proactive touchpoints',
        description:
          'Added contextual warranty reminders, Care & Repair guidance, and post-purchase tips.',
      },
    ],
    processArtwork: 'beyond-checkout',
    processImage: '/assets/beyond-checkout/account-wireframes.png',
    processCaption: 'Wireframe architecture spanning account menu, orders, search & details management',
    decisionsIntro: 'Three shifts that moved post-purchase from passive to active.',
    decisions: [
      {
        title: 'Decision 1: From passive storage to active dashboard',
        decision: 'Replace static links with dynamic cards for orders, details, Currys Perks, and QR access.',
        why: 'Shoppers needed immediate next actions on arrival rather than hunting through nested menus.',
        tradeOff: 'Higher content density required tight card hierarchy on compact mobile screens.',
      },
      {
        title: 'Decision 2: Loyalty visibility everywhere',
        decision: 'Surface perks prominently in the account hub, header, product pages, and progress states.',
        why: 'Burying rewards three clicks deep kept engagement dismal across repeat buyers.',
        tradeOff: 'Balanced promotional visibility carefully so core order tracking stayed primary.',
      },
      {
        title: 'Decision 3: Proactive service, not reactive support',
        decision: 'Embed clear status timelines, guided returns, and Care & Repair reminders inline.',
        why: 'Answering “Where is my order?” and “How do I return this?” upfront cut support friction.',
        tradeOff: 'Required closer integration with live fulfilment and warranty status rules.',
      },
    ],
    solutionIntro:
      'A calm, responsive post-purchase ecosystem connecting account management, Currys Perks, live order tracking, and guided returns across mobile and desktop.',
    solutionVisuals: [
      { artwork: 'beyond-checkout', caption: 'Redesigned responsive My Account dashboard' },
      { artwork: 'token-map', caption: 'Modular status and self-service patterns' },
    ],
    solutionGallery: [
      {
        src: '/assets/beyond-checkout/ui-state-explorations.png',
        alt: 'High-fidelity explorations across menu variations, order types, tracking bars, and search states',
        caption: 'Account, search & tracking UI variations',
        bgClass: 'bg-white',
      },
      {
        src: '/assets/beyond-checkout/account-dashboard-responsive.png',
        alt: 'Redesigned Currys My Account homepage on mobile portrait and landscape',
        caption: 'My Account dashboard & Currys Perks',
        bgClass: 'bg-[#f2f0ea]',
      },
      {
        src: '/assets/beyond-checkout/returns-self-service.png',
        alt: 'Guided Returns, refunds and exchanges self-service screens',
        caption: 'Guided returns, refunds & exchanges',
        bgClass: 'bg-[#f2f0ea]',
      },
      {
        src: '/assets/beyond-checkout/order-tracking-care.png',
        alt: 'Collect from store order tracking timeline with Care and Repair prompt',
        caption: 'Live tracking & proactive Care prompts',
        bgClass: 'bg-[#f2f0ea]',
      },
    ],
    resultsIntro: 'Measurable momentum across retention, loyalty participation, and customer satisfaction.',
    resultsMetrics: [
      { value: 'Increased', label: 'Repeat purchase rate' },
      { value: 'Higher', label: 'Loyalty engagement & CSAT' },
      { value: 'Reduced', label: 'Order-status support calls' },
    ],
    testimonialQuote:
      '“There is huge untapped opportunity in the ‘boring’ parts of the e-commerce journey.”',
    testimonialSource: 'Key takeaway · Currys Beyond Checkout',
    lessonsIntro:
      'Balancing acquisition craft with post-purchase clarity builds trust long after the first order ships.',
    doDifferently: [
      'Highlight item-level price and Care Plan breakdowns earlier in usability testing',
      'Separate live orders and past order history with clearer headings from day one',
    ],
    whatsNext: [
      'Expand proactive trade-in prompts and personalised post-purchase care recommendations',
    ],
    prevProject: { id: 'app-redesign', title: 'Less Taps, More Wow' },
    nextProject: { id: 'suricata', title: 'Suricata Design System' },
  },
};

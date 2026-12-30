export type PageRoute =
  | 'home'
  | 'about'
  | 'contact'
  | 'case-studies'
  | 'case-study';

export type ProjectFilter = 'All' | 'CRO & E-com' | 'Design Systems' | 'AI & AR';

export type ArtworkKind =
  | 'cro-ab'
  | 'suricata-import'
  | 'ai-personalisation'
  | 'currys-ar'
  | 'id-mobile'
  | 'nucleus-system'
  | 'token-map'
  | 'app-redesign'
  | 'beyond-checkout';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  ctaLabel: string;
  targetRoute: PageRoute;
  targetCaseStudyId?: string;
}

export interface ProjectMetricCard {
  value: string;
  label: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface DecisionCard {
  title: string;
  decision: string;
  why: string;
  tradeOff: string;
}

export interface CaseStudyContent {
  id: string;
  pillLabel: string;
  title: string;
  lead: string;
  role: string;
  timeline: string;
  team: string;
  tools: string;
  coverCaption: string;
  coverImage?: string;
  coverClassName?: string;
  overviewText: string;
  overviewMetrics: ProjectMetricCard[];
  overviewFootnote: string;
  contextParagraphs: string[];
  contextMetrics: ProjectMetricCard[];
  auditArtwork: ArtworkKind;
  auditImage?: string;
  auditCaption: string;
  goals: string[];
  constraints: string[];
  roleParagraph: string;
  roleQuote: string;
  processIntro: string;
  processSteps: ProcessStep[];
  processArtwork: ArtworkKind;
  processImage?: string;
  processCaption: string;
  decisionsIntro: string;
  decisions: DecisionCard[];
  solutionIntro: string;
  solutionVisuals: Array<{ artwork: ArtworkKind; caption: string }>;
  solutionGallery?: Array<{
    src: string;
    alt: string;
    caption: string;
    wide?: boolean;
    fitClass?: string;
    bgClass?: string;
  }>;
  resultsIntro: string;
  resultsMetrics: ProjectMetricCard[];
  testimonialQuote: string;
  testimonialSource: string;
  lessonsIntro: string;
  doDifferently: string[];
  whatsNext: string[];
  prevProject: { id: string; title: string };
  nextProject: { id: string; title: string };
}

export interface QuickLookBrief {
  headline: string;
  roleLine: string;
  kpis: ProjectMetricCard[];
  businessProblem: string;
  keyTradeOff: string;
  shippedDelivery: string;
}

export interface PortfolioProject {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  category: Exclude<ProjectFilter, 'All'>;
  artwork: ArtworkKind;
  client: string;
  year: string;
  impactLabel: string;
  caseStudyId: string;
  quickLook: QuickLookBrief;
}

export interface ExperienceHighlight {
  period: string;
  role: string;
  company: string;
  description: string;
  badge: string;
  artwork: ArtworkKind;
  caseStudyId: string;
}

export interface AboutTimelineEntry {
  period: string;
  role: string;
  organization: string;
  description: string;
  links: Array<{ label: string; caseStudyId: string }>;
}

export interface ContactFormData {
  topic: 'Product Design' | 'Design Systems' | 'CRO Audit' | 'Advisory';
  name: string;
  email: string;
  details: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  details?: string;
}

export interface CalendarCell {
  day: number | null;
  iso: string | null;
  isAvailable: boolean;
}

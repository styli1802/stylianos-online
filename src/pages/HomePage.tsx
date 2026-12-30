import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Download,
  Mail,
  Phone,
} from 'lucide-react';
import { ArcProjectCarousel } from '../components/ArcProjectCarousel';
import { CalScheduler } from '../components/CalScheduler';
import { Footer } from '../components/Footer';
import { LandscapeBackdrop } from '../components/LandscapeBackdrop';
import { QuickLookModal } from '../components/QuickLookModal';
import {
  CONTACT_EMAIL,
  CONTACT_LINKEDIN,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  HERO_SLIDES,
  PORTFOLIO_PROJECTS,
} from '../data/stylianosData';
import type {
  PageRoute,
  PortfolioProject,
  ProjectFilter,
} from '../types/portfolio';
import {
  PROJECT_FILTERS,
  filterPortfolioProjects,
} from '../utils/portfolioLogic';

interface HomePageProps {
  onNavigate: (route: PageRoute, caseStudyId?: string) => void;
}

const FILTER_ACTIVE_CLASSES: Record<ProjectFilter, string> = {
  All: 'bg-[#1a1a1a] text-white',
  'CRO & E-com': 'gl-accent-ink bg-[#fcc934] text-[#1a1a1a]',
  'Design Systems': 'gl-accent-ink bg-[#48f08b] text-[#1a1a1a]',
  'AI & AR': 'gl-accent-ink bg-[#ffbdf9] text-[#1a1a1a]',
};

const assetPathPrefix = '/assets/experience';
const RETAIL_SCRIM = 'linear-gradient(0deg, rgb(7, 3, 12) 0%, rgba(7, 3, 12, 0.88) 22%, rgba(7, 3, 12, 0.26) 44%, rgba(7, 3, 12, 0) 66%, rgba(7, 3, 12, 0.34) 100%)';
const EXPERIENCE_CARDS = [
  {
    company: 'Compare the Market', role: 'Senior Product Designer',
    period: '2022–2023', industry: 'Financial comparison',
    description: 'Led design for financial comparison across app and web, and built the design system.',
    caseStudyId: 'suricata', photo: `${assetPathPrefix}/ae5690fd4211226e.png`,
    logo: `${assetPathPrefix}/f9405ee91c8e7a0e.png`, logoWidth: 115, logoHeight: 33,
    photoClass: 'inset-0 h-full w-full object-cover', surface: '#050b18',
    scrim: 'linear-gradient(0deg, rgb(4, 8, 18) 0%, rgba(4, 8, 18, 0.88) 22%, rgba(4, 8, 18, 0.28) 44%, rgba(4, 8, 18, 0) 66%, rgba(4, 8, 18, 0.34) 100%)',
  },
  {
    company: 'iD Mobile', role: 'UI/UX Design Manager',
    period: '2021–2022', industry: 'MVNO - telecom',
    description: 'Directed the iOS and Android app redesign, including billing and data management.',
    caseStudyId: 'id-mobile', photo: `${assetPathPrefix}/0b8bacf821cc465b.png`,
    logo: `${assetPathPrefix}/61d1dd2a1bc3364e.png`, logoWidth: 107.992, logoHeight: 31,
    photoClass: 'inset-0 h-full w-full object-cover', surface: '#04120e',
    scrim: 'linear-gradient(0deg, rgb(3, 13, 10) 0%, rgba(3, 13, 10, 0.88) 22%, rgba(3, 13, 10, 0.24) 44%, rgba(3, 13, 10, 0) 66%, rgba(3, 13, 10, 0.38) 100%)',
  },
  {
    company: 'Currys / Carphone', role: 'Senior UI/UX Designer',
    period: '2016–2021', industry: 'Retail e-commerce',
    description: 'Owned checkout and post-purchase design, and designed personalised recommendations.',
    caseStudyId: 'ai-personalisation', photo: `${assetPathPrefix}/01bd906bf0d9646b.png`,
    logo: `${assetPathPrefix}/1a304b9a32d56dd4.png`, logoWidth: 109.615, logoHeight: 30,
    photoClass: 'inset-x-0 top-7 h-[calc(100%-28px)] w-full object-cover', surface: '#0d0615', scrim: RETAIL_SCRIM,
  },
  {
    company: 'London Muslim Shopping Festival', role: 'Brand Identity Lead',
    period: 'May–Nov 2016', industry: 'Events & exhibitions',
    description: 'Led the festival’s brand identity across the website, venue and exhibition.',
    photo: `${assetPathPrefix}/0b8f8a09f7037e4a.png`,
    logo: `${assetPathPrefix}/9a6b86cb100f3d1a.png`, logoWidth: 109.615, logoHeight: 30, logoClass: 'mix-blend-luminosity object-cover',
    photoClass: '-left-[4.81%] -top-[3.47%] h-[103.47%] w-[109.62%] object-bottom', surface: '#0d0615', scrim: RETAIL_SCRIM,
  },
  {
    company: 'Webarts', role: 'UI/UX Designer',
    period: '2015', industry: 'Digital agency',
    description: 'Designed user interfaces and experiences in a digital agency setting.',
    photo: `${assetPathPrefix}/c9dd7de55a3a11a2.png`,
    logo: `${assetPathPrefix}/95a1e3458fcfb669.png`, logoWidth: 109.615, logoHeight: 30, logoClass: 'object-contain',
    photoClass: 'left-0 top-[-9.38%] h-[124.21%] w-full', surface: '#0d0615', scrim: RETAIL_SCRIM,
  },
];

const EXPERIENCE_PILL = 'inline-flex items-center gap-1 rounded-full border border-white/18 bg-black/28 px-3.5 py-1.5 text-[11px] leading-[16.5px] tracking-[-0.11px] text-white backdrop-blur-[12px]';

function ExperienceCard({ item, onOpen }: { item: (typeof EXPERIENCE_CARDS)[number]; onOpen: () => void }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <article
      className="relative isolate flex min-h-[520px] min-w-0 flex-col overflow-hidden rounded-[28px] border border-white/12 p-5 font-['Platform:Medium','Plus_Jakarta_Sans',sans-serif] font-medium text-white shadow-[0_24px_60px_-24px_#0000007a] motion-safe:transition-transform motion-safe:hover:-translate-y-1 sm:p-7"
      style={{ backgroundColor: item.surface }}
    >
      {!photoFailed && (
        <img src={item.photo} alt="" loading="lazy" decoding="async" onError={() => setPhotoFailed(true)}
          className={`pointer-events-none absolute max-w-none ${item.photoClass}`} />
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: item.scrim }} />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <span className={EXPERIENCE_PILL}>
            {item.period}
            <span aria-hidden="true" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}>→</span>
          </span>
          <span className={EXPERIENCE_PILL}>{item.industry}</span>
        </div>
        {logoFailed ? (
          <p className="mt-4 text-[15px] leading-[19px]">{item.company}</p>
        ) : (
          <img src={item.logo} alt="" loading="lazy" decoding="async" onError={() => setLogoFailed(true)}
            className={`mt-[16.5px] ${item.logoClass ?? 'object-cover'}`}
            style={{ width: item.logoWidth, height: item.logoHeight }} />
        )}
      </div>
      <div className="relative mt-auto pt-28">
        <p className="text-[15px] leading-[19px] text-white/82">{item.company}</p>
        <h3 className="mt-1 font-[inherit] text-[24px] leading-[29px] font-medium tracking-[-0.7182px] text-white">
          {item.role}
        </h3>
        <p className="mt-[7px] text-base leading-[22px] text-[#ffffffe0]">{item.description}</p>
      </div>
      <button type="button" onClick={onOpen}
        aria-label={`${item.role} at ${item.company}: ${item.caseStudyId ? 'view case study' : 'view experience'}`}
        className="absolute inset-0 cursor-pointer rounded-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset" />
    </article>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [quickLookProject, setQuickLookProject] =
    useState<PortfolioProject | null>(null);

  const slide = HERO_SLIDES[0];
  const visibleProjects = filterPortfolioProjects(
    PORTFOLIO_PROJECTS,
    activeFilter
  );

  const handleWorkExperienceCta = () => {
    document
      .getElementById('experience-impact')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const openCareerTimeline = () => {
    onNavigate('about');
    window.setTimeout(() => {
      document.getElementById('career-timeline')?.scrollIntoView();
    }, 120);
  };

  return (
    <div className="min-h-screen bg-[#f3efea] text-[#1a1a1a]">
      {/* Single Hero Banner over pastel rolling hills */}
      <section className="relative flex min-h-[580px] flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-16 md:min-h-[640px] md:pt-32 md:pb-20">
        <div className="absolute inset-0">
          <LandscapeBackdrop variant="hero" className="h-full w-full" />
        </div>
        <div
          aria-hidden="true"
          className="hero-radial-veil pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(243,239,234,0.84)_0%,rgba(243,239,234,0.44)_54%,transparent_82%)]"
        />

        <div className="relative z-10 mx-auto max-w-[760px] text-center">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5f6368] uppercase">
            {slide.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.4vw,4.3rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#1a1a1a]">
            {slide.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-[#4e4e4e] md:text-lg">
            {slide.subcopy}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleWorkExperienceCta}
              className="min-h-[44px] rounded-full bg-[#1a1a1a] px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#323232] cursor-pointer"
            >
              Work experience
            </button>
            <a
              href="/Stylianos-Savvides-CV.pdf"
              download="Stylianos-Savvides-CV.pdf"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#e8dfd5] bg-white/95 px-6 py-2.5 text-sm font-semibold text-[#1a1a1a] shadow-sm transition-colors hover:bg-[#e8dfd5] cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </section>

      {/* Selected projects curved arc carousel section with Google Labs-inspired floating shapes */}
      <section
        id="selected-projects"
        className="relative scroll-mt-20 overflow-hidden py-16 md:py-24"
      >
        {/* Floating animated geometric shapes matching labs.google category palette */}
        <div
          aria-hidden="true"
          className="labs-shape-a pointer-events-none absolute right-[-56px] top-[98px] h-48 w-48 rounded-[52px] bg-[#48f08b] md:right-[6%] md:top-[52px] md:h-72 md:w-72"
        />
        <div
          aria-hidden="true"
          className="labs-shape-b pointer-events-none absolute left-[-68px] bottom-[96px] h-52 w-52 rounded-full bg-[#5e9bff] md:left-[-24px] md:bottom-[78px] md:h-72 md:w-72"
        />
        <div
          aria-hidden="true"
          className="labs-shape-c pointer-events-none absolute left-[12%] top-[74px] hidden h-28 w-28 rounded-[34px] bg-[#fcc934] md:block"
        />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <h2 className="px-6 text-center font-display text-4xl font-extrabold tracking-[-0.035em] text-[#1a1a1a] md:text-[54px]">
            Selected projects
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="relative z-40 mt-6 flex flex-wrap items-center justify-center gap-2 px-6"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] rounded-full px-6 py-1.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? FILTER_ACTIVE_CLASSES[filter]
                      : 'bg-[#e8dfd5] text-[#323232] hover:bg-[#ddd3c7]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <ArcProjectCarousel
            projects={visibleProjects}
            onOpenCaseStudy={(caseStudyId) =>
              onNavigate('case-study', caseStudyId)
            }
            onQuickLook={setQuickLookProject}
          />
        </div>
      </section>

      {/* About Statement Band */}
      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div
          aria-hidden="true"
          className="labs-shape-d pointer-events-none absolute right-[-55px] top-1/2 -mt-24 h-48 w-48 rounded-[56px] bg-[#ffbdf9] md:right-[2%] md:-mt-32 md:h-64 md:w-64"
        />
        <div
          aria-hidden="true"
          className="labs-shape-a pointer-events-none absolute left-[-44px] top-12 hidden h-32 w-32 rounded-full bg-[#48f08b]/55 md:block"
        />
        <div className="relative z-10 mx-auto max-w-[820px] text-center">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5f6368] uppercase">
            ABOUT STYLIANOS · LONDON, UK
          </p>
          <h2 className="mt-5 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.14] tracking-[-0.03em] text-[#1a1a1a]">
            Crafting seamless digital experiences at the intersection of
            Product, Design, Technology, and Data — from discovery through to
            shipped impact.
          </h2>
        </div>
      </section>

      {/* Work experience & impact band */}
      <section
        id="experience-impact"
        className="relative overflow-hidden py-16 md:py-24"
      >
        {/* Subtle Google Labs-style solar yellow accent shape behind left card */}
        <div
          aria-hidden="true"
          className="labs-shape-c pointer-events-none absolute left-[-48px] bottom-10 hidden h-56 w-56 rounded-[64px] bg-[#fcc934] md:block"
        />
        <div
          aria-hidden="true"
          className="labs-shape-a pointer-events-none absolute right-[-36px] top-20 hidden h-40 w-40 rounded-full bg-[#48f08b]/75 lg:block"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] scroll-mt-20 px-6 md:px-10">
          <div className="text-center">
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.035em] text-[#1a1a1a] md:text-5xl">
              Work experience &amp; impact
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-sm leading-relaxed text-[#5f6368] md:text-base">
              15+ years across e-commerce, fintech, telecom, and AI — delivering
              a 3× conversion lift and supporting 20+ product teams.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={openCareerTimeline}
                className="min-h-[44px] rounded-full bg-[#1a1a1a] px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#323232] cursor-pointer"
              >
                Work experience
              </button>
              <a
                href="/Stylianos-Savvides-CV.pdf"
                download="Stylianos-Savvides-CV.pdf"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#e8dfd5] bg-white px-6 py-2.5 text-sm font-semibold text-[#1a1a1a] shadow-sm transition-colors hover:bg-[#e8dfd5] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          <div className="mt-12 grid gap-6 min-[720px]:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCE_CARDS.map(item => (
              <ExperienceCard key={item.company} item={item}
                onOpen={() => item.caseStudyId ? onNavigate('case-study', item.caseStudyId) : openCareerTimeline()} />
            ))}
          </div>
        </div>
      </section>

      {/* Let's build something simple together + Cal.com Scheduler */}
      <section
        id="booking-section"
        className="relative overflow-hidden px-6 pt-20 pb-16 md:px-10 md:pt-28 md:pb-24"
      >
        {/* Decorative floating shapes matching labs.google palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[6%] top-12 hidden h-32 w-32 rounded-[36px] bg-[#fcc934] lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[6%] top-10 hidden h-28 w-28 bg-[#ff7a45] lg:block"
          style={{
            clipPath:
              'polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[35%] bottom-8 hidden h-32 w-32 rounded-full bg-[#1b4ea1] lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[33%] bottom-6 hidden h-28 w-28 rounded-[28px] bg-[#48f08b] rotate-12 lg:block"
        />

        <div className="relative z-10 mx-auto max-w-[1080px]">
          <div className="text-center">
            <h2 className="mx-auto max-w-[16ch] font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#1a1a1a] md:text-5xl">
              Let&apos;s build something simple together
            </h2>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#e8dfd5] px-5 py-2 text-sm font-medium text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white cursor-pointer"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book a call</span>
              </button>
            </div>
          </div>

          <div className="mt-10">
            <CalScheduler />
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5f6368] uppercase">
              Or get in touch directly
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#e8dfd5] bg-white px-5 py-2 text-sm font-medium text-[#1a1a1a] shadow-xs transition-colors hover:bg-[#1a1a1a] hover:text-white cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#e8dfd5] bg-white px-5 py-2 text-sm font-medium text-[#1a1a1a] shadow-xs transition-colors hover:bg-[#1a1a1a] hover:text-white cursor-pointer tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{CONTACT_PHONE}</span>
              </a>
              <a
                href={CONTACT_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#e8dfd5] bg-white px-5 py-2 text-sm font-medium text-[#1a1a1a] shadow-xs transition-colors hover:bg-[#1a1a1a] hover:text-white cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#1a1a1a] px-5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#323232] cursor-pointer"
              >
                <span>More ways to get in touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} activeRoute="home" />

      <QuickLookModal
        project={quickLookProject}
        onClose={() => setQuickLookProject(null)}
        onOpenFull={(caseStudyId) => onNavigate('case-study', caseStudyId)}
      />
    </div>
  );
}

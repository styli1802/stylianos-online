import { ArrowRight } from 'lucide-react';
import { Footer } from '../components/Footer';
import { LandscapeBackdrop } from '../components/LandscapeBackdrop';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { CASE_STUDIES } from '../data/stylianosData';
import type { PageRoute } from '../types/portfolio';

interface CaseStudyPageProps {
  caseStudyId: string;
  onNavigate: (route: PageRoute, caseStudyId?: string) => void;
}

const CASE_STUDY_BANNER_IMAGES: Record<
  string,
  { src: string; alt: string; positionClass: string; bgClass: string }
> = {
  'cro-ab': {
    src: '/assets/aistudio/Compare_the_Market_CTA_Test_ca372958.png',
    alt: 'Compare the Market mobile car insurance CTA hierarchy test',
    positionClass: 'object-[50%_58%]',
    bgClass: 'bg-[#f4f6fb]',
  },
  suricata: {
    src: '/assets/aistudio/suricata-import-plugin_c476fbc0.png',
    alt: 'Suricata 2.1 Figma import plugin card visual',
    positionClass: 'object-[50%_58%]',
    bgClass: 'bg-[#eae8e1]',
  },
  'ai-personalisation': {
    src: '/assets/aistudio/DQAUdgeAPg9oMyQMTsyT34nZLgA_4fc23c15.png',
    alt: 'Currys PlayStation 5 PDP with ML-driven accessory and game recommendations',
    positionClass: 'object-[50%_55%]',
    bgClass: 'bg-[#f7f6fb]',
  },
  'currys-ar': {
    src: '/assets/currys-ar/ar-speaker-room-preview.jpg',
    alt: 'Currys AR Point & Place speaker preview in a living room',
    positionClass: 'object-[50%_52%]',
    bgClass: 'bg-[#eceae3]',
  },
  'id-mobile': {
    src: '/assets/id-mobile/id-mobile-logo-grid.png',
    alt: 'iD Mobile logo evolution construction grid',
    positionClass: 'object-center',
    bgClass: 'bg-[#eae8e1]',
  },
  'app-redesign': {
    src: '/assets/app-redesign/cinema-before-after.png',
    alt: 'Compare the Market app cinema showtimes before and after redesign',
    positionClass: 'object-[50%_48%]',
    bgClass: 'bg-[#eae8e1]',
  },
  'beyond-checkout': {
    src: '/assets/beyond-checkout/account-dashboard-responsive.png',
    alt: 'Currys redesigned My Account dashboard across mobile portrait and landscape',
    positionClass: 'object-[50%_45%]',
    bgClass: 'bg-[#f2f0ea]',
  },
};

export function CaseStudyPage({ caseStudyId, onNavigate }: CaseStudyPageProps) {
  const study = CASE_STUDIES[caseStudyId] ?? CASE_STUDIES.suricata;
  const banner = CASE_STUDY_BANNER_IMAGES[study.id];

  return (
    <div className="min-h-screen bg-[#f3efea] text-[#1a1a1a]">
      {/* Top hero banner matching each project's card visual */}
      <div className="relative h-32 w-full overflow-hidden md:h-40">
        {banner ? (
          <div
            aria-hidden="true"
            className={`landscape-frame relative h-full w-full overflow-hidden ${banner.bgClass}`}
          >
            <img
              src={banner.src}
              alt={banner.alt}
              decoding="async"
              className={`h-full w-full scale-[1.03] object-cover opacity-85 blur-[1.5px] ${banner.positionClass}`}
            />
            <div className="landscape-scrim pointer-events-none absolute inset-0 bg-[#f3efea]/32" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#f3efea]/50 to-transparent" />
            <div className="landscape-fade-bottom pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#f3efea] via-[#f3efea]/75 to-transparent" />
          </div>
        ) : (
          <LandscapeBackdrop variant="banner" className="h-full w-full" />
        )}
      </div>

      <article className="mx-auto max-w-[780px] px-6 pb-20">
        {/* Title header */}
        <header className="relative z-10 -mt-5 text-center">
          <span className="inline-flex rounded-full border border-[#e8dfd5] bg-white px-4 py-1 text-xs font-medium text-[#5f6368] shadow-xs">
            {study.pillLabel}
          </span>
          <h1 className="mt-5 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#1a1a1a]">
            {study.title}
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-[#4e4e4e] md:text-lg">
            {study.lead}
          </p>

          {/* 2x2 meta grid */}
          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#e8dfd5] pt-8 text-left sm:grid-cols-2">
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.12em] text-[#5f6368] uppercase">
                ROLE
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1a1a1a]">
                {study.role}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.12em] text-[#5f6368] uppercase">
                TIMELINE
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1a1a1a] tabular-nums">
                {study.timeline}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.12em] text-[#5f6368] uppercase">
                TEAM
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1a1a1a]">
                {study.team}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.12em] text-[#5f6368] uppercase">
                TOOLS
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1a1a1a]">
                {study.tools}
              </dd>
            </div>
          </dl>

          {/* Cover image frame */}
          {study.coverImage ? (
            <figure className="artwork-light-surface mt-8 overflow-hidden rounded-[22px] border border-[#e8dfd5] bg-white p-2 sm:p-3">
              <img
                src={study.coverImage}
                alt={study.coverCaption}
                className={`block w-full rounded-[14px] ${
                  study.coverClassName ?? 'h-auto'
                }`}
              />
            </figure>
          ) : (
            <div className="relative mt-8 overflow-hidden rounded-[22px] border border-[#e8dfd5] bg-white aspect-[16/9]">
              <LandscapeBackdrop variant="card" className="h-full w-full" />
              <span className="absolute bottom-4 left-4 rounded-full border border-[#e8dfd5] bg-white/95 px-3.5 py-1 text-[11px] font-medium text-[#1a1a1a] shadow-xs">
                {study.coverCaption}
              </span>
            </div>
          )}
        </header>

        {/* Overview */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1a1a1a] md:text-3xl">
            Overview
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4e4e4e]">
            {study.overviewText}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {study.overviewMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[18px] bg-[#141414] p-6 text-white"
              >
                <p className="font-display text-3xl font-extrabold tracking-tight text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-2 text-xs leading-snug text-zinc-300">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-[#5f6368]">
            {study.overviewFootnote}
          </p>
        </section>

        {/* Context & problem */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1a1a1a] md:text-3xl">
            Context &amp; problem
          </h2>
          <div className="mt-3 space-y-3 text-base leading-relaxed text-[#4e4e4e]">
            {study.contextParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {study.contextMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[18px] border border-[#e8dfd5] bg-[#e8dfd5] p-6 text-center"
              >
                <p className="font-display text-3xl font-extrabold tracking-tight text-[#1a1a1a] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs text-[#5f6368]">{metric.label}</p>
              </div>
            ))}
          </div>

          <figure className="mt-6 overflow-hidden rounded-[20px] border border-[#e8dfd5] bg-white p-3">
            {study.auditImage ? (
              <div className="artwork-light-surface overflow-hidden rounded-[12px] bg-white p-1">
                <img
                  src={study.auditImage}
                  alt={study.auditCaption}
                  className="block h-auto w-full rounded-[10px]"
                />
              </div>
            ) : (
              <div className="aspect-[16/9] overflow-hidden rounded-[12px]">
                <ProjectArtwork kind={study.auditArtwork} />
              </div>
            )}
            <figcaption className="py-3 text-center text-xs text-[#5f6368]">
              {study.auditCaption}
            </figcaption>
          </figure>
        </section>

        {/* Goals & constraints */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1a1a1a] md:text-3xl">
            Goals &amp; constraints
          </h2>
          <p className="mt-2 text-sm text-[#5f6368]">
            What success looked like and what limited us.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-base font-bold text-[#1a1a1a]">
                Goals
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4e4e4e]">
                {study.goals.map((item) => (
                  <li key={item} className="pl-3 border-l border-[#e8dfd5]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-[#1a1a1a]">
                Constraints
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4e4e4e]">
                {study.constraints.map((item) => (
                  <li key={item} className="pl-3 border-l border-[#e8dfd5]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Role & team */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1a1a1a] md:text-3xl">
            Role &amp; team
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4e4e4e]">
            {study.roleParagraph}
          </p>
          <blockquote className="mt-5 border-l-2 border-[#ddd3c7] pl-4 text-sm text-[#5f6368]">
            {study.roleQuote}
          </blockquote>
        </section>

        {/* Process */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1a1a1a] md:text-3xl">
            Process
          </h2>
          <p className="mt-2 text-sm text-[#5f6368]">{study.processIntro}</p>

          <ol className="mt-6 space-y-5">
            {study.processSteps.map((step) => (
              <li key={step.number} className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e8dfd5] font-mono text-xs font-semibold text-[#1a1a1a]">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#1a1a1a]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4e4e4e]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <figure className="mt-8 overflow-hidden rounded-[20px] border border-[#e8dfd5] bg-white p-3">
            {study.processImage ? (
              <div className="artwork-light-surface overflow-hidden rounded-[12px] bg-white p-1">
                <img
                  src={study.processImage}
                  alt={study.processCaption}
                  className="block h-auto w-full rounded-[10px]"
                />
              </div>
            ) : (
              <div className="aspect-[16/9] overflow-hidden rounded-[12px]">
                <ProjectArtwork kind={study.processArtwork} />
              </div>
            )}
            <figcaption className="py-3 text-center text-xs text-[#5f6368]">
              {study.processCaption}
            </figcaption>
          </figure>
        </section>

        {/* Key decisions & trade-offs */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1a1a1a] md:text-3xl">
            Key decisions &amp; trade-offs
          </h2>
          <p className="mt-2 text-sm text-[#5f6368]">{study.decisionsIntro}</p>

          <div className="mt-6 space-y-4">
            {study.decisions.map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] border border-[#e8dfd5] bg-[#e8dfd5] p-6"
              >
                <h3 className="font-display text-lg font-extrabold text-[#1a1a1a]">
                  {item.title}
                </h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div>
                    <dt className="text-[11px] font-medium text-[#5f6368]">
                      Decision
                    </dt>
                    <dd className="text-[#1a1a1a]">{item.decision}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-[#5f6368]">
                      Why
                    </dt>
                    <dd className="text-[#1a1a1a]">{item.why}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-[#5f6368]">
                      Trade-off
                    </dt>
                    <dd className="text-[#1a1a1a]">{item.tradeOff}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* Solution */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1a1a1a] md:text-3xl">
            Solution
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4e4e4e]">
            {study.solutionIntro}
          </p>

          {study.solutionGallery && study.solutionGallery.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {study.solutionGallery.map((item) => (
                <figure
                  key={item.src}
                  className={`overflow-hidden rounded-[20px] border border-[#e8dfd5] bg-white p-2.5 ${
                    item.wide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`artwork-light-surface overflow-hidden rounded-[12px] ${
                      item.bgClass ?? 'bg-white'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className={`block w-full rounded-[12px] ${
                        item.fitClass ?? 'h-auto'
                      }`}
                    />
                  </div>
                  <figcaption className="px-1 pt-2.5 pb-1 text-center text-xs text-[#5f6368]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {study.solutionVisuals.map((visual) => (
                <figure
                  key={visual.caption}
                  className="overflow-hidden rounded-[20px] border border-[#e8dfd5] bg-white p-3"
                >
                  <div className="aspect-[16/9] overflow-hidden rounded-[12px]">
                    <ProjectArtwork kind={visual.artwork} />
                  </div>
                  <figcaption className="py-3 text-center text-xs text-[#5f6368]">
                    {visual.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        {/* Results */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1a1a1a] md:text-3xl">
            Results
          </h2>
          <p className="mt-2 text-sm text-[#5f6368]">{study.resultsIntro}</p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {study.resultsMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[18px] bg-[#141414] p-6 text-white"
              >
                <p className="font-display text-3xl font-extrabold tracking-tight text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-2 text-xs text-zinc-300">{metric.label}</p>
              </div>
            ))}
          </div>

          <blockquote className="mt-8 border-l-4 border-[#48f08b] pl-5">
            <p className="font-display text-xl font-extrabold tracking-tight text-[#1a1a1a] md:text-2xl">
              {study.testimonialQuote}
            </p>
            <footer className="mt-2 text-xs text-[#5f6368]">
              {study.testimonialSource}
            </footer>
          </blockquote>
        </section>

        {/* What didn't land & lessons */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1a1a1a] md:text-3xl">
            What didn&apos;t land &amp; lessons
          </h2>
          <p className="mt-2 text-sm text-[#5f6368]">{study.lessonsIntro}</p>

          <div className="mt-6 space-y-5">
            <div>
              <h3 className="font-display text-base font-bold text-[#1a1a1a]">
                What I&apos;d do differently
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-[#4e4e4e]">
                {study.doDifferently.map((item) => (
                  <li key={item} className="pl-3 border-l border-[#e8dfd5]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-[#1a1a1a]">
                What&apos;s next
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-[#4e4e4e]">
                {study.whatsNext.map((item) => (
                  <li key={item} className="pl-3 border-l border-[#e8dfd5]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Previous / Next cards using labs.google Explore (yellow) & Develop (mint) soft tints */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onNavigate('case-study', study.prevProject.id)}
              className="gl-accent-ink flex flex-col items-start rounded-[20px] bg-[#ffe28d] p-6 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="text-[11px] font-medium text-[#5f5021]">
                Previous
              </span>
              <span className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#1a1a1a]">
                {study.prevProject.title}
              </span>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1a1a1a]">
                <span>View</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('case-study', study.nextProject.id)}
              className="gl-accent-ink flex flex-col items-start rounded-[20px] bg-[#c5f9da] p-6 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="text-[11px] font-medium text-[#1b5232]">
                Next
              </span>
              <span className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#1a1a1a]">
                {study.nextProject.title}
              </span>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1a1a1a]">
                <span>View</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </section>

        {/* Like what you see CTA */}
        <section className="mt-20 text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1a1a1a]">
            Like what you see?
          </h2>
          <p className="mt-2 text-sm text-[#5f6368]">
            Let&apos;s talk about your next product.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="mt-5 min-h-[42px] rounded-full bg-[#1a1a1a] px-7 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#323232] cursor-pointer"
          >
            Book a call
          </button>
        </section>
      </article>

      <Footer onNavigate={onNavigate} activeRoute="case-study" />
    </div>
  );
}

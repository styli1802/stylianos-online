import { useState } from 'react';
import { ArrowRight, Eye } from 'lucide-react';
import { Footer } from '../components/Footer';
import { LandscapeBackdrop } from '../components/LandscapeBackdrop';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { QuickLookModal } from '../components/QuickLookModal';
import { PORTFOLIO_PROJECTS } from '../data/stylianosData';
import type {
  PageRoute,
  PortfolioProject,
  ProjectFilter,
} from '../types/portfolio';
import {
  PROJECT_FILTERS,
  filterPortfolioProjects,
} from '../utils/portfolioLogic';

interface CaseStudiesPageProps {
  onNavigate: (route: PageRoute, caseStudyId?: string) => void;
}

const FILTER_ACTIVE_CLASSES: Record<ProjectFilter, string> = {
  All: 'bg-[#1a1a1a] text-white',
  'CRO & E-com': 'gl-accent-ink bg-[#fcc934] text-[#1a1a1a]',
  'Design Systems': 'gl-accent-ink bg-[#48f08b] text-[#1a1a1a]',
  'AI & AR': 'gl-accent-ink bg-[#ffbdf9] text-[#1a1a1a]',
};

export function CaseStudiesPage({ onNavigate }: CaseStudiesPageProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [quickLookProject, setQuickLookProject] =
    useState<PortfolioProject | null>(null);

  const visibleProjects = filterPortfolioProjects(
    PORTFOLIO_PROJECTS,
    activeFilter
  );

  return (
    <div className="min-h-screen bg-[#f3efea] text-[#1a1a1a]">
      {/* Hero with soft washed living-book backdrop */}
      <section className="relative overflow-hidden px-6 pt-28 pb-12 md:px-10 md:pt-36 md:pb-16">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <LandscapeBackdrop variant="hero" className="h-full w-full" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f3efea]/50 via-[#f3efea]/70 to-[#f3efea]"
        />

        <div className="relative z-10 mx-auto max-w-[1160px]">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5f6368] uppercase">
            SELECTED WORK · {visibleProjects.length}{' '}
            {visibleProjects.length === 1 ? 'CASE STUDY' : 'CASE STUDIES'}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.1rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#1a1a1a]">
            Case studies
          </h1>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#4e4e4e] md:text-lg">
            Deep dives into design systems, conversion experiments, ML
            personalisation, AR previews, and accessible mobile products shipped
            with cross-functional teams.
          </p>

          <div
            role="tablist"
            aria-label="Filter case studies"
            className="mt-8 flex flex-wrap items-center gap-2"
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
                  className={`min-h-[38px] rounded-full px-5 py-1.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? FILTER_ACTIVE_CLASSES[filter]
                      : 'border border-[#e8dfd5] bg-white/90 text-[#323232] hover:bg-[#e8dfd5]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Listings Grid */}
      <section className="mx-auto max-w-[1160px] px-6 pb-20 md:px-10 md:pb-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const isHeroSpan =
              activeFilter === 'All' &&
              visibleProjects.length === 7 &&
              index === 0;
            return (
              <article
                key={project.id}
                className={`flex flex-col justify-between rounded-[24px] border border-[#e8dfd5] bg-white p-5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 ${
                  isHeroSpan
                    ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-stretch lg:gap-8 lg:p-6'
                    : ''
                }`}
              >
                <div
                  className={
                    isHeroSpan
                      ? 'flex flex-1 flex-col gap-5 lg:flex-row lg:items-center lg:gap-8'
                      : 'flex flex-1 flex-col justify-between'
                  }
                >
                  <div className={isHeroSpan ? 'lg:w-[50%] lg:shrink-0' : ''}>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('case-study', project.caseStudyId)
                      }
                      className="artwork-light-surface block aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-[#e8dfd5] cursor-pointer"
                    >
                      <ProjectArtwork kind={project.artwork} />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div
                        className={`flex flex-wrap items-center justify-between gap-2 ${
                          isHeroSpan ? 'mt-0' : 'mt-5'
                        }`}
                      >
                        <span className="text-[10px] font-semibold tracking-[0.1em] text-[#5f6368] uppercase">
                          {project.eyebrow}
                        </span>
                        <span className="font-mono text-[10px] text-[#5f6368] tabular-nums">
                          {project.year}
                        </span>
                      </div>

                      <h2
                        className={`mt-2 font-display font-extrabold tracking-tight text-[#1a1a1a] ${
                          isHeroSpan ? 'text-2xl lg:text-3xl' : 'text-xl'
                        }`}
                      >
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#4e4e4e]">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="rounded-full bg-[#f8f6f2] px-3 py-1 font-medium text-[#1a1a1a]">
                          {project.client}
                        </span>
                        <span className="rounded-full border border-[#e8dfd5] px-3 py-1 font-medium text-[#5f6368]">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#e8dfd5] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('case-study', project.caseStudyId)
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a1a1a] underline-offset-4 hover:underline cursor-pointer"
                      >
                        <span>Read case study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setQuickLookProject(project)}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#e8dfd5] bg-white px-3.5 py-1 text-xs font-medium text-[#1a1a1a] transition-colors hover:bg-[#e8dfd5] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Quick look</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA band */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[26px] bg-[#141414] p-8 text-white sm:flex-row sm:items-center md:p-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] text-zinc-300 uppercase">
              NEXT CHAPTER
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-white md:text-4xl">
              Want to talk through a project?
            </h2>
            <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-zinc-300">
              Happy to walk through deeper process notes, metrics, or upcoming
              product design work on a quick call.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="gl-accent-ink min-h-[44px] shrink-0 rounded-full bg-[#48f08b] px-6 py-2.5 text-sm font-semibold text-[#1a1a1a] transition-colors hover:bg-[#6ef5a4] cursor-pointer whitespace-nowrap"
          >
            Book a discovery call
          </button>
        </div>
      </section>

      <Footer onNavigate={onNavigate} activeRoute="case-studies" />

      <QuickLookModal
        project={quickLookProject}
        onClose={() => setQuickLookProject(null)}
        onOpenFull={(caseStudyId) => onNavigate('case-study', caseStudyId)}
      />
    </div>
  );
}

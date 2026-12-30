import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, Moon, Sun, X } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_LINKEDIN,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  PORTFOLIO_PROJECTS,
} from '../data/stylianosData';
import type { PageRoute, PortfolioProject } from '../types/portfolio';
import { formatLondonClock } from '../utils/portfolioLogic';
import { BrandLogo } from './BrandLogo';
import { ProjectArtwork } from './ProjectArtwork';

interface TopNavProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, caseStudyId?: string) => void;
}

const MENU_PILL_LABELS: Record<string, string> = {
  'cro-ab': 'CRO & A/B Testing',
  suricata: 'Suricata System',
  'ai-personalisation': 'AI Personalisation',
  'currys-ar': 'Currys AR',
  'id-mobile': 'iD Mobile',
  'app-redesign': 'App Redesign',
  'beyond-checkout': 'Beyond Checkout',
};

const PRIMARY_ITEMS: Array<{ label: string; route: PageRoute }> = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'about' },
  { label: 'Case Studies', route: 'case-studies' },
  { label: 'Contact', route: 'contact' },
];

type HighlightCard =
  | {
      id: string;
      eyebrow: string;
      title: string;
      kind: 'project';
      project: PortfolioProject;
    }
  | {
      id: string;
      eyebrow: string;
      title: string;
      subtitle: string;
      kind: 'contact';
    };

const HIGHLIGHT_CARDS: HighlightCard[] = [
  {
    id: 'hl-suricata',
    eyebrow: 'Featured case study',
    title: 'Suricata 2.1 — 40% faster delivery across 15+ teams',
    kind: 'project',
    project: PORTFOLIO_PROJECTS[1],
  },
  {
    id: 'hl-cro',
    eyebrow: 'Compare the Market',
    title: '+68% cover engagement lift via progressive disclosure',
    kind: 'project',
    project: PORTFOLIO_PROJECTS[0],
  },
  {
    id: 'hl-ar',
    eyebrow: 'Currys / Carphone',
    title: '+30% add-to-cart with mobile AR Point & Place',
    kind: 'project',
    project: PORTFOLIO_PROJECTS[3],
  },
  {
    id: 'hl-contact',
    eyebrow: 'Open for Q1 2027',
    title: 'Available for product design, systems & CRO advisory',
    subtitle: `${CONTACT_EMAIL} · ${CONTACT_PHONE}`,
    kind: 'contact',
  },
];

export function TopNav({ activeRoute, onNavigate }: TopNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return window.localStorage.getItem('stylianos-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [hoveredProjectId, setHoveredProjectId] = useState<string>('suricata');
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const [clockLabel, setClockLabel] = useState(() =>
    formatLondonClock(new Date())
  );

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
    try {
      window.localStorage.setItem('stylianos-theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClockLabel(formatLondonClock(new Date()));
    }, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const go = (route: PageRoute, caseStudyId?: string) => {
    setMenuOpen(false);
    onNavigate(route, caseStudyId);
  };

  const featuredProject =
    PORTFOLIO_PROJECTS.find((p) => p.id === hoveredProjectId) ||
    PORTFOLIO_PROJECTS[1];

  const visibleHighlights = HIGHLIGHT_CARDS.filter(
    (card) => !dismissedIds.includes(card.id)
  );

  // Floating capsule state matches Metalab's Nike page scroll morph
  const isFloating = isScrolled && !menuOpen;

  const pillSurface = isFloating
    ? darkMode
      ? 'bg-transparent text-white hover:bg-white/14'
      : 'bg-transparent text-[#1a1a1a] hover:bg-black/8'
    : darkMode
      ? 'bg-white/14 text-[#f3efea] backdrop-blur-[14px] hover:bg-white/24'
      : 'bg-[#ddd3c7]/55 text-[#1a1a1a] backdrop-blur-[14px] hover:bg-[#ddd3c7]/80';

  const headerText = isFloating
    ? darkMode
      ? 'text-white'
      : 'text-[#1a1a1a]'
    : darkMode
      ? 'text-[#f3efea]'
      : 'text-[#1a1a1a]';
  const mutedText = darkMode ? 'text-[#b8b6b1]' : 'text-[#5f6368]';

  return (
    <>
      {/* Metalab-style 54px fixed header that morphs into a floating 645px frosted glass pill on scroll */}
      <header
        className={`fixed left-1/2 top-0 z-50 h-[54px] rounded-full motion-reduce:transition-none ${
          isFloating
            ? 'w-[min(645px,calc(100vw-24px))] -translate-x-1/2 translate-y-[12px] px-5 sm:px-6'
            : 'w-full -translate-x-1/2 translate-y-0 px-4 md:px-6'
        }`}
        style={{
          transition:
            'width 560ms cubic-bezier(0.22, 1, 0.36, 1), transform 560ms cubic-bezier(0.22, 1, 0.36, 1), padding 560ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Layered glass tint background (fades in smoothly as capsule forms) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-full border transition-opacity duration-500 motion-reduce:transition-none ${
            darkMode
              ? 'border-white/15 bg-[rgba(45,45,45,0.72)] shadow-[0_8px_32px_rgba(0,0,0,0.36)]'
              : 'border-black/8 bg-[rgba(232,223,213,0.72)] shadow-[0_8px_28px_rgba(26,26,26,0.08)]'
          } ${isFloating ? 'opacity-100' : 'opacity-0'}`}
        />
        {/* Dedicated backdrop blur layer (matches Metalab's Navigation_bgBlur blur(20px)) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-full backdrop-blur-[20px] backdrop-saturate-[1.3] transition-opacity duration-500 motion-reduce:transition-none ${
            isFloating ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="relative z-10 flex h-full w-full items-center justify-between">
          {/* Left: Morphing Menu / Close pill */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="site-menu-dialog"
            aria-label={
              menuOpen
                ? 'Close the main navigation menu'
                : 'Open the main navigation menu'
            }
            className={`relative inline-flex h-[28px] shrink-0 items-center justify-center overflow-hidden rounded-full text-[13px] font-medium tracking-[-0.01em] transition-all duration-300 cursor-pointer whitespace-nowrap ${pillSurface} ${
              menuOpen
                ? 'w-[80px] px-4'
                : isFloating
                  ? 'w-[56px] px-2.5'
                  : 'w-[68px] px-4'
            }`}
          >
            <span
              aria-hidden={menuOpen}
              className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ${
                menuOpen ? '-translate-y-full' : 'translate-y-0'
              }`}
            >
              Menu
            </span>
            <span
              aria-hidden={!menuOpen}
              className={`absolute inset-0 flex items-center justify-center gap-1 transition-transform duration-300 ${
                menuOpen ? 'translate-y-0' : 'translate-y-full'
              }`}
            >
              <span>Close</span>
              <X className="h-3 w-3 stroke-[2.2]" aria-hidden="true" />
            </span>
          </button>

          {/* Center: True viewport-centered brand logo */}
          <button
            type="button"
            onClick={() => go('home')}
            aria-label="Go to homepage"
            className={`absolute left-1/2 flex -translate-x-1/2 items-center justify-center transition-all duration-300 hover:opacity-75 cursor-pointer ${
              isFloating ? 'scale-[0.88] sm:scale-[0.94]' : 'scale-100'
            }`}
          >
            <BrandLogo className="h-[26px] w-auto sm:h-[28px]" />
          </button>

          {/* Right: Live city clock + circular theme toggle + circular contact icon */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span
              className={`hidden text-[12px] font-medium tracking-[-0.01em] tabular-nums transition-colors duration-300 sm:inline whitespace-nowrap ${
                isFloating
                  ? darkMode
                    ? 'text-white/90'
                    : 'text-[#1a1a1a]/85'
                  : darkMode
                    ? 'text-[#d1d1d1]'
                    : 'text-[#323232]'
              }`}
            >
              {clockLabel}
            </span>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={
                darkMode ? 'Turn on light theme' : 'Turn on dark theme'
              }
              title={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className={`inline-flex h-[28px] w-[28px] items-center justify-center rounded-full transition-all duration-300 cursor-pointer ${pillSurface}`}
            >
              {darkMode ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => go('contact')}
              aria-label="Get in touch"
              aria-current={activeRoute === 'contact' ? 'page' : undefined}
              title="Get in touch"
              className={`inline-flex h-[28px] w-[28px] items-center justify-center rounded-full transition-all duration-300 cursor-pointer ${
                activeRoute === 'contact' && !isFloating
                  ? darkMode
                    ? 'gl-pill-light'
                    : 'bg-[#1a1a1a] text-white'
                  : activeRoute === 'contact' && isFloating
                    ? darkMode
                      ? 'bg-white/22 text-white'
                      : 'bg-black/12 text-[#1a1a1a]'
                    : pillSurface
              }`}
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Metalab-style full-screen 3-column menu overlay */}
      {menuOpen && (
        <div
          id="site-menu-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={`fixed inset-0 z-40 overflow-y-auto pt-[72px] pb-8 transition-colors duration-200 ${
            darkMode
              ? 'bg-[#1a1a1a] text-[#f3efea]'
              : 'bg-[#f3efea] text-[#1a1a1a]'
          }`}
        >
          <div className="mx-auto flex min-h-full w-full max-w-[1440px] flex-col justify-between px-5 md:px-6">
            <div className="grid flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-[240px_1fr_256px] lg:gap-8">
              {/* Left Column: Editorial serif primary links + Case Studies pill list */}
              <div className="flex flex-col justify-center">
                <nav aria-label="Main navigation">
                  <ul className="space-y-1.5">
                    {PRIMARY_ITEMS.map((item) => {
                      const isCurrent =
                        activeRoute === item.route ||
                        (item.route === 'case-studies' &&
                          activeRoute === 'case-study');
                      return (
                        <li key={item.label}>
                          <button
                            type="button"
                            onClick={() => go(item.route)}
                            className={`group relative inline-flex flex-col items-start py-0.5 text-left text-[28px] leading-[1.2] tracking-[-0.02em] transition-opacity cursor-pointer lg:text-[26px] ${
                              isCurrent
                                ? 'opacity-100'
                                : darkMode
                                  ? 'text-[#d1d1d1] hover:text-[#f3efea]'
                                  : 'text-[#4e4e4e] hover:text-[#1a1a1a]'
                            }`}
                            style={{ fontFamily: 'var(--font-editorial)' }}
                          >
                            <span>{item.label}</span>
                            <span
                              aria-hidden="true"
                              className={`h-[1px] w-full origin-left transition-transform duration-300 ${
                                darkMode ? 'gl-underline-light' : 'bg-[#1a1a1a]'
                              } ${
                                isCurrent
                                  ? 'scale-x-100'
                                  : 'scale-x-0 group-hover:scale-x-100'
                              }`}
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="mt-9">
                  <p
                    className={`mb-3 text-[11px] font-medium tracking-[0.02em] ${mutedText}`}
                  >
                    Case Studies
                  </p>
                  <ul className="flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-1.5">
                    {PORTFOLIO_PROJECTS.map((project) => {
                      const isHovered = featuredProject.id === project.id;
                      return (
                        <li key={project.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setHoveredProjectId(project.id)}
                            onFocus={() => setHoveredProjectId(project.id)}
                            onClick={() =>
                              go('case-study', project.caseStudyId)
                            }
                            className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium leading-none transition-colors cursor-pointer whitespace-nowrap ${
                              isHovered
                                ? darkMode
                                  ? 'gl-pill-light'
                                  : 'bg-[#1a1a1a] text-white'
                                : darkMode
                                  ? 'bg-white/10 text-[#e4e0d8] hover:bg-white/20'
                                  : 'bg-[#e8dfd5] text-[#1a1a1a] hover:bg-[#ddd3c7]'
                            }`}
                          >
                            {MENU_PILL_LABELS[project.id] || project.title}
                          </button>
                        </li>
                      );
                    })}
                    <li>
                      <button
                        type="button"
                        onClick={() => go('case-studies')}
                        className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium leading-none transition-colors cursor-pointer whitespace-nowrap ${
                          darkMode
                            ? 'border border-white/20 text-[#f3efea] hover:bg-white/15'
                            : 'border border-[#ddd3c7] text-[#1a1a1a] hover:bg-[#e8dfd5]'
                        }`}
                      >
                        All Work
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Center Column: Large framed interactive case study preview */}
              <div className="hidden items-center justify-center lg:flex">
                <button
                  type="button"
                  onClick={() => go('case-study', featuredProject.caseStudyId)}
                  className="group relative flex aspect-[4/4.6] w-full max-w-[440px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#141414] border border-white/12 p-6 text-left text-white shadow-2xl transition-transform duration-300 hover:scale-[1.01] cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase">
                        {featuredProject.client} · {featuredProject.year}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white">
                        {featuredProject.title}
                      </h3>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors group-hover:bg-white group-hover:text-[#1a1a1a]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="artwork-light-surface my-5 aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-white/10 bg-white shadow-lg transition-transform duration-500 group-hover:-translate-y-0.5">
                    <ProjectArtwork kind={featuredProject.artwork} />
                  </div>

                  <div className="flex items-end justify-between gap-4 border-t border-white/12 pt-4">
                    <p className="max-w-[26ch] text-[13px] leading-snug text-zinc-300">
                      {featuredProject.summary}
                    </p>
                    <span className="gl-accent-ink shrink-0 rounded-full bg-[#48f08b] px-3 py-1 text-[11px] font-semibold text-[#1a1a1a] whitespace-nowrap">
                      {featuredProject.impactLabel}
                    </span>
                  </div>
                </button>
              </div>

              {/* Right Column: Metalab-style dismissible highlight cards */}
              <div className="hidden flex-col gap-3 lg:flex">
                {visibleHighlights.map((card) => (
                  <div
                    key={card.id}
                    className={`group relative rounded-[12px] border p-3 transition-colors ${
                      darkMode
                        ? 'border-white/15 bg-[#232323] hover:border-white/30'
                        : 'border-[#e8dfd5] bg-white/90 hover:border-[#ddd3c7]'
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-medium ${mutedText}`}
                      >
                        {card.eyebrow}
                      </span>
                      <button
                        type="button"
                        aria-label={`Dismiss ${card.eyebrow}`}
                        onClick={() =>
                          setDismissedIds((prev) => [...prev, card.id])
                        }
                        className={`rounded p-0.5 transition-colors cursor-pointer ${
                          darkMode
                            ? 'text-zinc-500 hover:text-white'
                            : 'text-zinc-400 hover:text-zinc-800'
                        }`}
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>

                    {card.kind === 'project' ? (
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredProjectId(card.project.id)}
                        onClick={() =>
                          go('case-study', card.project.caseStudyId)
                        }
                        className="flex w-full items-center gap-2.5 text-left cursor-pointer"
                      >
                        <div className="artwork-light-surface h-[44px] w-[62px] shrink-0 overflow-hidden rounded-[6px] border border-black/10 bg-white">
                          <div className="h-[110px] w-[155px] origin-top-left scale-[0.4]">
                            <ProjectArtwork kind={card.project.artwork} />
                          </div>
                        </div>
                        <span className="text-[12px] leading-[1.35] font-medium">
                          {card.title}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => go('contact')}
                        className="block w-full text-left cursor-pointer"
                      >
                        <p className="text-[12px] leading-[1.35] font-medium">
                          {card.title}
                        </p>
                        <p
                          className={`mt-1 truncate text-[10px] tabular-nums ${mutedText}`}
                        >
                          {card.subtitle}
                        </p>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer line inside menu (visible on mobile & subtle on desktop) */}
            <div
              className={`mt-8 flex flex-col items-start justify-between gap-2 border-t pt-4 text-xs sm:flex-row sm:items-center ${
                darkMode
                  ? 'border-white/15 text-[#b8b6b1]'
                  : 'border-[#e8dfd5] text-[#5f6368]'
              }`}
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className={`font-medium hover:underline ${headerText}`}
                >
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className={`font-medium tabular-nums hover:underline ${headerText}`}
                >
                  {CONTACT_PHONE}
                </a>
                <a
                  href={CONTACT_LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-medium hover:underline ${headerText}`}
                >
                  LinkedIn
                </a>
              </div>
              <span>London, UK · {clockLabel}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

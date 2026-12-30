import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { getArcCardOffset } from '../utils/portfolioLogic';
import { ProjectArtwork } from './ProjectArtwork';

interface ArcProjectCarouselProps {
  projects: PortfolioProject[];
  onOpenCaseStudy: (caseStudyId: string) => void;
  onQuickLook: (project: PortfolioProject) => void;
}

export function ArcProjectCarousel({
  projects,
  onOpenCaseStudy,
  onQuickLook,
}: ArcProjectCarouselProps) {
  const defaultIndex = projects.length >= 3 ? 1 : 0;
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const pointerStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(projects.length >= 3 ? 1 : 0);
  }, [projects.length]);

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 640);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const total = projects.length;
  const safeActive = total > 0 ? ((activeIndex % total) + total) % total : 0;

  const step = (delta: number) => {
    if (total <= 1) {
      return;
    }
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) {
      return;
    }
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 48) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    }
  };

  const spacingX = isCompact ? 308 : 408;
  const dropFactor = isCompact ? 20 : 32;
  const tiltDeg = isCompact ? 4.2 : 6.2;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Selected projects carousel. Use arrow keys to navigate."
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="select-none focus:outline-none"
    >
      {/* Fanned arc stage inspired by labs.google */}
      <div
        data-testid="projects-carousel"
        className="relative mx-auto mt-10 flex h-[500px] w-full items-start justify-center overflow-visible sm:mt-12 sm:h-[520px]"
      >
        {projects.map((project, index) => {
          const offset = getArcCardOffset(index, safeActive, total);
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;
          const isHidden = absOffset > 2;

          const translateX = offset * spacingX;
          const translateY = absOffset * absOffset * dropFactor;
          const rotate = Math.max(-2, Math.min(2, offset)) * tiltDeg;
          const scale = isCenter ? 1 : absOffset === 1 ? 0.96 : 0.91;

          return (
            <article
              key={project.id}
              data-active={isCenter ? 'true' : 'false'}
              onClick={() => {
                if (!isCenter) {
                  setActiveIndex(index);
                }
              }}
              style={{
                transform: `translate(-50%, ${translateY}px) translateX(${translateX}px) rotate(${rotate}deg) scale(${scale})`,
                zIndex: 30 - absOffset * 5,
                opacity: isHidden ? 0 : absOffset === 2 ? 0.78 : absOffset === 1 ? 0.95 : 1,
                pointerEvents: isHidden ? 'none' : 'auto',
                transition:
                  'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, box-shadow 420ms ease',
              }}
              className={`absolute left-1/2 top-2 flex h-[438px] w-[min(310px,82vw)] flex-col justify-between rounded-[28px] border border-[#e8dfd5] bg-white p-5 sm:h-[464px] sm:w-[366px] ${
                isCenter
                  ? 'shadow-[0_24px_60px_rgba(26,26,26,0.12)]'
                  : 'cursor-pointer shadow-[0_14px_34px_rgba(26,26,26,0.07)] hover:border-[#ddd3c7]'
              }`}
            >
              <div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isCenter) {
                      onOpenCaseStudy(project.caseStudyId);
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                  className="block aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-[#e8dfd5] cursor-pointer"
                >
                  <ProjectArtwork kind={project.artwork} />
                </button>

                <p className="mt-5 text-[10px] font-semibold tracking-[0.12em] text-[#5f6368] uppercase">
                  {project.eyebrow}
                </p>
                <h3 className="mt-1.5 font-display text-[22px] font-extrabold leading-tight tracking-[-0.025em] text-[#1a1a1a]">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4e4e4e]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenCaseStudy(project.caseStudyId);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a1a1a] underline-offset-4 hover:underline cursor-pointer"
                >
                  <span>More details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickLook(project);
                  }}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#e8dfd5] bg-white px-3.5 py-1 text-xs font-medium text-[#1a1a1a] transition-colors hover:bg-[#e8dfd5] cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Quick look</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Centered arrow controls beneath the arc (matching labs.google) */}
      {total > 1 && (
        <div
          role="group"
          aria-label="Carousel navigation"
          className="relative z-40 -mt-1 flex items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Scroll projects left"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e8dfd5] bg-white text-[#1a1a1a] shadow-xs transition-colors hover:bg-[#e8dfd5] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Scroll projects right"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e8dfd5] bg-white text-[#1a1a1a] shadow-xs transition-colors hover:bg-[#e8dfd5] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

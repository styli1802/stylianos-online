import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Footer } from '../components/Footer';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { CASE_STUDIES } from '../data/stylianosData';
import type { PageRoute, ProjectMetricCard } from '../types/portfolio';

interface CaseStudyPageProps {
  caseStudyId: string;
  onNavigate: (route: PageRoute, caseStudyId?: string) => void;
}

const sections = [
  ['overview', 'Overview'],
  ['context', 'Context & problem'],
  ['goals', 'Goals & constraints'],
  ['role', 'Role & team'],
  ['process', 'Process'],
  ['decisions', 'Key decisions'],
  ['solution', 'Solution'],
  ['results', 'Results'],
  ['lessons', 'Lessons'],
] as const;

type SectionId = (typeof sections)[number][0];
const block = 'scroll-mt-24 scroll-mb-6 mb-16 outline-offset-8 lg:mb-24';
const heading = 'mb-6 font-[inherit] text-[clamp(1.9rem,4vw,2.45rem)] font-medium leading-[1.1] tracking-[-0.04em]';
const prose = 'text-base leading-[1.7]';
const caption = 'px-3 py-3 text-center text-sm text-[var(--cs-muted)]';
const figure = 'mt-6 overflow-hidden rounded-2xl border border-[var(--cs-line)] bg-[var(--cs-alt)]';

function StudyImage({ src, alt, className, eager }: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className="grid min-h-40 place-items-center bg-[var(--cs-alt)] p-6 text-center text-sm text-[var(--cs-muted)]">
      Image unavailable: {alt}
    </div>
  ) : (
    <img src={src} alt={alt} className={className} decoding="async" loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
  );
}

function Metrics({ items, subtle = false }: { items: ProjectMetricCard[]; subtle?: boolean }) {
  if (!items.length) return null;
  return (
    <dl className="my-8 grid gap-4 sm:grid-cols-3">
      {items.map(({ value, label }) => (
        <div key={label} className={`flex min-w-0 flex-col-reverse justify-end rounded-2xl border p-6 ${subtle
          ? 'border-[var(--cs-line)] bg-[var(--cs-alt)]'
          : 'border-[#3a332b] bg-[#1d1813] text-[#f4efe8]'}`}>
          <dt className={`mt-2 text-sm leading-snug ${subtle ? 'text-[var(--cs-muted)]' : 'text-[#ddd4c8]'}`}>{label}</dt>
          <dd className="text-[clamp(1.75rem,4vw,3.05rem)] leading-none font-medium tracking-[-0.04em] wrap-break-word tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function DetailLists({ groups }: { groups: Array<[string, string[]]> }) {
  return (
    <div className="mt-6 grid gap-8 sm:grid-cols-2">
      {groups.map(([title, items]) => (
        <div key={title}>
          <h3 className="mb-2 font-[inherit] text-base font-semibold">{title}</h3>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--cs-muted)]">
            {items.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function CaseStudyPage({ caseStudyId, onNavigate }: CaseStudyPageProps) {
  const study = CASE_STUDIES[caseStudyId] ?? CASE_STUDIES.suricata;
  const [active, setActive] = useState<SectionId>('overview');
  const article = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const mobileContents = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(`study-${id}`));
    let frame = 0;
    function update() {
      frame = 0;
      const available = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0})`;
      let current: SectionId = 'overview';
      const threshold = Math.max(115, window.innerHeight * 0.22);
      targets.forEach((target, i) => {
        if (target && target.getBoundingClientRect().top <= threshold) current = sections[i][0];
      });
      setActive(current);
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    if (article.current) observer.observe(article.current);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [study.id]);

  function jumpTo(id: SectionId) {
    const target = document.getElementById(`study-${id}`);
    if (!target) return;
    if (mobileContents.current) mobileContents.current.open = false;
    setActive(id);
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }

  const contents = (
    <nav aria-label="On this page">
      <ul className="grid gap-1">
        {sections.map(([id, label]) => (
          <li key={id}>
            <button type="button" onClick={() => jumpTo(id)} aria-current={active === id ? 'location' : undefined}
              className={`flex min-h-11 w-full cursor-pointer items-center border-l-2 px-4 text-left text-sm hover:text-[var(--cs-ink)] ${active === id ? 'border-[#59b04f] font-semibold' : 'border-[var(--cs-line)] text-[var(--cs-muted)]'}`}>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <div>
      <div ref={progress} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-60 h-0.5 origin-left scale-x-0 bg-[#59b04f]" />
      <main className="bg-[var(--cs-bg)] font-['Inter_Tight',system-ui,sans-serif] text-[var(--cs-ink)] [--cs-bg:#fdfcfa] [--cs-alt:#f6f4f0] [--cs-card:#edeae4] [--cs-ink:#1d1813] [--cs-muted:#6b665e] [--cs-line:#e3dfd7] [[data-theme=dark]_&]:[--cs-bg:#15120f] [[data-theme=dark]_&]:[--cs-alt:#1c1814] [[data-theme=dark]_&]:[--cs-card:#26211b] [[data-theme=dark]_&]:[--cs-ink:#f4efe8] [[data-theme=dark]_&]:[--cs-muted:#b2aa9e] [[data-theme=dark]_&]:[--cs-line:#3a332b]">
        <div aria-hidden="true" className="h-[clamp(240px,26vw,360px)] bg-linear-to-br from-[#f5b28e] via-[#f2d1da] to-[#c4bdf0] [mask-image:linear-gradient(black_70%,transparent)]">
          <div className="h-full bg-[url('/assets/case-study-pastel-clouds.jpg')] bg-cover bg-top" />
        </div>
        <article ref={article} className="mx-auto max-w-[1184px] px-6 pb-24 lg:px-8">
        <header className="relative -mt-6 text-center">
          <span className="inline-flex rounded-full border border-[var(--cs-line)] bg-[var(--cs-card)] px-4 py-1 text-sm text-[var(--cs-muted)]">
            {study.pillLabel}
          </span>
          <h1 className="mx-auto mt-6 max-w-[960px] font-[inherit] text-[clamp(2.4rem,5vw,3.8rem)] font-medium leading-[1.1] tracking-[-0.04em]">
            {study.title}
          </h1>
          <p className="mx-auto mt-6 max-w-[640px] text-lg leading-normal text-[var(--cs-muted)] md:text-xl">
            {study.lead}
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--cs-line)] pt-6 text-left md:mt-16 md:grid-cols-4 md:gap-8">
            {([['Role', study.role], ['Timeline', study.timeline], ['Team', study.team], ['Tools', study.tools]]).map(([label, value]) => (
              <div key={label}>
                <dt className="mb-1 text-sm text-[var(--cs-muted)]">{label}</dt>
                <dd className="text-base">{value}</dd>
              </div>
            ))}
          </dl>

          <figure className="relative mt-10 overflow-hidden rounded-2xl border border-[var(--cs-line)] bg-[var(--cs-alt)] md:mt-16">
            {study.coverImage ? (
              <StudyImage key={study.coverImage} src={study.coverImage} alt={study.coverCaption} eager
                className="block aspect-[2/1] w-full bg-[#f6f4f0] object-contain" />
            ) : (
              <div className="aspect-[2/1] bg-[url('/assets/case-study-pastel-clouds.jpg')] bg-cover bg-center" />
            )}
            <figcaption className="m-3 w-fit max-w-[calc(100%-1.5rem)] rounded-xl bg-[#fdfcfa] px-4 py-1.5 text-left text-sm text-[#1d1813] ring-1 ring-[#e3dfd7] sm:absolute sm:bottom-0 sm:left-0 sm:m-4 sm:max-w-[calc(100%-2rem)]">
              {study.coverCaption}
            </figcaption>
          </figure>
        </header>

        <div className="pt-12 min-[861px]:grid min-[861px]:grid-cols-[200px_minmax(0,1fr)] min-[861px]:gap-10 min-[861px]:pt-24 xl:gap-16">
          <aside className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] self-start overflow-y-auto py-1 min-[861px]:block">
            {contents}
          </aside>
          <details ref={mobileContents} className="group mb-10 rounded-2xl border border-[var(--cs-line)] bg-[var(--cs-alt)] px-4 min-[861px]:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              On this page <ChevronDown className="size-4 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="pb-3">{contents}</div>
          </details>
          <div className="min-w-0">
          <div className="max-w-[720px]">
        {/* Overview */}
        <section id="study-overview" tabIndex={-1} className={block}>
          <h2 className={heading}>Overview</h2>
          <p className="text-xl leading-relaxed">{study.overviewText}</p>
          <Metrics items={study.overviewMetrics} />
          <p className="border-l-2 border-[var(--cs-line)] pl-4 text-sm text-[var(--cs-muted)]">{study.overviewFootnote}</p>
        </section>

        {/* Context & problem */}
        <section id="study-context" tabIndex={-1} className={block}>
          <h2 className={heading}>Context &amp; problem</h2>
          <div className={`space-y-4 ${prose}`}>
            {study.contextParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <Metrics items={study.contextMetrics} subtle />

          <figure className={figure}>
            {study.auditImage ? (
              <StudyImage key={study.auditImage} src={study.auditImage} alt={study.auditCaption} className="block h-auto w-full" />
            ) : (
              <div className="aspect-[16/9] overflow-hidden rounded-[12px]">
                <ProjectArtwork kind={study.auditArtwork} />
              </div>
            )}
            <figcaption className={caption}>{study.auditCaption}</figcaption>
          </figure>
        </section>

        {/* Goals & constraints */}
        <section id="study-goals" tabIndex={-1} className={block}>
          <h2 className={heading}>Goals &amp; constraints</h2>
          <p className={prose}>What success looked like and what limited us.</p>
          <DetailLists groups={[[ 'Goals', study.goals ], [ 'Constraints', study.constraints ]]} />
        </section>

        {/* Role & team */}
        <section id="study-role" tabIndex={-1} className={block}>
          <h2 className={heading}>Role &amp; team</h2>
          <p className={prose}>{study.roleParagraph}</p>
          <blockquote className="mt-5 border-l-2 border-[var(--cs-line)] pl-4 text-sm text-[var(--cs-muted)]">
            {study.roleQuote}
          </blockquote>
        </section>

        {/* Process */}
        <section id="study-process" tabIndex={-1} className={block}>
          <h2 className={heading}>Process</h2>
          <p className={prose}>{study.processIntro}</p>

          <ol className="mt-6 space-y-8">
            {study.processSteps.map((step) => (
              <li key={step.number} className="flex items-start gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--cs-line)] bg-[var(--cs-card)] text-sm font-medium">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-[inherit] text-xl font-medium tracking-tight">
                    {step.title}
                  </h3>
                  <p className={`mt-2 text-[var(--cs-muted)] ${prose}`}>
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <figure className={figure}>
            {study.processImage ? (
              <StudyImage key={study.processImage} src={study.processImage} alt={study.processCaption} className="block h-auto w-full" />
            ) : (
              <div className="aspect-[16/9] overflow-hidden rounded-[12px]">
                <ProjectArtwork kind={study.processArtwork} />
              </div>
            )}
            <figcaption className={caption}>{study.processCaption}</figcaption>
          </figure>
        </section>

        {/* Key decisions & trade-offs */}
        <section id="study-decisions" tabIndex={-1} className={block}>
          <h2 className={heading}>Key decisions &amp; trade-offs</h2>
          <p className={prose}>{study.decisionsIntro}</p>

          <div className="mt-6 space-y-4">
            {study.decisions.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[var(--cs-line)] bg-[var(--cs-alt)] p-6"
              >
                <h3 className="font-[inherit] text-base font-semibold">
                  {item.title}
                </h3>
                <dl className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-[96px_minmax(0,1fr)]">
                  {([['Decision', item.decision], ['Why', item.why], ['Trade-off', item.tradeOff]]).map(([label, value]) => (
                    <div key={label} className="sm:contents">
                      <dt className="pt-0.5 text-sm text-[var(--cs-muted)]">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* Solution */}
        <section id="study-solution" tabIndex={-1} className={block}>
          <h2 className={heading}>Solution</h2>
          <p className={prose}>{study.solutionIntro}</p>

          {study.solutionGallery && study.solutionGallery.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {study.solutionGallery.map((item, index) => (
                <figure
                  key={item.src}
                  className={`overflow-hidden rounded-2xl border border-[var(--cs-line)] bg-[var(--cs-alt)] ${
                    index === 0 || item.wide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`artwork-light-surface overflow-hidden ${
                      item.bgClass ?? 'bg-white'
                    }`}
                  >
                    <StudyImage
                      src={item.src}
                      alt={item.alt}
                      className={`block w-full ${
                        item.fitClass ?? 'h-auto'
                      }`}
                    />
                  </div>
                  <figcaption className={caption}>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {study.solutionVisuals.map((visual) => (
                <figure
                  key={visual.caption}
                  className={figure}
                >
                  <div className="aspect-[16/9] overflow-hidden rounded-[12px]">
                    <ProjectArtwork kind={visual.artwork} />
                  </div>
                  <figcaption className={caption}>{visual.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        {/* Results */}
        <section id="study-results" tabIndex={-1} className={block}>
          <h2 className={heading}>Results</h2>
          <p className={prose}>{study.resultsIntro}</p>
          <Metrics items={study.resultsMetrics} />
          <blockquote className="mt-8 border-l-[3px] border-[#59b04f] py-2 pl-6">
            <p className="text-[1.55rem] leading-snug tracking-[-0.03em]">
              {study.testimonialQuote}
            </p>
            <footer className="mt-2 text-sm text-[var(--cs-muted)]">
              {study.testimonialSource}
            </footer>
          </blockquote>
        </section>

        {/* What didn't land & lessons */}
        <section id="study-lessons" tabIndex={-1} className={block}>
          <h2 className={heading}>What didn&apos;t land &amp; lessons</h2>
          <p className={prose}>{study.lessonsIntro}</p>
          <DetailLists groups={[[ "What I'd do differently", study.doDifferently ], [ "What's next", study.whatsNext ]]} />
        </section>
          </div>

          <nav aria-label="More case studies" className={study.id === 'cro-ab' ? undefined : 'grid gap-4 sm:grid-cols-2'}>
            {study.id === 'cro-ab' ? (
              <fieldset className="group min-w-0">
                <legend className="mb-2 text-sm font-medium text-[var(--cs-muted)]">Navigation style</legend>
                <div className="mb-4 flex flex-wrap gap-2">
                  {([['editorial', 'Editorial'], ['tint', 'Soft tint'], ['compact', 'Compact']] as const).map(([id, label]) => (
                    <label key={id} className="cursor-pointer">
                      <input id={`cro-nav-${id}`} type="radio" name="cro-nav-style" defaultChecked={id === 'editorial'} className="peer sr-only" />
                      <span className="inline-flex min-h-11 items-center rounded-full border border-[var(--cs-line)] px-4 text-sm font-medium hover:bg-[var(--cs-alt)] peer-checked:border-[var(--cs-ink)] peer-checked:bg-[var(--cs-ink)] peer-checked:text-[var(--cs-bg)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--cs-ink)]">
                        {label}
                      </span>
                    </label>
                  ))}
                </div>
                {([
                  ['editorial', 'gap-3 group-has-[#cro-nav-editorial:checked]:grid'],
                  ['tint', 'gap-3 group-has-[#cro-nav-tint:checked]:grid'],
                  ['compact', 'divide-y divide-[var(--cs-line)] border-y border-[var(--cs-line)] sm:divide-x sm:divide-y-0 group-has-[#cro-nav-compact:checked]:grid'],
                ] as const).map(([style, layout]) => (
                  <div key={style} className={`hidden sm:grid-cols-2 ${layout}`}>
                    {([
                      ['Previous', study.prevProject, ArrowLeft, 'bg-[#e5dff5] hover:bg-[#d9cfef]'],
                      ['Next', study.nextProject, ArrowRight, 'bg-[#deebcf] hover:bg-[#cfe2b9]'],
                    ] as const).map(([label, project, Icon, tint]) => (
                      <button key={label} type="button" onClick={() => onNavigate('case-study', project.id)}
                        className={`group/link flex min-w-0 cursor-pointer items-center gap-3 text-left focus-visible:z-10 focus-visible:outline-[var(--cs-ink)] motion-safe:transition-colors ${
                          style === 'editorial'
                            ? 'min-h-28 justify-between rounded-2xl border border-[var(--cs-line)] bg-[var(--cs-alt)] p-5 hover:border-[var(--cs-ink)]'
                            : style === 'tint'
                              ? `min-h-24 rounded-[28px] p-4 text-[#1d1813] ${label === 'Next' ? 'flex-row-reverse text-right' : ''} ${tint}`
                              : `min-h-16 px-3 py-2 hover:bg-[var(--cs-alt)] ${label === 'Next' ? 'flex-row-reverse text-right' : ''}`
                        }`}>
                        <span className={`grid shrink-0 place-items-center ${
                          style === 'editorial' ? 'order-last size-10 rounded-full border border-[var(--cs-line)] group-hover/link:bg-[var(--cs-card)]'
                            : style === 'tint' ? 'size-11 rounded-full bg-[#1d1813] text-[#fdfcfa]' : 'size-6'
                        }`}>
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block text-sm ${style === 'tint' ? 'text-[#4b433b]' : 'text-[var(--cs-muted)]'}`}>{label}</span>
                          <span className={`block wrap-break-word leading-tight ${style === 'editorial' ? 'mt-1.5 text-xl font-medium tracking-tight' : 'mt-1 text-base font-semibold'}`}>
                            {project.title}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                ))}
              </fieldset>
            ) : ([
              ['Previous', study.prevProject, ArrowLeft, 'from-[#c3bdf0] to-[#fcc9b4]'],
              ['Next', study.nextProject, ArrowRight, 'from-[#dcef9a] to-[#7bc043]'],
            ] as const).map(([label, project, Icon, gradient]) => (
              <button key={label} type="button" onClick={() => onNavigate('case-study', project.id)}
                className={`flex min-h-50 cursor-pointer flex-col items-start justify-between rounded-2xl bg-linear-to-br p-6 text-left text-[#1d1813] hover:shadow-md motion-safe:transition-transform motion-safe:hover:-translate-y-1 ${gradient}`}>
                <span>
                  <span className="block text-sm">{label}</span>
                  <span className="mt-2 block text-[1.55rem] leading-tight font-medium tracking-[-0.04em]">{project.title}</span>
                </span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">View <Icon className="size-4" aria-hidden="true" /></span>
              </button>
            ))}
          </nav>
          </div>
        </div>

        <section className="mt-20 text-center lg:mt-24">
          <h2 className={heading}>Like what you see?</h2>
          <p className="mt-2 text-base text-[var(--cs-muted)]">Let&apos;s talk about your next product.</p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="mt-8 min-h-11 cursor-pointer rounded-full bg-[var(--cs-ink)] px-6 py-2 text-sm font-medium text-[var(--cs-bg)] hover:underline focus-visible:outline-[var(--cs-ink)]"
          >
            Book a call
          </button>
        </section>
      </article>
      </main>

      <Footer onNavigate={onNavigate} activeRoute="case-study" />
    </div>
  );
}

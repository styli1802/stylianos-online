import { ArrowUp } from 'lucide-react';
import type { PageRoute } from '../types/portfolio';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, caseStudyId?: string) => void;
  activeRoute: PageRoute;
}

const STYLIANOS_WORDMARK_PATH =
  'M48.19 20.438q0 .728 1.119.962.209.052.572.13.363.052.624.13.285.053.494.104 1.871.52 2.678 1.508.832.962.832 2.808 0 2.314-1.508 3.458-1.507 1.144-3.796 1.144-2.86 0-4.082-1.352-1.196-1.352-1.118-3.406h3.978q-.052 1.456 1.274 1.456.546 0 .858-.234a.72.72 0 0 0 .338-.624q0-.442-.26-.65-.233-.234-.884-.364a20 20 0 0 1-2.106-.546q-2.964-1.014-2.964-4.212 0-1.976 1.43-3.146 1.43-1.196 3.614-1.196 2.34 0 3.64 1.118 1.326 1.092 1.352 3.406h-3.822q-.052-1.352-1.248-1.352-.468 0-.754.234a.8.8 0 0 0-.26.624m11.828-6.058v2.21h1.846v3.51h-1.846v5.538q0 .675.26.962.285.286.884.286h.702v3.51q-.651.26-2.106.26-1.95 0-2.939-.962-.988-.988-.988-2.808V20.1H54.61v-3.51h1.222v-2.21zm9.397 20.67h-4.03l1.898-5.304-5.096-13.156h4.602l2.626 7.462 2.6-7.462h4.264zm11.571-23.556V30.5H76.8V11.494zm5.58 5.096V30.5H82.38V16.59zm-.468-1.222a2.35 2.35 0 0 1-1.69.676 2.35 2.35 0 0 1-1.69-.676 2.35 2.35 0 0 1-.676-1.69q0-.988.676-1.69a2.3 2.3 0 0 1 1.69-.702q.988 0 1.69.702t.702 1.69-.702 1.69m1.472 10.53q-.026-2.08 1.274-3.328t3.458-1.248q1.509 0 2.288.494v-.572q0-1.508-1.352-1.508-.676 0-.988.364-.285.338-.286.832H88.09q.053-2.158 1.326-3.328 1.3-1.17 3.796-1.17 3.043 0 4.264 1.43 1.248 1.43 1.248 4.004V30.5h-3.432v-.754q-1.04.91-2.86.91-2.106 0-3.484-1.274-1.351-1.3-1.378-3.484m4.368-1.196q-.442.416-.442 1.092 0 .675.442 1.118.469.442 1.144.442.676 0 1.118-.442.468-.442.468-1.118 0-.701-.468-1.118-.441-.416-1.144-.416-.675 0-1.118.442m15.277 5.798v-8.658q0-.78-.39-1.222-.363-.468-1.092-.468-.702 0-1.092.442t-.39 1.222V30.5h-4.186V16.59h4.186v.884q1.145-1.04 2.808-1.04 2.288 0 3.302 1.352 1.04 1.352 1.04 3.562V30.5zm9.284-6.942q0 1.482.884 2.444t2.288.962q1.455 0 2.288-.962.858-.962.858-2.444t-.884-2.444q-.885-.988-2.288-.988-1.456 0-2.314.962-.832.962-.832 2.47m-4.16.026q0-3.067 2.054-5.148t5.226-2.08q3.354 0 5.356 2.028t2.002 5.122-2.054 5.174q-2.029 2.055-5.278 2.054-3.303 0-5.304-2.028t-2.002-5.122m19.288-3.146q0 .728 1.118.962.207.052.572.13.363.052.624.13.285.053.494.104 1.871.52 2.678 1.508.832.962.832 2.808 0 2.314-1.508 3.458t-3.796 1.144q-2.86 0-4.082-1.352-1.197-1.352-1.118-3.406h3.978q-.052 1.456 1.274 1.456.546 0 .858-.234a.73.73 0 0 0 .338-.624q0-.442-.26-.65-.234-.234-.884-.364a20 20 0 0 1-2.106-.546q-2.964-1.014-2.964-4.212 0-1.976 1.43-3.146 1.43-1.196 3.614-1.196 2.34 0 3.64 1.118 1.326 1.092 1.352 3.406h-3.822q-.053-1.352-1.248-1.352-.468 0-.754.234-.26.234-.26.624';

export function Footer({ onNavigate, activeRoute }: FooterProps) {
  return (
    <footer className="border-t border-[#e8dfd5] bg-[#f3efea]">
      <div className="mx-auto max-w-[1360px] px-6 pt-8 pb-8 md:px-10 md:pt-10">
        {/* Top row: right-aligned nav links + Back to top pill */}
        <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-3">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold tracking-wider text-[#4e4e4e]"
          >
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`uppercase transition-colors hover:text-[#1a1a1a] cursor-pointer ${
                activeRoute === 'about' ? 'text-[#1a1a1a]' : ''
              }`}
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate('case-studies')}
              className={`uppercase transition-colors hover:text-[#1a1a1a] cursor-pointer ${
                activeRoute === 'case-studies' || activeRoute === 'case-study'
                  ? 'text-[#1a1a1a]'
                  : ''
              }`}
            >
              Case Studies
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                window.setTimeout(() => {
                  document
                    .getElementById('experience-impact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }, 80);
              }}
              className="uppercase transition-colors hover:text-[#1a1a1a] cursor-pointer"
            >
              Experience
            </button>
          </nav>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#e8dfd5] bg-white px-4 py-1.5 text-[11px] font-bold tracking-wide text-[#1a1a1a] uppercase shadow-xs transition-colors hover:bg-[#1a1a1a] hover:text-white cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>

        {/* Monumental edge-to-edge stylianos wordmark */}
        <div className="my-10 w-full md:my-12">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Go to homepage"
            className="block w-full text-[#1a1a1a] transition-opacity hover:opacity-80 cursor-pointer"
          >
            <svg
              viewBox="43.5 11 101.2 24.4"
              fill="currentColor"
              className="block h-auto w-full"
              aria-hidden="true"
            >
              <path d={STYLIANOS_WORDMARK_PATH} />
            </svg>
          </button>
        </div>

        {/* Bottom row: compact brand mark on left, core capabilities + copyright on right */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#e8dfd5] pt-6 md:flex-row md:items-center">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Go to homepage"
            className="inline-flex items-center transition-opacity hover:opacity-80 cursor-pointer"
          >
            <BrandLogo className="h-[24px] w-auto" />
          </button>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#4e4e4e] md:text-[13px]">
            <span>CRO Strategy</span>
            <span>Design Systems</span>
            <span>AI &amp; AR</span>
            <span>Accessibility</span>
            <span className="font-semibold text-[#1a1a1a] tabular-nums">
              © 2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

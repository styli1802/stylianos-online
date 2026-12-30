import {
  ArrowRight,
  BarChart3,
  Layers,
  LayoutGrid,
  Mail,
  Phone,
  Users,
} from 'lucide-react';
import { Footer } from '../components/Footer';
import { LandscapeBackdrop } from '../components/LandscapeBackdrop';
import {
  ABOUT_KPIS,
  ABOUT_PRINCIPLES,
  ABOUT_TIMELINE,
  CONTACT_EMAIL,
  CONTACT_LINKEDIN,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  TRUSTED_BRANDS,
} from '../data/stylianosData';
import type { PageRoute } from '../types/portfolio';

interface AboutPageProps {
  onNavigate: (route: PageRoute, caseStudyId?: string) => void;
}

function PrincipleIcon({ name }: { name: 'layers' | 'chart' | 'grid' | 'users' }) {
  if (name === 'layers') {
    return <Layers className="h-4 w-4 text-[#1a1a1a]" aria-hidden="true" />;
  }
  if (name === 'chart') {
    return <BarChart3 className="h-4 w-4 text-[#1a1a1a]" aria-hidden="true" />;
  }
  if (name === 'grid') {
    return <LayoutGrid className="h-4 w-4 text-[#1a1a1a]" aria-hidden="true" />;
  }
  return <Users className="h-4 w-4 text-[#1a1a1a]" aria-hidden="true" />;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-[#f3efea] text-[#1a1a1a]">
      {/* Split Hero with soft landscape backdrop */}
      <section className="relative overflow-hidden pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-45">
          <LandscapeBackdrop variant="hero" className="h-full w-full" />
        </div>
        <div
          aria-hidden="true"
          className="about-hero-scrim pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f3efea]/84 via-[#f3efea]/58 to-[#f3efea]/20"
        />
        {/* Decorative shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-40px] bottom-2 hidden h-32 w-32 rounded-full bg-[#ffbdf9]/85 md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-30px] top-16 hidden h-28 w-28 rounded-[32px] bg-[#48f08b] rotate-12 md:block"
        />

        <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-6 md:px-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5f6368] uppercase">
              ABOUT STYLIANOS · LONDON, UK
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#1a1a1a]">
              Making complex products feel simple.
            </h1>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#4e4e4e] md:text-lg">
              15+ years designing digital products across fintech, e-commerce,
              telecom and AI — from product strategy and discovery through to
              shipped experiences.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1a1a1a] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#323232] cursor-pointer"
              >
                <span>View selected work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="min-h-[44px] rounded-full border border-[#e8dfd5] bg-white px-6 py-2.5 text-sm font-semibold text-[#1a1a1a] transition-colors hover:bg-[#e8dfd5] cursor-pointer"
              >
                Book a call
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] border border-[#e8dfd5] bg-white p-5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[16px]">
                <LandscapeBackdrop variant="card" className="h-full w-full" />
              </div>

              <div className="mt-5">
                <p className="text-[10px] font-semibold tracking-[0.12em] text-[#5f6368] uppercase">
                  TRUSTED BY TEAMS AT
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TRUSTED_BRANDS.map((brand) => (
                    <span
                      key={brand}
                      className="rounded-full border border-[#e8dfd5] bg-[#f3efea] px-3 py-1 text-xs font-medium text-[#1a1a1a]"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Dark KPI Cards */}
      <section className="mx-auto max-w-[1160px] px-6 py-8 md:px-10 md:py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ABOUT_KPIS.map((kpi) => (
            <div
              key={kpi.eyebrow}
              className="rounded-[22px] bg-[#141414] p-7 text-white"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[0.12em] text-zinc-300 uppercase">
                  {kpi.eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: kpi.dotColor }}
                />
              </div>
              <p className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white tabular-nums">
                {kpi.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {kpi.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What I bring 2x2 grid */}
      <section className="mx-auto max-w-[1160px] px-6 py-14 md:px-10 md:py-20">
        <p className="text-[11px] font-semibold tracking-[0.12em] text-[#5f6368] uppercase">
          PRACTICE &amp; PRINCIPLES
        </p>
        <h2 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.035em] text-[#1a1a1a]">
          What I bring
        </h2>
        <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-[#4e4e4e]">
          A practical blend of systems thinking, experimentation, and hands-on
          craft shaped across regulated and high-volume consumer products.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ABOUT_PRINCIPLES.map((item) => (
            <article
              key={item.label}
              className="rounded-[22px] border border-[#e8dfd5] bg-white p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium tracking-wider text-[#5f6368]">
                  {item.label}
                </span>
                <PrincipleIcon name={item.icon} />
              </div>
              <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight text-[#1a1a1a]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4e4e4e]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Career Timeline */}
      <section
        id="career-timeline"
        className="mx-auto max-w-[1160px] scroll-mt-24 px-6 py-14 md:px-10 md:py-20"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#5f6368] uppercase">
              CAREER TIMELINE
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.035em] text-[#1a1a1a]">
              Experience
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('case-studies')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#e8dfd5] bg-white px-5 py-2 text-xs font-semibold text-[#1a1a1a] transition-colors hover:bg-[#e8dfd5] cursor-pointer"
          >
            <span>Explore case studies</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 space-y-4">
          {ABOUT_TIMELINE.map((entry) => (
            <article
              key={`${entry.period}-${entry.role}`}
              className="grid grid-cols-1 gap-4 rounded-[22px] border border-[#e8dfd5] bg-white p-6 md:grid-cols-12 md:gap-8 md:p-8"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-[11px] font-medium tracking-wider text-[#5f6368] uppercase">
                  {entry.period === 'EARLIER CAREER' ? '2006–2016' : entry.period}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-[#1a1a1a]">
                  {entry.period === 'EARLIER CAREER' ? 'Earlier Career' : entry.role}
                </h3>
                {entry.period !== 'EARLIER CAREER' && (
                  <p className="mt-0.5 text-sm text-[#5f6368]">
                    {entry.organization}
                  </p>
                )}
              </div>

              <div className="md:col-span-8">
                <p className="text-sm leading-relaxed text-[#4e4e4e] md:text-[15px]">
                  {entry.description}
                </p>
                {entry.period === 'EARLIER CAREER' && (
                  <ul className="mt-4 divide-y divide-[#e8dfd5] border-t border-[#e8dfd5]">
                    {[
                      ['Creative Digital Designer', 'Algebra Consulting', '2016'],
                      ['UI/UX Designer', 'Webarts', '2015'],
                      ['UI/UX Designer', 'Falcon Brokers (Financial Services)', '2012–2015'],
                      ['Stage & Set Designer (TV, Theatre & Events)', 'AVS/Stagecraft', '2008–2012'],
                      ['Visual 3D Immersive Designer', 'Hypermedia', '2006–2008'],
                    ].map(([role, organization, period]) => (
                      <li key={organization} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 text-sm leading-relaxed">
                        <span className="min-w-0">
                          <span className="font-semibold text-[#1a1a1a]">{role}</span>
                          <span className="text-[#4e4e4e]"> — {organization}</span>
                        </span>
                        <span className="shrink-0 text-[#5f6368] tabular-nums">{period}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {entry.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.links.map((link) => (
                      <span
                        key={link.label}
                        className="inline-flex min-h-[34px] items-center rounded-full bg-[#e8dfd5] px-3.5 py-1 text-xs font-medium text-[#1a1a1a]"
                      >
                        {link.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dark Charcoal CTA Banner */}
      <section className="mx-auto max-w-[1160px] px-6 pt-8 pb-20 md:px-10 md:pb-24">
        <div className="relative overflow-hidden rounded-[26px] bg-[#141414] p-8 text-white md:flex md:items-center md:justify-between md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-20 h-64 w-64 rounded-full bg-[#48f08b]/20"
          />

          <div className="relative z-10 max-w-[520px]">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-zinc-300 uppercase">
              AVAILABLE FOR PRODUCT DESIGN &amp; ADVISORY
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-white md:text-5xl">
              Let&apos;s build something simple together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 md:text-base">
              Based in London, collaborating with product, design, and
              engineering leaders worldwide.
            </p>
          </div>

          <div className="relative z-10 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-0 md:flex-col md:items-end">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="gl-accent-ink inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#48f08b] px-6 py-2.5 text-sm font-semibold text-[#1a1a1a] transition-colors hover:bg-[#6ef5a4] whitespace-nowrap"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-[#232323] px-5 py-2.5 text-sm font-medium text-white tabular-nums transition-colors hover:bg-white hover:text-[#1a1a1a] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{CONTACT_PHONE}</span>
              </a>
              <a
                href={CONTACT_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-[#232323] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#1a1a1a] whitespace-nowrap"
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
                className="min-h-[44px] rounded-full border border-white/20 bg-[#232323] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#1a1a1a] cursor-pointer whitespace-nowrap"
              >
                Schedule a call
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} activeRoute="about" />
    </div>
  );
}

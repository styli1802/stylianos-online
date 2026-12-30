import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CalScheduler } from '../components/CalScheduler';
import { Footer } from '../components/Footer';
import {
  CONTACT_EMAIL,
  CONTACT_LINKEDIN,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from '../data/stylianosData';
import type {
  ContactFormData,
  ContactFormErrors,
  PageRoute,
} from '../types/portfolio';
import { hasErrors, validateContactForm } from '../utils/portfolioLogic';

interface ContactPageProps {
  onNavigate: (route: PageRoute, caseStudyId?: string) => void;
}

const TOPICS: ContactFormData['topic'][] = [
  'Product Design',
  'Design Systems',
  'CRO Audit',
  'Advisory',
];

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    topic: 'Product Design',
    name: '',
    email: '',
    details: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<ContactFormData | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);
    if (hasErrors(validationErrors)) {
      return;
    }
    setSubmitted(formData);
  };

  return (
    <div className="min-h-screen bg-[#f3efea] text-[#1a1a1a]">
      {/* Hero with floating geometric shapes matching labs.google */}
      <section className="relative overflow-hidden px-6 pt-32 pb-14 md:px-10 md:pt-36 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 top-16 hidden h-36 w-36 rounded-full bg-[#fcc934] md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 top-20 hidden h-28 w-28 rounded-full bg-[#1b4ea1] md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-14 hidden h-36 w-36 bg-[#ff7a45] md:block"
          style={{
            clipPath:
              'polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[4%] bottom-4 hidden h-28 w-28 rounded-[28px] bg-[#ffbdf9] md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[6%] bottom-6 hidden h-32 w-32 rounded-[32px] bg-[#48f08b] rotate-12 md:block"
        />

        <div className="relative z-10 mx-auto max-w-[780px] text-center">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5f6368] uppercase">
            GET IN TOUCH · LONDON, UK
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5.2vw,4.1rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#1a1a1a]">
            Stay connected &amp; build something simple.
          </h1>
          <p className="mx-auto mt-5 max-w-[48ch] text-base leading-relaxed text-[#4e4e4e]">
            Available for senior product design, design systems, CRO strategy,
            and advisory partnerships.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('contact-calendar')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="min-h-[42px] w-full max-w-[240px] rounded-full bg-[#e8dfd5] px-6 py-2 text-sm font-medium text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white cursor-pointer sm:w-auto"
            >
              Book a 30-min call
            </button>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('contact-brief')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="min-h-[42px] w-full max-w-[240px] rounded-full bg-[#e8dfd5] px-6 py-2 text-sm font-medium text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white cursor-pointer sm:w-auto"
            >
              Send a project brief
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              aria-label="Email Stylianos"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e8dfd5] bg-white text-[#1a1a1a] hover:bg-[#e8dfd5] transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              aria-label="View About page"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e8dfd5] bg-white text-[#1a1a1a] hover:bg-[#e8dfd5] transition-colors cursor-pointer"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#e8dfd5] bg-white px-4 py-1.5 text-xs font-medium text-[#1a1a1a] hover:bg-[#e8dfd5] transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0d8a42]" aria-hidden="true" />
                  <span>Copied {CONTACT_EMAIL}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </>
              )}
            </button>
            <a
              href={CONTACT_PHONE_HREF}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#e8dfd5] bg-white px-4 py-1.5 text-xs font-medium text-[#1a1a1a] tabular-nums hover:bg-[#e8dfd5] transition-colors"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{CONTACT_PHONE}</span>
            </a>
            <a
              href={CONTACT_LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#e8dfd5] bg-white px-4 py-1.5 text-xs font-medium text-[#1a1a1a] hover:bg-[#e8dfd5] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* Split Direct Contact + Project Brief Form */}
      <section
        id="contact-brief"
        className="mx-auto max-w-[1040px] scroll-mt-24 px-6 pb-20 md:px-10"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Dark Direct Contact Card */}
          <div className="flex flex-col justify-between rounded-[24px] bg-[#141414] p-7 text-white lg:col-span-5 md:p-8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold tracking-[0.12em] text-zinc-300 uppercase">
                  DIRECT CONTACT
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1a3326] px-3 py-1 text-[11px] font-medium text-[#48f08b]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#48f08b]"
                  />
                  <span>Open for Q1 2027</span>
                </span>
              </div>

              <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                Tell me what you&apos;re building.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                Share a quick outline of your product, timeline, or design
                challenge. I reply personally within 24 hours.
              </p>
            </div>

            <div className="mt-10 space-y-5 border-t border-white/10 pt-6">
              <ul className="space-y-2.5 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-white hover:underline break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <a
                    href={CONTACT_PHONE_HREF}
                    className="tabular-nums hover:text-white hover:underline"
                  >
                    {CONTACT_PHONE}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <a
                    href={CONTACT_LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    linkedin.com/in/stylianos-savvides
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>London, United Kingdom · Europe/London (GMT)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Typical response within 1 business day</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2">
                {['Design Systems', 'CRO & Growth', '0 → 1 Product'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-200"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* White Brief Form Card */}
          <div className="rounded-[24px] border border-[#e8dfd5] bg-white p-7 lg:col-span-7 md:p-8">
            {submitted ? (
              <div role="status" className="flex h-full flex-col justify-center py-8">
                <span className="gl-accent-ink inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#48f08b] text-[#1a1a1a]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-extrabold text-[#1a1a1a]">
                  Brief received, {submitted.name}.
                </h3>
                <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-[#4e4e4e]">
                  Your inquiry about{' '}
                  <strong className="text-[#1a1a1a]">{submitted.topic}</strong>{' '}
                  is saved locally in this preview. Replies normally go to{' '}
                  <strong className="text-[#1a1a1a]">{submitted.email}</strong>{' '}
                  within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setFormData({
                      topic: 'Product Design',
                      name: '',
                      email: '',
                      details: '',
                    });
                  }}
                  className="mt-6 w-fit rounded-full border border-[#e8dfd5] px-5 py-2 text-xs font-semibold text-[#1a1a1a] hover:bg-[#e8dfd5] cursor-pointer"
                >
                  Send another brief
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-5">
                <fieldset>
                  <legend className="text-[10px] font-semibold tracking-[0.12em] text-[#5f6368] uppercase">
                    TOPIC
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const active = formData.topic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setFormData({ ...formData, topic })}
                          className={`min-h-[34px] rounded-full px-4 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#1a1a1a] text-white'
                              : 'bg-[#e8dfd5] text-[#323232] hover:bg-[#ddd3c7]'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#1a1a1a]"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      aria-invalid={Boolean(errors.name)}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) {
                          setErrors({ ...errors, name: undefined });
                        }
                      }}
                      placeholder="Alex Morgan"
                      className={`mt-1.5 w-full min-h-[44px] rounded-xl border bg-[#f3efea] px-4 py-2.5 text-sm text-[#1a1a1a] placeholder:text-[#8c8982] ${
                        errors.name ? 'border-red-600' : 'border-[#e8dfd5]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#1a1a1a]"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      aria-invalid={Boolean(errors.email)}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) {
                          setErrors({ ...errors, email: undefined });
                        }
                      }}
                      placeholder="alex@company.com"
                      className={`mt-1.5 w-full min-h-[44px] rounded-xl border bg-[#f3efea] px-4 py-2.5 text-sm text-[#1a1a1a] placeholder:text-[#8c8982] ${
                        errors.email ? 'border-red-600' : 'border-[#e8dfd5]'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-medium text-[#1a1a1a]"
                  >
                    Project details
                  </label>
                  <textarea
                    id="contact-details"
                    rows={5}
                    required
                    value={formData.details}
                    aria-invalid={Boolean(errors.details)}
                    onChange={(e) => {
                      setFormData({ ...formData, details: e.target.value });
                      if (errors.details) {
                        setErrors({ ...errors, details: undefined });
                      }
                    }}
                    placeholder="Tell me about your goals, timeline, and what success looks like..."
                    className={`mt-1.5 w-full rounded-xl border bg-[#f3efea] px-4 py-3 text-sm text-[#1a1a1a] placeholder:text-[#8c8982] ${
                      errors.details ? 'border-red-600' : 'border-[#e8dfd5]'
                    }`}
                  />
                  {errors.details && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.details}
                    </p>
                  )}
                </div>

                <div className="flex flex-col-reverse items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#5f6368]">
                    Or email{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-medium text-[#1a1a1a] hover:underline"
                    >
                      {CONTACT_EMAIL}
                    </a>{' '}
                    directly
                  </p>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1a1a1a] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#323232] cursor-pointer sm:w-auto whitespace-nowrap"
                  >
                    <span>Send project brief</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Live Calendar section */}
      <section
        id="contact-calendar"
        className="scroll-mt-16 bg-[#e8dfd5]/70 px-6 py-20 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-[1040px]">
          <div className="text-center">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5f6368] uppercase">
              LIVE CALENDAR
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.035em] text-[#1a1a1a] md:text-5xl">
              Prefer a quick call?
            </h2>
            <p className="mx-auto mt-3 max-w-[48ch] text-sm leading-relaxed text-[#4e4e4e] md:text-base">
              Pick a 30-minute slot in London time (GMT) to discuss scope,
              availability, or a design review.
            </p>
          </div>

          <div className="mt-10">
            <CalScheduler />
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} activeRoute="contact" />
    </div>
  );
}

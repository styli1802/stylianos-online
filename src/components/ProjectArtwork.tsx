import type { ArtworkKind } from '../types/portfolio';

interface ProjectArtworkProps {
  kind: ArtworkKind;
  className?: string;
}

export function ProjectArtwork({ kind, className = '' }: ProjectArtworkProps) {
  if (kind === 'beyond-checkout') {
    return (
      <div
        className={`artwork-light-surface flex h-full w-full items-center justify-center overflow-hidden bg-[#f2f0ea] p-2 ${className}`}
      >
        <img
          src="/assets/beyond-checkout/account-dashboard-responsive.png"
          alt="Currys redesigned My Account dashboard across mobile portrait and landscape"
          className="h-full w-full object-contain object-center"
        />
      </div>
    );
  }

  if (kind === 'app-redesign') {
    return (
      <div
        className={`artwork-light-surface flex h-full w-full items-center justify-center overflow-hidden bg-[#eae8e1] ${className}`}
      >
        <img
          src="/assets/app-redesign/cinema-before-after.png"
          alt="Compare the Market app cinema showtimes before and after redesign"
          className="h-full w-full object-cover object-center"
        />
      </div>
    );
  }

  if (kind === 'cro-ab') {
    return (
      <div
        className={`artwork-light-surface flex h-full w-full items-center justify-center overflow-hidden bg-white p-1.5 ${className}`}
      >
        <img
          src="/assets/aistudio/Compare_the_Market_CTA_Test_ca372958.png"
          alt="Compare the Market mobile car insurance CTA hierarchy test — dual primary buttons vs primary + outlined secondary"
          className="h-full w-full object-contain object-center"
        />
      </div>
    );
  }

  if (kind === 'suricata-import') {
    return (
      <div
        className={`artwork-light-surface flex h-full w-full items-center justify-center overflow-hidden bg-[#e6e4de] ${className}`}
      >
        <img
          src="/assets/aistudio/suricata-import-plugin_c476fbc0.png"
          alt="Suricata 2.1 Figma import plugin and starter workspace"
          className="h-full w-full object-cover object-bottom"
        />
      </div>
    );
  }

  if (kind === 'ai-personalisation') {
    return (
      <div
        className={`artwork-light-surface flex h-full w-full items-center justify-center overflow-hidden bg-white p-1 ${className}`}
      >
        <img
          src="/assets/aistudio/DQAUdgeAPg9oMyQMTsyT34nZLgA_4fc23c15.png"
          alt="Currys PlayStation 5 product page with ML-driven accessory and game recommendations"
          className="h-full w-full object-contain object-center"
        />
      </div>
    );
  }

  if (kind === 'currys-ar') {
    return (
      <div
        className={`artwork-light-surface flex h-full w-full items-center justify-center overflow-hidden bg-[#eae8e1] ${className}`}
      >
        <img
          src="/assets/currys-ar/ar-speaker-room-preview.jpg"
          alt="Currys PC World Point & Place AR speaker preview in a living room"
          className="h-full w-full object-cover object-center"
        />
      </div>
    );
  }

  if (kind === 'id-mobile') {
    return (
      <div
        className={`artwork-light-surface flex h-full w-full items-center justify-center overflow-hidden bg-[#eae8e1] ${className}`}
      >
        <img
          src="/assets/id-mobile/id-mobile-logo-grid.png"
          alt="iD Mobile logo evolution construction grid comparing previous and revised green wordmark"
          className="h-full w-full object-cover object-center"
        />
      </div>
    );
  }

  if (kind === 'nucleus-system') {
    return (
      <div
        className={`artwork-light-surface flex h-full w-full flex-col justify-between bg-[#f4f6f8] p-4 ${className}`}
      >
        <div className="flex items-start justify-between border-b border-zinc-200 pb-2">
          <div>
            <p className="text-[11px] font-extrabold tracking-tight text-zinc-900">
              Nucleus
            </p>
            <p className="text-[6.5px] text-zinc-500">
              Enterprise Design System
            </p>
          </div>
          <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[6.5px] font-semibold text-emerald-800">
            WCAG AA
          </span>
        </div>
        <div className="my-2 grid flex-1 grid-cols-12 gap-3">
          <div className="col-span-6 space-y-1.5">
            <div className="flex flex-wrap gap-1">
              <span className="rounded bg-[#2563eb] px-2 py-1 text-[6.5px] font-semibold text-white">
                Primary
              </span>
              <span className="rounded border border-zinc-300 bg-white px-2 py-1 text-[6.5px] font-semibold text-zinc-700">
                Secondary
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              <span className="rounded bg-[#161513] px-2 py-1 text-[6.5px] font-semibold text-white">
                Submit
              </span>
              <span className="rounded bg-[#38eb84] px-2 py-1 text-[6.5px] font-semibold text-[#111]">
                Active
              </span>
            </div>
            <div className="rounded border border-zinc-200 bg-white p-1.5">
              <div className="h-1.5 w-14 rounded bg-zinc-300" />
              <div className="mt-1 h-1.5 w-20 rounded bg-zinc-200" />
            </div>
          </div>
          <div className="col-span-6 flex flex-col justify-center space-y-1 border-l border-zinc-200 pl-3">
            <p className="text-[13px] font-extrabold leading-none text-zinc-900">
              Heading 1 (56px)
            </p>
            <p className="text-[10px] font-bold text-zinc-800">
              Heading 2 (40px)
            </p>
            <p className="text-[7.5px] text-zinc-600">Body Large (18/28px)</p>
            <p className="text-[6.5px] text-zinc-500">Body Small (14/20px)</p>
          </div>
        </div>
      </div>
    );
  }

  // token-map
  return (
    <div
      className={`artwork-light-surface grid h-full w-full grid-cols-12 gap-3 bg-[#e9e8e3] p-5 ${className}`}
    >
      <div className="col-span-7 grid grid-cols-3 gap-2">
        {['BUTTON', 'INPUT', 'MODAL', 'CARD', 'BADGE', 'TABLE'].map((label, idx) => (
          <div
            key={label}
            className="flex flex-col justify-between rounded bg-white p-2 shadow-xs"
          >
            <div
              className={`h-4 w-full rounded-sm ${
                idx === 1 || idx === 4 ? 'bg-[#2563eb]/20' : 'bg-zinc-200'
              }`}
            />
            <span className="mt-2 font-mono text-[6px] font-medium text-zinc-600">
              {label}
            </span>
          </div>
        ))}
      </div>
      <div className="col-span-5 grid grid-cols-2 gap-2">
        <div className="rounded bg-[#1e3a8a]" />
        <div className="rounded bg-[#2563eb]" />
        <div className="rounded bg-[#d6dce6]" />
        <div className="rounded bg-[#38eb84]/75" />
      </div>
    </div>
  );
}

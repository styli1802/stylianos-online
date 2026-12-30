import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { formatQuickLookSummary } from '../utils/portfolioLogic';

interface QuickLookModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onOpenFull: (caseStudyId: string) => void;
}

export function QuickLookModal({
  project,
  onClose,
  onOpenFull,
}: QuickLookModalProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setCopied(false);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, [project]);

  useEffect(() => {
    if (!project) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const { quickLook } = project;

  const handleCopySummary = async () => {
    const summaryText = formatQuickLookSummary(project);
    let didCopy = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(summaryText);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        didCopy = document.execCommand('copy');
      } catch {
        didCopy = false;
      }
      document.body.removeChild(textarea);
    }

    if (didCopy) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-look-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-[660px] flex-col overflow-hidden rounded-[24px] border border-[#e8dfd5] bg-white shadow-2xl">
        {/* Header bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#e8dfd5] px-5 py-4 sm:px-7">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="inline-flex shrink-0 items-center rounded-full border border-[#e8dfd5] bg-[#f3efea] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-[#1a1a1a] uppercase">
              {project.client}
            </span>
            <span className="font-mono text-[11px] text-[#5f6368]">
              60s Case Brief · Quick Look
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick look"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e8dfd5] bg-[#f8f6f2] text-[#1a1a1a] transition-colors hover:bg-[#e8dfd5] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <h3
            id="quick-look-title"
            className="font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.025em] text-[#1a1a1a] sm:text-[1.7rem]"
          >
            {quickLook.headline}
          </h3>
          <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#5f6368] sm:text-xs">
            {quickLook.roleLine}
          </p>

          {/* 3 KPI tiles */}
          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {quickLook.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-[12px] border border-[#e8dfd5] bg-[#f8f6f2] px-2.5 py-2.5 sm:rounded-[14px] sm:px-4 sm:py-3.5"
              >
                <p className="font-display text-[1.125rem] font-bold leading-none tracking-[-0.03em] text-[#1a1a1a] tabular-nums sm:text-[1.5rem]">
                  {kpi.value}
                </p>
                <p className="mt-1 text-[10px] leading-tight font-medium text-[#5f6368] sm:mt-1.5 sm:text-[11px]">
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>

          {/* 3 numbered brief cards */}
          <div className="mt-4 space-y-3">
            <div className="rounded-[14px] bg-[#f3efea] px-4 py-4 sm:px-5">
              <p className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#5f6368] uppercase">
                01 · Business problem
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#323232] sm:text-sm">
                {quickLook.businessProblem}
              </p>
            </div>

            <div className="rounded-[14px] bg-[#f3efea] px-4 py-4 sm:px-5">
              <p className="font-mono text-[10px] font-medium tracking-[0.08em] text-[#5f6368] uppercase">
                02 · Key trade-off
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#323232] sm:text-sm">
                {quickLook.keyTradeOff}
              </p>
            </div>

            <div className="rounded-[14px] bg-[#f3efea] px-4 py-4 sm:px-5">
              <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#0d8a42] uppercase">
                03 · Shipped delivery
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#323232] sm:text-sm">
                {quickLook.shippedDelivery}
              </p>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-col-reverse gap-2.5 border-t border-[#e8dfd5] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-7">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full border border-[#e8dfd5] bg-white px-4 py-1.5 text-xs font-medium text-[#1a1a1a] transition-colors hover:bg-[#e8dfd5] cursor-pointer sm:min-h-[38px] sm:w-auto"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#0d8a42]" aria-hidden="true" />
                <span>Copied summary</span>
              </>
            ) : (
              <span>Copy 3-bullet summary</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFull(project.caseStudyId);
            }}
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[#1a1a1a] px-5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#323232] cursor-pointer sm:min-h-[38px] sm:w-auto"
          >
            <span>Read full case study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

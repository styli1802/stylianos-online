import { useState, type FormEvent } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Video,
} from 'lucide-react';
import { TIME_SLOTS_24H } from '../data/stylianosData';
import {
  buildMonthGrid,
  formatSelectedDayHeading,
  formatTimeSlot,
  validateBookingGuest,
} from '../utils/portfolioLogic';

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export function CalScheduler() {
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // December (0-indexed)
  const [selectedIso, setSelectedIso] = useState('2026-12-21');
  const [use12h, setUse12h] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestErrors, setGuestErrors] = useState<{
    name?: string;
    email?: string;
  }>({});
  const [confirmedBooking, setConfirmedBooking] = useState<{
    date: string;
    time: string;
    name: string;
    email: string;
  } | null>(null);

  const monthCells = buildMonthGrid(viewYear, viewMonth);
  const monthHeading = new Date(viewYear, viewMonth, 1).toLocaleDateString(
    'en-GB',
    { month: 'long', year: 'numeric' }
  );

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
    setSelectedSlot(null);
  };

  const handleConfirm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedSlot) {
      return;
    }
    const errs = validateBookingGuest(guestName, guestEmail);
    setGuestErrors(errs);
    if (errs.name || errs.email) {
      return;
    }
    setConfirmedBooking({
      date: formatSelectedDayHeading(selectedIso),
      time: formatTimeSlot(selectedSlot, use12h),
      name: guestName.trim(),
      email: guestEmail.trim(),
    });
  };

  return (
    <div className="mx-auto w-full max-w-[920px] overflow-hidden rounded-[22px] border border-[#e8dfd5] bg-white shadow-sm">
      <div className="grid grid-cols-1 divide-y divide-[#e8dfd5] md:grid-cols-12 md:divide-x md:divide-y-0">
        {/* Left info column */}
        <div className="flex flex-col justify-between p-6 md:col-span-4 md:p-7">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="gl-pill-light inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1a1a1a] text-xs font-bold text-white">
                  S
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1a1a1a]">
                    Stylianos
                  </p>
                  <p className="truncate text-[11px] text-[#5f6368]">
                    cal.com/stylianos
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#e8dfd5] px-2.5 py-0.5 text-[11px] font-medium text-[#5f6368]">
                Cal.com
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#1a1a1a]">
              30 Min Discovery Call
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5f6368]">
              Chat about product design, CRO audits, design systems, or upcoming
              advisory work.
            </p>
          </div>

          <ul className="mt-6 space-y-2.5 border-t border-[#e8dfd5] pt-5 text-xs text-[#5f6368]">
            <li className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#5f6368]" aria-hidden="true" />
              <span>30m</span>
            </li>
            <li className="flex items-center gap-2">
              <Video className="h-3.5 w-3.5 text-[#5f6368]" aria-hidden="true" />
              <span>Google Meet</span>
            </li>
            <li className="flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-[#5f6368]" aria-hidden="true" />
              <span>Europe/London (GMT)</span>
            </li>
          </ul>
        </div>

        {/* Center calendar column */}
        <div className="p-6 md:col-span-5 md:p-7">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-base font-bold text-[#1a1a1a]">
              {monthHeading}
            </h4>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => shiftMonth(-1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e8dfd5] text-[#1a1a1a] transition-colors hover:bg-[#e8dfd5] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => shiftMonth(1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e8dfd5] text-[#1a1a1a] transition-colors hover:bg-[#e8dfd5] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-y-2 text-center">
            {WEEKDAYS.map((wd) => (
              <span
                key={wd}
                className="text-[10px] font-semibold tracking-wider text-[#5f6368]"
              >
                {wd}
              </span>
            ))}
            {monthCells.map((cell, idx) => {
              if (!cell.day || !cell.iso) {
                return <span key={`empty-${idx}`} />;
              }
              const isSelected = cell.iso === selectedIso;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={!cell.isAvailable}
                  onClick={() => {
                    setSelectedIso(cell.iso!);
                    setSelectedSlot(null);
                    setConfirmedBooking(null);
                  }}
                  aria-label={`${cell.day} ${monthHeading}${
                    cell.isAvailable ? ', available' : ', unavailable'
                  }`}
                  aria-pressed={isSelected}
                  className={`mx-auto inline-flex h-9 w-9 items-center justify-center rounded-lg text-xs font-medium tabular-nums transition-colors ${
                    isSelected
                      ? 'bg-[#1a1a1a] text-white cursor-pointer'
                      : cell.isAvailable
                      ? 'bg-[#e8dfd5] text-[#1a1a1a] hover:bg-[#ddd3c7] cursor-pointer'
                      : 'text-zinc-400/70 cursor-not-allowed'
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right slots / booking column */}
        <div className="p-6 md:col-span-3 md:p-7">
          {confirmedBooking ? (
            <div className="flex h-full flex-col justify-between">
              <div>
                <span className="gl-accent-ink inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#48f08b] text-[#1a1a1a]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <h4 className="mt-3 font-display text-base font-bold text-[#1a1a1a]">
                  Call requested
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5f6368]">
                  {confirmedBooking.date} at {confirmedBooking.time} (GMT) held
                  locally for {confirmedBooking.name}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmedBooking(null);
                  setSelectedSlot(null);
                  setGuestName('');
                  setGuestEmail('');
                }}
                className="mt-5 w-full rounded-full border border-[#e8dfd5] py-2 text-xs font-semibold text-[#1a1a1a] hover:bg-[#e8dfd5] cursor-pointer"
              >
                Pick another time
              </button>
            </div>
          ) : selectedSlot ? (
            <form onSubmit={handleConfirm} noValidate className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1a1a1a]">
                  {formatSelectedDayHeading(selectedIso)} ·{' '}
                  {formatTimeSlot(selectedSlot, use12h)}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSlot(null)}
                  className="text-[11px] text-[#5f6368] underline cursor-pointer"
                >
                  Change
                </button>
              </div>
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-[11px] font-medium text-[#5f6368]"
                >
                  Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="mt-1 w-full rounded-lg border border-[#e8dfd5] bg-[#f3efea] px-3 py-2 text-xs text-[#1a1a1a]"
                />
                {guestErrors.name && (
                  <p className="mt-1 text-[10px] text-red-700">
                    {guestErrors.name}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-[11px] font-medium text-[#5f6368]"
                >
                  Email
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1 w-full rounded-lg border border-[#e8dfd5] bg-[#f3efea] px-3 py-2 text-xs text-[#1a1a1a]"
                />
                {guestErrors.email && (
                  <p className="mt-1 text-[10px] text-red-700">
                    {guestErrors.email}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#1a1a1a] py-2 text-xs font-semibold text-white hover:bg-[#323232] cursor-pointer"
              >
                Confirm 30m call
              </button>
            </form>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[#1a1a1a]">
                  {formatSelectedDayHeading(selectedIso)}
                </span>
                <div
                  role="group"
                  aria-label="Time format"
                  className="inline-flex rounded-full bg-[#e8dfd5] p-0.5 text-[10px] font-semibold"
                >
                  <button
                    type="button"
                    aria-pressed={use12h}
                    onClick={() => setUse12h(true)}
                    className={`rounded-full px-2 py-0.5 cursor-pointer transition-colors ${
                      use12h ? 'bg-white text-[#1a1a1a] shadow-xs' : 'text-[#5f6368]'
                    }`}
                  >
                    12h
                  </button>
                  <button
                    type="button"
                    aria-pressed={!use12h}
                    onClick={() => setUse12h(false)}
                    className={`rounded-full px-2 py-0.5 cursor-pointer transition-colors ${
                      !use12h ? 'bg-white text-[#1a1a1a] shadow-xs' : 'text-[#5f6368]'
                    }`}
                  >
                    24h
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-1">
                {TIME_SLOTS_24H.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className="w-full rounded-full border border-[#e8dfd5] bg-white py-2 text-center text-xs font-medium text-[#1a1a1a] tabular-nums transition-colors hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white cursor-pointer"
                  >
                    {formatTimeSlot(slot, use12h)}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

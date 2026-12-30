import type {
  CalendarCell,
  ContactFormData,
  ContactFormErrors,
  PortfolioProject,
  ProjectFilter,
} from '../types/portfolio';

export const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'CRO & E-com',
  'Design Systems',
  'AI & AR',
];

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  filter: ProjectFilter
): PortfolioProject[] {
  if (filter === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === filter);
}

export function formatTimeSlot(slot24h: string, use12h: boolean): string {
  if (!use12h) {
    return slot24h;
  }
  const [hoursStr, minutesStr] = slot24h.split(':');
  const hours = Number.parseInt(hoursStr, 10);
  if (Number.isNaN(hours)) {
    return slot24h;
  }
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const normalized = hours % 12 === 0 ? 12 : hours % 12;
  return `${normalized}:${minutesStr} ${suffix}`;
}

export function buildMonthGrid(year: number, monthIndex: number): CalendarCell[] {
  const firstDay = new Date(year, monthIndex, 1);
  const startWeekday = firstDay.getDay(); // 0 = Sun .. 6 = Sat
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: CalendarCell[] = [];

  for (let i = 0; i < startWeekday; i += 1) {
    cells.push({ day: null, iso: null, isAvailable: false });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const weekday = new Date(year, monthIndex, day).getDay();
    const isWeekday = weekday >= 1 && weekday <= 5;
    // Match December 2026 screenshot availability: weekdays from 21 onward,
    // or any weekday in future months beyond Dec 2026.
    const isCurrentMonth = year === 2026 && monthIndex === 11;
    const isPastMonth = year < 2026 || (year === 2026 && monthIndex < 11);
    const isAvailable =
      !isPastMonth && isWeekday && (!isCurrentMonth || day >= 21);

    const monthPadded = String(monthIndex + 1).padStart(2, '0');
    const dayPadded = String(day).padStart(2, '0');
    cells.push({
      day,
      iso: `${year}-${monthPadded}-${dayPadded}`,
      isAvailable,
    });
  }

  return cells;
}

export function formatSelectedDayHeading(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map((v) => Number.parseInt(v, 10));
  if (!y || !m || !d) {
    return isoDate;
  }
  const date = new Date(y, m - 1, d);
  const weekday = date.toLocaleDateString('en-GB', { weekday: 'short' });
  return `${weekday} ${d}`;
}

export function formatLondonClock(now: Date): string {
  const formatted = now.toLocaleTimeString('en-GB', {
    timeZone: 'Europe/London',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `LDN ${formatted.toUpperCase()}`;
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (data.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!data.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (data.details.trim().length < 15) {
    errors.details = 'Please share a brief overview (at least 15 characters).';
  }
  return errors;
}

export function hasErrors(errors: ContactFormErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export function validateBookingGuest(name: string, email: string): {
  name?: string;
  email?: string;
} {
  const errors: { name?: string; email?: string } = {};
  if (name.trim().length < 2) {
    errors.name = 'Enter your name to reserve this slot.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  return errors;
}

export function formatQuickLookSummary(project: PortfolioProject): string {
  const { quickLook } = project;
  const kpiLine = quickLook.kpis
    .map((kpi) => `${kpi.value} ${kpi.label}`)
    .join(' · ');

  return [
    `${project.client} — ${quickLook.headline}`,
    `${quickLook.roleLine}`,
    `Impact: ${kpiLine}`,
    '',
    `• Business problem: ${quickLook.businessProblem}`,
    `• Key trade-off: ${quickLook.keyTradeOff}`,
    `• Shipped delivery: ${quickLook.shippedDelivery}`,
  ].join('\n');
}

export function getArcCardOffset(
  index: number,
  activeIndex: number,
  total: number
): number {
  if (total <= 1) {
    return 0;
  }
  const raw = index - activeIndex;
  // Use seamless circular wrapping when there are 3+ cards in the arc
  if (total >= 3) {
    const wrapped = ((raw % total) + total) % total;
    return wrapped > total / 2 ? wrapped - total : wrapped;
  }
  return raw;
}

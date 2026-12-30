import test from 'node:test';
import assert from 'node:assert/strict';
import type { PortfolioProject } from '../types/portfolio';
import {
  buildMonthGrid,
  filterPortfolioProjects,
  formatQuickLookSummary,
  formatSelectedDayHeading,
  formatTimeSlot,
  getArcCardOffset,
  hasErrors,
  validateBookingGuest,
  validateContactForm,
} from './portfolioLogic';

const mockQuickLook = {
  headline: 'Sample brief headline',
  roleLine: 'Senior Product Designer · 2022 – 2023',
  kpis: [
    { value: '+68%', label: 'Cover Engagement' },
    { value: '-25%', label: 'Checkout Drop-off' },
    { value: '$2M+', label: 'Annualised Lift' },
  ],
  businessProblem: 'Customers abandoned quotes early.',
  keyTradeOff: 'Cut optional add-on prompts.',
  shippedDelivery: 'Shipped 3-stage progressive flow.',
};

const mockProjects: PortfolioProject[] = [
  {
    id: 'cro',
    eyebrow: '68% ENGAGEMENT LIFT',
    title: 'CRO Strategy & A/B Test Design',
    summary: 'Funnel improvements.',
    category: 'CRO & E-com',
    artwork: 'cro-ab',
    client: 'Compare the Market',
    year: '2023',
    impactLabel: '68% lift',
    caseStudyId: 'cro-ab',
    quickLook: mockQuickLook,
  },
  {
    id: 'suricata',
    eyebrow: '15+ ENTERPRISE TEAMS',
    title: 'Enterprise Design Systems',
    summary: 'Design system.',
    category: 'Design Systems',
    artwork: 'suricata-import',
    client: 'Compare the Market',
    year: '2023',
    impactLabel: '40% faster',
    caseStudyId: 'suricata',
    quickLook: mockQuickLook,
  },
  {
    id: 'ai',
    eyebrow: '3X ENGAGEMENT LIFT',
    title: 'AI-Driven Personalisation',
    summary: 'ML engine.',
    category: 'AI & AR',
    artwork: 'ai-personalisation',
    client: 'Currys',
    year: '2021',
    impactLabel: '3x lift',
    caseStudyId: 'ai-personalisation',
    quickLook: mockQuickLook,
  },
];

test('filterPortfolioProjects returns all items for All and filters by category', () => {
  assert.equal(filterPortfolioProjects(mockProjects, 'All').length, 3);
  assert.deepEqual(
    filterPortfolioProjects(mockProjects, 'Design Systems').map((p) => p.id),
    ['suricata']
  );
  assert.deepEqual(
    filterPortfolioProjects(mockProjects, 'AI & AR').map((p) => p.id),
    ['ai']
  );
});

test('formatTimeSlot converts between 24h and 12h cleanly', () => {
  assert.equal(formatTimeSlot('09:30', false), '09:30');
  assert.equal(formatTimeSlot('09:30', true), '9:30 AM');
  assert.equal(formatTimeSlot('14:00', true), '2:00 PM');
  assert.equal(formatTimeSlot('12:00', true), '12:00 PM');
});

test('buildMonthGrid matches December 2026 weekday availability from design', () => {
  const decCells = buildMonthGrid(2026, 11);
  // Dec 1, 2026 is a Tuesday (2 leading nulls)
  assert.equal(decCells[0].day, null);
  assert.equal(decCells[1].day, null);
  assert.equal(decCells[2].day, 1);
  const dec21 = decCells.find((c) => c.day === 21);
  const dec20 = decCells.find((c) => c.day === 20);
  const dec26 = decCells.find((c) => c.day === 26);
  assert.equal(dec21?.isAvailable, true);
  assert.equal(dec20?.isAvailable, false);
  assert.equal(dec26?.isAvailable, false);
});

test('formatSelectedDayHeading formats Mon 21', () => {
  assert.equal(formatSelectedDayHeading('2026-12-21'), 'Mon 21');
});

test('validateContactForm enforces required fields and email format', () => {
  const bad = validateContactForm({
    topic: 'Product Design',
    name: 'A',
    email: 'bad',
    details: 'short',
  });
  assert.equal(hasErrors(bad), true);
  assert.ok(bad.name);
  assert.ok(bad.email);
  assert.ok(bad.details);

  const ok = validateContactForm({
    topic: 'Design Systems',
    name: 'Alex Morgan',
    email: 'alex@company.com',
    details: 'We are scaling our component library across six product squads.',
  });
  assert.equal(hasErrors(ok), false);
});

test('validateBookingGuest validates name and email', () => {
  assert.ok(validateBookingGuest('', 'nope').name);
  assert.ok(validateBookingGuest('Alex', 'nope').email);
  assert.deepEqual(validateBookingGuest('Alex', 'alex@company.com'), {});
});

test('formatQuickLookSummary outputs header, KPIs, and 3 labelled bullets', () => {
  const text = formatQuickLookSummary(mockProjects[0]);
  assert.ok(text.includes('Compare the Market — Sample brief headline'));
  assert.ok(text.includes('+68% Cover Engagement · -25% Checkout Drop-off · $2M+ Annualised Lift'));
  assert.ok(text.includes('• Business problem: Customers abandoned quotes early.'));
  assert.ok(text.includes('• Key trade-off: Cut optional add-on prompts.'));
  assert.ok(text.includes('• Shipped delivery: Shipped 3-stage progressive flow.'));
});

test('getArcCardOffset wraps seamlessly for 3+ cards and stays linear for 2 cards', () => {
  assert.equal(getArcCardOffset(1, 1, 5), 0);
  assert.equal(getArcCardOffset(2, 1, 5), 1);
  assert.equal(getArcCardOffset(0, 1, 5), -1);
  assert.equal(getArcCardOffset(4, 0, 5), -1);
  assert.equal(getArcCardOffset(0, 4, 5), 1);
  assert.equal(getArcCardOffset(3, 1, 5), 2);
  assert.equal(getArcCardOffset(0, 1, 2), -1);
  assert.equal(getArcCardOffset(1, 0, 2), 1);
});

// Hearth & Ledger — the Alvarez household's budget data.
//
// A fictional four-person household (Maya and Daniel Alvarez, two children)
// in November 2026. Every figure is a fixed part of the site: nothing is
// fetched, so the site works with no network at all. Amounts are US dollars.

export const HOUSEHOLD = {
  name: 'The Alvarez Household',
  members: 'Maya & Daniel Alvarez, Sofia (9) and Leo (6)',
  home: 'Three-bedroom house, Maplewood',
  month: 'November 2026',
  currency: 'USD',
};

// Monthly income: two salaries, after tax.
export const INCOME = [
  { source: 'Maya — product designer, Northwind Studio', amount: 4600 },
  { source: 'Daniel — high-school teacher, Maplewood High', amount: 3250 },
];

// Budget categories for the current month: what was planned, what was spent.
export const CATEGORIES = [
  { id: 'housing', name: 'Housing', icon: '⌂', budget: 1850, spent: 1850, note: 'Mortgage, $1,850 fixed' },
  { id: 'groceries', name: 'Groceries', icon: '◍', budget: 720, spent: 648, note: 'Weekly shop at GreenMart' },
  { id: 'dining', name: 'Dining out', icon: '✦', budget: 260, spent: 293, note: 'Over by $33 — two takeaway nights' },
  { id: 'transport', name: 'Transport', icon: '➤', budget: 410, spent: 386, note: 'Fuel, bus passes, one oil change' },
  { id: 'utilities', name: 'Utilities', icon: '⚡', budget: 295, spent: 271, note: 'Electric, water, internet, phones' },
  { id: 'childcare', name: 'Childcare & school', icon: '✎', budget: 900, spent: 900, note: 'After-school care, fixed' },
  { id: 'entertainment', name: 'Entertainment', icon: '♪', budget: 180, spent: 142, note: 'Cinema, streaming, books' },
  { id: 'clothing', name: 'Clothing', icon: '✂', budget: 150, spent: 96, note: 'Winter coats for the kids' },
  { id: 'health', name: 'Health', icon: '+', budget: 220, spent: 184, note: 'Pharmacy, dentist check-up' },
  { id: 'savings', name: 'Savings', icon: '⬢', budget: 1200, spent: 1200, note: 'Moved to savings on payday' },
  { id: 'misc', name: 'Everything else', icon: '○', budget: 165, spent: 144, note: 'Gifts, household bits, haircuts' },
];

// October 2026, for the month switcher and the trend chart.
export const PREVIOUS_MONTH = {
  month: 'October 2026',
  income: 7850,
  spentByCategory: {
    housing: 1850, groceries: 701, dining: 241, transport: 402, utilities: 288,
    childcare: 900, entertainment: 165, clothing: 210, health: 149, savings: 1200, misc: 178,
  },
};

// Six-month spending trend (total spent, excluding savings).
export const TREND = [
  { month: 'Jun', spent: 5021 },
  { month: 'Jul', spent: 5188 },
  { month: 'Aug', spent: 5312 },
  { month: 'Sep', spent: 4996 },
  { month: 'Oct', spent: 5084 },
  { month: 'Nov', spent: 4914 },
];

// November 2026 transactions, newest first. Amounts are money out, except
// the two paydays.
export const TRANSACTIONS = [
  { date: '2026-11-26', payee: 'GreenMart — weekly shop', category: 'groceries', amount: 86.40 },
  { date: '2026-11-25', payee: 'Maplewood Cinema — family film night', category: 'entertainment', amount: 42.00 },
  { date: '2026-11-24', payee: 'Shell — fuel, Daniel’s car', category: 'transport', amount: 48.75 },
  { date: '2026-11-23', payee: 'Bright Dental — Leo check-up', category: 'health', amount: 65.00 },
  { date: '2026-11-22', payee: 'Noodle House — takeaway', category: 'dining', amount: 38.50 },
  { date: '2026-11-21', payee: 'GreenMart — weekly shop', category: 'groceries', amount: 94.20 },
  { date: '2026-11-20', payee: 'City Power — electricity', category: 'utilities', amount: 132.40 },
  { date: '2026-11-19', payee: 'Bookshop — Sofia’s birthday book', category: 'misc', amount: 24.99 },
  { date: '2026-11-18', payee: 'Metro Transit — monthly bus passes', category: 'transport', amount: 96.00 },
  { date: '2026-11-17', payee: 'GreenMart — weekly shop', category: 'groceries', amount: 78.55 },
  { date: '2026-11-16', payee: 'Northwind Studio — Maya’s salary', category: 'income', amount: -4600.00 },
  { date: '2026-11-15', payee: 'River Internet — broadband', category: 'utilities', amount: 79.00 },
  { date: '2026-11-14', payee: 'Kids’ Coats — winter coats, Sofia & Leo', category: 'clothing', amount: 96.00 },
  { date: '2026-11-13', payee: 'GreenMart — weekly shop', category: 'groceries', amount: 91.30 },
  { date: '2026-11-12', payee: 'Pasta Pronto — takeaway', category: 'dining', amount: 34.75 },
  { date: '2026-11-11', payee: 'CVS Pharmacy — prescriptions', category: 'health', amount: 42.30 },
  { date: '2026-11-10', payee: 'AutoCare — oil change', category: 'transport', amount: 89.00 },
  { date: '2026-11-09', payee: 'GreenMart — weekly shop', category: 'groceries', amount: 88.10 },
  { date: '2026-11-08', payee: 'StreamPlus — monthly subscription', category: 'entertainment', amount: 15.99 },
  { date: '2026-11-07', payee: 'Bella Italia — family dinner out', category: 'dining', amount: 86.40 },
  { date: '2026-11-06', payee: 'Maplewood Water — water bill', category: 'utilities', amount: 64.20 },
  { date: '2026-11-05', payee: 'GreenMart — weekly shop', category: 'groceries', amount: 82.45 },
  { date: '2026-11-04', payee: 'Gym — family membership', category: 'misc', amount: 58.00 },
  { date: '2026-11-03', payee: 'Maplewood High — Daniel’s salary', category: 'income', amount: -3250.00 },
  { date: '2026-11-02', payee: 'GreenMart — weekly shop', category: 'groceries', amount: 84.60 },
  { date: '2026-11-01', payee: 'First National — mortgage payment', category: 'housing', amount: 1850.00 },
  { date: '2026-11-01', payee: 'Little Oaks — after-school care', category: 'childcare', amount: 900.00 },
  { date: '2026-11-01', payee: 'Hearth Savings — monthly transfer', category: 'savings', amount: 1200.00 },
];

// Savings goals: what each is for, the target, and what is saved so far.
export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 12000, saved: 8450, note: 'Six months of essentials, for a rainy day' },
  { id: 'car', name: 'Next family car', target: 18000, saved: 6200, note: 'Replace the 2016 hatchback in 2027' },
  { id: 'trip', name: 'Summer trip — coast', target: 3500, saved: 1900, note: 'A week by the sea in July' },
  { id: 'kitchen', name: 'Kitchen remodel', target: 9000, saved: 1200, note: 'New counters and a dishwasher' },
];

// Bills due this month: amount, due day, and whether it is already paid.
export const BILLS = [
  { id: 'mortgage', name: 'Mortgage — First National', amount: 1850, due: 1, paid: true, autopay: true },
  { id: 'childcare', name: 'After-school care — Little Oaks', amount: 900, due: 1, paid: true, autopay: true },
  { id: 'savings', name: 'Savings transfer — Hearth Savings', amount: 1200, due: 1, paid: true, autopay: true },
  { id: 'gym', name: 'Gym — family membership', amount: 58, due: 5, paid: true, autopay: true },
  { id: 'streaming', name: 'StreamPlus subscription', amount: 15.99, due: 8, paid: true, autopay: true },
  { id: 'electric', name: 'Electricity — City Power', amount: 132.40, due: 12, paid: true, autopay: false },
  { id: 'internet', name: 'Broadband — River Internet', amount: 79, due: 15, paid: true, autopay: true },
  { id: 'water', name: 'Water — Maplewood Water', amount: 64.20, due: 18, paid: false, autopay: false },
  { id: 'phone', name: 'Mobile phones — two lines', amount: 112, due: 20, paid: false, autopay: true },
  { id: 'insurance', name: 'Home insurance — Shield Mutual', amount: 188, due: 25, paid: false, autopay: false },
];

// Plain-text money formatting: $1,234.56, or $1,234 when it is whole.
export function money(amount) {
  const negative = amount < 0;
  const abs = Math.abs(amount);
  const whole = Math.floor(abs).toLocaleString('en-US');
  const cents = abs % 1 === 0 ? '' : '.' + Math.round((abs % 1) * 100).toString().padStart(2, '0');
  return (negative ? '−$' : '$') + whole + cents;
}

// A ledger line: money in shows as +$4,600.00, money out as −$86.40.
export function ledgerAmount(amount) {
  return amount < 0 ? '+' + money(-amount) : '−' + money(amount);
}

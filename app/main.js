// Hearth & Ledger — the router and the state behind the pages.
//
// One household, one month at a time. The state starts as a copy of the
// November figures in data.js; the month switcher swaps in October's, and
// every control on the pages edits the state in memory and re-renders, so
// what you see is always what the numbers say.
//
// Routes:
//   #/                dashboard
//   #/budget          the month's envelopes
//   #/transactions    the ledger
//   #/goals           savings goals
//   #/bills           bills and subscriptions
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  HOUSEHOLD, INCOME, CATEGORIES, PREVIOUS_MONTH, TREND, TRANSACTIONS, GOALS, BILLS,
} from './data.js';
import { nav, dashboard, budgetPage, transactionsPage, goalsPage, billsPage, missing } from './views.js';

const app = document.getElementById('app');
const title = document.querySelector('title');

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function buildState(month) {
  const november = month === 'November 2026';
  const categories = clone(CATEGORIES);
  if (!november) {
    for (const c of categories) c.spent = PREVIOUS_MONTH.spentByCategory[c.id];
  }
  const transactions = november ? clone(TRANSACTIONS) : clone(TRANSACTIONS).filter((t) => t.category !== 'income');
  return {
    month,
    incomeTotal: INCOME.reduce((s, i) => s + i.amount, 0),
    categories,
    trend: clone(TREND),
    transactions,
    filtered: clone(transactions),
    goals: clone(GOALS),
    bills: clone(BILLS),
    categoryFilter: '',
    search: '',
    sortKey: 'date',
    sortDir: -1,
  };
}

let state = buildState(HOUSEHOLD.month);

function applyFilters() {
  let rows = state.transactions.filter((t) => {
    if (state.categoryFilter && t.category !== state.categoryFilter) return false;
    if (state.search && !t.payee.toLowerCase().includes(state.search.toLowerCase())) return false;
    return true;
  });
  const dir = state.sortDir;
  rows.sort((a, b) => {
    if (state.sortKey === 'amount') return (a.amount - b.amount) * dir;
    return a.date < b.date ? -dir : a.date > b.date ? dir : 0;
  });
  state.filtered = rows;
}

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return hash.split('?')[0];
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  let html;
  let pageTitle;
  if (route === '/') { html = dashboard(state); pageTitle = 'Dashboard'; }
  else if (route === '/budget') { html = budgetPage(state); pageTitle = 'Budget'; }
  else if (route === '/transactions') { applyFilters(); html = transactionsPage(state); pageTitle = 'Transactions'; }
  else if (route === '/goals') { html = goalsPage(state); pageTitle = 'Savings goals'; }
  else if (route === '/bills') { html = billsPage(state); pageTitle = 'Bills'; }
  else { html = missing(); pageTitle = 'Not found'; }
  app.innerHTML = nav(route) + html;
  title.textContent = `${pageTitle} | Hearth & Ledger`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function monthTotal() {
  return state.categories.reduce((s, c) => s + c.spent, 0);
}

app.addEventListener('click', (event) => {
  const monthButton = event.target.closest('[data-month]');
  if (monthButton) {
    state = buildState(monthButton.dataset.month);
    render();
    return;
  }
  const goalButton = event.target.closest('[data-goal]');
  if (goalButton) {
    const goal = state.goals.find((g) => g.id === goalButton.dataset.goal);
    if (goal) goal.saved = Math.min(goal.target, goal.saved + Number(goalButton.dataset.add));
    render();
    return;
  }
  const sortButton = event.target.closest('[data-sort]');
  if (sortButton) {
    const key = sortButton.dataset.sort;
    if (state.sortKey === key) state.sortDir *= -1;
    else { state.sortKey = key; state.sortDir = key === 'amount' ? -1 : -1; }
    render();
  }
});

app.addEventListener('change', (event) => {
  const budgetInput = event.target.closest('.budget-input');
  if (budgetInput) {
    const category = state.categories.find((c) => c.id === budgetInput.dataset.category);
    if (category) category.budget = Math.max(0, Number(budgetInput.value) || 0);
    render();
    return;
  }
  const billBox = event.target.closest('[data-bill]');
  if (billBox) {
    const bill = state.bills.find((b) => b.id === billBox.dataset.bill);
    if (bill) bill.paid = billBox.checked;
    render();
    return;
  }
  if (event.target.id === 'filter-category') {
    state.categoryFilter = event.target.value;
    render();
  }
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'filter-search') {
    state.search = event.target.value;
    applyFilters();
    const rows = document.querySelector('.ledger-table tbody');
    if (rows) {
      const out = state.filtered.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
      const inn = state.filtered.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
      const totals = document.querySelector('.filter-totals');
      if (totals) totals.innerHTML = `<strong>${state.filtered.length} shown</strong> · in $${inn.toLocaleString('en-US')} · out $${out.toLocaleString('en-US')}`;
      rows.innerHTML = state.filtered.map((t) => {
        const cat = state.categories.find((c) => c.id === t.category);
        const sign = t.amount < 0 ? '+' : '−';
        const abs = Math.abs(t.amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return `<tr><td>${t.date}</td><td>${t.payee}</td><td>${cat ? cat.name : 'Income'}</td><td class="amount ${t.amount < 0 ? 'in' : 'out'}">${sign}$${abs}</td></tr>`;
      }).join('') || '<tr><td colspan="4">Nothing matches — clear the search or pick another category.</td></tr>';
    }
  }
});

app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === 'add-transaction') {
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!amount || amount <= 0) return;
    const entry = {
      date: data.get('date'),
      payee: data.get('payee').trim(),
      category: data.get('category'),
      amount,
    };
    state.transactions.unshift(entry);
    const category = state.categories.find((c) => c.id === entry.category);
    if (category) category.spent = Math.round((category.spent + amount) * 100) / 100;
    state.categoryFilter = '';
    state.search = '';
    state.sortKey = 'date';
    state.sortDir = -1;
    form.reset();
    render();
  }
  if (form.id === 'add-goal') {
    const data = new FormData(form);
    const target = Number(data.get('target'));
    const saved = Math.min(target, Number(data.get('saved')) || 0);
    if (!target || target <= 0) return;
    state.goals.push({
      id: `goal-${Date.now()}`,
      name: data.get('name').trim(),
      target,
      saved,
      note: 'Added by the household',
    });
    form.reset();
    render();
  }
});

window.addEventListener('hashchange', render);
render();

// A tiny handle for the outside world (and the screenshots): the month's
// total spend, so a test can check the numbers add up.
window.__monthTotal = monthTotal;

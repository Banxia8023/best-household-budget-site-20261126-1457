// Hearth & Ledger — the five pages, each a function of the household state.
//
// The state is the month's categories, transactions, goals and bills, kept
// in memory by main.js. Every control on these pages works: the month
// switcher, the budget editor, the ledger's filters and add form, the goal
// buttons and the bill toggles all change what the page shows.

import { money, ledgerAmount } from './data.js';
import { donut, bars } from './charts.js';

export function nav(route) {
  const link = (hash, label) => `<a href="#${hash}"${route === hash ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<nav class="site-nav">
    ${link('/', 'Dashboard')}
    ${link('/budget', 'Budget')}
    ${link('/transactions', 'Transactions')}
    ${link('/goals', 'Goals')}
    ${link('/bills', 'Bills')}
  </nav>`;
}

function monthSummary(state) {
  const income = state.incomeTotal;
  const spent = state.categories.reduce((s, c) => s + c.spent, 0);
  const saved = state.categories.find((c) => c.id === 'savings').spent;
  const left = income - spent;
  const rate = Math.round((saved / income) * 100);
  return `<section class="cards">
    <article class="card"><span class="card-label">Income · ${state.month}</span><strong>${money(income)}</strong><span class="card-sub">two salaries, after tax</span></article>
    <article class="card"><span class="card-label">Spent</span><strong>${money(spent)}</strong><span class="card-sub">including ${money(saved)} moved to savings</span></article>
    <article class="card"><span class="card-label">Left over</span><strong>${money(left)}</strong><span class="card-sub">unassigned at month end</span></article>
    <article class="card"><span class="card-label">Savings rate</span><strong>${rate}%</strong><span class="card-sub">of income saved</span></article>
  </section>`;
}

export function dashboard(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const dueSoon = unpaid.reduce((s, b) => s + b.amount, 0);
  const recent = [...state.transactions].slice(0, 6);
  const goalsDone = state.goals.reduce((s, g) => s + g.saved, 0);
  const goalsTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <section class="page-head">
    <div>
      <h1>November, at a glance</h1>
      <p class="lede">The Alvarez household — income, spending, savings and what is still due, for ${state.month}.</p>
    </div>
    <div class="month-switch" role="group" aria-label="Choose month">
      <button data-month="October 2026" ${state.month === 'October 2026' ? 'aria-pressed="true"' : ''}>October</button>
      <button data-month="November 2026" ${state.month === 'November 2026' ? 'aria-pressed="true"' : ''}>November</button>
    </div>
  </section>
  ${monthSummary(state)}
  <section class="grid-two">
    <article class="panel"><h2>Where the money went</h2>${donut(state.categories)}
      <p class="fine">Savings is left out of the ring — it is money kept, not spent.</p></article>
    <article class="panel"><h2>Spending, last six months</h2>${bars(state.trend)}
      <p class="fine">Total spent each month, savings excluded. November is the lowest since June: fewer takeaways, no big clothing month.</p></article>
  </section>
  <section class="grid-two">
    <article class="panel"><h2>Still to pay</h2>
      <p class="big-number">${money(dueSoon)} <span>due before month end</span></p>
      <ul class="plain">${unpaid.map((b) => `<li><span>${b.name}</span><b>${money(b.amount)}</b><span class="muted">due ${b.due} Nov</span></li>`).join('')}</ul>
      <p><a class="button" href="#/bills">See all bills →</a></p></article>
    <article class="panel"><h2>Latest spending</h2>
      <ul class="plain">${recent.map((t) => `<li><span>${t.date.slice(5)} · ${t.payee}</span><b class="${t.amount < 0 ? 'in' : 'out'}">${ledgerAmount(t.amount)}</b></li>`).join('')}</ul>
      <p><a class="button" href="#/transactions">Full ledger →</a></p></article>
  </section>
  <section class="panel"><h2>Savings goals — ${money(goalsDone)} of ${money(goalsTarget)} saved</h2>
    <div class="goal-strip">${state.goals.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return `<div class="goal-mini"><span>${g.name}</span><div class="meter"><i style="width:${pct}%"></i></div><b>${pct}%</b></div>`;
    }).join('')}</div>
    <p><a class="button" href="#/goals">Manage goals →</a></p></section>`;
}

export function budgetPage(state) {
  const totalBudget = state.categories.reduce((s, c) => s + c.budget, 0);
  const totalSpent = state.categories.reduce((s, c) => s + c.spent, 0);
  return `
  <section class="page-head"><div>
    <h1>The November budget</h1>
    <p class="lede">Eleven envelopes, one for each part of the month. Change a budget amount and the totals update at once — the plan has to add up to the income.</p>
  </div></section>
  <section class="cards">
    <article class="card"><span class="card-label">Planned</span><strong>${money(totalBudget)}</strong><span class="card-sub">of ${money(state.incomeTotal)} income</span></article>
    <article class="card"><span class="card-label">Spent so far</span><strong>${money(totalSpent)}</strong><span class="card-sub">${money(state.incomeTotal - totalSpent)} unspent</span></article>
    <article class="card"><span class="card-label">Over budget</span><strong>${state.categories.filter((c) => c.spent > c.budget).length} categor${state.categories.filter((c) => c.spent > c.budget).length === 1 ? 'y' : 'ies'}</strong><span class="card-sub">dining out, by $33</span></article>
  </section>
  <section class="panel"><h2>Envelopes</h2>
  <table class="budget-table">
    <thead><tr><th>Category</th><th>Budgeted</th><th>Spent</th><th>Left</th><th>Used</th></tr></thead>
    <tbody>${state.categories.map((c) => {
      const left = c.budget - c.spent;
      const pct = Math.min(100, Math.round((c.spent / c.budget) * 100));
      const over = left < 0;
      return `<tr class="${over ? 'over' : ''}">
        <td><span class="cat-icon">${c.icon}</span> <strong>${c.name}</strong><br><span class="muted">${c.note}</span></td>
        <td><label class="visually-hidden" for="budget-${c.id}">Budget for ${c.name}</label><input id="budget-${c.id}" class="budget-input" type="number" min="0" step="10" value="${c.budget}" data-category="${c.id}"> </td>
        <td>${money(c.spent)}</td>
        <td class="${over ? 'over-amount' : ''}">${over ? '−' : ''}${money(Math.abs(left))}${over ? ' over' : ''}</td>
        <td><div class="meter"><i style="width:${pct}%"></i></div><span class="muted">${pct}%</span></td>
      </tr>`;
    }).join('')}</tbody>
  </table>
  <p class="fine">Tip: try raising Dining out to $300 — the “Planned” total moves with it, and the month still fits inside the $7,850 income.</p></section>`;
}

export function transactionsPage(state) {
  const cats = state.categories;
  const options = cats.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  const rows = state.filtered.map((t) => {
    const cat = cats.find((c) => c.id === t.category);
    return `<tr><td>${t.date}</td><td>${t.payee}</td><td>${cat ? cat.name : 'Income'}</td><td class="amount ${t.amount < 0 ? 'in' : 'out'}">${ledgerAmount(t.amount)}</td></tr>`;
  }).join('');
  const out = state.filtered.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const inn = state.filtered.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
  return `
  <section class="page-head"><div>
    <h1>The ledger</h1>
    <p class="lede">The month’s comings and goings, newest first. Filter it, search it, or add a transaction of your own — the totals below follow what you see.</p>
  </div></section>
  <section class="panel filters">
    <label>Category
      <select id="filter-category">
        <option value="">All categories</option>
        <option value="income">Income</option>
        ${options}
      </select>
    </label>
    <label>Search
      <input id="filter-search" type="search" placeholder="e.g. GreenMart" value="${state.search}">
    </label>
    <p class="filter-totals"><strong>${state.filtered.length} shown</strong> · in ${money(inn)} · out ${money(out)}</p>
  </section>
  <section class="panel">
    <table class="ledger-table">
      <thead><tr><th><button class="sort" data-sort="date">Date ↕</button></th><th>What</th><th>Category</th><th><button class="sort" data-sort="amount">Amount ↕</button></th></tr></thead>
      <tbody>${rows || '<tr><td colspan="4">Nothing matches — clear the search or pick another category.</td></tr>'}</tbody>
    </table>
  </section>
  <section class="panel"><h2>Add a transaction</h2>
    <form id="add-transaction" class="add-form">
      <label>Date <input name="date" type="date" value="2026-11-27" required></label>
      <label>What <input name="payee" type="text" placeholder="e.g. GreenMart — weekly shop" required></label>
      <label>Category
        <select name="category">${options}</select>
      </label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="52.40" required></label>
      <button type="submit">Add to the ledger</button>
    </form>
    <p class="fine">It appears at the top of the ledger at once, and the month’s spending total on the Dashboard moves with it.</p>
  </section>`;
}

export function goalsPage(state) {
  return `
  <section class="page-head"><div>
    <h1>Savings goals</h1>
    <p class="lede">Four things the household is saving for. Add money to a goal and watch its bar move — the emergency fund is the one that matters most.</p>
  </div></section>
  <section class="goals">
    ${state.goals.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      const remaining = g.target - g.saved;
      return `<article class="panel goal">
        <div class="goal-head"><h2>${g.name}</h2><span class="goal-pct">${pct}%</span></div>
        <p>${g.note}</p>
        <div class="meter big"><i style="width:${pct}%"></i></div>
        <p class="goal-numbers"><strong>${money(g.saved)}</strong> saved of ${money(g.target)} · <span class="muted">${money(remaining)} to go</span></p>
        <div class="goal-actions">
          <button data-goal="${g.id}" data-add="50">Add $50</button>
          <button data-goal="${g.id}" data-add="100">Add $100</button>
          <button data-goal="${g.id}" data-add="250">Add $250</button>
        </div>
      </article>`;
    }).join('')}
  </section>
  <section class="panel"><h2>Start a new goal</h2>
    <form id="add-goal" class="add-form">
      <label>Goal name <input name="name" type="text" placeholder="e.g. New bikes for the kids" required></label>
      <label>Target ($) <input name="target" type="number" min="1" step="50" placeholder="800" required></label>
      <label>Saved so far ($) <input name="saved" type="number" min="0" step="10" value="0" required></label>
      <button type="submit">Add goal</button>
    </form>
  </section>`;
}

export function billsPage(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const dueTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  return `
  <section class="page-head"><div>
    <h1>Bills &amp; subscriptions</h1>
    <p class="lede">Everything due in November, in due-date order. Tick a bill paid and the “still to pay” total drops — nothing here is a guess.</p>
  </div></section>
  <section class="cards">
    <article class="card"><span class="card-label">Still to pay</span><strong>${money(dueTotal)}</strong><span class="card-sub">${unpaid.length} bills left</span></article>
    <article class="card"><span class="card-label">Already paid</span><strong>${money(paidTotal)}</strong><span class="card-sub">${state.bills.length - unpaid.length} of ${state.bills.length} bills</span></article>
  </section>
  <section class="panel">
    <ul class="bill-list">
      ${state.bills.map((b) => `<li class="${b.paid ? 'paid' : 'due'}">
        <label class="bill-check"><input type="checkbox" data-bill="${b.id}" ${b.paid ? 'checked' : ''}> <span class="bill-name">${b.name}</span></label>
        <span class="bill-meta">${b.autopay ? 'Autopay' : 'Manual'} · due ${b.due} Nov</span>
        <b>${money(b.amount)}</b>
        <span class="bill-state">${b.paid ? 'Paid ✓' : 'Due'}</span>
      </li>`).join('')}
    </ul>
    <p class="fine">Water ($64.20, due 18 Nov), phones ($112, due 20 Nov) and home insurance ($188, due 25 Nov) are still open — $364.20 in all.</p>
  </section>`;
}

export function missing() {
  return `<section class="page-head"><div>
    <h1>That page isn’t in the budget</h1>
    <p class="lede">There is no page at this address. <a href="#/">Back to the dashboard →</a></p>
  </div></section>`;
}

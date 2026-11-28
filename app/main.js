// main.js — boots DealBeacon: hash routing (#/, #/deal/<id>, #/about),
// the deal list with working search and filters, and the stats strip.

import { DEALS } from "./deals.js";
import { CATEGORIES, allStores, applyFilters, defaultState } from "./filters.js";
import { cardHtml } from "./card.js";
import { detailHtml, aboutHtml } from "./detail.js";
import { discountPct, money, savedAmount } from "./verdict.js";

const app = document.getElementById("app");
const state = defaultState();
// Shareable filtered links: ?q=airpods&cat=Audio&store=Amazon&minoff=40&signal=new-low&sort=discount
// pre-fill the toolbar, so a link opens the board already filtered.
try {
  const params = new URLSearchParams(location.search);
  if (params.get("q")) state.q = params.get("q");
  if (params.get("cat") && CATEGORIES.includes(params.get("cat"))) state.category = params.get("cat");
  if (params.get("store")) state.store = params.get("store");
  if (params.get("minoff")) state.minOff = Number(params.get("minoff")) || 0;
  if (params.get("signal") && ["new-low", "strong", "routine"].includes(params.get("signal"))) state.signal = params.get("signal");
  if (params.get("sort") && ["best", "discount", "saving", "price-low", "price-high"].includes(params.get("sort"))) state.sort = params.get("sort");
} catch { /* a bad query string leaves the defaults in place */ }
const stores = allStores(DEALS);

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function statsHtml() {
  const totalSaved = DEALS.reduce((n, d) => n + savedAmount(d), 0);
  const newLows = DEALS.filter((d) => d.signal === "new-low").length;
  const best = Math.max(...DEALS.map((d) => discountPct(d)));
  return `<div class="stats">
    <span class="stat"><b>${DEALS.length}</b> deals checked</span>
    <span class="stat"><b>${stores.length}</b> stores</span>
    <span class="stat"><b>${newLows}</b> new lows</span>
    <span class="stat">up to <b>${best}%</b> off</span>
    <span class="stat">total savings <b class="save">${money(totalSaved)}</b></span>
  </div>`;
}

function toolbarHtml() {
  const cats = ["all", ...CATEGORIES.filter((c) => DEALS.some((d) => d.category === c))];
  const pills = cats.map((c) => `<button class="pill" data-cat="${esc(c)}" aria-pressed="${state.category === c}">${c === "all" ? "All categories" : esc(c)}</button>`).join("");
  const storeOpts = ["all", ...stores].map((s) => `<option value="${esc(s)}" ${state.store === s ? "selected" : ""}>${s === "all" ? "All stores" : esc(s)}</option>`).join("");
  return `<div class="toolbar">
    <label class="search"><span aria-hidden="true">⌕</span><input id="q" type="search" placeholder="Search deals — try “AirPods”, “Dyson”, “LEGO”…" value="${esc(state.q)}" aria-label="Search deals"></label>
    <select id="store" aria-label="Filter by store">${storeOpts}</select>
    <select id="minoff" aria-label="Minimum discount">
      <option value="0" ${state.minOff === 0 ? "selected" : ""}>Any discount</option>
      <option value="20" ${state.minOff === 20 ? "selected" : ""}>20% off or more</option>
      <option value="30" ${state.minOff === 30 ? "selected" : ""}>30% off or more</option>
      <option value="40" ${state.minOff === 40 ? "selected" : ""}>40% off or more</option>
      <option value="50" ${state.minOff === 50 ? "selected" : ""}>50% off or more</option>
    </select>
    <select id="signal" aria-label="Filter by verdict">
      <option value="all" ${state.signal === "all" ? "selected" : ""}>Any verdict</option>
      <option value="new-low" ${state.signal === "new-low" ? "selected" : ""}>New lows only</option>
      <option value="strong" ${state.signal === "strong" ? "selected" : ""}>Strong deals only</option>
      <option value="routine" ${state.signal === "routine" ? "selected" : ""}>Routine sales only</option>
    </select>
    <select id="sort" aria-label="Sort deals">
      <option value="best" ${state.sort === "best" ? "selected" : ""}>Best deals first</option>
      <option value="discount" ${state.sort === "discount" ? "selected" : ""}>Biggest discount</option>
      <option value="saving" ${state.sort === "saving" ? "selected" : ""}>Biggest saving ($)</option>
      <option value="price-low" ${state.sort === "price-low" ? "selected" : ""}>Lowest price</option>
      <option value="price-high" ${state.sort === "price-high" ? "selected" : ""}>Highest price</option>
    </select>
    <div class="pills">${pills}</div>
  </div>`;
}

function listHtml() {
  const shown = applyFilters(DEALS, state);
  const body = shown.length
    ? `<div class="grid">${shown.map(cardHtml).join("")}</div>`
    : `<div class="empty"><p>No deals match those filters.</p><button id="clear">Clear all filters</button></div>`;
  return `${statsHtml()}${toolbarHtml()}
    <p class="result-line">Showing <b>${shown.length}</b> of ${DEALS.length} deals · prices checked 28 Nov 2026</p>
    ${body}`;
}

function bindList() {
  const q = document.getElementById("q");
  if (q) {
    q.addEventListener("input", () => { state.q = q.value; renderListOnly(); });
    q.addEventListener("keydown", (e) => { if (e.key === "Enter") e.preventDefault(); });
  }
  const store = document.getElementById("store");
  if (store) store.addEventListener("change", () => { state.store = store.value; render(); });
  const minoff = document.getElementById("minoff");
  if (minoff) minoff.addEventListener("change", () => { state.minOff = Number(minoff.value); render(); });
  const signal = document.getElementById("signal");
  if (signal) signal.addEventListener("change", () => { state.signal = signal.value; render(); });
  const sort = document.getElementById("sort");
  if (sort) sort.addEventListener("change", () => { state.sort = sort.value; render(); });
  app.querySelectorAll(".pill").forEach((pill) => {
    pill.addEventListener("click", () => { state.category = pill.dataset.cat; render(); });
  });
  const clear = document.getElementById("clear");
  if (clear) clear.addEventListener("click", () => { Object.assign(state, defaultState()); render(); });
}

// Re-render only the grid + count while typing, so the search box keeps focus.
function renderListOnly() {
  const shown = applyFilters(DEALS, state);
  const line = app.querySelector(".result-line");
  if (line) line.innerHTML = `Showing <b>${shown.length}</b> of ${DEALS.length} deals · prices checked 28 Nov 2026`;
  const grid = app.querySelector(".grid");
  const empty = app.querySelector(".empty");
  if (shown.length) {
    if (empty) empty.outerHTML = `<div class="grid">${shown.map(cardHtml).join("")}</div>`;
    else if (grid) grid.innerHTML = shown.map(cardHtml).join("");
  } else if (grid) {
    grid.outerHTML = `<div class="empty"><p>No deals match those filters.</p><button id="clear">Clear all filters</button></div>`;
    document.getElementById("clear").addEventListener("click", () => { Object.assign(state, defaultState()); render(); });
  }
  app.querySelectorAll(".pill").forEach((pill) => pill.setAttribute("aria-pressed", String(state.category === pill.dataset.cat)));
}

function render() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/deal/")) {
    const deal = DEALS.find((d) => d.id === decodeURIComponent(hash.slice(7)));
    app.innerHTML = deal ? detailHtml(deal, DEALS) : `<div class="empty"><p>That deal is not on the board.</p><p><a href="#/">← Back to all deals</a></p></div>`;
  } else if (hash === "#/about") {
    app.innerHTML = aboutHtml();
  } else {
    app.innerHTML = listHtml();
    bindList();
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();

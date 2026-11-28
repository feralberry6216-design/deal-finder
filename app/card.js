// card.js — one deal card on the list. Everything a shopper needs to judge
// the deal at a glance: product, store, sale and usual price, discount,
// verdict signal, when and where the price was checked, and the store link.

import { discountPct, money, signalInfo, savedAmount } from "./verdict.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function cardHtml(deal) {
  const pct = discountPct(deal);
  const sig = signalInfo(deal);
  return `<article class="card">
    <div class="card-top"><span class="store">${esc(deal.store)}</span><span class="cat">${esc(deal.category)}</span></div>
    <h2><a href="#/deal/${esc(deal.id)}">${esc(deal.title)}</a></h2>
    <div class="price-row">
      <span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">−${pct}%</span>
    </div>
    <span class="verdict ${esc(deal.signal)}">${sig.label}</span>
    <p class="evidence">${esc(deal.evidence)}</p>
    <p class="checked">Checked <b>${esc(deal.checkedLabel)}</b> · source: ${esc(deal.source)}</p>
    <div class="spacer"></div>
    <a class="shop-btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} — save ${money(savedAmount(deal))} →</a>
  </article>`;
}

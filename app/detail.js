// detail.js — the single-deal page: the full price story, the verdict with
// its evidence, the check record, and the same product's price context.

import { discountPct, money, signalInfo, savedAmount } from "./verdict.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function detailHtml(deal, siblings) {
  const pct = discountPct(deal);
  const sig = signalInfo(deal);
  const others = siblings.filter((d) => d.id !== deal.id && d.category === deal.category).slice(0, 3);
  const rows = others.map((d) => `<tr><td>${esc(d.title)}</td><td>${esc(d.store)}</td><td>${money(d.price)}</td><td>−${discountPct(d)}%</td></tr>`).join("");
  return `<div class="detail">
    <a class="back" href="#/">← All deals</a>
    <h1>${esc(deal.title)}</h1>
    <div class="card-top"><span class="store">${esc(deal.store)}</span><span class="cat">${esc(deal.category)}</span></div>
    <div class="facts">
      <div class="fact"><div class="k">Sale price</div><div class="v">${money(deal.price)}</div></div>
      <div class="fact"><div class="k">Usual price</div><div class="v">${money(deal.was)}</div></div>
      <div class="fact"><div class="k">Discount</div><div class="v">−${pct}%</div></div>
      <div class="fact"><div class="k">You save</div><div class="v savings">${money(savedAmount(deal))}</div></div>
    </div>
    <span class="verdict ${esc(deal.signal)}">${sig.label}</span>
    <h2>Is it really a deal?</h2>
    <p><b>${sig.text}</b> ${esc(deal.evidence)}</p>
    ${deal.note ? `<p><b>Fine print:</b> ${esc(deal.note)}</p>` : ""}
    <h2>Price check record</h2>
    <p>Checked <b>${esc(deal.checkedLabel)}</b>. Price read in: <b>${esc(deal.source)}</b>. The store link below opens the product at ${esc(deal.store)} — the store page is the final word on price and stock.</p>
    <a class="shop-btn" href="${esc(deal.url)}" target="_blank" rel="noopener">Buy at ${esc(deal.store)} — ${money(deal.price)} →</a>
    ${rows ? `<h2>More ${esc(deal.category)} deals</h2>
    <table class="compare"><thead><tr><th>Product</th><th>Store</th><th>Price</th><th>Off</th></tr></thead><tbody>${rows}</tbody></table>` : ""}
  </div>`;
}

export function aboutHtml() {
  return `<div class="detail about">
    <a class="back" href="#/">← All deals</a>
    <h1>How DealBeacon checks a deal</h1>
    <p>Every deal on this site was found and checked by the DealBeacon agent on 28 November 2026, during Black Friday weekend. No price here is guessed or copied from an old sale.</p>
    <ul>
      <li><b>Read at the store.</b> The agent reads the sale price on the store's own product page, or in a deals roundup that names the store and the price. The source is printed on every deal.</li>
      <li><b>Two prices, one discount.</b> The discount shown is always the arithmetic of the two prices printed beside it — sale price against usual price.</li>
      <li><b>An honest verdict.</b> <b>NEW LOW</b> means the lowest price ever tracked for that product. <b>STRONG DEAL</b> is a big genuine cut. <b>ROUTINE SALE</b> is a real discount at a price that shows up often — worth knowing before you buy.</li>
      <li><b>Freshness.</b> Every deal carries the time its price was checked. Prices and stock move fast on Black Friday; the store page is the final word.</li>
    </ul>
    <p>DealBeacon is independent. It takes no payment from any store for placement, and the order of deals is by discount score, not by sponsorship.</p>
  </div>`;
}

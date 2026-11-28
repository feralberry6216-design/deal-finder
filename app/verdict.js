// verdict.js — the discount math and the "is it really a deal" signal.
// Every signal is computed from the two prices plus the evidence the agent
// recorded when it checked the price; nothing here invents a verdict.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.max(0, +(deal.was - deal.price).toFixed(2));
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

// Signal labels shown on cards and detail pages.
export const SIGNALS = {
  "new-low": { label: "NEW LOW", text: "Lowest price ever tracked for this product." },
  strong: { label: "STRONG DEAL", text: "A big, genuine cut from the usual price." },
  routine: { label: "ROUTINE SALE", text: "A real discount, but this price shows up often." },
};

export function signalInfo(deal) {
  return SIGNALS[deal.signal] ?? SIGNALS.routine;
}

// A 0-100 score for sorting: bigger discount and bigger saving rank higher,
// and a verified new low beats a routine sale at the same discount.
export function dealScore(deal) {
  const pct = discountPct(deal);
  const bonus = deal.signal === "new-low" ? 12 : deal.signal === "strong" ? 5 : 0;
  return pct * 2 + Math.min(20, savedAmount(deal) / 25) + bonus;
}

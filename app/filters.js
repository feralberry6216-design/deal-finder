// filters.js — search, category / store / discount filters and sorting.
// Pure functions over the deals array so the list view stays a thin shell.

import { dealScore, discountPct } from "./verdict.js";

export const CATEGORIES = ["Audio", "TV", "Laptop", "Tablet", "Wearable", "Speaker", "Vacuum", "Kitchen", "Smart home", "Home", "Toys", "Gaming", "Fashion", "Beauty"];

export function allStores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (state.minOff !== 0 && discountPct(d) < state.minOff) return false;
    if (state.signal !== "all" && d.signal !== state.signal) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  switch (state.sort) {
    case "discount": out = [...out].sort((a, b) => discountPct(b) - discountPct(a) || b.was - a.was); break;
    case "price-low": out = [...out].sort((a, b) => a.price - b.price); break;
    case "price-high": out = [...out].sort((a, b) => b.price - a.price); break;
    case "saving": out = [...out].sort((a, b) => (b.was - b.price) - (a.was - a.price)); break;
    default: out = [...out].sort((a, b) => dealScore(b) - dealScore(a));
  }
  return out;
}

export function defaultState() {
  return { q: "", category: "all", store: "all", minOff: 0, signal: "all", sort: "best" };
}

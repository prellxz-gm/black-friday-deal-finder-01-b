// Filtering and sorting: search text, category, store, minimum discount, and
// the sort order. The state also reads from the page URL (?q=, ?cat=, ?store=,
// ?min=, ?sort=) so a filtered view can be linked to, and the controls write
// the state back to the URL without reloading.

import { dealScore, discountPct, dollarsSaved } from "./score.js";

export const SORTS = {
  score: "Best Deal Score first",
  pct: "Biggest % off first",
  saved: "Most dollars saved first",
  low: "Lowest price first",
};

export function readStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    q: params.get("q") || "",
    cat: params.get("cat") || "All",
    store: params.get("store") || "All",
    min: Number(params.get("min") || 0),
    sort: SORTS[params.get("sort")] ? params.get("sort") : "score",
  };
}

export function writeStateToUrl(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat !== "All") params.set("cat", state.cat);
  if (state.store !== "All") params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.sort !== "score") params.set("sort", state.sort);
  const query = params.toString();
  history.replaceState(null, "", query ? "?" + query : window.location.pathname);
}

export function applyFilters(dealList, state) {
  const needle = state.q.trim().toLowerCase();
  const kept = dealList.filter((deal) => {
    if (needle && !(deal.title + " " + deal.store + " " + deal.category).toLowerCase().includes(needle)) return false;
    if (state.cat !== "All" && deal.category !== state.cat) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.min) return false;
    return true;
  });
  const scored = kept.map((deal) => ({ ...deal, score: dealScore(deal), pct: discountPct(deal), saved: dollarsSaved(deal) }));
  if (state.sort === "pct") scored.sort((a, b) => b.pct - a.pct || b.score - a.score);
  else if (state.sort === "saved") scored.sort((a, b) => b.saved - a.saved || b.score - a.score);
  else if (state.sort === "low") scored.sort((a, b) => a.price - b.price || b.score - a.score);
  else scored.sort((a, b) => b.score - a.score || b.pct - a.pct);
  return scored;
}

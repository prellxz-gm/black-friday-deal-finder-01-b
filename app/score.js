// The Deal Score: one number, 0-100, that ranks every deal on the same ruler.
// The ruler is the typical Black Friday markdown. Industry tracking puts the
// median Black Friday markdown at 38-45% off list price, so this score measures a
// deal against a 42% baseline (the middle of that range), not just its own
// was-price. A 25%-off deal that saves $300 still scores below a 60%-off deal
// that saves $60, because the first is a shallow sale and the second is deep.
//
// The score is four honest parts, all computed from the deal's own prices:
//   depth   up to 55 points, from the discount percentage itself
//   edge    up to 20 points, only for beating the 42% baseline
//   savings up to 15 points, from the dollars actually saved
//   lowest  5 points, only when a source calls it a lowest-ever price
// The parts are shown on every card, so anyone can check the arithmetic.

export const BASELINE_PCT = 42;
export const BASELINE_NOTE = "Typical Black Friday markdown: 38-45% off list. Scores are measured against a 42% baseline.";

export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function scoreParts(deal) {
  const pct = discountPct(deal);
  const saved = dollarsSaved(deal);
  const depth = Math.min(55, Math.round((pct / 60) * 55));
  const edge = pct >= BASELINE_PCT ? Math.min(20, Math.round((pct - BASELINE_PCT) * 0.9)) : 0;
  const savings = saved >= 300 ? 15 : saved >= 200 ? 13 : saved >= 100 ? 11 : saved >= 50 ? 8 : saved >= 20 ? 5 : 2;
  const lowest = deal.low ? 5 : 0;
  return { pct, saved, depth, edge, savings, lowest };
}

export function dealScore(deal) {
  const parts = scoreParts(deal);
  return Math.min(100, parts.depth + parts.edge + parts.savings + parts.lowest);
}

export function verdictFor(score) {
  if (score >= 80) return { label: "Best price found", tier: "best" };
  if (score >= 60) return { label: "Strong deal", tier: "strong" };
  if (score >= 40) return { label: "Solid sale", tier: "solid" };
  return { label: "Typical sale", tier: "typical" };
}

export const TIERS = [
  { label: "Best price found", range: "Score 80-100", hint: "Deep cut, big saving, or a documented lowest price." },
  { label: "Strong deal", range: "Score 60-79", hint: "Beats the typical 42% Black Friday markdown." },
  { label: "Solid sale", range: "Score 40-59", hint: "Around the typical markdown. Worth it if you wanted it anyway." },
  { label: "Typical sale", range: "Score under 40", hint: "Below the typical markdown. Check the price history first." },
];

export function ranked(dealList) {
  return [...dealList]
    .map((deal) => ({ ...deal, score: dealScore(deal), pct: discountPct(deal), saved: dollarsSaved(deal) }))
    .sort((a, b) => b.score - a.score || b.pct - a.pct || a.price - b.price);
}

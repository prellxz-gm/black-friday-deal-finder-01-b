// Rendering: turns scored deals and comparison tables into page HTML. No
// network, no templates from elsewhere — plain strings built from the data.

import { dealScore, discountPct, dollarsSaved, scoreParts, verdictFor } from "./score.js";
import { cheapestRow } from "./compare.js";

export function money(amount) {
  return "$" + amount.toFixed(2).replace(/\.00$/, "");
}

export function checkedLabel(deal) {
  const date = new Date(deal.checked);
  return date.toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

export function scoreBar(deal) {
  const score = dealScore(deal);
  const parts = scoreParts(deal);
  return (
    '<div class="scorebar" role="img" aria-label="Deal Score ' + score + ' out of 100">' +
    '<span class="scorebar-fill" style="width:' + score + '%"></span></div>' +
    '<p class="score-parts">Depth ' + parts.depth + ' + beating the 42% baseline ' + parts.edge +
    ' + $ saved ' + parts.savings + (parts.lowest ? " + lowest-ever 5" : "") + " = " + score + "</p>"
  );
}

export function dealCard(deal, rank) {
  const score = dealScore(deal);
  const verdict = verdictFor(score);
  const pct = discountPct(deal);
  const saved = dollarsSaved(deal);
  return (
    '<article class="card tier-' + verdict.tier + '" data-id="' + deal.id + '">' +
    '<div class="card-top"><span class="rank">#' + rank + '</span>' +
    '<span class="badge">' + verdict.label + '</span>' +
    '<span class="score">Score <strong>' + score + '</strong>/100</span></div>' +
    "<h3>" + deal.title + "</h3>" +
    '<p class="meta">' + deal.store + " &middot; " + deal.category + "</p>" +
    '<p class="price"><strong>' + money(deal.price) + '</strong> <s>' + money(deal.was) + "</s> " +
    '<span class="off">' + pct + "% off &middot; save " + money(saved) + "</span></p>" +
    scoreBar(deal) +
    '<p class="note">' + deal.note + "</p>" +
    '<p class="fresh">Checked ' + checkedLabel(deal) + " &middot; " + deal.source + "</p>" +
    '<a class="buy" href="' + deal.url + '" target="_blank" rel="noopener">Shop at ' + deal.store + " &rarr;</a>" +
    "</article>"
  );
}

export function leaderboardRow(deal, rank) {
  const verdict = verdictFor(deal.score);
  return (
    "<li>" +
    '<span class="rank">#' + rank + "</span> " +
    '<span class="lb-title">' + deal.title + '</span> ' +
    '<span class="lb-store">' + deal.store + "</span> " +
    '<span class="lb-price">' + money(deal.price) + ' <s>' + money(deal.was) + "</s></span> " +
    '<span class="lb-pct">' + deal.pct + "% off</span> " +
    '<span class="lb-score">' + deal.score + " &middot; " + verdict.label + "</span>" +
    "</li>"
  );
}

export function compareTable(table) {
  const cheapest = cheapestRow(table);
  const rows = table.rows
    .map((row) => {
      const pct = Math.round(((row.was - row.price) / row.was) * 100);
      const extra = row.price - cheapest.price;
      const tag = row === cheapest ? '<span class="cheapest">Cheapest</span>' : "+" + money(extra) + " vs cheapest";
      return (
        "<tr" + (row === cheapest ? ' class="win"' : "") + ">" +
        "<td>" + row.store + "</td>" +
        "<td><strong>" + money(row.price) + "</strong></td>" +
        "<td><s>" + money(row.was) + "</s></td>" +
        "<td>" + pct + "% off</td>" +
        "<td>" + tag + "</td>" +
        '<td><a href="' + row.url + '" target="_blank" rel="noopener">Shop &rarr;</a><br><small>' + row.source + "</small></td>" +
        "</tr>"
      );
    })
    .join("");
  return (
    '<section class="compare" id="' + table.id + '">' +
    "<h3>" + table.product + "</h3>" +
    '<p class="blurb">' + table.blurb + "</p>" +
    '<table><thead><tr><th>Store</th><th>Price</th><th>Usual</th><th>Cut</th><th>Verdict</th><th>Link &amp; source</th></tr></thead>' +
    "<tbody>" + rows + "</tbody></table>" +
    "</section>"
  );
}

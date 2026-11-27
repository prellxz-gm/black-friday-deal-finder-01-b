// Boot: fills the option lists, renders the ranked top 10, the cross-store
// tables and the full ranked board, and wires the search and filter controls
// so every change re-renders the board from the same data.

import { deals, stores, categories, CHECKED_LABEL } from "./data.js";
import { comparisons } from "./compare.js";
import { BASELINE_NOTE, TIERS } from "./score.js";
import { dealCard, leaderboardRow, compareTable } from "./render.js";
import { SORTS, readStateFromUrl, writeStateToUrl, applyFilters } from "./filters.js";

const $ = (id) => document.getElementById(id);

function fillOptions(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

function renderBoard(state) {
  const shown = applyFilters(deals, state);
  // The Top 10 follows the filters too: it is the best ten of what matches.
  $("top10").innerHTML = shown.slice(0, 10).map((deal, i) => leaderboardRow(deal, i + 1)).join("");
  $("board").innerHTML = shown.map((deal, i) => dealCard(deal, i + 1)).join("");
  $("count").textContent =
    shown.length + " of " + deals.length + " deals" + (state.q ? ' matching "' + state.q + '"' : "");
  $("empty").hidden = shown.length !== 0;
}

function renderPage() {
  $("compare").innerHTML = comparisons.map(compareTable).join("");
  $("tiers").innerHTML = TIERS.map(
    (tier) =>
      '<li><span class="badge">' + tier.label + '</span> <strong>' + tier.range + "</strong> — " + tier.hint + "</li>",
  ).join("");
  $("baseline").textContent = BASELINE_NOTE;
  $("checked-line").textContent = "All " + deals.length + " prices checked " + CHECKED_LABEL + ".";
}

function bindControls(state) {
  fillOptions($("cat"), ["All", ...categories]);
  fillOptions($("store"), ["All", ...stores]);
  fillOptions($("sort"), Object.keys(SORTS).map((key) => key));
  $("sort").querySelectorAll("option").forEach((option) => {
    option.textContent = SORTS[option.value];
  });
  $("q").value = state.q;
  $("cat").value = state.cat;
  $("store").value = state.store;
  $("min").value = String(state.min);
  $("sort").value = state.sort;

  const refresh = () => {
    state.q = $("q").value;
    state.cat = $("cat").value;
    state.store = $("store").value;
    state.min = Number($("min").value);
    state.sort = $("sort").value;
    writeStateToUrl(state);
    renderBoard(state);
  };
  for (const id of ["q", "cat", "store", "min", "sort"]) {
    $(id).addEventListener("input", refresh);
    $(id).addEventListener("change", refresh);
  }
}

const state = readStateFromUrl();
renderPage();
bindControls(state);
renderBoard(state);

// Deep link for the comparison view (?view=compare): hide the ranking and
// the board so the page opens on the cross-store tables alone.
if (new URLSearchParams(window.location.search).get("view") === "compare") {
  document.body.classList.add("view-compare");
}

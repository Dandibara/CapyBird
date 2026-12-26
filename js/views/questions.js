// Searchable question bank browser (/questions)

import { DAILY_PUZZLES } from "../data.js";
import { formatValue } from "../parser.js";
import { state } from "../state.js";
import { escapeHtml, fisherYatesShuffle, renderSourcesHtml, todayIsoNY } from "../dom.js";

export function renderQuestionsBrowser(ctx) {
  const { mainEl, backdrop, play } = ctx;
  mainEl.className = "app-main top-aligned";
  backdrop.setState({ altitude: 600, mode: "cruise", skinId: state.equippedSkin });

  const allRounds = DAILY_PUZZLES.filter((p) => p.number < 70).flatMap((p) =>
    p.rounds.map((r) => ({ ...r, puzzleNumber: p.number }))
  );
  const categories = [...new Set(allRounds.map((r) => r.category.name))].sort();

  mainEl.innerHTML = `
    <div class="content-stack wide page-rise">
      <section class="panel">
        <p class="eyebrow">Question Bank</p>
        <h1 class="page-h1">${allRounds.length} questions across ${categories.length} categories</h1>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
          <input id="qb-search" class="guess-input" type="search" aria-label="Search questions or answers" placeholder="Search questions or answers…" style="flex:1;min-width:200px;font-size:0.95rem;min-height:44px;padding:10px 14px" />
          <select id="qb-cat" aria-label="Filter by category" style="background:var(--surface-2);border:1px solid var(--card-border);border-radius:10px;padding:10px 12px;color:var(--fg)">
            <option value="">All categories</option>
            ${categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}
          </select>
          <button class="btn-primary compact" id="qb-practice" style="width:auto;padding:0 18px;min-height:44px">Random 7</button>
        </div>
        <p id="qb-count" aria-live="polite" style="margin:10px 0 0;font-size:0.84rem;color:var(--muted)"></p>
      </section>
      <div id="qb-results" class="content-stack" style="gap:10px"></div>
    </div>
  `;

  const resultsEl = mainEl.querySelector("#qb-results");
  const searchEl = mainEl.querySelector("#qb-search");
  const catEl = mainEl.querySelector("#qb-cat");
  const countEl = mainEl.querySelector("#qb-count");

  const draw = () => {
    const q = searchEl.value.trim().toLowerCase();
    const cat = catEl.value;
    const matches = allRounds.filter((r) => {
      if (cat && r.category.name !== cat) return false;
      if (!q) return true;
      return (
        r.prompt.toLowerCase().includes(q) ||
        r.category.name.toLowerCase().includes(q) ||
        (r.bestAnswerName || "").toLowerCase().includes(q)
      );
    });
    countEl.textContent = matches.length > 80
      ? `Showing 80 of ${matches.length} matching questions — refine your search to narrow further.`
      : `${matches.length} matching question${matches.length === 1 ? "" : "s"}`;
    resultsEl.innerHTML = matches.slice(0, 80).map((r) => `
      <section class="panel" style="padding:14px 18px">
        <p class="eyebrow" style="margin-bottom:4px">${escapeHtml(r.category.emoji)} ${escapeHtml(r.category.name)} · CapyBird #${r.puzzleNumber}</p>
        <div style="font-weight:600;margin-bottom:6px">${escapeHtml(r.prompt)}</div>
        <details>
          <summary style="cursor:pointer;color:var(--muted);font-size:0.86rem">Show answer</summary>
          <p style="margin:6px 0 0"><strong>${r.bestAnswerName ? `${escapeHtml(r.bestAnswerName)} (${formatValue(r.bestAnswerValue ?? r.answer, r.category)})` : formatValue(r.answer, r.category)}</strong></p>
          ${r.fact ? `<p style="margin:4px 0 0;color:var(--muted);font-size:0.86rem">${escapeHtml(r.fact)}</p>` : ""}
          ${renderSourcesHtml(r)}
        </details>
      </section>
    `).join("") || `<section class="panel">No matching questions.</section>`;
  };

  searchEl.addEventListener("input", draw);
  catEl.addEventListener("change", draw);
  mainEl.querySelector("#qb-practice").onclick = () => {
    const picks = fisherYatesShuffle(allRounds.filter((r) => r.kind === "estimate")).slice(0, 7);
    play.startPuzzleSession({
      id: `practice-${Date.now()}`,
      number: 0,
      date: todayIsoNY(),
      goldenIndex: -1,
      mission: { id: "reach-3000", title: "Reach 3,000 m", emoji: "☁️", target: 3000, xpReward: 0 },
      rounds: picks.map((r, i) => ({ ...r, index: i, isFinale: i === 6 })),
    }, { isArchive: true, reset: true });
    location.hash = "#/play";
  };
  draw();
}

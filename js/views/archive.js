// Archive view (/archive, /archive/:n)

import { DAILY_PUZZLES, tr } from "../data.js";
import { formatValue, formatMeters } from "../parser.js";
import { state } from "../state.js";
import { escapeHtml, renderSourcesHtml } from "../dom.js";

export function renderArchive(ctx, puzzleNum = null) {
  const { mainEl, backdrop, play } = ctx;
  mainEl.className = "app-main top-aligned";
  backdrop.setState({ altitude: 600, mode: "cruise", skinId: state.equippedSkin });

  if (puzzleNum !== null) {
    const p = DAILY_PUZZLES.find((d) => d.number === Number(puzzleNum));
    if (!p) {
      renderArchive(ctx, null);
      return;
    }
    mainEl.innerHTML = `
      <div class="content-stack page-rise">
        <section class="panel">
          <p class="eyebrow">${escapeHtml(p.dateLabel)}</p>
          <h1 class="page-h1">CapyBird #${p.number}</h1>
          <p>The day’s seven targets and the closest answers in our lists, with their real values.</p>
          <button class="btn-primary compact" id="btn-play-arch" style="margin-top:12px">Play this flight</button>
        </section>
        ${p.rounds.map((r, i) => `
          <section class="panel">
            <p class="eyebrow" style="margin-bottom:6px">Round ${i + 1} · ${escapeHtml(r.category.emoji)} ${escapeHtml(r.category.name)}${p.goldenIndex === i ? " · <span style='color:var(--golden)'>Golden Round ×2</span>" : ""}${r.isFinale ? " · Finale" : ""}</p>
            <h2 style="margin-bottom:10px">${escapeHtml(r.prompt)}</h2>
            <div class="fact-box">
              <p class="ans-line">${r.bestAnswerName ? "Best answer" : "The answer"} <strong>${r.bestAnswerName ? `${escapeHtml(r.bestAnswerName)} (${formatValue(r.bestAnswerValue ?? r.answer, r.category, r.scale)})` : formatValue(r.answer, r.category, r.scale)}</strong></p>
              <p class="fact">${escapeHtml(r.fact || "")}</p>
              ${renderSourcesHtml(r)}
            </div>
            ${r.options ? `
              <table class="data-table" style="margin-top:10px">
                <thead><tr><th>Option</th><th>Value</th></tr></thead>
                <tbody>${r.options.map((o) => `<tr><td><strong>${escapeHtml(o.name)}</strong></td><td>${formatValue(o.value, r.category)}</td></tr>`).join("")}</tbody>
              </table>
            ` : ""}
          </section>
        `).join("")}
        <div style="display:flex;justify-content:space-between">
          <a href="#/archive" class="btn-ghost">← All puzzles</a>
          <a href="#/" class="btn-ghost">Play today’s flight</a>
        </div>
      </div>
    `;
    mainEl.querySelector("#btn-play-arch").onclick = () => {
      play.startPuzzleSession(p, { isArchive: true, reset: true });
      location.hash = `#/archive/${p.number}/play`;
    };
    return;
  }

  const archived = DAILY_PUZZLES.filter((d) => d.number < 70);
  const completedCount = archived.filter((p) => state.archiveStates[p.number]?.completed).length;
  mainEl.innerHTML = `
    <div class="content-stack page-rise">
      <section class="panel">
        <p class="eyebrow">Archive · ${completedCount} OF ${archived.length} PLAYED</p>
        <h1 class="page-h1">${tr(state.lang, "archiveTitle")}</h1>
        <p style="margin:0 0 12px">${tr(state.lang, "archiveSub")}</p>
        <input id="archive-search" class="guess-input" type="search" aria-label="Search archived puzzles" placeholder="Search by puzzle #, date, or category…" style="width:100%;font-size:0.95rem;min-height:44px;padding:10px 14px" />
      </section>
      <section class="panel" style="padding:18px" id="archive-list">
        ${archived.map((p) => {
          const st = state.archiveStates[p.number];
          const searchStr = `${p.number} ${p.dateLabel} ${p.rounds.map((r) => r.category.name).join(" ")}`.toLowerCase();
          return `
            <div class="archive-row" data-search="${escapeHtml(searchStr)}">
              <a href="#/archive/${p.number}" class="archive-info">
                <div>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <span class="title">CapyBird #${p.number}</span>
                    <span class="date">${escapeHtml(p.dateLabel)}</span>
                    ${st?.completed ? `<span class="badge-chip flying" style="position:static">✓ ${formatMeters(st.bestAltitude)}</span>` : ""}
                  </div>
                  <div class="cats">${escapeHtml(p.rounds.map((r) => r.category.name).join(" · "))}</div>
                </div>
                <span style="color:var(--muted)">›</span>
              </a>
              <button class="archive-play-btn" data-arch-play="${p.number}">${st?.completed ? "Replay" : "Play"}</button>
            </div>
          `;
        }).join("")}
      </section>
    </div>
  `;
  const archSearch = mainEl.querySelector("#archive-search");
  archSearch.addEventListener("input", () => {
    const q = archSearch.value.trim().toLowerCase();
    mainEl.querySelectorAll(".archive-row").forEach((row) => {
      const hay = row.getAttribute("data-search") || "";
      row.style.display = !q || hay.includes(q) ? "" : "none";
    });
  });
  mainEl.querySelectorAll("[data-arch-play]").forEach((btn) => {
    btn.onclick = () => {
      const p = DAILY_PUZZLES.find((d) => d.number === Number(btn.getAttribute("data-arch-play")));
      if (p) {
        play.startPuzzleSession(p, { isArchive: true, reset: true });
        location.hash = `#/archive/${p.number}/play`;
      }
    };
  });
}

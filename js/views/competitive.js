// Competitive 1v1 lobby view (/competitive)

import { audio } from "../audio.js";
import { COMP_QUESTIONS, LEADERBOARD_TOP_10 } from "../data.js";
import { getDivision } from "../scoring.js";
import { state, saveState } from "../state.js";
import { escapeHtml, fisherYatesShuffle, todayIsoNY } from "../dom.js";

function pickCompetitiveQuestions(count = 7) {
  const recent = new Set(state.recentCompPrompts || []);
  let pool = COMP_QUESTIONS.filter((q) => !recent.has(q.prompt));
  if (pool.length < count) {
    state.recentCompPrompts = [];
    pool = [...COMP_QUESTIONS];
  }
  const picked = fisherYatesShuffle(pool).slice(0, count);
  state.recentCompPrompts = [
    ...picked.map((q) => q.prompt),
    ...(state.recentCompPrompts || []),
  ].slice(0, 70);
  saveState();
  return picked;
}

export function renderCompetitive(ctx) {
  const { mainEl, backdrop, play } = ctx;
  mainEl.className = "app-main top-aligned";
  mainEl.style.paddingTop = "86px";
  backdrop.setState({ altitude: 0, mode: "competitive", skinId: state.equippedSkin });
  const div = getDivision(state.rating);

  mainEl.innerHTML = `
    <div class="content-stack page-rise" style="padding-top:0">
      <div class="comp-hero" style="margin-bottom:178px">
        <p class="eyebrow accent" style="margin-bottom:8px">COMPETITIVE · LIVE 1V1</p>
        <h1 class="page-h1" style="font-size:clamp(2.4rem,4.5vw,3.5rem)">Fly against<br>someone<span class="plain-dot">.</span></h1>
        <p style="color:var(--muted);max-width:44ch;margin:0 auto">7 number questions, 15 seconds each. Closer climbs higher; the higher plane wins.</p>
      </div>

      <section class="panel" style="text-align:center">
        <h2 style="font-size:1.35rem">${state.username ? `Ready to fly, ${escapeHtml(state.username)}` : "Local 1v1 Duel"}</h2>
        <p style="margin:0 0 18px">Your rating: <strong style="color:${div.color}">${div.name} ${state.rating.toLocaleString()}</strong> · ${state.compWins}W / ${state.compGames - state.compWins}L</p>
        <button class="btn-primary compact" id="btn-start-comp">Find Opponent (Bot Duel · 7 × 15s)</button>
        <p style="font-size:0.78rem;margin:12px 0 0;opacity:0.75">Play instantly against a simulated pilot. Source code: <a href="https://github.com/Kazuma-Codes/CapyBird" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;text-underline-offset:3px">Kazuma-Codes/CapyBird</a>.</p>
      </section>

      <section class="panel">
        <div class="section-head" style="margin-top:0">
          <h2>Top 10 right now</h2>
          <span class="sub">Season 2</span>
        </div>
        ${LEADERBOARD_TOP_10.slice(0, 3).map((p) => `
          <div class="lb-row top3">
            <span class="lb-rank">${p.rank}</span>
            <span class="lb-name">${escapeHtml(p.name)}</span>
            <span class="lb-div" style="color:var(--division-legend)">${p.division}</span>
            <span class="lb-rating">${p.rating.toLocaleString()}</span>
          </div>
        `).join("")}
        <p style="font-size:0.82rem;margin:14px 4px 10px">Places 4–10 win the <strong>Top Ten</strong> plane</p>
        ${LEADERBOARD_TOP_10.slice(3).map((p) => `
          <div class="lb-row">
            <span class="lb-rank">${p.rank}</span>
            <span class="lb-name">${escapeHtml(p.name)}</span>
            <span class="lb-div" style="color:var(--division-legend)">${p.division}</span>
            <span class="lb-rating">${p.rating.toLocaleString()}</span>
          </div>
        `).join("")}
      </section>
    </div>
  `;

  mainEl.querySelector("#btn-start-comp").onclick = () => {
    const shuffled = pickCompetitiveQuestions(7);
    const compPuzzle = {
      id: "comp-" + Date.now(),
      number: 1,
      date: todayIsoNY(),
      goldenIndex: -1,
      rounds: shuffled.map((q, idx) => ({
        index: idx,
        kind: "estimate",
        category: q.category,
        prompt: q.prompt,
        answer: q.answer,
        fact: q.fact,
        ...(q.sources ? { sources: q.sources } : {}),
        ...(q.source ? { source: q.source } : {}),
        isFinale: idx === 6,
      })),
    };
    const botNames = ["applepi", "Blakeo", "elio_d", "zagros_1", "paradox", "skypilot_42"];
    const session = play.startPuzzleSession(compPuzzle, { isCompetitive: true, reset: true });
    session.botName = botNames[Math.floor(Math.random() * botNames.length)];
    audio.play("whoosh");
    location.hash = "#/competitive/play";
  };
}

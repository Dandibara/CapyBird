// Home view (/)

import { audio } from "../audio.js";
import { tr } from "../data.js";
import { formatMeters } from "../parser.js";
import { ICON } from "../icons.js";
import { state } from "../state.js";
import { evaluateMissionProgress, getTodayPuzzle, seasonalDotHtml } from "../dom.js";

export function renderHome(ctx) {
  const { mainEl, backdrop, play } = ctx;
  const today = getTodayPuzzle();
  const ds = state.dailyStates[today.id];
  const done = ds?.completed;
  const mission = today.mission;
  const savedResults = ds?.results || [];
  const dialedSaved = savedResults.filter((r) => r?.tier === "dialed").length;
  const closeSaved = savedResults.filter((r) => r && (r.tier === "dialed" || r.tier === "close")).length;
  const mProg = done
    ? Math.min(
        mission.target,
        evaluateMissionProgress(mission, {
          altitude: ds.totalAltitude,
          closeOrBetter: closeSaved,
          dialedThisGame: dialedSaved,
        })
      )
    : 0;

  mainEl.className = "app-main";
  backdrop.setState({ altitude: 0, mode: "home", skinId: state.equippedSkin });

  mainEl.innerHTML = `
    <section class="hero-card page-rise">
      <div class="hero-left">
        <p class="eyebrow">CAPYBIRD #${today.number} · ${today.shortDateLabel}</p>
        <p class="seasonal-greeting hw">${tr(state.lang, "hwGreeting")}</p>
        <h1 class="hero-title">${tr(state.lang, "heroTitle")}${seasonalDotHtml(state.eventPref)}</h1>
        <p class="hero-desc">${tr(state.lang, "heroDesc")}</p>
        <div class="streak-line ${state.streak > 0 ? "active" : ""}">
          ${ICON.flame}
          <span>${state.streak > 0 ? tr(state.lang, "streakLabel", { n: state.streak }) : tr(state.lang, "startStreak")}</span>
        </div>
      </div>
      <div class="hero-right">
        <p class="eyebrow" style="margin:0;text-align:center">${tr(state.lang, "todaysFlight")}</p>
        <button class="btn-primary" id="btn-play-daily">
          <span class="btn-main">${done ? `${tr(state.lang, "playAgain")} · ${formatMeters(ds.totalAltitude)}` : tr(state.lang, "playBtn")}</span>
          <span class="btn-sub">${done ? "View summary or replay" : tr(state.lang, "playSub")}</span>
          <span class="btn-enter">${ICON.enter}</span>
        </button>
        <div class="mission-row">
          <span class="label">${ICON.target} <span><strong>${tr(state.lang, "todaysMission")}</strong> · ${mission.title}</span></span>
          <strong class="${mProg >= mission.target ? "mission-done" : ""}">${mProg.toLocaleString()}/${mission.target.toLocaleString()}</strong>
        </div>
      </div>
    </section>
  `;

  mainEl.querySelector("#btn-play-daily").onclick = () => {
    audio.play("tap");
    play.startPuzzleSession(today, { isArchive: false, reset: done });
    location.hash = "#/play";
  };
}

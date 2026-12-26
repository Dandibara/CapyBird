// Profile & settings view (/profile)

import { audio } from "../audio.js";
import { BADGES, LANGUAGES, tr } from "../data.js";
import { formatMeters } from "../parser.js";
import { computeLevel } from "../scoring.js";
import { ICON } from "../icons.js";
import { state, saveState, resetState } from "../state.js";
import { activeEvent, applyRootAttrs, escapeHtml, formatShortDate } from "../dom.js";

export function renderProfile(ctx) {
  const { mainEl, backdrop, toast, render } = ctx;
  mainEl.className = "app-main top-aligned";
  mainEl.style.paddingTop = "146px";
  backdrop.setState({ altitude: 0, mode: "profile", skinId: state.equippedSkin });
  const earnedCount = state.earnedBadges.length;
  const lvl = computeLevel(state.xp);

  mainEl.innerHTML = `
    <div class="content-stack wide page-rise">
      <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap">
        <div>
          <p class="eyebrow accent" style="margin-bottom:6px">ACCOUNT & SETTINGS</p>
          <h1 class="page-h1" style="margin-bottom:4px">${tr(state.lang, "myAccount")}</h1>
          <p style="margin:0;color:var(--muted)">Your details on the left, achievements and badges on the right</p>
        </div>
        <a href="#/" class="btn-ghost">‹ Back to the game</a>
      </div>

      <div class="profile-grid">
        <section class="panel" style="display:flex;flex-direction:column;gap:20px">
          <div style="display:flex;align-items:center;gap:16px">
            <span class="icon-circle" style="width:62px;height:62px">${ICON.user}</span>
            <div>
              <div style="font-size:1.55rem;font-weight:800">${escapeHtml(state.username || "Guest pilot")}</div>
              <div style="font-size:0.88rem;color:var(--muted)">joined ${formatShortDate(state.createdAt)} · Level ${lvl.level} (${lvl.xpIntoLevel}/${lvl.xpForLevel} XP)</div>
            </div>
          </div>

          <div class="fact-box" style="display:flex;align-items:center;justify-content:space-between;gap:12px">
            <div>
              <div style="font-weight:700">Pilot callsign</div>
              <div style="font-size:0.82rem;color:var(--muted)">Stored locally in your browser</div>
            </div>
            <button class="btn-ghost" id="btn-set-name">${state.username ? "Edit name" : "Set callsign ›"}</button>
          </div>

          <div>
            <p class="eyebrow" style="margin-bottom:8px">SETTINGS</p>
            <div class="settings-list">
              <div class="setting-row">
                <div><div class="stitle">Language</div></div>
                <select id="prof-lang" aria-label="Language" style="background:var(--surface-2);border:1px solid var(--card-border);border-radius:8px;padding:6px 10px">
                  ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === state.lang ? "selected" : ""}>${l.label}</option>`).join("")}
                </select>
              </div>
              <div class="setting-row">
                <div><div class="stitle">Light theme</div><div class="sdesc">Switch between night & daylight sky</div></div>
                <button class="toggle ${state.theme === "light" ? "on" : ""}" id="prof-theme" role="switch" aria-checked="${state.theme === "light"}" aria-label="Light theme"></button>
              </div>
              <div class="setting-row">
                <div><div class="stitle">Sound effects</div><div class="sdesc">Synthesized Web Audio SFX</div></div>
                <button class="toggle ${!audio.isMuted() ? "on" : ""}" id="prof-sound" role="switch" aria-checked="${!audio.isMuted()}" aria-label="Sound effects"></button>
              </div>
              <div class="setting-row">
                <div><div class="stitle">Daily reminder</div><div class="sdesc">Pick when you’ll fly each day</div></div>
                <button class="toggle ${state.reminderOn ? "on" : ""}" id="prof-rem" role="switch" aria-checked="${state.reminderOn}" aria-label="Daily reminder"></button>
              </div>
              <div class="setting-row">
                <div><div class="stitle">Seasonal scene</div><div class="sdesc">Preview Christmas / Halloween / Standard</div></div>
                <select id="prof-event" aria-label="Seasonal scene" style="background:var(--surface-2);border:1px solid var(--card-border);border-radius:8px;padding:6px 10px">
                  <option value="auto" ${state.eventPref === "auto" ? "selected" : ""}>Auto</option>
                  <option value="christmas" ${state.eventPref === "christmas" ? "selected" : ""}>Christmas</option>
                  <option value="halloween" ${state.eventPref === "halloween" ? "selected" : ""}>Halloween</option>
                  <option value="none" ${state.eventPref === "none" ? "selected" : ""}>Standard</option>
                </select>
              </div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.84rem;color:var(--muted)">
            <a href="#/privacy">Privacy policy</a>
            <button id="btn-reset" style="color:var(--tier-miss);font-weight:600">Reset local data</button>
          </div>
        </section>

        <section class="panel" style="display:flex;flex-direction:column;gap:18px">
          <p class="eyebrow" style="margin:0">ACHIEVEMENTS</p>
          <div>
            <p class="eyebrow" style="margin-bottom:8px;font-size:0.72rem">STATISTICS</p>
            <div class="stats-trio">
              <div><div class="val">🔥 ${state.streak}</div><div class="lbl">Streak</div></div>
              <div><div class="val" style="color:var(--tier-dialed)">${state.bestScore !== null ? formatMeters(state.bestScore) : "—"}</div><div class="lbl">Best Daily</div></div>
              <div><div class="val" style="color:#ff8a3d">${state.compGames > 0 ? state.rating : "—"}</div><div class="lbl">Competitive</div></div>
            </div>
          </div>
          <div>
            <div class="section-head" style="margin:0 0 6px">
              <span class="eyebrow" style="margin:0;font-size:0.72rem">BADGES · ${earnedCount} OF ${BADGES.length}</span>
            </div>
            <div class="badges-grid">
              ${BADGES.map((b) => {
                const earned = state.earnedBadges.includes(b.id);
                return `
                  <div class="badge-tile ${earned ? "earned" : ""}" title="${escapeHtml(b.description)}">
                    <span class="badge-icon">${b.secret && !earned ? "❓" : b.emoji}</span>
                    <div class="bname">${escapeHtml(b.secret && !earned ? "Secret badge" : b.name)}</div>
                    <div class="bsub">${escapeHtml(earned ? "Earned" : b.sub || "Locked")}</div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </section>
      </div>
    </div>
  `;

  mainEl.querySelector("#prof-lang").onchange = (e) => { state.lang = e.target.value; saveState(); render(); };
  mainEl.querySelector("#prof-theme").onclick = () => { state.theme = state.theme === "light" ? "dark" : "light"; saveState(); render(); };
  mainEl.querySelector("#prof-sound").onclick = () => { audio.setMuted(!audio.isMuted()); render(); };
  mainEl.querySelector("#prof-rem").onclick = () => { state.reminderOn = !state.reminderOn; saveState(); toast(state.reminderOn ? "Daily reminder enabled" : "Daily reminder off"); render(); };
  mainEl.querySelector("#prof-event").onchange = (e) => {
    state.eventPref = e.target.value;
    saveState();
    applyRootAttrs(state, "daily");
    backdrop.setState({ event: activeEvent(state.eventPref) || "none" });
    render();
  };
  mainEl.querySelector("#btn-set-name").onclick = () => {
    const val = prompt("Choose a pilot callsign:", state.username || "");
    if (val !== null) {
      state.username = val.trim().slice(0, 20) || null;
      saveState();
      render();
    }
  };
  mainEl.querySelector("#btn-reset").onclick = () => {
    if (confirm("Reset all local CapyBird stats, streaks, and Hangar purchases?")) {
      resetState();
      toast("Local data reset");
      render();
    }
  };
}

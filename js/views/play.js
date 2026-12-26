// Gameplay session controller (/play, /competitive/play, /archive/:n/play)

import {
  ROUND_TIME_MS,
  COMP_ROUND_TIME_MS,
  GRACE_MS,
  MAX_SCORE_METERS,
  getAltitudeZone,
  computeSinkMeters,
  scoreEstimate,
  scoreEntityPick,
  computeLevel,
  computeGameXp,
} from "../scoring.js";
import { parseEstimateInput, formatValue, formatMeters, answerHintLabel } from "../parser.js";
import { audio } from "../audio.js";
import { tr } from "../data.js";
import { ICON } from "../icons.js";
import { state, saveState } from "../state.js";
import {
  escapeHtml,
  evaluateMissionProgress,
  getTodayPuzzle,
  isPlayRoute,
  renderSourcesHtml,
} from "../dom.js";

export function createPlayController({ headerHost, mainEl, backdrop, currentRoute, toast, launchConfetti }) {
  let activeSession = null;
  let timerRaf = null;

  function stopTimer() {
    if (timerRaf) {
      cancelAnimationFrame(timerRaf);
      timerRaf = null;
    }
    backdrop.cancelClimbSequence?.();
    mainEl.classList.remove("climbing");
  }

  function startPuzzleSession(puzzle, { isArchive = false, isCompetitive = false, reset = false } = {}) {
    const existing = !isCompetitive ? state.dailyStates[puzzle.id] : null;
    if (!reset && !isCompetitive && !isArchive && existing && !existing.completed && existing.results.some((r) => r !== null)) {
      activeSession = {
        puzzle,
        isArchive,
        isCompetitive,
        roundIndex: existing.currentRound,
        results: [...existing.results],
        altitude: existing.totalAltitude,
        phase: "question",
        roundStartTs: performance.now(),
        roundTimeMs: ROUND_TIME_MS,
        pendingSubmit: false,
        lastResult: null,
      };
      return activeSession;
    }
    activeSession = {
      puzzle,
      isArchive,
      isCompetitive,
      roundIndex: 0,
      results: Array(puzzle.rounds.length).fill(null),
      altitude: 0,
      botAltitude: 0,
      botResults: [],
      phase: "question",
      roundStartTs: performance.now(),
      roundTimeMs: isCompetitive ? COMP_ROUND_TIME_MS : ROUND_TIME_MS,
      pendingSubmit: false,
      lastResult: null,
    };
    return activeSession;
  }

  function renderPlayTopbar() {
    const s = activeSession;
    if (!s) {
      headerHost.innerHTML = "";
      return;
    }
    const segs = s.puzzle.rounds.map((_, i) => {
      const r = s.results[i];
      const cls = ["seg"];
      if (r) {
        cls.push(r.tier);
        if (r.isGolden) cls.push("golden");
      } else if (i === s.roundIndex && s.phase !== "summary") {
        cls.push("current");
      }
      return `<span class="${cls.join(" ")}"></span>`;
    }).join("");

    headerHost.innerHTML = `
      <div class="play-topbar" role="banner">
        <a href="#/" class="play-num" title="Back to home">${s.isCompetitive ? "1v1" : `#${s.puzzle.number}`}</a>
        <div class="play-segments" aria-label="Round ${Math.min(s.roundIndex + 1, s.puzzle.rounds.length)} of ${s.puzzle.rounds.length}">${segs}</div>
        <div class="play-alt" data-live-alt>${ICON.plane} <span data-alt-val>${Math.round(s.altitude).toLocaleString("en-US")}</span><span class="unit">m</span></div>
        ${s.isCompetitive ? `<div class="play-alt" style="color:#ff8a3d;font-size:0.82rem">vs <span data-bot-val>${Math.round(s.botAltitude).toLocaleString("en-US")}</span>m</div>` : ""}
        <button class="icon-btn" id="btn-mute" style="width:30px;height:30px" aria-label="${audio.isMuted() ? "Unmute sounds" : "Mute sounds"}">${audio.isMuted() ? ICON.soundOff : ICON.soundOn}</button>
      </div>
    `;
    headerHost.querySelector("#btn-mute").onclick = () => {
      audio.setMuted(!audio.isMuted());
      if (!audio.isMuted()) audio.play("tap");
      renderPlayTopbar();
    };
  }

  function renderSummary() {
    const s = activeSession;
    const meta = s.summaryMeta || {};
    const zone = getAltitudeZone(s.altitude);
    const lvl = computeLevel(state.xp);
    const emojis = { dialed: "🟩", close: "🟢", warm: "🟨", cold: "🟧", miss: "🟥", timeout: "⬛" };

    mainEl.innerHTML = `
      <section class="play-card page-rise" aria-label="Flight summary">
        <div class="cat-row">
          <span class="eyebrow accent" style="margin:0">${s.isCompetitive ? "COMPETITIVE 1V1 COMPLETE" : `CAPYBIRD #${s.puzzle.number} COMPLETE`}</span>
          <span class="eyebrow" style="margin:0">${zone.label}</span>
        </div>
        <div class="summary-alt">${formatMeters(s.altitude)}</div>
        ${s.isCompetitive ? `
          <p style="margin:0 0 8px;font-weight:700;color:${meta.won ? "var(--tier-dialed)" : "var(--tier-miss)"}">
            ${meta.won ? "Victory!" : "Defeated"} vs ${escapeHtml(s.botName)} (${formatMeters(s.botAltitude)}) · Rating ${meta.delta >= 0 ? "+" : ""}${meta.delta} → ${state.rating}
          </p>
        ` : `
          <p style="margin:0 0 8px;color:var(--muted)">
            ${meta.coinsEarned > 0 ? `+${meta.coinsEarned} Aircoins · ` : ""}Level ${lvl.level} (${lvl.xpIntoLevel}/${lvl.xpForLevel} XP)
          </p>
          <div class="xp-bar"><span style="width:${Math.round((lvl.xpIntoLevel / lvl.xpForLevel) * 100)}%"></span></div>
        `}
        <div class="summary-rounds">
          ${s.puzzle.rounds.map((r, i) => {
            const res = s.results[i];
            return `
              <div class="summary-row">
                <span style="color:var(--muted);font-weight:700">${i + 1}</span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(r.category.emoji)} ${escapeHtml(r.category.name)}${res?.isGolden ? " ✨" : ""}</span>
                <span class="tier-pill ${res?.tier || "timeout"}" style="padding:2px 8px;font-size:0.74rem">${res?.label || "—"}</span>
                <strong style="font-variant-numeric:tabular-nums">${formatMeters(res?.netMeters || 0, { signed: true })}</strong>
              </div>
            `;
          }).join("")}
        </div>
        <div style="display:flex;gap:10px;margin-top:6px">
          <button class="btn-primary compact" style="flex:1" id="btn-share">Share result</button>
          <a href="${s.isCompetitive ? "#/competitive" : "#/hangar"}" class="btn-ghost">${s.isCompetitive ? "Rematch" : "Visit Hangar"}</a>
          <a href="#/" class="btn-ghost">Home</a>
        </div>
      </section>
    `;

    mainEl.querySelector("#btn-share").onclick = async () => {
      const line = s.results.map((r) => emojis[r?.tier || "timeout"]).join("");
      const text = `CapyBird #${s.puzzle.number} 🐦 ${formatMeters(s.altitude)} (${zone.label})\n${line}\nhttps://github.com/Kazuma-Codes/CapyBird`;
      try {
        await navigator.clipboard.writeText(text);
        toast("Result copied to clipboard!");
      } catch {
        toast("Score: " + formatMeters(s.altitude));
      }
      audio.play("tap");
    };
  }

  function finishSession() {
    const s = activeSession;
    s.phase = "summary";
    const dialedThisGame = s.results.filter((r) => r?.tier === "dialed").length;
    const closeOrBetter = s.results.filter((r) => r && (r.tier === "dialed" || r.tier === "close")).length;
    const zone = getAltitudeZone(s.altitude);

    if (s.isCompetitive) {
      state.compGames++;
      const won = s.altitude >= s.botAltitude;
      const delta = won ? Math.round(14 + Math.random() * 14) : -Math.round(10 + Math.random() * 12);
      state.rating = Math.max(800, state.rating + delta);
      if (won) {
        state.compWins++;
        state.coins += 5;
      }
      if (!state.earnedBadges.includes("comp-first")) state.earnedBadges.push("comp-first");
      s.summaryMeta = { won, delta, coinsEarned: won ? 5 : 0 };
    } else {
      const isFirst = state.gamesPlayed === 0;
      const mission = s.puzzle.mission;
      const missionProgress = evaluateMissionProgress(mission, {
        altitude: s.altitude,
        closeOrBetter,
        dialedThisGame,
      });
      const missionDone = missionProgress >= (mission?.target || 3000);

      const xpEarned = computeGameXp({
        altitude: s.altitude,
        streak: state.streak + (s.isArchive ? 0 : 1),
        dialedCount: dialedThisGame,
        missionCompleted: missionDone,
        isFirstGame: isFirst,
      });

      let coinsEarned = 10;
      if (!s.isArchive) {
        const ds = state.dailyStates[s.puzzle.id];
        if (!ds?.awarded) {
          state.gamesPlayed++;
          state.streak++;
          if (state.streak > state.bestStreak) state.bestStreak = state.streak;
          if (state.streak % 7 === 0) {
            state.freezes = Math.min(2, state.freezes + 1);
            coinsEarned += 50;
          }
          if (state.streak === 30) coinsEarned += 300;
          if (state.streak === 100) coinsEarned += 1000;
          if (missionDone) state.missionsCompleted++;
          state.coins += coinsEarned;
          state.xp += xpEarned.total;
          state.dialedCount += dialedThisGame;
          if (state.bestScore === null || s.altitude > state.bestScore) state.bestScore = Math.round(s.altitude);
          state.history.unshift({ puzzleNumber: s.puzzle.number, date: s.puzzle.date, altitude: Math.round(s.altitude) });

          if (!state.earnedBadges.includes("first-dial")) state.earnedBadges.push("first-dial");
          if (s.altitude >= 2500 && !state.earnedBadges.includes("above-clouds")) state.earnedBadges.push("above-clouds");
          if (s.altitude >= 8849 && !state.earnedBadges.includes("above-everest")) state.earnedBadges.push("above-everest");
          if (s.altitude >= 9500 && !state.earnedBadges.includes("cruising")) state.earnedBadges.push("cruising");
          if (state.streak >= 3 && !state.earnedBadges.includes("streak-3")) state.earnedBadges.push("streak-3");
          if (state.streak >= 7 && !state.earnedBadges.includes("streak-7")) state.earnedBadges.push("streak-7");
          if (state.lastPlayedDate) {
            const gapDays = Math.round(
              (Date.parse(s.puzzle.date) - Date.parse(state.lastPlayedDate)) / 86_400_000
            );
            if (gapDays >= 3 && !state.earnedBadges.includes("comeback")) {
              state.earnedBadges.push("comeback");
            }
          }
          state.lastPlayedDate = s.puzzle.date;
          if (state.streak >= 30 && !state.earnedBadges.includes("streak-30")) state.earnedBadges.push("streak-30");
          if (state.streak >= 100 && !state.earnedBadges.includes("streak-100")) state.earnedBadges.push("streak-100");
          if (state.missionsCompleted >= 5 && !state.earnedBadges.includes("mission-5")) state.earnedBadges.push("mission-5");
          if (String(Math.round(s.altitude)).includes("777") && !state.earnedBadges.includes("lucky-seven")) state.earnedBadges.push("lucky-seven");
          if (state.categoriesSeen.length >= 10 && !state.earnedBadges.includes("explorer")) state.earnedBadges.push("explorer");
          if (state.theme === "dark" && !state.earnedBadges.includes("night-flyer")) state.earnedBadges.push("night-flyer");

          state.dailyStates[s.puzzle.id] = {
            results: s.results,
            currentRound: s.puzzle.rounds.length - 1,
            completed: true,
            totalAltitude: Math.round(s.altitude),
            awarded: true,
          };
        } else {
          coinsEarned = 0;
        }
      } else {
        coinsEarned = 0;
        if (s.puzzle.number > 0) {
          const prevBest = state.archiveStates[s.puzzle.number]?.bestAltitude ?? 0;
          state.archiveStates[s.puzzle.number] = {
            completed: true,
            bestAltitude: Math.max(prevBest, Math.round(s.altitude)),
          };
        }
      }
      s.summaryMeta = { zone, xpEarned, coinsEarned, missionDone };
    }

    saveState();
    audio.play("results");
    if (s.altitude >= 5000) launchConfetti("full");
    renderPlay();
  }

  function advanceRound() {
    const s = activeSession;
    if (!s) return;
    audio.play("tap");
    if (s.roundIndex + 1 >= s.puzzle.rounds.length) {
      finishSession();
      return;
    }
    s.roundIndex++;
    s.phase = "question";
    s.lastResult = null;
    renderPlay();
  }

  function submitAnswer({ raw = "", option = null, timedOut = false } = {}) {
    const s = activeSession;
    if (!s || s.pendingSubmit || s.phase !== "question") return;
    s.pendingSubmit = true;
    stopTimer();

    const round = s.puzzle.rounds[s.roundIndex];
    const cat = round.category || {};
    const elapsedMs = performance.now() - s.roundStartTs;
    const isGolden = !s.isCompetitive && s.puzzle.goldenIndex === s.roundIndex;

    const btn = mainEl.querySelector("#btn-lock");
    if (btn) btn.innerHTML = ICON.check;
    audio.play("submit");

    let result;
    let guessVal = null;
    if (round.kind === "entity") {
      result = scoreEntityPick({ option, target: round.answer, allOptions: round.options, unit: cat.unit, isGolden, elapsedMs, roundTimeMs: s.roundTimeMs, timedOut });
      guessVal = option?.value ?? null;
    } else {
      const parsed = timedOut ? null : parseEstimateInput(raw, { unit: cat.unit, scale: round.scale, unitNoun: cat.unitNoun });
      guessVal = parsed ? parsed.value : null;
      result = scoreEstimate({ guess: guessVal, target: round.answer, unit: cat.unit, isGolden, elapsedMs, roundTimeMs: s.roundTimeMs, timedOut });
    }

    result.guess = guessVal;
    result.timedOut = timedOut;
    result.chosenName = option?.name || null;
    result.elapsedMs = elapsedMs;

    if (s.isCompetitive) {
      const errFactor = 1 + (Math.random() < 0.5 ? -1 : 1) * (0.04 + Math.random() * 0.28);
      const botGuess = cat.unit === "year" ? Math.round(round.answer + (Math.random() - 0.5) * 18) : round.answer * errFactor;
      const botRes = scoreEstimate({ guess: botGuess, target: round.answer, unit: cat.unit, isGolden: false, elapsedMs: 3500 + Math.random() * 7500, roundTimeMs: s.roundTimeMs });
      botRes.guess = botGuess;
      result.bot = botRes;
      s.botAltitude = Math.max(0, Math.min(MAX_SCORE_METERS, s.botAltitude + botRes.netMeters));
    }

    const prevAltitude = s.altitude;
    const nextAltitude = Math.max(0, Math.min(MAX_SCORE_METERS, prevAltitude + result.netMeters));

    setTimeout(async () => {
      s.altitude = nextAltitude;
      s.results[s.roundIndex] = result;
      s.lastResult = result;
      s.pendingSubmit = false;
      s.phase = "reveal";

      if (cat.id && !state.categoriesSeen.includes(cat.id)) state.categoriesSeen.push(cat.id);
      if (result.tier === "dialed" && !state.earnedBadges.includes("dialed")) state.earnedBadges.push("dialed");
      if (result.tier === "dialed" && isGolden && !state.earnedBadges.includes("golden-touch")) state.earnedBadges.push("golden-touch");
      if (result.tier === "dialed" && round.isFinale && !state.earnedBadges.includes("perfect-finale")) state.earnedBadges.push("perfect-finale");
      if ((result.tier === "close" || result.tier === "dialed") && elapsedMs < 5000 && !state.earnedBadges.includes("speed-demon")) state.earnedBadges.push("speed-demon");
      if ((result.tier === "close" || result.tier === "dialed") && !timedOut && s.roundTimeMs - elapsedMs <= 3000 && !state.earnedBadges.includes("photo-finish")) state.earnedBadges.push("photo-finish");

      if (!s.isArchive && !s.isCompetitive) {
        const prev = state.dailyStates[s.puzzle.id];
        state.dailyStates[s.puzzle.id] = {
          results: s.results,
          currentRound: Math.min(s.roundIndex + 1, s.puzzle.rounds.length - 1),
          completed: Boolean(prev?.completed),
          totalAltitude: s.altitude,
          awarded: Boolean(prev?.awarded),
        };
        saveState();
      }

      audio.play("climb", { progress: Math.min(1, result.climbMeters / 1500) });
      if (isGolden) audio.play("golden");

      if (!isPlayRoute(currentRoute())) return;

      // 1) Fade question card out so the full screen belongs to the CapyBird climb
      mainEl.classList.add("climbing");
      backdrop.showGainPulse(result.netMeters);

      // 2) Full-screen diagonal climb scaled to points earned
      const finished = await backdrop.playClimbSequence({
        fromAlt: prevAltitude,
        toAlt: nextAltitude,
        netMeters: result.netMeters,
        tier: result.tier,
        label: result.label,
        isGolden,
      });

      // 3) Celebrate at the peak & fade the reveal card back in
      mainEl.classList.remove("climbing");
      if (!finished || !isPlayRoute(currentRoute())) return;

      if (result.tier === "dialed") { audio.play("dialed"); launchConfetti("full"); }
      else if (result.tier === "close") { audio.play("close"); launchConfetti("medium"); }
      else if (result.tier === "warm") { audio.play("warm"); launchConfetti("light"); }
      else if (result.tier === "timeout") { audio.play("timeout"); }
      else { audio.play("miss"); }

      renderPlay();
    }, 240);
  }

  function renderPlay() {
    if (!activeSession) {
      startPuzzleSession(getTodayPuzzle());
    }
    const s = activeSession;
    mainEl.className = "app-main play-mode";
    backdrop.setState({ altitude: s.altitude, mode: "play", skinId: state.equippedSkin });
    renderPlayTopbar();

    if (s.phase === "summary") {
      renderSummary();
      return;
    }

    const round = s.puzzle.rounds[s.roundIndex];
    const cat = round.category || {};

    if (s.phase === "reveal" && s.lastResult) {
      const res = s.lastResult;
      const isLast = s.roundIndex >= s.puzzle.rounds.length - 1;
      const guessStr = res.chosenName ? res.chosenName : res.timedOut ? "No answer" : formatValue(res.guess, cat, round.scale);
      const targetStr = round.bestAnswerName ? `${round.bestAnswerName} (${formatValue(round.bestAnswerValue ?? round.answer, cat, round.scale)})` : formatValue(round.answer, cat, round.scale);
      const netStr = formatMeters(res.netMeters, { signed: true });

      mainEl.innerHTML = `
        <section class="play-card page-rise ${res.isGolden ? "golden-reveal" : ""}" aria-label="Round ${s.roundIndex + 1} result">
          <div class="cat-row">
            <span class="cat-label"><span aria-hidden="true">${escapeHtml(cat.emoji || "🎯")}</span> ${escapeHtml(cat.name || "Target")}</span>
            ${res.isGolden ? `<span class="golden-badge">✨ GOLDEN ×2</span>` : round.isFinale ? `<span class="eyebrow" style="margin:0">FINALE</span>` : ""}
          </div>
          <p style="margin:-8px 0 0;font-size:0.9rem;color:var(--muted)">${escapeHtml(round.prompt)}</p>
          <p class="reveal-guess-line">You guessed <strong>${escapeHtml(guessStr)}</strong></p>

          <div class="gauge-box">
            <div class="gauge-track" role="img" aria-label="Gauge: answer ${escapeHtml(guessStr)} against target ${escapeHtml(targetStr)}">
              <div class="gauge-center-tick"></div>
              <div class="gauge-bands"></div>
              <div class="gauge-needle" data-needle style="left:50%"></div>
            </div>
            <span class="gauge-target-label">${formatValue(round.answer, cat, round.scale)}</span>
          </div>

          <div class="result-row" aria-live="polite">
            <div class="tier-group">
              <span class="tier-pill ${res.tier}">◉ ${res.label}</span>
              <span class="gap-text">${escapeHtml(res.gapText)}</span>
            </div>
            <div class="score-right">
              <div class="score-climb ${res.netMeters < 0 ? "neg" : ""}">${netStr}</div>
              ${res.bonusMeters > 0 ? `<div class="score-note">incl. +${res.bonusMeters.toLocaleString()} m Dialed bonus</div>` : ""}
              ${res.sinkMeters > 0 ? `<div class="score-note">−${res.sinkMeters} m timer sink</div>` : ""}
            </div>
          </div>

          ${s.isCompetitive && res.bot ? `
            <div class="fact-box" style="display:flex;justify-content:space-between;align-items:center">
              <div><span style="font-size:0.78rem;color:var(--muted)">Opponent (${escapeHtml(s.botName)})</span><br><strong>${formatValue(res.bot.guess, cat, round.scale)}</strong></div>
              <strong style="color:#ff8a3d">${formatMeters(res.bot.netMeters, { signed: true })}</strong>
            </div>
          ` : ""}

          <div class="fact-box">
            <p class="ans-line">The answer <strong>${escapeHtml(targetStr)}</strong></p>
            <p class="fact">${escapeHtml(round.fact || "")}</p>
            ${renderSourcesHtml(round)}
          </div>

          <button class="btn-primary compact" id="btn-next">
            <span>${isLast ? tr(state.lang, "seeResults") : tr(state.lang, "nextRound")}</span>
            <span>${ICON.enter}</span>
          </button>
        </section>
      `;

      requestAnimationFrame(() => {
        const needle = mainEl.querySelector("[data-needle]");
        if (needle) needle.style.left = `${(res.gaugePos * 100).toFixed(1)}%`;
      });

      mainEl.querySelector("#btn-next").onclick = advanceRound;
      return;
    }

    s.roundStartTs = performance.now();
    const isEntity = round.kind === "entity" && Array.isArray(round.options);

    mainEl.innerHTML = `
      <section class="play-card page-rise" aria-label="Round ${s.roundIndex + 1} of ${s.puzzle.rounds.length}">
        <div class="cat-row">
          <span class="cat-label"><span aria-hidden="true">${escapeHtml(cat.emoji || "🎲")}</span> ${escapeHtml(cat.name || "Target")}</span>
          ${round.isFinale ? `<span class="eyebrow" style="margin:0;color:var(--accent-fg)">FINALE</span>` : round.credit ? `<span style="font-size:0.76rem;color:var(--muted)">via ${escapeHtml(round.credit)}</span>` : ""}
        </div>
        <h1 class="prompt-text">${escapeHtml(round.prompt)}</h1>
        <p class="prompt-sub">${isEntity ? escapeHtml(cat.scope || "Pick the closest option") : escapeHtml(answerHintLabel(round))}</p>

        ${isEntity ? `
          <div class="entity-options">
            ${round.options.map((opt, idx) => `<button class="entity-btn" data-opt="${idx}">${escapeHtml(opt.name)}</button>`).join("")}
          </div>
          <div class="guess-foot" style="margin-top:4px">
            <span>50% closeness · 50% rank among options</span>
            <span data-sink-hint>3 s grace</span>
          </div>
        ` : `
          <div class="guess-ring-wrap">
            <svg class="timer-ring-svg" viewBox="0 0 460 66" preserveAspectRatio="none">
              <rect class="timer-ring-track" x="1.5" y="1.5" width="457" height="63" rx="15" />
              <rect class="timer-ring-bar" data-ring x="1.5" y="1.5" width="457" height="63" rx="15" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0" />
            </svg>
            <div class="guess-inner">
              <input id="guess-input" class="guess-input" type="text" inputmode="decimal" autocomplete="off" placeholder="${escapeHtml(cat.placeholder || "Type a number")}" aria-label="Your answer: a number" />
              <button id="btn-lock" class="submit-icon-btn" aria-label="Lock in answer" disabled>${ICON.enter}</button>
            </div>
          </div>
          <div class="guess-foot">
            <span id="guess-feedback" aria-live="polite">${tr(state.lang, "anyNumber")}</span>
            <span id="timer-readout">${tr(state.lang, "enterLock")}</span>
          </div>
        `}
      </section>
    `;

    if (isEntity) {
      mainEl.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.onclick = () => {
          const opt = round.options[Number(btn.getAttribute("data-opt"))];
          submitAnswer({ option: opt });
        };
      });
    } else {
      const inp = mainEl.querySelector("#guess-input");
      const btn = mainEl.querySelector("#btn-lock");
      const fb = mainEl.querySelector("#guess-feedback");
      inp.focus();

      const syncInput = () => {
        const parsed = parseEstimateInput(inp.value, { unit: cat.unit, scale: round.scale, unitNoun: cat.unitNoun });
        if (parsed) {
          btn.disabled = false;
          btn.classList.add("ready");
          fb.className = "guess-parsed";
          fb.textContent = `= ${formatValue(parsed.displayValue, cat, round.scale)}`;
        } else {
          btn.disabled = true;
          btn.classList.remove("ready");
          fb.className = "";
          fb.textContent = inp.value.trim() ? "Couldn't read that number — try e.g. 52 or 1.2k" : tr(state.lang, "anyNumber");
        }
      };
      inp.addEventListener("input", syncInput);
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !btn.disabled) {
          e.preventDefault();
          submitAnswer({ raw: inp.value });
        }
      });
      btn.onclick = () => {
        if (!btn.disabled) submitAnswer({ raw: inp.value });
      };
    }

    const ring = mainEl.querySelector("[data-ring]");
    const timerReadout = mainEl.querySelector("#timer-readout");
    const altVal = headerHost.querySelector("[data-alt-val]");
    let lastTickSec = -1;

    const tick = (now) => {
      if (!activeSession || activeSession.phase !== "question") return;
      const elapsed = now - s.roundStartTs;
      const frac = Math.min(1, elapsed / s.roundTimeMs);
      const remSec = Math.max(0, Math.ceil((s.roundTimeMs - elapsed) / 1000));
      const sink = computeSinkMeters(elapsed, s.roundTimeMs);

      if (ring) {
        ring.style.strokeDashoffset = String((frac * 100).toFixed(2));
        ring.classList.toggle("urgent", remSec <= 5);
      }
      if (altVal) {
        altVal.textContent = Math.max(0, Math.round(s.altitude - sink)).toLocaleString("en-US");
      }
      if (timerReadout && elapsed > GRACE_MS) {
        timerReadout.textContent = `${remSec}s · −${sink} m`;
      }
      if (remSec <= 5 && remSec > 0 && remSec !== lastTickSec) {
        lastTickSec = remSec;
        audio.play("timerTick", { progress: (5 - remSec) / 5 });
      }
      if (elapsed >= s.roundTimeMs) {
        submitAnswer({ timedOut: true });
        return;
      }
      timerRaf = requestAnimationFrame(tick);
    };
    timerRaf = requestAnimationFrame(tick);
  }

  return {
    getActiveSession: () => activeSession,
    stopTimer,
    startPuzzleSession,
    renderPlay,
    advanceRound,
  };
}

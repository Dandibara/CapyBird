// Shared pure DOM, formatting, date, and puzzle helpers

import { DAILY_PUZZLES, LANGUAGES } from "./data.js";
import { BAUBLE_DOT_SVG, PUMPKIN_DOT_SVG } from "./svgs.js";

export function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function safeHttpUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
  } catch {
    return "";
  }
}

export function isPlayRoute(route) {
  return (
    route === "/play" ||
    route === "/competitive/play" ||
    /^\/archive\/\d+\/play$/.test(route)
  );
}

export function todayIsoNY() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

export function formatShortDate(iso) {
  const [y, m, d] = String(iso || "").split("-").map(Number);
  if (!y || !m || !d) return iso || "";
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function renderSourcesHtml(round) {
  if (Array.isArray(round.sources) && round.sources.length) {
    const items = round.sources.map((s) => {
      const title = escapeHtml(s.title);
      const href = safeHttpUrl(s.url);
      return href
        ? `<a href="${href}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;text-underline-offset:3px">${title}</a>`
        : title;
    });
    return `<p class="fact" style="font-size:0.78rem;opacity:0.78">Source: ${items.join(" · ")}</p>`;
  }
  if (round.source) {
    return `<p class="fact" style="font-size:0.78rem;opacity:0.78">Source: ${escapeHtml(round.source)}</p>`;
  }
  return "";
}

export function evaluateMissionProgress(mission, { altitude = 0, closeOrBetter = 0, dialedThisGame = 0 } = {}) {
  if (mission?.id === "close-3") return closeOrBetter;
  if (mission?.id === "dialed-1") return dialedThisGame;
  return Math.round(altitude);
}

export function getTodayPuzzle() {
  const todayIso = todayIsoNY();
  const exact = DAILY_PUZZLES.find((p) => p.date === todayIso);
  if (exact) return exact;

  const anchorMs = Date.parse("2026-12-26T00:00:00Z");
  const todayMs = Date.parse(`${todayIso}T00:00:00Z`);
  const dayOffset = Math.max(0, Math.round((todayMs - anchorMs) / 86_400_000));
  const base = DAILY_PUZZLES[dayOffset % DAILY_PUZZLES.length];
  return {
    ...base,
    id: todayIso,
    date: todayIso,
    shortDateLabel: formatShortDate(todayIso),
  };
}

export function fisherYatesShuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function activeEvent(eventPref) {
  const q = /[?&]event=(christmas|halloween|none)(?:&|$)/.exec(location.search);
  if (q) return q[1] === "none" ? null : q[1];
  if (eventPref !== "auto") return eventPref === "none" ? null : eventPref;
  const md = todayIsoNY().slice(5);
  if (md === "10-31") return "halloween";
  if (md >= "12-10" && md <= "12-26") return "christmas";
  return null;
}

export function applyRootAttrs(state, mode = "daily") {
  const d = document.documentElement;
  d.setAttribute("data-theme", state.theme);
  d.setAttribute("data-mode", mode);
  const ev = activeEvent(state.eventPref);
  if (ev) d.setAttribute("data-event", ev);
  else d.removeAttribute("data-event");
  const langObj = LANGUAGES.find((l) => l.code === state.lang) || LANGUAGES[0];
  d.setAttribute("lang", langObj.code);
  d.setAttribute("dir", langObj.dir);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", state.theme === "light" ? "#bfece2" : "#0e2f2b");
}

export function seasonalDotHtml(eventPref) {
  const ev = activeEvent(eventPref);
  if (ev === "christmas") return BAUBLE_DOT_SVG;
  if (ev === "halloween") return PUMPKIN_DOT_SVG;
  return `<span class="plain-dot">.</span>`;
}

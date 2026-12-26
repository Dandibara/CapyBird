// Persisted game state with versioned migration and safe fallbacks

import { LANGUAGES } from "./data.js";
import { XP_RULES } from "./scoring.js";
import { todayIsoNY } from "./dom.js";

const STORAGE_KEY = "dialed:game:v1";
const STATE_VERSION = 3;

const THEME_KEY = "dialed:theme:v2";

export function defaultState() {
  let theme = "light";
  try {
    theme = localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {}
  return {
    version: STATE_VERSION,
    theme,
    lang: "en",
    eventPref: "auto", // auto | christmas | halloween | none
    username: null,
    createdAt: todayIsoNY(),
    lastPlayedDate: null,
    coins: 0,
    ownedSkins: ["plain"],
    equippedSkin: "plain",
    xp: XP_RULES.STARTING_XP,
    streak: 0,
    bestStreak: 0,
    freezes: 0,
    gamesPlayed: 0,
    bestScore: null,
    dialedCount: 0,
    missionsCompleted: 0,
    rating: 1200,
    compWins: 0,
    compGames: 0,
    reminderOn: false,
    earnedBadges: ["joined"],
    history: [], // { puzzleNumber, date, altitude }
    categoriesSeen: [],
    recentCompPrompts: [],
    dailyStates: {}, // keyed by puzzleId -> { results, currentRound, completed, totalAltitude, awarded }
    archiveStates: {}, // keyed by puzzleNumber -> { completed, bestAltitude }
  };
}

export function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return defaultState();
    const merged = { ...defaultState(), ...raw, version: STATE_VERSION };
    // Migrate v1/v2 saves once to the new sunlit jungle light theme
    if ((raw.version || 1) < 3) {
      merged.theme = "light";
      try { localStorage.setItem(THEME_KEY, "light"); } catch {}
    }
    if (!LANGUAGES.some((l) => l.code === merged.lang)) merged.lang = "en";
    if (!Array.isArray(merged.recentCompPrompts)) merged.recentCompPrompts = [];
    if (!merged.archiveStates || typeof merged.archiveStates !== "object") merged.archiveStates = {};
    if (!merged.dailyStates || typeof merged.dailyStates !== "object") merged.dailyStates = {};
    return merged;
  } catch {
    return defaultState();
  }
}

export let state = loadState();

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(THEME_KEY, state.theme);
    localStorage.setItem("dialed:event", state.eventPref);
  } catch {}
}

export function resetState() {
  state = defaultState();
  saveState();
  return state;
}

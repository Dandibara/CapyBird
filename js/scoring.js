// Exact Jetish scoring, altitude, sinking, XP, badge, streak & flight physics engine

export const ROUND_TIME_MS = 30000;
export const COMP_ROUND_TIME_MS = 15000;
export const GRACE_MS = 3000;
export const SINK_METERS_PER_SEC = 4;
export const MAX_SINK_METERS = 108; // (30 - 3) * 4
export const COMP_MAX_SINK_METERS = 48; // (15 - 3) * 4
export const METERS_PER_POINT = 10;
export const MAX_SCORE_METERS = 10000;

export const ALTITUDE_ZONES = [
  { id: "runway", label: "On the runway", minMeters: 0 },
  { id: "rooftops", label: "Over the rooftops", minMeters: 500 },
  { id: "low-clouds", label: "Low clouds", minMeters: 1000 },
  { id: "above-clouds", label: "Above the clouds", minMeters: 2500 },
  { id: "mountain-air", label: "Mountain air", minMeters: 5000 },
  { id: "thin-air", label: "Thin air", minMeters: 7000 },
  { id: "above-everest", label: "Above Everest", minMeters: 8849 },
  { id: "cruising", label: "Cruising altitude", minMeters: 9500 },
];

export const FLIGHT_CHOREO = {
  FLIGHT_MS: { dialed: 2600, close: 1700, warm: 1400, cold: 1100, miss: 900, timeout: 900 },
  CLIMB: {
    dialed: { start: 120, land: 1620, stamp: 1650 },
    close: { start: 120, land: 1320, stamp: 1350 },
    warm: { start: 120, land: 1020, stamp: null },
    cold: { start: 80, land: 780, stamp: null },
    miss: { start: 80, land: 680, stamp: null },
    timeout: { start: 120, land: 720, stamp: null },
  },
  GOLDEN_EXTRA_MS: 900,
  GOLDEN: { stage2Delay: 250, stage2Ms: 600 },
  TAKEOFF_ROLL_MS: 400,
  FINALE_SPOOL_MS: 300,
  CELEBRATION: { dialed: "full", close: "medium", warm: "light", cold: "none", miss: "none", timeout: "none" },
};

export const STREAK_RULES = {
  FREEZE_EVERY_DAYS: 7,
  MAX_FREEZES: 2,
  AT_RISK_WINDOW_MS: 10800000, // 3 hours
};

export const XP_RULES = {
  ALTITUDE_DIVISOR: 40,
  ALTITUDE_MAX: 250,
  STREAK_BONUS_PER_DAY: 1,
  STREAK_BONUS_CAP: 30,
  PER_DIALED: 10,
  MISSION: 30,
  FIRST_GAME: 25,
  LEVEL_BASE: 150,
  LEVEL_STEP: 50,
  STARTING_XP: 20,
};

export const BADGE_RULES = {
  SPEED_DEMON_MS: 5000,
  PHOTO_FINISH_LAST_MS: 3000,
  COMEBACK_MIN_MISSED_DAYS: 3,
  EXPLORER_CATEGORIES: 10,
  MISSIONS_FOR_BADGE: 5,
};

export const DIVISIONS = [
  { id: "bronze", name: "Bronze", min: 0, max: 1099, color: "var(--division-bronze)" },
  { id: "silver", name: "Silver", min: 1100, max: 1249, color: "var(--division-silver)" },
  { id: "gold", name: "Gold", min: 1250, max: 1399, color: "var(--division-gold)" },
  { id: "platinum", name: "Platinum", min: 1400, max: 1499, color: "var(--division-platinum)" },
  { id: "diamond", name: "Diamond", min: 1500, max: 1599, color: "var(--division-diamond)" },
  { id: "master", name: "Master", min: 1600, max: 1699, color: "var(--division-master)" },
  { id: "legend", name: "Legend", min: 1700, max: 9999, color: "var(--division-legend)" },
];

export function getDivision(rating) {
  for (let i = DIVISIONS.length - 1; i >= 0; i--) {
    if (rating >= DIVISIONS[i].min) return DIVISIONS[i];
  }
  return DIVISIONS[0];
}

export function getAltitudeZone(meters) {
  let zone = ALTITUDE_ZONES[0];
  for (const z of ALTITUDE_ZONES) {
    if (meters >= z.minMeters) zone = z;
  }
  return zone;
}

export function computeSinkMeters(elapsedMs, roundTimeMs = ROUND_TIME_MS) {
  if (elapsedMs <= GRACE_MS) return 0;
  const maxSink = Math.round(((roundTimeMs - GRACE_MS) / 1000) * SINK_METERS_PER_SEC);
  const sink = Math.floor(((Math.min(elapsedMs, roundTimeMs) - GRACE_MS) / 1000) * SINK_METERS_PER_SEC);
  return Math.max(0, Math.min(maxSink, sink));
}

export function scoreEstimate({ guess, target, unit, isGolden = false, elapsedMs = 0, roundTimeMs = ROUND_TIME_MS, timedOut = false }) {
  const sinkMeters = timedOut
    ? Math.round(((roundTimeMs - GRACE_MS) / 1000) * SINK_METERS_PER_SEC)
    : computeSinkMeters(elapsedMs, roundTimeMs);

  if (timedOut || guess === null || !Number.isFinite(guess)) {
    return {
      tier: "timeout",
      label: "Time's up",
      basePoints: 0,
      dialedBonus: 0,
      totalPoints: 0,
      multiplier: isGolden ? 2 : 1,
      climbMeters: 0,
      bonusMeters: 0,
      sinkMeters,
      netMeters: -sinkMeters,
      gapText: "no answer",
      ratio: null,
      logDist: Infinity,
      gaugePos: 0.04,
      isGolden,
    };
  }

  let basePoints = 0;
  let tier = "miss";
  let label = "Miss";
  let logDist = 0;
  let gapText = "spot on";
  let gaugePos = 0.5;
  let ratio = target > 0 ? guess / target : 1;

  if (unit === "year") {
    const diff = Math.round(guess - target);
    const absDiff = Math.abs(diff);
    if (absDiff === 0) {
      basePoints = 100;
      tier = "dialed";
      label = "Dialed";
      gapText = "the exact year";
    } else if (absDiff <= 3) {
      basePoints = 98 - (absDiff - 1) * 4; // 98, 94, 90
      tier = "close";
      label = "Close";
      gapText = `${absDiff} ${absDiff === 1 ? "year" : "years"} too ${diff < 0 ? "early" : "late"}`;
    } else if (absDiff <= 12) {
      basePoints = Math.max(64, Math.round(86 - ((absDiff - 4) / 8) * 22));
      tier = "warm";
      label = "Warm";
      gapText = `${absDiff} years too ${diff < 0 ? "early" : "late"}`;
    } else if (absDiff <= 40) {
      basePoints = Math.max(35, Math.round(63 - ((absDiff - 13) / 27) * 28));
      tier = "cold";
      label = "Cold";
      gapText = `${absDiff} years too ${diff < 0 ? "early" : "late"}`;
    } else {
      basePoints = Math.max(0, Math.round(34 * Math.exp(-(absDiff - 40) / 80)));
      tier = "miss";
      label = "Miss";
      gapText = `${absDiff} years too ${diff < 0 ? "early" : "late"}`;
    }
    const normYear = Math.max(-1, Math.min(1, diff / 45));
    gaugePos = 0.5 + normYear * 0.46;
  } else {
    const safeGuess = Math.max(guess, target === 0 ? 1 : target * 1e-6);
    const safeTarget = target === 0 ? 1 : target;
    if (target === 0 && guess === 0) {
      logDist = 0;
      ratio = 1;
    } else {
      ratio = safeGuess / safeTarget;
      logDist = Math.abs(Math.log(Math.max(ratio, 1e-9)));
    }
    basePoints = Math.max(0, Math.min(100, Math.round(100 * Math.exp(-1.5 * logDist))));

    const relErr = target > 0 ? Math.abs(guess - target) / target : 0;
    const isExact = relErr <= 0.0005;

    if (relErr <= 0.01) {
      tier = "dialed";
      label = "Dialed";
    } else if (guess <= target * 1.1 && guess >= target * 0.91 && basePoints >= 87) {
      tier = "close";
      label = "Close";
    } else if (basePoints >= 87) {
      tier = "close";
      label = "Close";
    } else if (basePoints >= 64) {
      tier = "warm";
      label = "Warm";
    } else if (basePoints >= 35) {
      tier = "cold";
      label = "Cold";
    } else {
      tier = "miss";
      label = "Miss";
    }

    if (isExact) {
      gapText = "spot on";
    } else if (ratio >= 2) {
      gapText = `${formatFactor(ratio)} over`;
    } else if (ratio <= 0.5) {
      gapText = `${formatFactor(1 / Math.max(ratio, 1e-9))} under`;
    } else {
      const pct = Math.abs(ratio - 1) * 100;
      const pctStr = pct < 1 ? pct.toFixed(2) : pct < 10 ? pct.toFixed(1) : Math.round(pct).toString();
      gapText = `${pctStr}% ${ratio > 1 ? "over" : "under"}`;
    }

    // Signed log position on gauge (-ln(2.5) .. +ln(2.5) mapped to 0.04..0.96)
    const signedLog = Math.log(Math.max(ratio, 1e-6));
    const maxSpan = Math.log(2.6);
    gaugePos = 0.5 + Math.max(-1, Math.min(1, signedLog / maxSpan)) * 0.46;
  }

  const dialedBonus = tier === "dialed" ? 25 : 0;
  const multiplier = isGolden ? 2 : 1;
  const subtotal = basePoints + dialedBonus;
  const totalPoints = subtotal * multiplier;
  const climbMeters = totalPoints * METERS_PER_POINT;
  const bonusMeters = dialedBonus * multiplier * METERS_PER_POINT;

  return {
    tier,
    label,
    basePoints,
    dialedBonus,
    totalPoints,
    multiplier,
    climbMeters,
    bonusMeters,
    sinkMeters,
    netMeters: climbMeters - sinkMeters,
    gapText,
    ratio,
    logDist,
    gaugePos,
    isGolden,
  };
}

export function scoreEntityPick({ option, target, allOptions, unit = "people", isGolden = false, elapsedMs = 0, roundTimeMs = ROUND_TIME_MS, timedOut = false }) {
  if (timedOut || !option) {
    return scoreEstimate({ guess: null, target, unit, isGolden, elapsedMs, roundTimeMs, timedOut: true });
  }
  const valueRes = scoreEstimate({ guess: option.value, target, unit, isGolden: false, elapsedMs, roundTimeMs, timedOut: false });
  // Rank component: 50% closeness + 50% rank among candidate answers
  const sorted = [...allOptions].sort((a, b) => {
    const da = Math.abs(Math.log(Math.max(a.value, 1e-9) / Math.max(target, 1e-9)));
    const db = Math.abs(Math.log(Math.max(b.value, 1e-9) / Math.max(target, 1e-9)));
    return da - db;
  });
  const rank = sorted.findIndex((o) => o.name === option.name);
  const rankScore = sorted.length > 1 ? Math.round(100 * (1 - rank / (sorted.length - 1))) : 100;
  const blendedBase = rank === 0 ? valueRes.basePoints : Math.round(valueRes.basePoints * 0.5 + rankScore * 0.5);
  const tier = valueRes.logDist <= 0.0101 || rank === 0 ? (valueRes.logDist <= 0.015 ? "dialed" : valueRes.tier) : valueRes.tier;
  const dialedBonus = tier === "dialed" ? 25 : 0;
  const multiplier = isGolden ? 2 : 1;
  const totalPoints = (blendedBase + dialedBonus) * multiplier;
  const climbMeters = totalPoints * METERS_PER_POINT;
  const bonusMeters = dialedBonus * multiplier * METERS_PER_POINT;
  return {
    ...valueRes,
    tier,
    label: tier.charAt(0).toUpperCase() + tier.slice(1),
    basePoints: blendedBase,
    dialedBonus,
    totalPoints,
    multiplier,
    climbMeters,
    bonusMeters,
    netMeters: climbMeters - valueRes.sinkMeters,
    isGolden,
  };
}

function formatFactor(x) {
  if (x >= 10) return `${Math.round(x).toLocaleString("en-US")}×`;
  return `${x.toFixed(1)}×`;
}

// Analytical damped spring extracted from Jetish bundle (k=160, c=18, m=1.2)
export function dampedSpring(tMs, { stiffness = 160, damping = 18, mass = 1.2 } = {}) {
  if (tMs <= 0) return 0;
  const t = tMs / 1000;
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
  }
  if (Math.abs(zeta - 1) < 1e-6) {
    return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  }
  const s = Math.sqrt(zeta * zeta - 1);
  const r1 = -w0 * (zeta - s);
  const r2 = -w0 * (zeta + s);
  return 1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
}

export function xpForLevel(level) {
  return XP_RULES.LEVEL_BASE + (level - 1) * XP_RULES.LEVEL_STEP;
}

export function computeLevel(totalXp) {
  let level = 1;
  let rem = Math.max(0, totalXp);
  while (rem >= xpForLevel(level)) {
    rem -= xpForLevel(level);
    level++;
  }
  return { level, xp: totalXp, xpIntoLevel: rem, xpForLevel: xpForLevel(level) };
}

export function computeGameXp({ altitude, streak, dialedCount, missionCompleted, isFirstGame }) {
  const altXp = Math.min(XP_RULES.ALTITUDE_MAX, Math.floor(altitude / XP_RULES.ALTITUDE_DIVISOR));
  const streakXp = Math.min(XP_RULES.STREAK_BONUS_CAP, streak * XP_RULES.STREAK_BONUS_PER_DAY);
  const dialedXp = dialedCount * XP_RULES.PER_DIALED;
  const missionXp = missionCompleted ? XP_RULES.MISSION : 0;
  const firstXp = isFirstGame ? XP_RULES.FIRST_GAME : 0;
  return {
    altXp,
    streakXp,
    dialedXp,
    missionXp,
    firstXp,
    total: altXp + streakXp + dialedXp + missionXp + firstXp,
  };
}

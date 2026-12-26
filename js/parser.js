// Multilingual natural-language number parser (matches Jetish's "2.5k", "1.2 million", "3b", "3 trillion", "$", commas, etc.)

const SUFFIX_RULES = [
  [/^(k|thousand|thousands|mil|tsd|tausend|mille)$/, 1e3],
  [/^(m|mn|mio|million|millions|millón|millon|millones|milhões|milhão)$/, 1e6],
  [/^(b|bn|billion|billions|mrd|milliarde|milliarden|milliard|milliards|bilhão|bilhões)$/, 1e9],
  [/^(t|tn|trillion|trillions|bio|billón|billon|billones)$/, 1e12],
];

const SCALE_MULT = {
  thousand: 1e3,
  million: 1e6,
  billion: 1e9,
  trillion: 1e12,
};

export function parseEstimateInput(raw, { unit = "count", scale = null, unitNoun = "" } = {}) {
  if (typeof raw !== "string") return null;
  let s = raw.trim().toLowerCase();
  if (!s) return null;

  // Strip the question's exact unitNoun first (before stripping ° / % / currency)
  if (unitNoun) {
    const escaped = unitNoun.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    s = s.replace(new RegExp(`\\s+${escaped}$`, "i"), "").trim();
  }

  // Strip currency symbols, %, spaces around separators
  s = s.replace(/[$€£¥₹,_\s]+(?=\d)/g, (m) => (m.includes(",") || m.includes("_") || /\s/.test(m) ? "" : ""));
  s = s.replace(/[$€£¥₹%°]/g, "").trim();

  // Strip common unit suffixes (require whitespace before single-letter m/g/t/l so "12m" stays 12 million)
  s = s.replace(
    /(?:\s+(?:m|g|t|l|kg|mg|cm|km|mi|ft|ph|gb|kcal|km\/h|m\/s|c)|\s*(?:cards|bones|trees|people|years?|yrs?|months?|weeks?|days?|hours?|hrs?|minutes?|mins?|seconds?|secs?|meters?|metres?|miles?|feet|litres?|grams?|gold medals?|medals?|buildings?|reindeer|points?|pts?|songs?|titles?|goals?|countries|teams?|stores?|pieces?|steps?|teeth|keys?|flights?|passengers?|languages?|sports?|followers?))$/i,
    ""
  ).trim();

  // Support "1.5k", "3 trillion", "2.4 bn", "3000"
  const m = /^(-?\d+(?:[.,]\d+)?)\s*([a-z\u00c0-\u017f]+)?$/.exec(s);
  if (!m) return null;

  let numStr = m[1];
  // European decimal comma if no dot and 1-2 digits after comma
  if (numStr.includes(",") && !numStr.includes(".")) {
    numStr = numStr.replace(",", ".");
  }
  let val = Number(numStr);
  if (!Number.isFinite(val)) return null;

  const word = (m[2] || "").trim();
  let mult = 1;
  let matchedWord = false;
  if (word) {
    for (const [re, factor] of SUFFIX_RULES) {
      if (re.test(word)) {
        mult = factor;
        matchedWord = true;
        break;
      }
    }
    if (!matchedWord) return null;
  }

  let effectiveValue = val * mult;

  // For scaled rounds (e.g. "trees-on-earth" with scale="billion"), typing "3000" means 3000 billion = 3e12,
  // while typing "3 trillion" means 3e12 directly!
  if (scale && SCALE_MULT[scale]) {
    if (!matchedWord) {
      effectiveValue = val * SCALE_MULT[scale];
    } else if (mult < SCALE_MULT[scale]) {
      effectiveValue = val * mult;
    }
    // Wait: on live Jetish, scale="billion" shows "Answer in billions" or lets user type "3,000" OR "3 trillion"
    return {
      value: effectiveValue,
      displayValue: effectiveValue,
      scaledNumber: effectiveValue / SCALE_MULT[scale],
      matchedSuffix: matchedWord,
    };
  }

  if (unit === "year") {
    if (effectiveValue < 0 || effectiveValue > 2100) return null;
  }

  return {
    value: effectiveValue,
    displayValue: effectiveValue,
    matchedSuffix: matchedWord,
  };
}

export function formatValue(val, category = {}, scale = null) {
  if (val === null || val === undefined || !Number.isFinite(val)) return "—";
  const unit = category.unit || "count";
  const unitNoun = category.unitNoun || "";

  if (unit === "year") {
    return String(Math.round(val));
  }
  if (unit === "percent") {
    return `${val % 1 === 0 ? val : val.toFixed(1)}%`;
  }
  if (unit === "km") {
    const num = Math.abs(val - Math.round(val)) < 0.001 ? Math.round(val).toLocaleString("en-US") : val.toLocaleString("en-US", { maximumFractionDigits: 3 });
    return `${num} km`;
  }
  if (unit === "meters") {
    return `${Math.round(val).toLocaleString("en-US")} m`;
  }
  if (unit === "years") {
    const num = val % 1 === 0 ? val.toLocaleString("en-US") : val.toFixed(1);
    return `${num} ${val === 1 ? "year" : "years"}`;
  }
  if (unit === "people") {
    if (val >= 1e9) return `${(val / 1e9).toFixed(2).replace(/\.?0+$/, "")}B people`;
    if (val >= 1e6) return `${(val / 1e6).toFixed(2).replace(/\.?0+$/, "")}M people`;
    return `${Math.round(val).toLocaleString("en-US")} people`;
  }
  if (unit === "usd") {
    if (val >= 1e9) return `$${(val / 1e9).toFixed(2).replace(/\.?0+$/, "")}B`;
    if (val >= 1e6) return `$${(val / 1e6).toFixed(2).replace(/\.?0+$/, "")}M`;
    if (val >= 1e3 || val % 1 === 0) return `$${Math.round(val).toLocaleString("en-US")}`;
    return `$${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  if (unit === "eur") {
    if (val >= 1e9) return `€${(val / 1e9).toFixed(2).replace(/\.?0+$/, "")}B`;
    if (val >= 1e6) return `€${(val / 1e6).toFixed(2).replace(/\.?0+$/, "")}M`;
    if (val >= 1e3 || val % 1 === 0) return `€${Math.round(val).toLocaleString("en-US")}`;
    return `€${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  let numStr;
  if (val >= 1e12) numStr = `${(val / 1e12).toFixed(2).replace(/\.?0+$/, "")} trillion`;
  else if (val >= 1e9) numStr = `${(val / 1e9).toFixed(2).replace(/\.?0+$/, "")} billion`;
  else if (val >= 1e6) numStr = `${(val / 1e6).toFixed(2).replace(/\.?0+$/, "")} million`;
  else numStr = val % 1 === 0 ? Math.round(val).toLocaleString("en-US") : val.toLocaleString("en-US", { maximumFractionDigits: 3 });

  if (unitNoun) return `${numStr} ${unitNoun}`;
  return numStr;
}

export function formatMeters(m, { signed = false } = {}) {
  const rounded = Math.round(m);
  const abs = Math.abs(rounded).toLocaleString("en-US");
  if (signed) {
    return rounded >= 0 ? `+${abs} m` : `−${abs} m`;
  }
  return `${abs} m`;
}

export function answerHintLabel(round) {
  const cat = round.category || {};
  if (round.scale === "billion") {
    return cat.unitNoun ? `Answer in billions of ${cat.unitNoun} (or e.g. "3 trillion")` : "Answer in billions (e.g. 2.5 = 2.5 billion)";
  }
  if (round.scale === "million") {
    return cat.unitNoun ? `Answer in millions of ${cat.unitNoun}` : "Answer in millions (e.g. 2.5 = 2.5 million)";
  }
  switch (cat.unit) {
    case "year": return "Answer as a 4-digit year";
    case "years": return "Answer in years";
    case "km": return "Answer in km";
    case "meters": return "Answer in meters";
    case "percent": return "Answer in %";
    case "people": return "Answer in people (e.g. 700k or 1.4m)";
    case "usd": return "Answer in US dollars";
    default: return cat.unitNoun ? `Answer in ${cat.unitNoun}` : "Answer with a number";
  }
}

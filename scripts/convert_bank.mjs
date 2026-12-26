import fs from "node:fs";
import path from "node:path";

const INPUT = path.join("data","question_bank.json");
const OUTPUT = path.join("js", "bank.js");

const SCALE_MULT = { K: 1e3, M: 1e6, B: 1e9, T: 1e12 };

const MONTH_MAP = {
  January: "01", February: "02", March: "03", April: "04",
  May: "05", June: "06", July: "07", August: "08",
  September: "09", October: "10", November: "11", December: "12",
};

/**
 * Parse strings like "10,700 m", "143M people", "$1.65B", "€8.583M",
 * "50K km²", "425 Mbit/s", "1 × Earth’s mass", "1994", "60%".
 *
 * [KMBT] is case-sensitive and must sit directly after the digits so
 * "425 Mbit/s" and "3,428 billionaires" are NOT multiplied.
 */
function parseValueString(raw) {
  const s = String(raw || "").trim();
  const m = /^([$€£¥₹]?)(-?\d[\d,]*(?:\.\d+)?)([KMBT])?(?:\s*(.*))?$/.exec(s);
  if (!m) throw new Error(`Cannot parse value string: ${JSON.stringify(raw)}`);

  const currency = m[1];
  const baseNum = Number(m[2].replaceAll(",", ""));
  const scaleLetter = m[3] || "";
  const suffix = (m[4] || "").trim();

  if (!Number.isFinite(baseNum)) {
    throw new Error(`Invalid number in: ${JSON.stringify(raw)}`);
  }

  const mult = scaleLetter ? SCALE_MULT[scaleLetter] : 1;
  return {
    value: Number((baseNum * mult).toPrecision(12)),
    currency,
    scaleLetter,
    suffix,
  };
}

function slugifyCategory(name) {
  return String(name || "general")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseDateLabel(label) {
  const m = /^([A-Za-z]+),\s+([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})$/.exec(label.trim());
  if (!m) return { date: label, shortDateLabel: label };
  const [, weekday, monthName, day, year] = m;
  return {
    date: `${year}-${MONTH_MAP[monthName]}-${String(day).padStart(2, "0")}`,
    shortDateLabel: `${weekday}, ${monthName} ${day}`,
  };
}

function inferUnitAndNoun(parsed, { categoryName = "", prompt = "", isList = false } = {}) {
  const { currency, suffix, scaleLetter, value } = parsed;

  if (currency === "$") return { unit: "usd" };
  if (currency === "€") return { unit: "eur" };
  if (suffix === "%") return { unit: "percent" };
  if (suffix === "km") return { unit: "km" };
  if (suffix === "m") return { unit: "meters" };
  if (suffix === "years" || suffix === "year") return { unit: "years" };
  if (suffix === "people") return { unit: "people" };

  if (!currency && !suffix && !scaleLetter) {
    if (
      categoryName === "Guess the Year" ||
      /\bwhat year\b/i.test(prompt) ||
      (isList && Number.isInteger(value) && value >= 1000 && value <= 2100)
    ) {
      return { unit: "year" };
    }
  }

  return suffix ? { unit: "count", unitNoun: suffix } : { unit: "count" };
}

function placeholderFor(unit) {
  switch (unit) {
    case "year": return "Type a year";
    case "percent": return "Type a percentage";
    case "meters": return "Type meters";
    default: return "Type a number";
  }
}

// Deterministic seeded Fisher-Yates shuffle so reruns produce the same order
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithSeed(items, seed) {
  const arr = [...items];
  const rand = mulberry32(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const MISSION_POOL = [
  { id: "reach-3000", title: "Reach 3,000 m", emoji: "☁️", target: 3000, xpReward: 30 },
  { id: "reach-5000", title: "Reach 5,000 m", emoji: "🏔️", target: 5000, xpReward: 30 },
  { id: "close-3", title: "Land 3 answers Close or better", emoji: "🎯", target: 3, xpReward: 30 },
  { id: "dialed-1", title: "Land 1 Dialed answer", emoji: "✨", target: 1, xpReward: 30 },
];

function missionForPuzzle(puzzleNumber) {
  return MISSION_POOL[puzzleNumber % MISSION_POOL.length];
}

function formatSources(sources) {
  if (!Array.isArray(sources) || sources.length === 0) return null;
  const clean = sources
    .filter((s) => s?.title)
    .map((s) => ({
      title: s.title,
      ...(typeof s.url === "string" && /^https?:\/\//.test(s.url) ? { url: s.url } : {}),
    }));
  return clean.length ? clean : null;
}

function buildBank() {
  const rawPath = process.argv[2] || INPUT;
  const outPath = process.argv[3] || OUTPUT;
  const data = JSON.parse(fs.readFileSync(rawPath, "utf8"));

  const qBySlug = new Map(data.questions.map((q) => [q.slug, q]));
  const puzzlesDesc = [...data.puzzles].sort((a, b) => b.puzzle_number - a.puzzle_number);

  const archivePuzzles = puzzlesDesc.map((p) => {
    const { date, shortDateLabel } = parseDateLabel(p.date);
    let goldenIndex = -1;

    const rounds = p.rounds.map((r, idx) => {
      if (r.golden_round) goldenIndex = idx;
      const meta = r.slug ? qBySlug.get(r.slug) : null;
      const catId = slugifyCategory(r.category);
      const sources = meta ? formatSources(meta.sources) : null;

      if (r.type === "list") {
        const targetParsed = parseValueString(r.target);
        const unitInfo = inferUnitAndNoun(targetParsed, {
          categoryName: r.category,
          prompt: r.question,
          isList: true,
        });

        const bestVal = parseValueString(r.answer_value).value;
        const rawOptions = [
          { name: r.answer_name, value: bestVal },
          ...r.also_close.map((a) => ({
            name: a.name,
            value: parseValueString(a.detail.split(" · ")[0]).value,
          })),
        ];

        const seen = new Set();
        const uniqueOptions = rawOptions.filter((o) => {
          if (seen.has(o.name)) return false;
          seen.add(o.name);
          return true;
        });
        const options = shuffleWithSeed(uniqueOptions, p.puzzle_number * 100 + idx);

        return {
          index: idx,
          kind: "entity",
          questionId: r.slug || `archive-${p.puzzle_number}-r${r.round}`,
          category: {
            id: catId,
            name: r.category,
            emoji: r.emoji,
            ...unitInfo,
            ...(r.list_note ? { scope: r.list_note } : {}),
          },
          prompt: r.question,
          answer: targetParsed.value,
          bestAnswerName: r.answer_name,
          bestAnswerValue: bestVal,
          options,
          fact: r.fun_fact || meta?.fun_fact || "",
          ...(sources ? { sources } : {}),
          isFinale: Boolean(r.finale),
        };
      }

      const ansParsed = parseValueString(r.answer);
      const unitInfo = inferUnitAndNoun(ansParsed, {
        categoryName: r.category,
        prompt: r.question,
        isList: false,
      });

      return {
        index: idx,
        kind: "estimate",
        questionId: r.slug || `archive-${p.puzzle_number}-r${r.round}`,
        category: {
          id: catId,
          name: r.category,
          emoji: r.emoji,
          ...unitInfo,
          placeholder: placeholderFor(unitInfo.unit),
        },
        prompt: r.question,
        answer: ansParsed.value,
        fact: r.fun_fact || meta?.fun_fact || "",
        ...(sources ? { sources } : {}),
        isFinale: Boolean(r.finale),
      };
    });

    return {
      id: date,
      number: p.puzzle_number,
      date,
      dateLabel: p.date,
      shortDateLabel,
      goldenIndex,
      mission: missionForPuzzle(p.puzzle_number),
      rounds,
    };
  });

  const bankCompQuestions = data.questions
    .filter((q) => q.type === "direct")
    .map((q) => {
      const ansParsed = parseValueString(q.answer);
      const unitInfo = inferUnitAndNoun(ansParsed, {
        categoryName: q.category,
        prompt: q.question,
        isList: false,
      });
      const sources = formatSources(q.sources);
      return {
        prompt: q.question,
        category: {
          id: slugifyCategory(q.category),
          name: q.category,
          emoji: q.emoji,
          ...unitInfo,
        },
        answer: ansParsed.value,
        fact: q.fun_fact || "",
        ...(sources ? { sources } : {}),
      };
    });

  // Sanity checks
  const allRounds = archivePuzzles.flatMap((p) => p.rounds);
  const entityRounds = allRounds.filter((r) => r.kind === "entity");
  const badAnswers = allRounds.filter((r) => !Number.isFinite(r.answer));
  const badOptions = entityRounds.filter(
    (r) => !Number.isFinite(r.bestAnswerValue) || !r.options.length || r.options.some((o) => !Number.isFinite(o.value))
  );
  const noGolden = archivePuzzles.filter((p) => p.goldenIndex < 0);

  if (badAnswers.length || badOptions.length || noGolden.length) {
    throw new Error(
      `Sanity check failed: badAnswers=${badAnswers.length}, badOptions=${badOptions.length}, noGolden=${noGolden.length}`
    );
  }

  const outJs = [
    "// Auto-generated from data/question_bank.json by convert_bank.mjs — do not edit by hand.",
    `export const ARCHIVE_PUZZLES = ${JSON.stringify(archivePuzzles)};`,
    `export const BANK_COMP_QUESTIONS = ${JSON.stringify(bankCompQuestions)};`,
    "",
  ].join("\n");

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, outJs, "utf8");

  console.log(`Wrote ${outPath} (${Buffer.byteLength(outJs, "utf8").toLocaleString()} bytes)`);
  console.log(`  ARCHIVE_PUZZLES: ${archivePuzzles.length} puzzles (${allRounds.length} rounds: ${allRounds.length - entityRounds.length} estimate, ${entityRounds.length} entity)`);
  console.log(`  BANK_COMP_QUESTIONS: ${bankCompQuestions.length} direct questions`);
}

buildBank();

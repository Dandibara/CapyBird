import test from "node:test";
import assert from "node:assert/strict";
import { DAILY_PUZZLES, COMP_QUESTIONS } from "../js/data.js";
import { parseEstimateInput, formatValue } from "../js/parser.js";
import { scoreEntityPick, scoreEstimate } from "../js/scoring.js";

test("DAILY_PUZZLES keeps #70 first with 69 unique archived puzzles", () => {
  assert.equal(DAILY_PUZZLES[0].number, 70);
  const archived = DAILY_PUZZLES.filter((p) => p.number < 70);
  assert.equal(archived.length, 69);
  assert.equal(new Set(archived.map((p) => p.number)).size, 69);
});

test("parseEstimateInput preserves scale suffix and strips unitNoun", () => {
  assert.equal(parseEstimateInput("12m", { unit: "people" })?.value, 12_000_000);
  assert.equal(parseEstimateInput("12 m", { unit: "meters" })?.value, 12);
  assert.equal(parseEstimateInput("45.7 °C", { unit: "count", unitNoun: "°C" })?.value, 45.7);
  assert.equal(parseEstimateInput("425 Mbit/s", { unit: "count", unitNoun: "Mbit/s" })?.value, 425);
});

test("formatValue preserves cents for small USD and supports EUR", () => {
  assert.equal(formatValue(6.22, { unit: "usd" }), "$6.22");
  assert.equal(formatValue(35, { unit: "usd" }), "$35");
  assert.equal(formatValue(8_583_000, { unit: "eur" }), "€8.58M");
  assert.equal(formatValue(42.5, { unit: "eur" }), "€42.50");
});

test("all COMP_QUESTIONS round-trip through formatValue -> parseEstimateInput", () => {
  for (const q of COMP_QUESTIONS) {
    const formatted = formatValue(q.answer, q.category);
    const parsed = parseEstimateInput(formatted, {
      unit: q.category.unit,
      unitNoun: q.category.unitNoun,
    });
    assert.ok(parsed, `Failed round-trip for "${q.prompt}" (${formatted})`);
  }
});

test("scoreEntityPick ranks sub-1 targets accurately", () => {
  const pm = DAILY_PUZZLES.find((p) => p.number === 57).rounds[0];
  const merc = scoreEntityPick({
    option: pm.options.find((o) => o.name === "Mercury"),
    target: pm.answer,
    allOptions: pm.options,
    unit: pm.category.unit,
  });
  const earth = scoreEntityPick({
    option: pm.options.find((o) => o.name === "Earth"),
    target: pm.answer,
    allOptions: pm.options,
    unit: pm.category.unit,
  });
  assert.ok(merc.totalPoints > earth.totalPoints);
});

test("year rounds score linearly in years", () => {
  const res = scoreEstimate({ guess: 2010, target: 2015, unit: "year" });
  assert.match(res.gapText, /5 years too early/);
});
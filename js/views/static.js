// Static info and rules views (/how-to-play, /about, /faq, etc.)

import { INFO_PAGES } from "../data.js";
import { state } from "../state.js";

export function renderHowToPlay(ctx) {
  const { mainEl, backdrop } = ctx;
  mainEl.className = "app-main top-aligned";
  backdrop.setState({ altitude: 600, mode: "cruise", skinId: state.equippedSkin });

  mainEl.innerHTML = `
    <div class="content-stack page-rise">
      <section class="panel">
        <p class="eyebrow">Rules</p>
        <h1 class="page-h1">How to play</h1>
        <p style="margin:0">Every day at midnight New York time, CapyBird sets 7 targets. Each one is a number: a height, a price, a population, a running time. Name the thing whose real value is closest, and your CapyBird climbs.</p>
      </section>
      <section class="panel">
        <h2>The rules</h2>
        <ul>
          <li>A game is <strong>7 rounds of 30 seconds</strong>. Each round shows a category and a target, for example: “Name a mountain with a summit closest to 6,200 m above sea level.”</li>
          <li>Type an answer from that category or estimate a number directly. Suggestions appear as you type; press Enter to lock in.</li>
          <li>Everyone gets the same 7 prompts on the same day. A full game takes about three minutes.</li>
        </ul>
      </section>
      <section class="panel">
        <h2>A worked example</h2>
        <p>Target: <strong>6,200 m</strong>. Here is how five real mountains would score:</p>
        <table class="data-table">
          <thead><tr><th>Answer</th><th>Real height</th><th>Off by</th><th>Tier</th><th>Points</th></tr></thead>
          <tbody>
            <tr><td><strong>Denali</strong></td><td>6,190 m</td><td>0.16% under</td><td>Dialed</td><td>125 (incl. +25)</td></tr>
            <tr><td><strong>Mount Kilimanjaro</strong></td><td>5,895 m</td><td>4.9% under</td><td>Close</td><td>93</td></tr>
            <tr><td><strong>Mont Blanc</strong></td><td>4,806 m</td><td>22% under</td><td>Warm</td><td>68</td></tr>
            <tr><td><strong>Mount Everest</strong></td><td>8,849 m</td><td>43% over</td><td>Cold</td><td>59</td></tr>
            <tr><td><strong>Ben Nevis</strong></td><td>1,345 m</td><td>4.6× under</td><td>Miss</td><td>10</td></tr>
          </tbody>
        </table>
      </section>
      <section class="panel">
        <h2>Scoring</h2>
        <p>Points measure how close you are on a ratio scale, so twice the target scores the same as half the target.</p>
        <div class="formula-box">points = round(100 × e^(−1.5 × d)) &nbsp; where &nbsp; d = |ln(answer ÷ target)|</div>
        <table class="data-table">
          <thead><tr><th>Tier</th><th>Your answer is</th><th>Points</th></tr></thead>
          <tbody>
            <tr><td><span class="tier-pill dialed">Dialed</span></td><td>Within 1% either way</td><td>99–100 + 25 bonus</td></tr>
            <tr><td><span class="tier-pill close">Close</span></td><td>Up to 10% over or 9% under</td><td>87–98</td></tr>
            <tr><td><span class="tier-pill warm">Warm</span></td><td>Up to 35% over or 26% under</td><td>64–86</td></tr>
            <tr><td><span class="tier-pill cold">Cold</span></td><td>Up to double or half</td><td>35–63</td></tr>
            <tr><td><span class="tier-pill miss">Miss</span></td><td>Beyond double/half, or timeout</td><td>0–34</td></tr>
          </tbody>
        </table>
        <p>The best possible day is <strong>1,000 points</strong> (10,000 m): Dialed in every round, with the secret <strong>Golden Round</strong> doubled (+2,500 m max).</p>
      </section>
      <section class="panel">
        <h2>Altitude and sinking</h2>
        <p>Every point climbs <strong>10 m</strong>, up to the <strong>10,000 m</strong> ceiling. The first <strong>3 seconds</strong> are free; after that your plane sinks <strong>4 m/s</strong> (at most 108 m per round). Milestones: rooftops (500 m), clouds (2,500 m), Mount Everest (8,849 m), cruising altitude (9,500 m).</p>
      </section>
      <div style="text-align:center">
        <a href="#/" class="btn-primary compact" style="display:inline-flex;width:auto;padding:0 28px">Play today’s flight</a>
      </div>
    </div>
  `;
}

export function renderInfoPage(ctx, key) {
  const { mainEl, backdrop } = ctx;
  const page = INFO_PAGES[key];
  mainEl.className = "app-main top-aligned";
  backdrop.setState({ altitude: 600, mode: "cruise", skinId: state.equippedSkin });
  mainEl.innerHTML = `
    <div class="content-stack page-rise">
      <section class="panel">
        <p class="eyebrow">${page.eyebrow}</p>
        <h1 class="page-h1">${page.title}</h1>
      </section>
      ${page.blocks.map((b) => `<section class="panel"><h2>${b.h}</h2><p style="margin:0">${b.p}</p></section>`).join("")}
      <div style="text-align:center"><a href="#/" class="btn-ghost">‹ Back to CapyBird</a></div>
    </div>
  `;
}

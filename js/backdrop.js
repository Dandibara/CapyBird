// Reactive Jungle FlightBackdrop engine — CapyBird flying at an acute angle over a light, lively rainforest

import {
  JUNGLE_PEAKS_SVG,
  JUNGLE_CANOPY_BACK_SVG,
  JUNGLE_CANOPY_MID_SVG,
  JUNGLE_CANOPY_FRONT_SVG,
  JUNGLE_VINE_LEFT_SVG,
  JUNGLE_VINE_RIGHT_SVG,
  SLEIGH_SVG,
  renderCapyBird,
} from "./svgs.js";
import { dampedSpring } from "./scoring.js";

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildStarsSvg(count, seed, rMin, rMax, opacityBase) {
  const rng = seededRandom(seed);
  const circles = [];
  for (let i = 0; i < count; i++) {
    const x = (rng() * 100).toFixed(2);
    const y = (rng() * 72).toFixed(2);
    const r = (rMin + rng() * (rMax - rMin)).toFixed(2);
    const o = (opacityBase * (0.4 + rng() * 0.6)).toFixed(2);
    circles.push(`<circle cx="${x}%" cy="${y}%" r="${r}" fill="var(--fg)" opacity="${o}"/>`);
  }
  return `<svg aria-hidden="true">${circles.join("")}</svg>`;
}

function buildClouds() {
  const rng = seededRandom(77);
  const items = [];
  for (let i = 0; i < 10; i++) {
    const top = (6 + ((i * 37) % 44) + rng() * 6).toFixed(1);
    const width = Math.round(130 + rng() * 210);
    const height = Math.round(36 + rng() * 52);
    const left = Math.round(rng() * 115);
    const dur = Math.round(42 + rng() * 48);
    const delay = -Math.round(rng() * dur);
    const op = (0.58 + rng() * 0.34).toFixed(2);
    items.push(
      `<div class="cloud-puff" style="top:${top}%;left:${left}%;width:${width}px;height:${height}px;opacity:${op};animation-duration:${dur}s;animation-delay:${delay}s"></div>`
    );
  }
  return items.join("");
}

function buildAmbientBirds() {
  const bird = `<svg viewBox="0 0 28 12" width="24" height="10" aria-hidden="true"><path d="M2 8 Q8 1 14 7 Q20 1 26 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  return `
    <div class="ambient-bird" style="top:14%;animation-duration:28s;animation-delay:-4s">${bird}</div>
    <div class="ambient-bird" style="top:19%;transform:scale(0.72);animation-duration:36s;animation-delay:-18s;opacity:0.65">${bird}</div>
    <div class="ambient-bird" style="top:28%;transform:scale(0.56);animation-duration:44s;animation-delay:-27s;opacity:0.5">${bird}</div>
  `;
}

function buildJungleParticles() {
  const rng = seededRandom(2027);
  const leaves = [];
  const colors = ["#22c55e", "#4ade80", "#84cc16", "#facc15"];
  for (let i = 0; i < 16; i++) {
    const left = (rng() * 100).toFixed(1);
    const dur = (9 + rng() * 9).toFixed(1);
    const delay = -(rng() * 18).toFixed(1);
    const size = (10 + rng() * 10).toFixed(0);
    const c = colors[i % colors.length];
    leaves.push(
      `<span class="jungle-leaf" style="left:${left}%;width:${size}px;height:${Math.round(size * 0.55)}px;background:${c};animation-duration:${dur}s;animation-delay:${delay}s"></span>`
    );
  }
  const motes = [];
  for (let i = 0; i < 26; i++) {
    const left = (rng() * 100).toFixed(1);
    const top = (18 + rng() * 72).toFixed(1);
    const size = (3 + rng() * 4).toFixed(1);
    const dur = (4 + rng() * 5).toFixed(1);
    const delay = -(rng() * 8).toFixed(1);
    motes.push(
      `<span class="jungle-mote" style="left:${left}%;top:${top}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s"></span>`
    );
  }
  return leaves.join("") + motes.join("");
}

function buildSnowflakes(count = 44) {
  const rng = seededRandom(2026);
  const items = [];
  for (let i = 0; i < count; i++) {
    const left = (rng() * 100).toFixed(2);
    const size = (1.8 + rng() * 4.0).toFixed(1);
    const dur = (7 + rng() * 11).toFixed(1);
    const delay = -(rng() * 18).toFixed(1);
    const op = (0.35 + rng() * 0.6).toFixed(2);
    items.push(
      `<span class="christmas-flake" style="left:${left}%;width:${size}px;height:${size}px;--flake-o:${op};animation-duration:${dur}s;animation-delay:${delay}s"></span>`
    );
  }
  return items.join("");
}

function buildBats() {
  const batSvg = `<svg viewBox="0 0 32 14" width="28" height="12"><path d="M16 8 C13 2 6 1 1 5 C5 6 7 9 9 11 C12 9 14 9 16 11 C18 9 20 9 23 11 C25 9 27 6 31 5 C26 1 19 2 16 8 Z" fill="currentColor"/></svg>`;
  return `
    <div class="halloween-bat" style="right:24%;top:11%;animation-delay:0s">${batSvg}</div>
    <div class="halloween-bat" style="right:34%;top:22%;transform:scale(0.68);opacity:0.75;animation-delay:-5s">${batSvg}</div>
  `;
}

function buildHeightTracker() {
  const ticks = [
    { alt: 10000, label: "10k", major: true },
    { alt: 8849, label: "8.8k 🏔️", major: true },
    { alt: 7000, label: "7k", major: false },
    { alt: 5000, label: "5k", major: true },
    { alt: 2500, label: "2.5k ☁️", major: true },
    { alt: 1000, label: "1k", major: false },
    { alt: 0, label: "0 m", major: true },
  ];
  const tickHtml = ticks
    .map((tk) => {
      const pct = (tk.alt / 10000) * 100;
      return `<div class="ht-tick ${tk.major ? "major" : ""}" data-ht-tick-alt="${tk.alt}" style="bottom:${pct.toFixed(2)}%">
        <span class="ht-tick-label">${tk.label}</span>
        <span class="ht-tick-line"></span>
      </div>`;
    })
    .join("");

  return `
    <aside class="height-tracker" data-height-tracker aria-hidden="true">
      <div class="ht-header">ALT</div>
      <div class="ht-body">
        <div class="ht-ticks">${tickHtml}</div>
        <div class="ht-track">
          <div class="ht-fill" data-ht-fill></div>
        </div>
        <div class="ht-marker" data-ht-marker>
          <span class="ht-delta" data-ht-delta></span>
          <span class="ht-pill"><span data-ht-val>0</span> m</span>
          <span class="ht-dot"></span>
        </div>
      </div>
    </aside>
  `;
}

export class FlightBackdrop {
  constructor(rootEl, renderPlaneFn) {
    this.root = rootEl;
    this.renderPlaneFn = renderPlaneFn || ((_id, opt) => renderCapyBird(opt));
    this.altitude = 0;
    this.targetAltitude = 0;
    this.displayAltitude = 0;
    this.mode = "home";
    this.skinId = "plain";
    this.event = null;
    this.springStart = 0;
    this.springFrom = 0;
    this.springTo = 0;
    this.planePitch = -24;
    this.climbPulse = 0;
    this.gainTimer = null;
    this.rafId = null;
    this._mount();
    this._loop(performance.now());
  }

  _mount() {
    this.root.setAttribute("role", "img");
    this.root.setAttribute("aria-label", "CapyBird altitude 0 m");
    this.root.innerHTML = `
      <div class="sky-gradient" data-sky-grad></div>
      <div class="sky-stars-layer" data-stars="0">${buildStarsSvg(36, 11, 0.4, 1.0, 0.45)}</div>
      <div class="sky-stars-layer" data-stars="1">${buildStarsSvg(24, 29, 0.6, 1.4, 0.6)}</div>
      <div class="sun-rays" aria-hidden="true"></div>
      <div class="sky-celestial" data-celestial></div>
      <div class="ambient-birds" aria-hidden="true">${buildAmbientBirds()}</div>
      <div class="christmas-only">${SLEIGH_SVG}</div>
      <div class="halloween-only halloween-bats">${buildBats()}</div>
      <div class="sky-clouds" data-clouds>${buildClouds()}</div>
      <div class = "climb-speed-lines" data-speed-lines aria-hidden="true"></div>
       <div class="climb-banner" data-climb-banner aria-hidden="true">
        <div class="cb-tier" data-cb-tier></div>
        <div class="cb-alt"><span data-cb-alt>0</span> m</div>
        <div class="cb-delta" data-cb-delta></div>
      </div>
      <div class="jungle-particles" aria-hidden="true">${buildJungleParticles()}</div>

      <div class="sky-world jungle-world" data-world>
        <div class="jungle-peaks" data-mountains>${JUNGLE_PEAKS_SVG}</div>
        <div class="jungle-canopy-back">${JUNGLE_CANOPY_BACK_SVG}</div>
        <div class="jungle-canopy-mid">${JUNGLE_CANOPY_MID_SVG}</div>
        <div class="jungle-canopy-front">${JUNGLE_CANOPY_FRONT_SVG}</div>
        <div class="jungle-floor"></div>
      </div>

      ${JUNGLE_VINE_LEFT_SVG}
      ${JUNGLE_VINE_RIGHT_SVG}

      <div class="plane-stage" data-plane-stage>
        <div class="plane-shadow" data-shadow></div>
        <div class="plane-contrail breeze-trail" data-contrail></div>
        <div data-plane-art></div>
      </div>

      <div class="snow-layer">${buildSnowflakes(44)}</div>
      ${buildHeightTracker()}
    `;

    this.elStars = [...this.root.querySelectorAll("[data-stars]")];
    this.elClouds = this.root.querySelector("[data-clouds]");
    this.elWorld = this.root.querySelector("[data-world]");
    this.elMountains = this.root.querySelector("[data-mountains]");
    this.elPlaneStage = this.root.querySelector("[data-plane-stage]");
    this.elPlaneArt = this.root.querySelector("[data-plane-art]");
    this.elShadow = this.root.querySelector("[data-shadow]");
    this.elContrail = this.root.querySelector("[data-contrail]");
    this.elTracker = this.root.querySelector("[data-height-tracker]");
    this.elHtFill = this.root.querySelector("[data-ht-fill]");
    this.elHtMarker = this.root.querySelector("[data-ht-marker]");
    this.elHtVal = this.root.querySelector("[data-ht-val]");
    this.elHtDelta = this.root.querySelector("[data-ht-delta]");
    this.elHtTicks = [...this.root.querySelectorAll("[data-ht-tick-alt]")].map((el) => ({
      el,
      frac: Number(el.getAttribute("data-ht-tick-alt")) / 10000,
    }));
    this.elSpeedLines = this.root.querySelector("[data-speed-lines]");
    this.elClimbBanner = this.root.querySelector("[data-climb-banner]");
    this.elCbTier = this.root.querySelector("[data-cb-tier]");
    this.elCbAlt = this.root.querySelector("[data-cb-alt]");
    this.elCbDelta = this.root.querySelector("[data-cb-delta]");
    this.climbSeq = null;

    this.updatePlaneArt();
    this.updateEventColors();
  }

  setState({ altitude, mode, skinId, event } = {}) {
    if (event !== undefined && event !== this.event) {
      this.event = event;
      this.updateEventColors();
      this.updatePlaneArt();
    }
    if (skinId !== undefined && skinId !== this.skinId) {
      this.skinId = skinId;
      this.updatePlaneArt();
    }
    if (mode !== undefined) {
      this.mode = mode;
    }
    if (altitude !== undefined && altitude !== this.targetAltitude) {
      this.springFrom = this.displayAltitude;
      this.springTo = Math.max(0, Math.min(10000, altitude));
      this.targetAltitude = this.springTo;
      this.springStart = performance.now();
      const delta = this.springTo - this.springFrom;
      this.climbPulse = Math.max(-0.5, Math.min(1, delta / 1100));
      this.root.setAttribute("aria-label", `CapyBird altitude ${Math.round(this.targetAltitude).toLocaleString("en-US")} m`);
    }
  }

  updateEventColors() {
    // Jungle theme keeps event styling in CSS via data-event
  }

  showGainPulse(meters) {
    if (!this.elHtDelta) return;
    const rounded = Math.round(meters);
    if (rounded === 0) return;
    this.elHtDelta.textContent = rounded > 0 ? `+${rounded.toLocaleString("en-US")} m` : `−${Math.abs(rounded).toLocaleString("en-US")} m`;
    this.elHtDelta.className = `ht-delta show ${rounded > 0 ? "pos" : "neg"}`;
    clearTimeout(this.gainTimer);
    this.gainTimer = setTimeout(() => {
      if (this.elHtDelta) this.elHtDelta.classList.remove("show");
    }, 2200);
  }  playClimbSequence({ fromAlt, toAlt, netMeters, tier, label, isGolden = false }) {
    const absGain = Math.max(0, netMeters);
    // Duration scales directly with points earned (1.1s for miss/0 -> up to 3.1s for Golden Dialed)
    const intensity = Math.min(1, absGain / (isGolden ? 2500 : 1250));
    const durationMs = netMeters <= 0 ? 1050 : Math.round(1350 + intensity * (isGolden ? 1750 : 1350));

    if (this.elCbTier) {
      this.elCbTier.textContent = isGolden ? `✨ GOLDEN ${label.toUpperCase()}` : label.toUpperCase();
      this.elCbTier.className = `cb-tier ${tier}`;
    }
    if (this.elCbDelta) {
      const r = Math.round(netMeters);
      this.elCbDelta.textContent = r >= 0 ? `+${r.toLocaleString("en-US")} m` : `−${Math.abs(r).toLocaleString("en-US")} m`;
      this.elCbDelta.className = `cb-delta ${r >= 0 ? "pos" : "neg"}`;
    }
    if (this.elClimbBanner) this.elClimbBanner.classList.add("visible");
    if (this.elSpeedLines && netMeters > 0) this.elSpeedLines.classList.add("active");

    return new Promise((resolve) => {
      this.climbSeq = {
        start: performance.now(),
        durationMs,
        fromAlt: Math.max(0, fromAlt),
        toAlt: Math.max(0, Math.min(10000, toAlt)),
        netMeters,
        intensity,
        isGolden,
        resolve,
      };
    });
  }

  cancelClimbSequence() {
    if (this.climbSeq) {
      const done = this.climbSeq.resolve;
      this.climbSeq = null;
      if (this.elClimbBanner) this.elClimbBanner.classList.remove("visible");
      if (this.elSpeedLines) {
        this.elSpeedLines.classList.remove("active");
        this.elSpeedLines.style.opacity = "0";
      }
      done(false);
    }
  }

  updatePlaneArt() {
    const santa = document.documentElement.getAttribute("data-event") === "christmas";
    this.elPlaneArt.innerHTML = this.renderPlaneFn(this.skinId, { santa });
  }

  _skyVarsForAltitude(alt) {
    if (alt < 500) return ["var(--sky-zenith-runway)", "var(--sky-horizon-runway)"];
    if (alt < 1500) return ["var(--sky-zenith-low)", "var(--sky-horizon-low)"];
    if (alt < 3500) return ["var(--sky-zenith-above)", "var(--sky-horizon-above)"];
    if (alt < 6500) return ["var(--sky-zenith-mountain)", "var(--sky-horizon-mountain)"];
    if (alt < 9000) return ["var(--sky-zenith-thin)", "var(--sky-horizon-thin)"];
    return ["var(--sky-zenith-cruise)", "var(--sky-horizon-cruise)"];
  }

  _loop(now) {
    const t = now / 1000;
    let climjetbActive = false;
    let climbArc = 0;
    let seq = this.climbSeq;

    if (seq) {
      climbActive = true;
      const climbProgress = Math.min(1, (now - seq.start) / seq.durationMs);
      const eased =
        climbProgress < 0.5
          ? 4 * climbProgress * climbProgress * climbProgress
          : 1 - Math.pow(-2 * climbProgress + 2, 3) / 2;
      climbArc = Math.sin(climbProgress * Math.PI);

      this.displayAltitude = seq.fromAlt + (seq.toAlt - seq.fromAlt) * eased;
      this.targetAltitude = seq.toAlt;

      if (this.elCbAlt) {
        this.elCbAlt.textContent = Math.round(this.displayAltitude).toLocaleString("en-US");
      }
      if (this.elSpeedLines) {
        const lineOp = seq.netMeters > 0 ? climbArc * (0.35 + seq.intensity * 0.65) : 0;
        this.elSpeedLines.style.opacity = lineOp.toFixed(2);
      }

      if (climbProgress >= 1) {
        this.climbSeq = null;
        if (this.elClimbBanner) this.elClimbBanner.classList.remove("visible");
        if (this.elSpeedLines) {
          this.elSpeedLines.classList.remove("active");
          this.elSpeedLines.style.opacity = "0";
        }
        seq.resolve(true);
        seq = null;
      }
    } else {
      const elapsed = now - this.springStart;
      if (elapsed < 2200) {
        const s = dampedSpring(elapsed, { stiffness: 120, damping: 16, mass: 1.2 });
        this.displayAltitude = this.springFrom + (this.springTo - this.springFrom) * s;
      } else {
        this.displayAltitude = this.targetAltitude;
      }
    }

    const alt = Math.max(0, this.displayAltitude);
    const ratio = Math.min(1, alt / 10000);
    const [z, h] = this._skyVarsForAltitude(alt);
    this.root.style.setProperty("--dyn-zenith", z);
    this.root.style.setProperty("--dyn-horizon", h);

    // Stars stay hidden in bright daylight jungle, gently twinkle in dark twilight jungle
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    this.elStars.forEach((layer, idx) => {
      const base = isLight ? 0 : 0.28 + 0.52 * ratio;
      layer.style.opacity = String(Math.min(1, base * (0.75 + idx * 0.14)));
      layer.style.transform = `translateY(${(ratio * (10 + idx * 6)).toFixed(1)}px)`;
    });

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let worldTopPct = 70;
    if (this.mode === "play") worldTopPct = 72;
    else if (this.mode === "competitive") worldTopPct = 74;
    else if (this.mode === "hangar" || this.mode === "profile") worldTopPct = 74;
    else if (this.mode === "cruise") worldTopPct = 84;
    this.elWorld.style.top = `${worldTopPct}%`;

    let worldShiftPx = 0;
    if (this.mode === "cruise") {
      worldShiftPx = vh * 0.08;
    } else if (alt > 40) {
      worldShiftPx = Math.min(vh * 0.65, (alt / 6000) * vh * 0.55);
    }
    this.elWorld.style.transform = `translateY(${worldShiftPx.toFixed(1)}px)`;
    this.elWorld.style.opacity = alt > 6500 ? "0.28" : "1";

    this.elMountains.style.opacity = alt > 7000 ? "0.35" : "0.95";

    const cloudShift = alt > 2500 ? vh * 0.2 : alt > 400 ? vh * 0.09 : 0;
    this.elClouds.style.transform = `translateY(${cloudShift.toFixed(1)}px)`;

    // Acute upward flight angle (negative CSS rotation = nose tilted upward-right!)
    const bob = Math.sin(t * 2.4) * 6;
    const stageW = 240;
    let planeX = vw * 0.5 - stageW / 2;
    let planeY = Math.max(76, vh * 0.13) + bob;
    let targetPitch = -24 + Math.cos(t * 2.4) * 2.2;
    let showShadow = false;
    let contrailW = 135;
    let scale = vw < 720 ? 0.72 : 1;

    if (this.mode === "home") {
      planeX = vw * 0.5 - stageW / 2 + (vw < 720 ? 0 : Math.sin(t * 0.55) * 18);
      planeY = (vw < 720 ? Math.max(68, vh * 0.095) : Math.max(82, vh * 0.12)) + bob;
      targetPitch = -24 + Math.cos(t * 2.4) * 2.4;
      contrailW = 130;
      scale = vw < 720 ? 0.76 : 1.06;
    } else if (this.mode === "profile") {
      planeX = vw * 0.74 - stageW / 2 + Math.sin(t * 0.45) * 10;
      planeY = Math.max(72, vh * 0.085) + bob * 0.8;
      targetPitch = -22 + Math.cos(t * 2.2) * 1.8;
      contrailW = 95;
      scale = vw < 720 ? 0.62 : 0.82;
    } else if (this.mode === "competitive") {
      planeX = vw < 720 ? vw * 0.12 : vw * 0.10 + Math.sin(t * 0.6) * 10;
      planeY = vh * 0.22 + bob;
      targetPitch = -27 + Math.cos(t * 2.5) * 2.5;
      contrailW = 130;
      scale = vw < 720 ? 0.74 : 1.05;
    } else if (this.mode === "hangar") {
      planeX = vw * 0.74 - stageW / 2 + Math.sin(t * 0.5) * 10;
      planeY = Math.max(72, vh * 0.085) + bob * 0.8;
      targetPitch = -22 + Math.cos(t * 2.2) * 1.8;
      contrailW = 95;
      scale = vw < 720 ? 0.62 : 0.84;
    } else if (this.mode === "cruise") {
      planeX = vw * 0.76 - stageW / 2 + Math.sin(t * 0.4) * 16;
      planeY = Math.max(66, vh * 0.075) + bob * 0.8;
      targetPitch = -21 + Math.cos(t * 2.1) * 1.8;
      contrailW = 135;
      scale = vw < 720 ? 0.62 : 0.82;
    } else if (this.mode === "play") {
      // Scale across the FULL 0 -> 10,000 m range so every earned point lifts the CapyBird visibly!
      const climbFrac = Math.min(1, alt / 10000);
      const basePlayX = vw < 960 ? vw * 0.06 : vw * 0.10 + Math.sin(t * 0.7) * 8;
      const startY = vh * 0.62;
      const highY = vh * 0.11;
      const basePlayY = startY * (1 - climbFrac) + highY * climbFrac + bob;

      if (climbActive && seq) {
        // Full-screen diagonal climb surge scaled directly to points earned
        const reach = 0.18 + seq.intensity * 0.44;
        const liftPx = seq.netMeters > 0 ? 70 + seq.intensity * vh * 0.34 : -28;
        planeX = basePlayX + climbArc * (vw * reach);
        planeY = Math.max(vh * 0.08, basePlayY - climbArc * liftPx);
        targetPitch = seq.netMeters > 0
          ? -24 - climbArc * (10 + seq.intensity * 10)
          : -8 + climbArc * 14;
        scale = (vw < 720 ? 0.85 : 1.18) + climbArc * (0.14 + seq.intensity * 0.22);
        contrailW = Math.min(340, 120 + climbArc * (110 + seq.intensity * 130));
      } else {
        planeX = basePlayX;
        planeY = basePlayY;
        this.climbPulse *= 0.96;
        // Acute climb angle: ~25° steady climb, surging up to ~38° on high-scoring answers!
        targetPitch = -25 - this.climbPulse * 13 + Math.cos(t * 2.4) * 2;
        contrailW = Math.min(200, 100 + ratio * 100);
        scale = vw < 720 ? 0.78 : 1.12;
      }
    }

    if (this.elTracker) {
      const showTracker = this.mode === "play";
      this.elTracker.classList.toggle("visible", showTracker);
      const pct = Math.max(0, Math.min(100, ratio * 100));
      if (this.elHtFill) this.elHtFill.style.height = `${pct.toFixed(2)}%`;
      if (this.elHtMarker) this.elHtMarker.style.bottom = `${pct.toFixed(2)}%`;
      if (this.elHtVal) this.elHtVal.textContent = Math.round(alt).toLocaleString("en-US");
      // Fade tick labels right behind the live marker pill so they never collide
      if (this.elHtTicks) {
        for (const tk of this.elHtTicks) {
          const near = Math.abs(tk.frac - ratio) < 0.06;
          tk.el.style.opacity = near ? "0" : "1";
        }
      }
    }

    this.planePitch += (targetPitch - this.planePitch) * 0.14;

    this.elPlaneStage.style.transform = `translate3d(${planeX.toFixed(1)}px, ${planeY.toFixed(1)}px, 0) scale(${scale}) rotate(${this.planePitch.toFixed(2)}deg)`;
    this.elShadow.style.opacity = showShadow ? "0.45" : "0";
    this.elContrail.style.width = `${contrailW.toFixed(0)}px`;
    this.elContrail.style.opacity = contrailW > 0 ? "0.8" : "0";

    this.rafId = requestAnimationFrame((nt) => this._loop(nt));
  }
}

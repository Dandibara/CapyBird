// Jetish — modular SPA shell (routing, header/footer, accessible overlays, keyboard handling)

import { audio } from "./audio.js";
import { FlightBackdrop } from "./backdrop.js";
import { DAILY_PUZZLES, INFO_PAGES, LANGUAGES, tr } from "./data.js";
import { activeEvent, applyRootAttrs, escapeHtml, getTodayPuzzle, isPlayRoute } from "./dom.js";
import { ICON } from "./icons.js";
import { PLANE_CATALOG, RARITY_COLORS, RARITY_ORDER, getPlaneById, renderPlaneSvg } from "./planes.js";
import { state, saveState } from "./state.js";
import { LOGO_HAT_SVG } from "./svgs.js";
import { renderArchive } from "./views/archive.js";
import { renderCompetitive } from "./views/competitive.js";
import { buyPlane, equipPlane, renderHangar } from "./views/hangar.js";
import { renderHome } from "./views/home.js";
import { createPlayController } from "./views/play.js";
import { renderProfile } from "./views/profile.js";
import { renderQuestionsBrowser } from "./views/questions.js";
import { renderHowToPlay, renderInfoPage } from "./views/static.js";

// ====== DOM REFS ======
const backdropEl = document.getElementById("backdrop");
const headerHost = document.getElementById("header-host");
const mainEl = document.getElementById("main");
const footerHost = document.getElementById("footer-host");
const overlayHost = document.getElementById("overlay-host");
const confettiHost = document.getElementById("confetti-host");
const toastHost = document.getElementById("toast-host");

const backdrop = new FlightBackdrop(backdropEl, (id, opt) => renderPlaneSvg(id, opt));

// Overlay UI state
let menuOpen = false;
let shopModalOpen = false;
let shopFilter = "all";
let selectedCatalogId = null;
let lastFocusedBeforeOverlay = null;

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  toastHost.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function launchConfetti(level = "full") {
  const count = level === "full" ? 42 : level === "medium" ? 24 : 12;
  const colors = ["#d2fa4b", "#34d399", "#ffc542", "#6cb8ff", "#ff8a3d", "#f3f5f9"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${48 + (Math.random() - 0.5) * 24}%`;
    piece.style.top = `${42 + (Math.random() - 0.5) * 14}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 420}px`);
    piece.style.setProperty("--dy", `${120 + Math.random() * 280}px`);
    piece.style.setProperty("--rot", `${(Math.random() - 0.5) * 720}deg`);
    confettiHost.appendChild(piece);
    setTimeout(() => piece.remove(), 1700);
  }
}

// ====== ROUTER ======
function currentRoute() {
  const h = location.hash.replace(/^#/, "") || "/";
  return h.startsWith("/") ? h : "/" + h;
}

const play = createPlayController({
  headerHost,
  mainEl,
  backdrop,
  currentRoute,
  toast,
  launchConfetti,
});

function openOverlay(kind) {
  if (!menuOpen && !shopModalOpen) {
    lastFocusedBeforeOverlay = document.activeElement;
  }
  menuOpen = kind === "menu";
  shopModalOpen = kind === "shop";
  renderOverlay();
  overlayHost.querySelector("button, a, [tabindex='0']")?.focus();
}

function closeOverlays() {
  menuOpen = false;
  shopModalOpen = false;
  renderOverlay();
  lastFocusedBeforeOverlay?.focus?.();
  lastFocusedBeforeOverlay = null;
}

function openShopModal(planeId) {
  selectedCatalogId = planeId;
  openOverlay("shop");
}

const ctx = {
  headerHost,
  mainEl,
  backdrop,
  play,
  toast,
  launchConfetti,
  renderOverlay,
  openShopModal,
  render,
};

window.addEventListener("hashchange", () => {
  play.stopTimer();
  render();
});

// ====== SHARED HEADER & FOOTER ======
function renderHeader(route, { showModeNav = false, showLang = false } = {}) {
  if (isPlayRoute(route)) {
    headerHost.innerHTML = "";
    return;
  }
  const isComp = route.startsWith("/competitive");
  const langOptions = LANGUAGES.map(
    (l) => `<option value="${l.code}" ${l.code === state.lang ? "selected" : ""}>${l.label}</option>`
  ).join("");
  const curLang = LANGUAGES.find((l) => l.code === state.lang) || LANGUAGES[0];

  headerHost.innerHTML = `
    <header class="app-header">
      <div class="header-left">
        <button class="icon-btn" id="btn-menu" aria-label="Open menu">${ICON.menu}</button>
        <a href="#/" class="brand-link" aria-label="Jetish home">
          <img class="brand-logo-dark" src="./assets/jetish-logo-dark.png" alt="Jetish" />
          <img class="brand-logo-light" src="./assets/jetish-logo-light.png" alt="Jetish" />
          ${LOGO_HAT_SVG}
        </a>
      </div>
      <div>
        ${showModeNav ? `
          <nav class="mode-nav" aria-label="Game mode">
            <a href="#/" class="mode-pill daily ${!isComp ? "active" : ""}">${ICON.sun}<span>${tr(state.lang, "daily")}</span></a>
            <a href="#/competitive" class="mode-pill competitive ${isComp ? "active" : ""}">${ICON.swords}<span>${tr(state.lang, "competitive")}</span></a>
          </nav>
        ` : ""}
      </div>
      <div class="header-right">
        ${showLang ? `
          <div class="lang-pill" title="Language">
            ${ICON.globe}
            <span style="pointer-events:none">${curLang.short}</span>
            ${ICON.chev}
            <select id="lang-select" aria-label="Language" style="position:absolute;inset:0;opacity:0;width:100%;height:100%">${langOptions}</select>
          </div>
        ` : ""}
        <a href="#/hangar" class="hangar-btn" aria-label="Hangar: your planes. ${state.coins.toLocaleString()} Aircoins">
          ${ICON.hanger}
          <span class="hangar-coins"><span class="coin-dot">J</span>${state.coins.toLocaleString("en-US")}</span>
        </a>
        <a href="#/profile" class="icon-circle" aria-label="Open my account">${ICON.user}</a>
      </div>
    </header>
  `;

  headerHost.querySelector("#btn-menu").onclick = () => {
    audio.play("tap");
    openOverlay("menu");
  };
  const sel = headerHost.querySelector("#lang-select");
  if (sel) {
    sel.onchange = (e) => {
      state.lang = e.target.value;
      saveState();
      render();
    };
  }
}

function renderFooter(route) {
  const show = route === "/" || route === "/how-to-play" || route === "/archive" || route.startsWith("/archive/") || INFO_PAGES[route.slice(1)];
  if (!show) {
    footerHost.innerHTML = "";
    footerHost.style.display = "none";
    return;
  }
  footerHost.style.display = "flex";
  footerHost.innerHTML = `
    <nav class="footer-nav" aria-label="About Jetish">
      <a href="#/how-to-play">How to play</a>
      <a href="#/about">About</a>
      <a href="#/faq">FAQ</a>
      <a href="#/archive">Archive</a>
      <a href="#/questions">Questions</a>
      <a href="#/creators">Creators</a>
      <a href="#/contact">Contact</a>
    </nav>
    <nav class="footer-nav" aria-label="Legal">
      <a href="#/impressum">Impressum</a>
      <a href="#/privacy">Privacy</a>
      <a href="#/terms">Terms</a>
      <a href="#/sources">Sources</a>
    </nav>
    <p style="margin:0">Join the community &nbsp; <a href="https://www.reddit.com/r/PlayPlain/" target="_blank" rel="noopener">r/PlayPlain</a> &nbsp; <a href="https://www.instagram.com/jetish_game/" target="_blank" rel="noopener">@jetish_game</a></p>
    <p class="footer-note" style="margin:0">Jetish is only at jetish.com. Other sites using the name aren’t ours. · Local REA reconstruction sandbox.</p>
  `;
}

// ====== ACCESSIBLE DRAWER & MODALS ======
function trapOverlayTab(e) {
  const focusables = [...overlayHost.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')];
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function renderOverlay() {
  if (menuOpen) {
    const r = currentRoute();
    const links = [
      ["/", "☀️", "Daily"],
      ["/competitive", "✨", "Competitive"],
      ["/hangar", "🛩️", `Hangar · ${state.coins.toLocaleString()} coins`],
      ["/archive", "🗂️", "Archive"],
      ["/questions", "📚", "Questions"],
      ["/how-to-play", "📖", "How to play"],
      ["/profile", "👤", "My account"],
      ["/about", "ℹ️", "About Jetish"],
      ["/faq", "❓", "FAQ"],
    ];
    overlayHost.innerHTML = `
      <div class="drawer-scrim" id="drawer-scrim"></div>
      <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="Navigation menu">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
          <strong style="font-size:1.15rem">Jetish</strong>
          <button class="icon-btn" id="drawer-close" aria-label="Close menu">${ICON.close}</button>
        </div>
        ${links.map(([href, ico, lbl]) => `<a href="#${href}" class="drawer-link ${r === href ? "active" : ""}"><span>${ico}</span><span>${lbl}</span></a>`).join("")}
        <hr style="border:none;border-top:1px solid var(--card-border);margin:12px 0" />
        <div class="setting-row" style="padding:10px 6px">
          <div><div class="stitle">Light mode</div><div class="sdesc">Switch dark/day sky</div></div>
          <button class="toggle ${state.theme === "light" ? "on" : ""}" id="m-theme" role="switch" aria-checked="${state.theme === "light"}" aria-label="Light mode"></button>
        </div>
        <div class="setting-row" style="padding:10px 6px">
          <div><div class="stitle">Sound effects</div><div class="sdesc">Procedural Web Audio</div></div>
          <button class="toggle ${!audio.isMuted() ? "on" : ""}" id="m-sound" role="switch" aria-checked="${!audio.isMuted()}" aria-label="Sound effects"></button>
        </div>
        <div style="padding:10px 6px">
          <div class="stitle" style="font-size:0.86rem;font-weight:600;margin-bottom:6px">Seasonal event</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${["auto", "christmas", "halloween", "none"].map((ev) => `<button class="chip ${state.eventPref === ev ? "active" : ""}" data-ev="${ev}">${ev.charAt(0).toUpperCase() + ev.slice(1)}</button>`).join("")}
          </div>
        </div>
      </aside>
    `;
    overlayHost.querySelector("#drawer-scrim").onclick = closeOverlays;
    overlayHost.querySelector("#drawer-close").onclick = closeOverlays;
    overlayHost.querySelectorAll(".drawer-link").forEach((a) => {
      a.addEventListener("click", () => { menuOpen = false; renderOverlay(); });
    });
    overlayHost.querySelector("#m-theme").onclick = () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      saveState();
      applyRootAttrs(state, currentRoute().startsWith("/competitive") ? "competitive" : "daily");
      renderOverlay();
      render();
      overlayHost.querySelector("#m-theme")?.focus();
    };
    overlayHost.querySelector("#m-sound").onclick = () => {
      audio.setMuted(!audio.isMuted());
      if (!audio.isMuted()) audio.play("tap");
      renderOverlay();
      overlayHost.querySelector("#m-sound")?.focus();
    };
    overlayHost.querySelectorAll("[data-ev]").forEach((btn) => {
      btn.onclick = () => {
        state.eventPref = btn.getAttribute("data-ev");
        saveState();
        applyRootAttrs(state, currentRoute().startsWith("/competitive") ? "competitive" : "daily");
        backdrop.setState({ event: activeEvent(state.eventPref) || "none" });
        renderOverlay();
        render();
      };
    });
    return;
  }

  if (shopModalOpen) {
    const selPlane = getPlaneById(selectedCatalogId || state.equippedSkin);
    const isOwned = state.ownedSkins.includes(selPlane.id);
    const isFlying = state.equippedSkin === selPlane.id;
    const filters = ["all", "season", "legendary", "mythic", "epic", "rare", "common"];
    const shownRarities = shopFilter === "all" ? RARITY_ORDER : [shopFilter];
    const santa = activeEvent(state.eventPref) === "christmas";

    overlayHost.innerHTML = `
      <div class="backdrop-scrim" id="modal-scrim">
        <div class="modal-card" role="dialog" aria-modal="true" aria-label="All planes">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <h2 style="margin:0;font-size:1.5rem">All planes</h2>
            <div style="display:flex;align-items:center;gap:12px">
              <span style="font-size:0.86rem;color:var(--muted)">${PLANE_CATALOG.length} planes</span>
              <button class="icon-btn" id="modal-close" aria-label="Close">${ICON.close}</button>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:16px">
            <div class="plane-preview" style="width:168px;height:102px;flex-shrink:0">${renderPlaneSvg(selPlane.id, { santa })}</div>
            <div style="flex:1;min-width:0">
              <div class="rarity-chip" style="--rarity-color:${RARITY_COLORS[selPlane.rarity]}">${selPlane.rarity}</div>
              <div style="font-size:1.28rem;font-weight:800;margin:2px 0">${escapeHtml(selPlane.name)}</div>
              <div style="font-size:0.86rem;color:var(--muted)">${escapeHtml(selPlane.desc)}</div>
            </div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px">
            ${isFlying ? `<span class="badge-chip flying" style="position:static;padding:7px 14px;font-size:0.86rem">✓ Flying</span>` :
              isOwned ? `<button class="btn-primary compact" style="width:auto;padding:0 18px;min-height:40px" id="modal-equip">Fly this plane</button>` :
              selPlane.price > 0 ? `<button class="btn-primary compact" style="width:auto;padding:0 18px;min-height:40px" id="modal-buy"><span class="coin-dot">J</span> Unlock · ${selPlane.price.toLocaleString()}</button>` :
              `<span class="btn-ghost" style="cursor:default;opacity:0.75">Earned via ${escapeHtml(selPlane.desc)}</span>`
            }
          </div>
          <div class="filter-chips">
            ${filters.map((f) => `<button class="chip ${shopFilter === f ? "active" : ""}" data-flt="${f}">${f.charAt(0).toUpperCase() + f.slice(1)}</button>`).join("")}
          </div>
          <p style="margin:0;font-size:0.82rem;color:var(--muted)">Tap a plane to see it up close.</p>
          ${shownRarities.map((rar) => {
            const list = PLANE_CATALOG.filter((p) => p.rarity === rar);
            if (!list.length) return "";
            return `
              <div>
                <div style="font-size:0.75rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">${rar} · ${list.length}</div>
                <div class="catalog-grid">
                  ${list.map((p) => `
                    <button class="catalog-tile ${p.id === selPlane.id ? "selected" : ""}" data-pick="${p.id}">
                      <div class="catalog-thumb">${renderPlaneSvg(p.id, { santa, uid: "c-" + p.id })}</div>
                      <div class="cname">${escapeHtml(p.name)}</div>
                      <div class="csub">${state.ownedSkins.includes(p.id) ? "Owned" : p.price > 0 ? `${p.price.toLocaleString()} coins` : escapeHtml(p.desc)}</div>
                    </button>
                  `).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    overlayHost.querySelector("#modal-scrim").onclick = (e) => {
      if (e.target.id === "modal-scrim") closeOverlays();
    };
    overlayHost.querySelector("#modal-close").onclick = closeOverlays;
    overlayHost.querySelectorAll("[data-flt]").forEach((b) => {
      b.onclick = () => { shopFilter = b.getAttribute("data-flt"); renderOverlay(); };
    });
    overlayHost.querySelectorAll("[data-pick]").forEach((b) => {
      b.onclick = () => { audio.play("tap"); selectedCatalogId = b.getAttribute("data-pick"); renderOverlay(); };
    });
    const eq = overlayHost.querySelector("#modal-equip");
    if (eq) eq.onclick = () => equipPlane(ctx, selPlane.id);
    const buy = overlayHost.querySelector("#modal-buy");
    if (buy) buy.onclick = () => buyPlane(ctx, selPlane.id);
    return;
  }

  overlayHost.innerHTML = "";
}

// ====== GLOBAL KEYBOARD ======
window.addEventListener("keydown", (e) => {
  if ((menuOpen || shopModalOpen) && e.key === "Tab") {
    trapOverlayTab(e);
    return;
  }
  if (e.key === "Escape") {
    if (menuOpen || shopModalOpen) closeOverlays();
    return;
  }
  const route = currentRoute();
  const tag = document.activeElement?.tagName;
  const interactiveFocus = tag === "SELECT" || tag === "A" || tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA";

  if (e.key === "Enter" && route === "/" && !menuOpen && !shopModalOpen && !interactiveFocus) {
    e.preventDefault();
    play.startPuzzleSession(getTodayPuzzle());
    location.hash = "#/play";
  } else if (
    e.key === "Enter" &&
    isPlayRoute(route) &&
    !menuOpen &&
    !shopModalOpen &&
    !interactiveFocus &&
    play.getActiveSession()?.phase === "reveal"
  ) {
    e.preventDefault();
    play.advanceRound();
  }
});

// ====== MAIN RENDER ======
function render() {
  const route = currentRoute();
  if (!isPlayRoute(route)) {
    play.stopTimer();
  }
  const isComp = route.startsWith("/competitive");
  mainEl.style.paddingTop = "";
  applyRootAttrs(state, isComp ? "competitive" : "daily");
  backdrop.setState({ event: activeEvent(state.eventPref) || "none", skinId: state.equippedSkin });

  if (route === "/") {
    renderHeader(route, { showModeNav: true, showLang: true });
    renderHome(ctx);
  } else if (isPlayRoute(route)) {
    const m = /^\/archive\/(\d+)\/play$/.exec(route);
    const active = play.getActiveSession();
    if (m && (!active || active.puzzle.number !== Number(m[1]))) {
      const p = DAILY_PUZZLES.find((d) => d.number === Number(m[1]));
      if (p) play.startPuzzleSession(p, { isArchive: true });
    }
    play.renderPlay();
  } else if (route === "/competitive") {
    renderHeader(route, { showModeNav: true, showLang: false });
    renderCompetitive(ctx);
  } else if (route === "/hangar") {
    renderHeader(route, { showModeNav: false, showLang: false });
    renderHangar(ctx);
  } else if (route === "/archive") {
    renderHeader(route, { showModeNav: false, showLang: false });
    renderArchive(ctx, null);
  } else if (/^\/archive\/(\d+)$/.test(route)) {
    const num = /^\/archive\/(\d+)$/.exec(route)[1];
    renderHeader(route, { showModeNav: false, showLang: false });
    renderArchive(ctx, num);
  } else if (route === "/how-to-play") {
    renderHeader(route, { showModeNav: false, showLang: false });
    renderHowToPlay(ctx);
  } else if (route === "/profile") {
    renderHeader(route, { showModeNav: true, showLang: true });
    renderProfile(ctx);
  } else if (route === "/questions") {
    renderHeader(route, { showModeNav: false, showLang: false });
    renderQuestionsBrowser(ctx);
  } else if (INFO_PAGES[route.slice(1)]) {
    renderHeader(route, { showModeNav: false, showLang: false });
    renderInfoPage(ctx, route.slice(1));
  } else {
    renderHeader("/", { showModeNav: true, showLang: true });
    renderHome(ctx);
  }

  renderFooter(route);
}

render();

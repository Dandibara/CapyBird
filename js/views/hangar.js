// Hangar & daily shop view (/hangar)

import { audio } from "../audio.js";
import { tr } from "../data.js";
import { ICON } from "../icons.js";
import { PLANE_CATALOG, RARITY_COLORS, getPlaneById, getDailyShop, renderPlaneSvg } from "../planes.js";
import { state, saveState } from "../state.js";
import { activeEvent, todayIsoNY } from "../dom.js";

export function equipPlane(ctx, id) {
  state.equippedSkin = id;
  saveState();
  ctx.backdrop.setState({ skinId: id });
  audio.play("tap");
  ctx.toast(`Now flying ${getPlaneById(id).name}`);
  ctx.renderOverlay();
  ctx.render();
}

export function buyPlane(ctx, id) {
  const p = getPlaneById(id);
  if (state.ownedSkins.includes(id)) {
    equipPlane(ctx, id);
    return;
  }
  if (state.coins < p.price) {
    ctx.toast(`Need ${(p.price - state.coins).toLocaleString()} more Aircoins`);
    audio.play("miss");
    return;
  }
  state.coins -= p.price;
  state.ownedSkins.push(id);
  state.equippedSkin = id;
  if (state.ownedSkins.length >= 5 && !state.earnedBadges.includes("collector-5")) {
    state.earnedBadges.push("collector-5");
  }
  saveState();
  ctx.backdrop.setState({ skinId: id });
  audio.play("buy");
  ctx.launchConfetti("medium");
  ctx.toast(`Unlocked & flying ${p.name}!`);
  ctx.renderOverlay();
  ctx.render();
}

export function renderHangar(ctx) {
  const { mainEl, backdrop, toast, openShopModal, render } = ctx;
  mainEl.className = "app-main top-aligned";
  mainEl.style.paddingTop = "172px";
  backdrop.setState({ altitude: 0, mode: "hangar", skinId: state.equippedSkin });

  const shop = getDailyShop(todayIsoNY());
  const ownedList = state.ownedSkins.map((id) => getPlaneById(id));
  const now = new Date();
  const nextReset = new Date(now);
  nextReset.setUTCHours(24, 0, 0, 0);
  const diffMs = Math.max(0, nextReset - now);
  const hrs = Math.floor(diffMs / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);
  const santa = activeEvent(state.eventPref) === "christmas";

  const renderShopCard = (p, featured = false) => {
    const owned = state.ownedSkins.includes(p.id);
    const flying = state.equippedSkin === p.id;
    return `
      <button class="plane-card ${featured ? "featured" : ""} ${flying ? "equipped" : ""}" data-shop-id="${p.id}">
        <span class="plane-preview">
          ${renderPlaneSvg(p.id, { santa, uid: "shop-" + p.id })}
          ${featured ? `<span class="badge-chip">Featured</span>` : ""}
          ${flying ? `<span class="badge-chip flying">✓ Flying</span>` : ""}
        </span>
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:8px;padding:0 4px">
          <div>
            <span class="rarity-chip" style="--rarity-color:${RARITY_COLORS[p.rarity]}">${p.rarity}</span>
            <div class="name">${p.name}</div>
          </div>
          <span class="price">${owned ? "Owned" : `<span class="coin-dot">J</span> ${p.price.toLocaleString()}`}</span>
        </div>
      </button>
    `;
  };

  mainEl.innerHTML = `
    <div class="content-stack page-rise">
      <section class="panel">
        <div class="hangar-head">
          <div>
            <h1 class="page-h1" style="display:flex;align-items:center;gap:10px;margin-bottom:6px">${ICON.hanger} ${tr(state.lang, "hangar")}</h1>
            <p style="margin:0">${tr(state.lang, "hangarSub")}</p>
          </div>
          <span class="coin-pill"><span class="coin-dot lg">J</span> ${state.coins.toLocaleString()}</span>
        </div>
      </section>

      <div>
        <div class="section-head"><h2>${tr(state.lang, "yourPlanes")}</h2></div>
        <div class="plane-grid">
          ${ownedList.map((p) => `
            <button class="plane-card ${state.equippedSkin === p.id ? "equipped" : ""}" data-equip-id="${p.id}">
              <span class="plane-preview">
                ${renderPlaneSvg(p.id, { santa, uid: "own-" + p.id })}
                ${state.equippedSkin === p.id ? `<span class="badge-chip flying">✓ Flying</span>` : ""}
              </span>
              <div style="padding:0 4px">
                <div class="name">${p.name}</div>
                <div class="desc">${p.desc}</div>
              </div>
            </button>
          `).join("")}
        </div>
      </div>

      <div>
        <div class="section-head">
          <h2>${tr(state.lang, "todaysShop")}</h2>
          <span class="sub">New planes in <strong>${hrs}h ${mins}m</strong></span>
        </div>
        <div class="plane-grid">
          ${renderShopCard(shop.featured, true)}
          ${shop.slots.map((p) => renderShopCard(p, false)).join("")}
        </div>
        <p style="font-size:0.84rem;color:var(--muted);margin:14px 4px">Every plane comes back within 38 days. No surprises: you always see what you get.</p>
        <button class="btn-ghost" style="width:100%;padding:14px;border-radius:14px" id="btn-all-planes">See all planes · ${PLANE_CATALOG.length} planes</button>
      </div>

      <section class="panel">
        <h2>Earn Aircoins</h2>
        <div class="settings-list">
          <div class="setting-row"><span>Finish the Daily</span><strong>+10</strong></div>
          <div class="setting-row"><span>Every 7th day of your streak</span><strong>+50</strong></div>
          <div class="setting-row"><span>A 30-day streak, then 100 days</span><strong>+300 · +1,000</strong></div>
          <div class="setting-row"><span>Win in Competitive (up to 10 a day)</span><strong>+5</strong></div>
        </div>
        <p style="margin:14px 0 10px;font-size:0.84rem">Aircoins come only from playing. You can’t buy them.</p>
        <button class="btn-ghost" id="btn-demo-coins" style="font-size:0.78rem">Local sandbox: +1,000 test coins</button>
      </section>
    </div>
  `;

  mainEl.querySelectorAll("[data-equip-id]").forEach((b) => {
    b.onclick = () => equipPlane(ctx, b.getAttribute("data-equip-id"));
  });
  mainEl.querySelectorAll("[data-shop-id]").forEach((b) => {
    b.onclick = () => buyPlane(ctx, b.getAttribute("data-shop-id"));
  });
  mainEl.querySelector("#btn-all-planes").onclick = () => {
    audio.play("tap");
    openShopModal(state.equippedSkin);
  };
  mainEl.querySelector("#btn-demo-coins").onclick = () => {
    state.coins += 1000;
    saveState();
    audio.play("buy");
    toast("Added 1,000 sandbox Aircoins");
    render();
  };
}

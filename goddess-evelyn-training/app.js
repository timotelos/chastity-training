/* =========================================================================
   Goddess Evelyn's 30-Day Chastity Training — App Logic
   State persists in the browser via localStorage (nothing leaves the device).
   ========================================================================= */

const STORE_KEY = "goddess-evelyn-training-v1";

const defaultState = () => ({
  current: 1,                 // day currently being viewed
  completed: {},              // { [dayNumber]: true }
  completedAt: {},            // { [dayNumber]: timestamp } — when it was finished
  tasks: {},                  // { [dayNumber]: [bool, bool, ...] }
  journal: {},                // { [dayNumber]: "text" }
  items: {},                  // { [itemIndex]: true } — required items checklist
  skipUsed: false,
});

const DAY_INTERVAL_MS = DAY_INTERVAL_HOURS * 60 * 60 * 1000;
let devMode = false;          // runtime only — dev tools must be re-unlocked each load
let countdownTimer = null;

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    return Object.assign(defaultState(), JSON.parse(raw));
  } catch { return defaultState(); }
}
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }

/* ---------- helpers ---------- */
const $  = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const phaseOf = (n) => PHASES.find(p => n >= p.days[0] && n <= p.days[1]);
const dayData = (n) => DAYS.find(d => d.n === n);
const isDayComplete = (n) => !!state.completed[n];
const completedCount = () => Object.values(state.completed).filter(Boolean).length;

function lastCompletedDay() {
  let last = 0;
  for (let n = 1; n <= 30; n++) if (state.completed[n]) last = n;
  return last;
}

/* When the day AFTER the last completed one becomes available. 0 = available now. */
function nextUnlockTime() {
  const last = lastCompletedDay();
  if (last === 0 || last >= 30) return 0;
  const t = state.completedAt[last];
  return t ? t + DAY_INTERVAL_MS : 0;   // no timestamp recorded → treat as ready
}
function timeReady() { return devMode || Date.now() >= nextUnlockTime(); }

/* 'done' | 'active' | 'waiting' | 'locked' */
function dayStatus(n) {
  if (devMode) return state.completed[n] ? "done" : "active";
  const last = lastCompletedDay();
  if (n <= last) return "done";
  if (n === last + 1) {
    if (last === 0) return "active";                  // Day 1
    return timeReady() ? "active" : "waiting";
  }
  return "locked";
}

/* Furthest day reachable by navigation (you can always peek at the waiting day). */
function navMax() {
  if (devMode) return 30;
  return Math.min(30, lastCompletedDay() + 1);
}

function fmtCountdown(ms) {
  if (ms < 0) ms = 0;
  const s = Math.floor(ms / 1000);
  const h = String(Math.floor(s / 3600)).padStart(2, "0");
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const sec = String(s % 60).padStart(2, "0");
  return `${h}:${m}:${sec}`;
}

/* ---------- rendering ---------- */
function render() {
  renderProgress();
  renderActiveTab();
  updateDevStatus();
  save();
}

function renderProgress() {
  const done = completedCount();
  $("#prog-count").textContent = `${done} / 30 days complete`;
  const pct = Math.round((done / 30) * 100);
  $("#prog-pct").textContent = `${pct}%`;
  $("#prog-bar").style.width = pct + "%";

  const pills = PHASES.map(p => {
    const [a, b] = p.days;
    const allDone = Array.from({length: b - a + 1}, (_, i) => a + i).every(isDayComplete);
    const active = state.current >= a && state.current <= b;
    const cls = ["pill", allDone ? "done" : "", active ? "active" : ""].join(" ").trim();
    return `<span class="${cls}">Phase ${p.id}: ${p.name} (${a}–${b})</span>`;
  }).join("");
  $("#phase-pills").innerHTML = pills;
}

let activeTab = "today";
function renderActiveTab() {
  $$("nav.tabs button").forEach(b => b.classList.toggle("active", b.dataset.tab === activeTab));
  $$(".tab-panel").forEach(p => p.classList.toggle("hidden", p.dataset.panel !== activeTab));
  if (activeTab === "today")   renderDay();
  if (activeTab === "start")   renderStart();
}

/* ---------- Today / Day view ---------- */
function dayNavHtml(n) {
  const nav = navMax();
  const opts = DAYS.map(dd => {
    const sel = dd.n === n ? "selected" : "";
    const locked = dd.n > nav;
    const tick = isDayComplete(dd.n) ? "✓ " : "";
    return `<option value="${dd.n}" ${sel} ${locked ? "disabled" : ""}>
      ${tick}Day ${dd.n} — ${dd.title}${locked ? " 🔒" : ""}</option>`;
  }).join("");
  return `
    <div class="day-nav">
      <button id="prev-day" ${n <= 1 ? "disabled" : ""}>‹ Prev</button>
      <div class="day-jump">Jump to:
        <select id="day-select">${opts}</select>
      </div>
      <button id="next-day" ${n >= nav ? "disabled" : ""}>Next ›</button>
    </div>`;
}

function wireDayNav(n) {
  const nav = navMax();
  $("#prev-day").onclick = () => { if (n > 1) { state.current = n - 1; render(); } };
  $("#next-day").onclick = () => { if (n < nav) { state.current = n + 1; render(); } };
  $("#day-select").onchange = (e) => {
    const target = parseInt(e.target.value, 10);
    if (target <= nav) { state.current = target; render(); }
  };
}

function renderDay() {
  if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }

  const n = state.current;
  const d = dayData(n);
  const phase = phaseOf(n);
  const root = $("#day-root");
  const status = dayStatus(n);

  if (!state.tasks[n]) state.tasks[n] = d.tasks.map(() => false);

  /* ---- Waiting: the 12-hour gate hasn't elapsed yet ---- */
  if (status === "waiting") {
    root.innerHTML = `
      ${dayNavHtml(n)}
      <div class="card locked-card">
        <span class="phase-tag">Phase ${phase.id} · ${phase.name}</span>
        <h2><span class="daynum">Day ${n} of 30</span> Locked</h2>
        <div class="lock-wait">
          <div class="lock-big">🔒</div>
          <p class="wait-lead">Patience. I decide when you've earned Day ${n}.</p>
          <div class="countdown" id="countdown">--:--:--</div>
          <p class="wait-sub">Day ${n} opens after your ${DAY_INTERVAL_HOURS}-hour wait. The cage stays on until then.</p>
        </div>
      </div>`;
    wireDayNav(n);
    const target = nextUnlockTime();
    const el = $("#countdown");
    const tick = () => {
      const remaining = target - Date.now();
      if (remaining <= 0) { clearInterval(countdownTimer); countdownTimer = null; renderDay(); return; }
      if (el) el.textContent = fmtCountdown(remaining);
    };
    tick();
    countdownTimer = setInterval(tick, 1000);
    return;
  }

  /* ---- Active or Done: the normal training card ---- */
  const allDone = completedCount() === 30;
  const celebrate = (allDone && n === 30)
    ? `<div class="celebrate">
         <h2>🎉 Training Complete</h2>
         <p>You devoted 30 days to me. Read the Cool-Down on the Start tab before you return to normal.</p>
       </div>` : "";

  const tasksHtml = d.tasks.map((t, i) => {
    const checked = state.tasks[n][i];
    return `<li class="${checked ? "checked" : ""}" data-task="${i}">
      <span class="box">✓</span><span class="t">${t}</span>
    </li>`;
  }).join("");

  const doneBtn = isDayComplete(n)
    ? `<button class="btn-complete is-done" id="complete-btn">✓ Day ${n} Complete</button>`
    : `<button class="btn-complete" id="complete-btn">Mark Day ${n} Complete</button>`;

  root.innerHTML = `
    ${celebrate}
    ${dayNavHtml(n)}
    <div class="card">
      <span class="phase-tag">Phase ${phase.id} · ${phase.name}</span>
      <h2><span class="daynum">Day ${n} of 30</span> ${d.title}</h2>
      <p class="focus">${d.focus}</p>

      <ul class="tasks">${tasksHtml}</ul>

      <p class="toy-reminder">📦 ${DAY_TOY_REMINDER}</p>

      <div class="journal">
        <label for="journal-${n}">Write to me — log your session, feelings, and devotion</label>
        <textarea id="journal-box" placeholder="Dear Goddess Evelyn, today I...">${state.journal[n] || ""}</textarea>
        <div class="saved" id="journal-saved">Saved ✓</div>
      </div>

      <div class="day-actions">
        ${doneBtn}
        <span class="affirm">“Thank you, ${MISTRESS}.”</span>
      </div>
    </div>
  `;

  wireDayNav(n);

  $$("#day-root .tasks li").forEach(li => {
    li.onclick = () => {
      const i = parseInt(li.dataset.task, 10);
      state.tasks[n][i] = !state.tasks[n][i];
      save();
      renderDay();
    };
  });

  const box = $("#journal-box");
  let saveTimer;
  box.oninput = () => {
    state.journal[n] = box.value;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      save();
      const s = $("#journal-saved");
      s.classList.add("show");
      setTimeout(() => s.classList.remove("show"), 1200);
    }, 400);
  };

  $("#complete-btn").onclick = () => {
    const nowDone = !state.completed[n];
    state.completed[n] = nowDone;
    if (nowDone) {
      state.completedAt[n] = Date.now();
      if (n < 30) state.current = n + 1;     // advance — next day starts its 12h wait
    } else {
      delete state.completedAt[n];
    }
    render();
  };
}

/* ---------- Start / Overview tab ---------- */
function renderStart() {
  const root = $("#start-root");

  const cageChecked = !!state.items.cage;
  const cageHtml = `<li class="${cageChecked ? "checked" : ""}" data-item="cage">
      <span class="box">✓</span>
      <span><b>${REQUIRED_ITEM.item} — the only must-have</b><span class="note">${REQUIRED_ITEM.note}</span></span>
    </li>`;

  const optionalHtml = OPTIONAL_TOYS.map((it, i) => {
    const checked = !!state.items[i];
    return `<li class="${checked ? "checked" : ""}" data-item="${i}">
      <span class="box">✓</span>
      <span><b>${it.item}</b><span class="note">${it.note}</span></span>
    </li>`;
  }).join("");

  const phasesHtml = PHASES.map(p =>
    `<li><b>Phase ${p.id}: ${p.name}</b> <span class="note">Days ${p.days[0]}–${p.days[1]} — ${p.blurb}</span></li>`
  ).join("");

  const safetyHtml = SAFETY.map(s => `<li>${s}</li>`).join("");
  const rulesHtml  = RULES.map(s => `<li>${s}</li>`).join("");
  const coolHtml   = COOLDOWN.map(s => `<li>${s}</li>`).join("");

  root.innerHTML = `
    <div class="panel">
      <h2>Welcome, submissive</h2>
      <p class="lead">This is your 30-day journey of devotion to <b>me</b>. Work through one day at a time. Your progress, checklists, and journal are saved privately in this browser only — nothing is uploaded anywhere.</p>

      <div class="callout safety">
        <b>Read first — safety &amp; consent</b>
        <ul class="list" style="margin-top:10px">${safetyHtml}</ul>
      </div>

      <h3>The Four Phases</h3>
      <ul class="list">${phasesHtml}</ul>

      <h3>All you need is a cage</h3>
      <div class="callout toy">
        <b>My one rule:</b> ${TOY_NOTE}
      </div>
      <ul class="list checks" id="items-list">${cageHtml}</ul>

      <h3>Bonus toys — optional, the more the merrier</h3>
      <p class="lead">Have any of these? They unlock more of my games. Don't? Skip the steps that need them.</p>
      <ul class="list checks" id="items-list-opt">${optionalHtml}</ul>

      <h3>House Rules</h3>
      <ul class="list">${rulesHtml}</ul>

      <h3>After Day 30 — Cool-Down</h3>
      <ul class="list">${coolHtml}</ul>

      <div class="callout">
        <b>Skip token:</b> ${state.skipUsed
          ? "You've used your one allowed skip."
          : "You have <b>one</b> skip available across the whole program — a day can stay unfinished and you can still move on."}
      </div>

      <div class="danger-zone">
        <button id="reset-btn">Reset all progress</button>
      </div>
    </div>
  `;

  $$("#items-list li, #items-list-opt li").forEach(li => {
    li.onclick = () => {
      const key = li.dataset.item;            // "cage" or a numeric index
      const i = key === "cage" ? "cage" : parseInt(key, 10);
      state.items[i] = !state.items[i];
      save();
      renderStart();
    };
  });

  $("#reset-btn").onclick = () => {
    if (confirm("Reset ALL progress, journal entries, and checklists? This cannot be undone.")) {
      state = defaultState();
      save();
      activeTab = "today";
      render();
    }
  };
}

/* ---------- Hidden developer tools ---------- */
function updateDevStatus() {
  const el = document.getElementById("dev-status");
  if (!el) return;
  const last = lastCompletedDay();
  const unlockIn = (!devMode && nextUnlockTime())
    ? fmtCountdown(nextUnlockTime() - Date.now()) : "—";
  el.innerHTML =
    `Viewing <b>Day ${state.current}</b> · ${completedCount()}/30 done<br>` +
    `Last done: ${last || "none"} · Next unlock in: ${unlockIn}<br>` +
    `12h timer: <b>${devMode ? "BYPASSED" : "on"}</b>`;
}

function wireDev() {
  const dock   = document.getElementById("dev-dock");
  if (!dock) return;
  const lockBtn = document.getElementById("dev-lock");
  const panel   = document.getElementById("dev-panel");
  const gate    = document.getElementById("dev-gate");
  const tools   = document.getElementById("dev-tools");
  const codeInp = document.getElementById("dev-code");
  const err     = document.getElementById("dev-err");

  const showState = () => {
    gate.classList.toggle("hidden", devMode);
    tools.classList.toggle("hidden", !devMode);
  };

  lockBtn.onclick = () => {
    panel.classList.toggle("hidden");
    showState();
    if (!panel.classList.contains("hidden") && !devMode) setTimeout(() => codeInp.focus(), 40);
  };

  const tryUnlock = () => {
    if (codeInp.value.trim() === DEV_CODE) {
      devMode = true;
      codeInp.value = "";
      err.classList.add("hidden");
      showState();
      render();                 // unlock all days + bypass timer
    } else {
      err.classList.remove("hidden");
      codeInp.select();
    }
  };
  document.getElementById("dev-unlock").onclick = tryUnlock;
  codeInp.onkeydown = (e) => { if (e.key === "Enter") tryUnlock(); err.classList.add("hidden"); };

  document.getElementById("dev-relock").onclick = () => {
    devMode = false;
    panel.classList.add("hidden");
    showState();
    render();
  };

  dock.querySelectorAll("[data-dev]").forEach(b => {
    b.onclick = () => {
      const a = b.dataset.dev;
      const n = state.current;
      if (a === "prev")  state.current = Math.max(1, n - 1);
      if (a === "next")  state.current = Math.min(30, n + 1);
      if (a === "complete") {
        state.completed[n] = true;
        state.completedAt[n] = Date.now();
        if (n < 30) state.current = n + 1;
      }
      if (a === "uncomplete") { delete state.completed[n]; delete state.completedAt[n]; }
      if (a === "skipwait") {
        const last = lastCompletedDay();
        if (last) state.completedAt[last] = Date.now() - DAY_INTERVAL_MS - 1000;
      }
      if (a === "reset") {
        if (!confirm("DEV: wipe ALL progress, journals and checklists?")) return;
        state = defaultState();
        save();
        localStorage.removeItem("ge-access");   // full reset → back out to the gated landing page
        location.href = "index.html";
        return;
      }
      render();
    };
  });

  showState();
}

/* ---------- boot ---------- */
function boot() {
  const mn = $("#mistress-name"); if (mn) mn.textContent = MISTRESS;
  $$("nav.tabs button").forEach(b => b.onclick = () => { activeTab = b.dataset.tab; renderActiveTab(); renderProgress(); updateDevStatus(); });
  wireDev();
  render();
}

document.addEventListener("DOMContentLoaded", boot);
